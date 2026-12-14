const jwt = require('jsonwebtoken');
const { User } = require('../models');
exports.protect = async (req, res, next) => {
  try {
    const h = req.headers.authorization || '';
    if (!h.startsWith('Bearer ')) return res.status(401).json({ message: 'Not authenticated' });
    const { id } = jwt.verify(h.slice(7), process.env.JWT_SECRET);
    const user = await User.findById(id);
    if (!user) return res.status(401).json({ message: 'Account not found' });
    req.user = user; next();
  } catch { res.status(401).json({ message: 'Invalid or expired token' }); }
};
exports.optionalAuth = async (req, _res, next) => {
  try { const h = req.headers.authorization || ''; if (h.startsWith('Bearer ')) { const { id } = jwt.verify(h.slice(7), process.env.JWT_SECRET); req.user = await User.findById(id); } } catch {}
  next();
};
exports.allow = (...roles) => (req, res, next) => roles.includes(req.user?.role) ? next() : res.status(403).json({ message: 'Access denied' });
