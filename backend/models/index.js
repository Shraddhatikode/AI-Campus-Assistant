const { Schema, model } = require('mongoose');
const ref = (name, extra = {}) => ({ type: Schema.Types.ObjectId, ref: name, ...extra });
const opts = { timestamps: true };

const User = model('User', new Schema({
  name: { type: String, required: true, trim: true, minlength: 2 },
  email: { type: String, required: true, unique: true, lowercase: true, match: /^\S+@\S+\.\S+$/ },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
}, opts));
const Student = model('Student', new Schema({
  user: ref('User', { required: true, unique: true }),
  rollNo: { type: String, required: true, unique: true, trim: true },
  department: { type: String, required: true, trim: true },
  year: { type: Number, min: 1, max: 4, default: 1 },
  registrationNo: String,
  classTeacher: String,
  division: String,
  academicYear: { type: String, default: '2025-26' },
  phone: String, address: String,
  courses: [ref('Course')],
}, opts));
const Department = model('Department', new Schema({ name: { type: String, required: true, unique: true }, slug: { type: String, required: true, unique: true }, head: String, description: String }, opts));
const Faculty = model('Faculty', new Schema({ name: { type: String, required: true }, designation: { type: String, required: true }, qualification: String, email: String, department: ref('Department') }, opts));
const Course = model('Course', new Schema({ name: { type: String, required: true }, code: { type: String, required: true, unique: true }, duration: String, credits: { type: Number, min: 0 }, description: String, department: ref('Department'), year: { type: Number, min: 1, max: 4, default: 1 } }, opts));
const Announcement = model('Announcement', new Schema({ title: { type: String, required: true }, body: { type: String, required: true }, date: { type: Date, default: Date.now } }, opts));
const Event = model('Event', new Schema({ title: { type: String, required: true }, date: { type: Date, required: true }, location: String, description: String }, opts));
const Assignment = model('Assignment', new Schema({ title: { type: String, required: true }, subject: String, description: String, dueDate: { type: Date, required: true }, course: ref('Course') }, opts));
const Attendance = model('Attendance', new Schema({ student: ref('Student', { required: true }), subject: { type: String, required: true }, courseCode: String, teacher: String, classType: String, attended: { type: Number, min: 0, default: 0 }, total: { type: Number, min: 0, default: 0 }, year: { type: Number, min: 1, max: 4, default: 1 }, semester: { type: Number, min: 1, max: 2, default: 1 } }, opts));
const Result = model('Result', new Schema({ student: ref('Student', { required: true }), subject: { type: String, required: true }, exam: { type: String, default: 'Semester' }, marks: { type: Number, min: 0, required: true }, maxMarks: { type: Number, default: 100 }, grade: String, year: { type: Number, min: 1, max: 4, default: 1 } }, opts));
const Timetable = model('Timetable', new Schema({ year: Number, department: String, day: { type: String, enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] }, time: String, subject: String, venue: String, lecturer: String }, opts));
const Placement = model('Placement', new Schema({ company: { type: String, required: true }, role: { type: String, required: true }, type: { type: String, enum: ['Full-time', 'Internship'], default: 'Full-time' }, package: String, deadline: Date }, opts));
const ChatHistory = model('ChatHistory', new Schema({ user: ref('User', { required: true }), messages: [{ from: { type: String, enum: ['user', 'bot'] }, text: String, at: { type: Date, default: Date.now } }] }, opts));
const CollegeKnowledgeBase = model('CollegeKnowledgeBase', new Schema({ title: { type: String, required: true }, category: { type: String, required: true }, content: { type: String, required: true }, link: String }, opts));
const Document = model('Document', new Schema({ title: { type: String, required: true }, filename: String, path: String }, opts));
const ContactMessage = model('ContactMessage', new Schema({ name: String, email: String, message: String }, opts));

module.exports = { User, Student, Department, Faculty, Course, Announcement, Event, Assignment, Attendance, Result, Timetable, Placement, ChatHistory, CollegeKnowledgeBase, Document, ContactMessage };
