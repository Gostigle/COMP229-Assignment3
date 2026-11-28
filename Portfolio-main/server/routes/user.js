const express = require('express');
const userCtrl = require('../controllers/user');
const auth = require('../helpers/auth');

const router = express.Router();

router.param('userId', userCtrl.userByID);

router.route('/')
    .get(auth.requireSignin, auth.isAdmin, userCtrl.list)
    .post(userCtrl.create)
    .delete(auth.requireSignin, auth.isAdmin, userCtrl.removeAll);

router.route('/:userId')
    .get(auth.requireSignin, auth.hasAuthorization, userCtrl.read)
    .put(auth.requireSignin, auth.isAdmin, userCtrl.update)
    .delete(auth.requireSignin, auth.isAdmin, userCtrl.remove);

module.exports = router;