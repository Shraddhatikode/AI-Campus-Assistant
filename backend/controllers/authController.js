const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Student } = require('../models');
const sign = (u) => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
const out = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });
const bad = (m, s = 400) => Object.assign(new Error(m), { status: s });
const isEmail = (v) => typeof v === 'string' && /^\S+@\S+\.\S+$/.test(v);

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, rollNo, department, year } = req.body;
    if (!name || name.trim().length < 2) throw bad('Name is required');
    if (!isEmail(email)) throw bad('Valid email is required');
    if (!password || password.length < 8) throw bad('Password must be at least 8 characters');
    if (!rollNo || !department) throw bad('Roll number and department are required');
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10), role: 'student' });
    try { await Student.create({ user: user._id, rollNo, department, year: Number(year) || 1 }); }
    catch (e) { await User.findByIdAndDelete(user._id); throw e; }
    res.status(201).json({ token: sign(user), user: out(user) });
  } catch (e) { next(e); }
};
const doLogin = (role) => async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!isEmail(email) || !password) throw bad('Email and password are required');
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user || user.role !== role || !(await bcrypt.compare(password, user.password))) throw bad('Invalid credentials', 401);
    res.json({ token: sign(user), user: out(user) });
  } catch (e) { next(e); }
};
exports.login = doLogin('student');
exports.adminLogin = doLogin('admin');
exports.me = (req, res) => res.json(out(req.user));
