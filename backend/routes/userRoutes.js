const router = require('express').Router();
const c = require('../controllers/userController');
const ah = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');

router.get('/me', protect, ah(c.me));
router.patch('/me', protect, ah(c.updateMe));
router.get('/me/listings', protect, ah(c.myListings));
router.get('/me/favorites', protect, ah(c.myFavorites));
router.get('/me/messages', protect, ah(c.myMessages));
router.get('/seller/:id', ah(c.publicSeller));

module.exports = router;
