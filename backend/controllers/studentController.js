const { Student, Course, Assignment, Attendance, Result, Timetable, Announcement, Event, Placement } = require('../models');
const getStudent = async (req) => { const s = await Student.findOne({ user: req.user._id }); if (!s) throw Object.assign(new Error('Student record not found'), { status: 404 }); return s; };
const wrap = (fn) => async (req, res, next) => { try { res.json(await fn(req, await getStudent(req))); } catch (e) { next(e); } };
const bad = (message) => Object.assign(new Error(message), { status: 400 });
const gp = (m) => (m >= 90 ? 10 : m >= 80 ? 9 : m >= 70 ? 8 : m >= 60 ? 7 : m >= 50 ? 6 : m >= 40 ? 5 : 0);
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
exports.dashboard = wrap(async (req, s) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], today = days[new Date().getDay()];
  const department = { $regex: `^${escapeRegex(s.department)}$`, $options: 'i' };
  const [att, results, today_, announcements, events, placements, assignments] = await Promise.all([
    Attendance.find({ student: s._id }), Result.find({ student: s._id }),
    Timetable.find({ day: today, year: s.year, department }).sort('time'),
    Announcement.find().sort({ date: -1 }).limit(5), Event.find({ date: { $gte: new Date() } }).sort('date').limit(4),
    Placement.find().sort({ createdAt: -1 }).limit(4), Assignment.find({ dueDate: { $gte: new Date() } }).sort('dueDate').limit(4)]);
  const attended = att.reduce((a, x) => a + x.attended, 0), total = att.reduce((a, x) => a + x.total, 0);
  const cgpa = results.length ? +(results.reduce((a, r) => a + gp((r.marks / r.maxMarks) * 100), 0) / results.length).toFixed(2) : null;
  return { student: s, courseCount: s.courses.length, cgpa, attendancePct: total ? Math.round((attended / total) * 100) : null, today: today_, announcements, events, placements, assignments, results };
});
exports.profile = wrap(async (req, s) => ({ ...s.toObject(), name: req.user.name, email: req.user.email }));
exports.updateProfile = async (req, res, next) => {
  try { const s = await getStudent(req); const { phone, address, year } = req.body;
    if (phone && !/^[0-9+\-\s]{7,15}$/.test(phone)) return res.status(400).json({ message: 'Invalid phone number' });
    if (year !== undefined && !(year >= 1 && year <= 4)) return res.status(400).json({ message: 'Year must be 1-4' });
    Object.assign(s, { ...(phone !== undefined && { phone }), ...(address !== undefined && { address }), ...(year !== undefined && { year }) }); await s.save(); res.json(s); } catch (e) { next(e); }
};
exports.courses = wrap(async (_r, s) => (s.courses.length ? Course.find({ _id: { $in: s.courses } }) : Course.find().limit(6)));
exports.results = wrap((_r, s) => Result.find({ student: s._id }));
exports.attendance = wrap((req, s) => {
  const { year, semester } = req.query;
  if (year === undefined && semester === undefined) return Attendance.find({ student: s._id }).sort({ year: 1, semester: 1, subject: 1 });
  const selectedYear = Number(year), selectedSemester = Number(semester);
  if (!Number.isInteger(selectedYear) || selectedYear < 1 || selectedYear > 4) throw bad('Year must be between 1 and 4');
  if (!Number.isInteger(selectedSemester) || selectedSemester < 1 || selectedSemester > 2) throw bad('Semester must be 1 or 2');
  return Attendance.find({ student: s._id, year: selectedYear, semester: selectedSemester }).sort({ subject: 1 });
});
exports.timetable = wrap((_r, s) => Timetable.find({ year: s.year, department: { $regex: `^${escapeRegex(s.department)}$`, $options: 'i' } }).sort('time'));
exports.assignments = wrap(() => Assignment.find().sort('dueDate'));
