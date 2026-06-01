const router = require('express').Router();
const ctrl = require('../controllers/aiController');
router.post('/ask', ctrl.askAI);
module.exports = router;
