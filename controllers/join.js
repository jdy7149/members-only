const queries = require('../db/queries');

const memberForm = { role: 'member', title: 'Join the club' };
const adminForm = { role: 'admin', title: 'Become an admin' };

async function joinWithCode(req, res, { form, code, updateUser }) {
  if (!code) {
    return res.status(503).render('join', {
      ...form,
      error: 'Joining is currently unavailable.',
    });
  }

  if (req.body?.code !== code) {
    return res
      .status(400)
      .render('join', { ...form, error: 'Incorrect code.' });
  }

  const user = await updateUser(req.user.id);

  if (!user) {
    return res.status(409).render('join', {
      ...form,
      error: 'Your account could not be updated.',
    });
  }

  return res.redirect('/');
}

function joinMemberGet(req, res) {
  return res.render('join', { ...memberForm, error: null });
}

function joinMemberPost(req, res) {
  if (req.user.isMember) {
    return res.redirect('/');
  }

  return joinWithCode(req, res, {
    form: memberForm,
    code: process.env.MEMBER_CODE,
    updateUser: queries.updateUserAsMember,
  });
}

function joinAdminGet(req, res) {
  return res.render('join', { ...adminForm, error: null });
}

function joinAdminPost(req, res) {
  if (req.user.isAdmin) {
    return res.redirect('/');
  }

  return joinWithCode(req, res, {
    form: adminForm,
    code: process.env.ADMIN_CODE,
    updateUser: queries.updateUserAsAdmin,
  });
}

module.exports = { joinMemberGet, joinMemberPost, joinAdminGet, joinAdminPost };
