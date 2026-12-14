const { CollegeKnowledgeBase, ChatHistory } = require('../models');
exports.chat = async (req, res, next) => {
  try {
    const message = (req.body.message || '').toString().trim();
    if (!message || message.length > 500) return res.status(400).json({ message: 'Message must be 1-500 characters' });
    const knowledge = await CollegeKnowledgeBase.find().select('title category content link -_id').lean();
    let data;
    try {
      const r = await fetch(`${process.env.AI_SERVICE_URL || 'http://localhost:8000'}/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message, knowledge }), signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error('AI service error'); data = await r.json();
    } catch { return res.status(503).json({ message: 'AI service unavailable' }); }
    if (req.user) await ChatHistory.findOneAndUpdate({ user: req.user._id }, { $push: { messages: { $each: [{ from: 'user', text: message }, { from: 'bot', text: data.reply }] } } }, { upsert: true });
    res.json({ reply: data.reply, links: data.links || [], mode: data.mode });
  } catch (e) { next(e); }
};
exports.history = async (req, res, next) => { try { const h = await ChatHistory.findOne({ user: req.user._id }); res.json(h?.messages || []); } catch (e) { next(e); } };
