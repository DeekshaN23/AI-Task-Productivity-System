const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/aiController');
router.use(auth);
router.post('/description', c.description);
router.post('/breakdown', c.breakdown);
module.exports = router;
