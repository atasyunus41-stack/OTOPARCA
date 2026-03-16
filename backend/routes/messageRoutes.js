const router = require('express').Router();
const c = require('../controllers/messageController');
const ah = require('../middleware/asyncHandler');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', ah(c.listConversations));
router.get('/:userId', ah(c.history));
router.post('/:userId', ah(c.send));

module.exports = router;
