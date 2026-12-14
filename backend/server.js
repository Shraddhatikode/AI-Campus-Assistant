require('dotenv').config();
const express = require('express'), cors = require('cors'), helmet = require('helmet'), path = require('path'), fs = require('fs');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/error');
if (!process.env.JWT_SECRET) { console.error('JWT_SECRET is required (see .env.example)'); process.exit(1); }
const app = express();
fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '100kb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.get('/api/health', (_q, r) => r.json({ status: 'ok' }));
app.use('/api', require('./routes'));
app.use(notFound); app.use(errorHandler);
module.exports = app;
if (require.main === module) {
  const port = process.env.PORT || 5000;
  connectDB().then(() => app.listen(port, () => console.log(`API on :${port}`))).catch((e) => { console.error('DB connection failed:', e.message); process.exit(1); });
}
