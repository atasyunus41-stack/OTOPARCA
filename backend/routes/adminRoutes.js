const router = require('express').Router();
const c = require('../controllers/adminController');
const ah = require('../middleware/asyncHandler');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));
router.get('/users', ah(c.users));
router.patch('/users/:id/ban', ah(c.banUser));
router.delete('/users/:id', ah(c.deleteUser));
router.patch('/listings/:id/approve', ah(c.approveListing));
router.patch('/listings/:id/reject', ah(c.rejectListing));
router.delete('/listings/:id', ah(c.deleteListing));
router.get('/reports', ah(c.reports));
router.get('/analytics', ah(c.analytics));

module.exports = router;
