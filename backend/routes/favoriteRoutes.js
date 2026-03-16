const router = require('express').Router();
const c = require('../controllers/favoriteController');
const ah = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');

router.post('/:listingId', protect, ah(c.add));
router.delete('/:listingId', protect, ah(c.remove));

module.exports = router;
