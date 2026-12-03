const { Router } = require('express');
const {
  joinMemberGet,
  joinMemberPost,
  joinAdminGet,
  joinAdminPost,
} = require('../controllers/join');

const router = Router();

function requireLogin(req, res, next) {
  if (!req.isAuthenticated()) {
    return res.redirect('/login');
  }

  next();
}

function requireMember(req, res, next) {
  if (!req.user.isMember) {
    return res.redirect('/join/member');
  }

  next();
}

router.use(requireLogin);
router.route('/member').get(joinMemberGet).post(joinMemberPost);
router.route('/admin').all(requireMember).get(joinAdminGet).post(joinAdminPost);

module.exports = router;
