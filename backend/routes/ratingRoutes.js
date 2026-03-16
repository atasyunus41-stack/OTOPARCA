const router = require('express').Router();
const c = require('../controllers/ratingController');
const ah = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');

router.post('/', protect, ah(c.create));

module.exports = router;
