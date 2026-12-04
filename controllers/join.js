const queries = require('../db/queries');

const memberForm = {
  role: 'member',
  title: 'Join the club',
  codeEnv: 'MEMBER_CODE',
};
const adminForm = {
  role: 'admin',
  title: 'Become an admin',
  codeEnv: 'ADMIN_CODE',
};

function getJoinForm({ role, title, codeEnv }) {
  return { role, title, code: process.env[codeEnv] || role, error: null };
}

async function joinWithCode(req, res, { form, updateUser }) {
  if (req.body?.code !== form.code) {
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
  return res.render('join', getJoinForm(memberForm));
}

function joinMemberPost(req, res) {
  if (req.user.isMember) {
    return res.redirect('/');
  }

  return joinWithCode(req, res, {
    form: getJoinForm(memberForm),
    updateUser: queries.updateUserAsMember,
  });
}

function joinAdminGet(req, res) {
  return res.render('join', getJoinForm(adminForm));
}

function joinAdminPost(req, res) {
  if (req.user.isAdmin) {
    return res.redirect('/');
  }

  return joinWithCode(req, res, {
    form: getJoinForm(adminForm),
    updateUser: queries.updateUserAsAdmin,
  });
}

module.exports = { joinMemberGet, joinMemberPost, joinAdminGet, joinAdminPost };
