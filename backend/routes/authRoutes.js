const router = require('express').Router();
const c = require('../controllers/authController');
const ah = require('../middleware/asyncHandler');

router.post('/register', ah(c.register));
router.post('/login', ah(c.login));
router.post('/refresh', ah(c.refresh));

module.exports = router;
