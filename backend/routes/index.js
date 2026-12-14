const router = require('express').Router();
const multer = require('multer'), path = require('path'), crypto = require('crypto');
const { protect, optionalAuth, allow } = require('../middleware/auth');
const auth = require('../controllers/authController'), pub = require('../controllers/publicController'), stu = require('../controllers/studentController'), adm = require('../controllers/adminController'), chat = require('../controllers/chatController');
const rateLimit = require('express-rate-limit');
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, message: { message: 'Too many attempts, try later' } });

router.post('/auth/register', authLimiter, auth.register);
router.post('/auth/login', authLimiter, auth.login);
router.post('/auth/admin-login', authLimiter, auth.adminLogin);
router.get('/auth/me', protect, auth.me);

for (const k of ['announcements', 'events', 'placements', 'courses', 'faculty', 'departments']) router.get(`/${k}`, pub[k]);
router.post('/contact', pub.contact);
router.post('/chat', optionalAuth, chat.chat);
router.get('/chat/history', protect, chat.history);

const s = router.use('/student', protect, allow('student'));
router.get('/student/dashboard', stu.dashboard); router.get('/student/profile', stu.profile); router.put('/student/profile', stu.updateProfile);
router.get('/student/courses', stu.courses); router.get('/student/results', stu.results); router.get('/student/attendance', stu.attendance);
router.get('/student/timetable', stu.timetable); router.get('/student/assignments', stu.assignments);

const upload = multer({
  storage: multer.diskStorage({ destination: path.join(__dirname, '..', 'uploads'), filename: (_r, f, cb) => cb(null, crypto.randomBytes(12).toString('hex') + path.extname(f.originalname).toLowerCase()) }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_r, f, cb) => (['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg'].includes(path.extname(f.originalname).toLowerCase()) ? cb(null, true) : cb(Object.assign(new Error('Unsupported file type'), { status: 400 }))),
});
router.use('/admin', protect, allow('admin'));
router.get('/admin/stats', adm.stats);
router.get('/admin/documents', adm.listDocs); router.post('/admin/documents', upload.single('file'), adm.uploadDoc); router.delete('/admin/documents/:id', adm.deleteDoc);
router.get('/admin/:resource', adm.list); router.post('/admin/:resource', adm.create); router.put('/admin/:resource/:id', adm.update); router.delete('/admin/:resource/:id', adm.remove);
module.exports = router;
