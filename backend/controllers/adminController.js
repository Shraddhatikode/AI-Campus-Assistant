const bcrypt = require('bcryptjs');
const M = require('../models');
const bad = (m, s = 400) => Object.assign(new Error(m), { status: s });

// Generic CRUD for whitelisted resources. Fields listed per resource prevent mass assignment.
const RES = {
  announcements: { model: M.Announcement, fields: ['title', 'body', 'date'], sort: { date: -1 } },
  departments: { model: M.Department, fields: ['name', 'slug', 'head', 'description'], sort: { name: 1 } },
  courses: { model: M.Course, fields: ['name', 'code', 'duration', 'credits', 'description', 'year'], sort: { year: 1, name: 1 } },
  events: { model: M.Event, fields: ['title', 'date', 'location', 'description'], sort: { date: -1 } },
  placements: { model: M.Placement, fields: ['company', 'role', 'type', 'package', 'deadline'], sort: { createdAt: -1 } },
  knowledge: { model: M.CollegeKnowledgeBase, fields: ['title', 'category', 'content', 'link'], sort: { category: 1 } },
  faculty: { model: M.Faculty, fields: ['name', 'designation', 'qualification', 'email', 'department'], sort: { name: 1 } },
  attendance: { model: M.Attendance, fields: ['student', 'subject', 'courseCode', 'teacher', 'classType', 'attended', 'total', 'year', 'semester'], sort: { year: 1, semester: 1, subject: 1 } },
  grades: { model: M.Result, fields: ['student', 'subject', 'exam', 'marks', 'maxMarks', 'grade', 'year'], sort: { year: 1, subject: 1 } },
  timetable: { model: M.Timetable, fields: ['year', 'department', 'day', 'time', 'subject', 'venue', 'lecturer'], sort: { year: 1, day: 1, time: 1 } },
};
const pick = (body, fields) => Object.fromEntries(fields.filter((f) => body[f] !== undefined && body[f] !== '').map((f) => [f, body[f]]));
const resource = (req) => { const r = RES[req.params.resource]; if (!r) throw bad('Unknown resource', 404); return r; };
const resolveStudent = async (value) => {
  const identifier = String(value || '').trim();
  if (!identifier) throw bad('Student is required');
  let student = null;
  if (/^[0-9a-f]{24}$/i.test(identifier)) student = await M.Student.findById(identifier);
  if (!student) student = await M.Student.findOne({ rollNo: identifier });
  if (!student) {
    const user = await M.User.findOne({ role: 'student', $or: [{ email: identifier }, { name: identifier }] });
    if (user) student = await M.Student.findOne({ user: user._id });
  }
  if (!student) throw bad('Student not found. Use Student ID, roll number, email, or name.');
  return student._id;
};

exports.list = async (req, res, next) => { try {
  if (req.params.resource === 'students') {
    const students = await M.Student.find().populate('user', 'name email').sort({ createdAt: -1 });
    return res.json(students.map((s) => ({ _id: s._id, name: s.user?.name, email: s.user?.email, rollNo: s.rollNo, department: s.department, year: s.year })));
  }
  const r = resource(req);
  if (['attendance', 'grades'].includes(req.params.resource)) {
    const rows = await r.model.find().populate('student', 'rollNo department').sort(r.sort);
    return res.json(rows.map((row) => {
      const data = row.toObject();
      data.student = data.student?.rollNo || data.student?._id?.toString() || '';
      return data;
    }));
  }
  res.json(await r.model.find().sort(r.sort)); } catch (e) { next(e); } };
exports.create = async (req, res, next) => { try {
  if (req.params.resource === 'students') {
    const { name, email, password, rollNo, department, year } = req.body;
    if (!password || password.length < 8) throw bad('Password must be at least 8 characters');
    const user = await M.User.create({ name, email, password: await bcrypt.hash(password, 10), role: 'student' });
    try { await M.Student.create({ user: user._id, rollNo, department, year: Number(year) || 1 }); } catch (e) { await M.User.findByIdAndDelete(user._id); throw e; }
    return res.status(201).json({ ok: true });
  }
  const r = resource(req);
  const data = pick(req.body, r.fields);
  if (['attendance', 'grades'].includes(req.params.resource)) data.student = await resolveStudent(data.student);
  res.status(201).json(await r.model.create(data)); } catch (e) { next(e); } };
exports.update = async (req, res, next) => { try {
  if (req.params.resource === 'students') {
    const s = await M.Student.findById(req.params.id); if (!s) throw bad('Not found', 404);
    const { name, email, rollNo, department, year } = req.body;
    const u = await M.User.findById(s.user); if (name) u.name = name; if (email) u.email = email; await u.save();
    Object.assign(s, pick({ rollNo, department, year }, ['rollNo', 'department', 'year'])); await s.save();
    return res.json({ ok: true });
  }
  const r = resource(req); const doc = await r.model.findById(req.params.id); if (!doc) throw bad('Not found', 404);
  const data = pick(req.body, r.fields);
  if (['attendance', 'grades'].includes(req.params.resource) && data.student) data.student = await resolveStudent(data.student);
  doc.set(data); await doc.save(); res.json(doc); } catch (e) { next(e); } };
exports.remove = async (req, res, next) => { try {
  if (req.params.resource === 'students') {
    const s = await M.Student.findById(req.params.id); if (!s) throw bad('Not found', 404);
    await Promise.all([M.User.findByIdAndDelete(s.user), M.Attendance.deleteMany({ student: s._id }), M.Result.deleteMany({ student: s._id }), s.deleteOne()]);
    return res.json({ ok: true });
  }
  const r = resource(req); const d = await r.model.findByIdAndDelete(req.params.id); if (!d) throw bad('Not found', 404); res.json({ ok: true }); } catch (e) { next(e); } };

exports.stats = async (_req, res, next) => { try {
  const keys = { students: M.Student, faculty: M.Faculty, departments: M.Department, courses: M.Course, attendance: M.Attendance, grades: M.Result, timetable: M.Timetable, announcements: M.Announcement, events: M.Event, placements: M.Placement, knowledge: M.CollegeKnowledgeBase, messages: M.ContactMessage, chats: M.ChatHistory };
  const counts = {}; await Promise.all(Object.entries(keys).map(async ([k, m]) => { counts[k] = await m.countDocuments(); })); res.json({ counts }); } catch (e) { next(e); } };

const fs = require('fs'), path = require('path');
exports.listDocs = async (_q, res, next) => { try { res.json(await M.Document.find().sort({ createdAt: -1 })); } catch (e) { next(e); } };
exports.uploadDoc = async (req, res, next) => { try {
  if (!req.file) throw bad('File is required'); if (!req.body.title?.trim()) { fs.unlink(req.file.path, () => {}); throw bad('Title is required'); }
  res.status(201).json(await M.Document.create({ title: req.body.title, filename: req.file.originalname, path: `uploads/${req.file.filename}` })); } catch (e) { next(e); } };
exports.deleteDoc = async (req, res, next) => { try { const d = await M.Document.findByIdAndDelete(req.params.id); if (!d) throw bad('Not found', 404); fs.unlink(path.join(__dirname, '..', d.path), () => {}); res.json({ ok: true }); } catch (e) { next(e); } };
