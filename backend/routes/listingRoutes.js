const router = require('express').Router();
const c = require('../controllers/listingController');
const ah = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');
const { upload, compressImages } = require('../utils/upload');
const cache = require('../middleware/cache');

router.get('/', cache(60), ah(c.list));
router.get('/:id', ah(c.detail));
router.post('/', protect, upload.array('images', 10), compressImages, ah(c.create));
router.patch('/:id', protect, ah(c.update));
router.delete('/:id', protect, ah(c.remove));

module.exports = router;
