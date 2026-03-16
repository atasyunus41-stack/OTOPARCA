const router = require('express').Router();
const c = require('../controllers/analyticsController');
const ah = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');

router.post('/track', protect, ah(c.track));

module.exports = router;
