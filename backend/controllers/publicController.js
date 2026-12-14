const { Announcement, Event, Placement, Course, Faculty, Department, ContactMessage } = require('../models');
const list = (Model, sort, populate) => async (req, res, next) => {
  try { let q = Model.find(Model === Event ? { date: { $gte: new Date(Date.now() - 864e5) } } : {}).sort(sort); if (populate) q = q.populate(populate);
    const limit = parseInt(req.query.limit, 10); if (limit > 0) q = q.limit(Math.min(limit, 50)); res.json(await q); } catch (e) { next(e); }
};
exports.announcements = list(Announcement, { date: -1 });
exports.events = list(Event, { date: 1 });
exports.placements = list(Placement, { createdAt: -1 });
exports.courses = list(Course, { name: 1 });
exports.faculty = list(Faculty, { name: 1 }, 'department');
exports.departments = list(Department, { name: 1 });
exports.contact = async (req, res, next) => {
  try { const { name, email, message } = req.body;
    if (!name || name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(email || '') || !message || message.trim().length < 10) return res.status(400).json({ message: 'Please provide a valid name, email and message (min 10 characters).' });
    await ContactMessage.create({ name, email, message }); res.status(201).json({ message: 'Message received' }); } catch (e) { next(e); }
};
