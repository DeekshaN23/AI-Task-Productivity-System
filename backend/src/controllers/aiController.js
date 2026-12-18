const ai = require('../services/mockAiService');
exports.description = (req, res, next) => {
  try { res.json({ description: ai.generateDescription(req.body.title, req.body.category), provider: 'mock' }); }
  catch (e) { e.status = 400; next(e); }
};
exports.breakdown = (req, res, next) => {
  try { res.json({ steps: ai.breakdown(req.body.title), provider: 'mock' }); }
  catch (e) { e.status = 400; next(e); }
};
