const express = require('express');
const router = express.Router();

const contactController = require('../controllers/contact');
const auth = require('../helpers/auth');

router.get('/', auth.requireSignin,
    contactController.getAllContacts);

router.get('/:id', auth.requireSignin,
    contactController.getContactById);

router.post('/', auth.requireSignin, auth.isAdmin,
    contactController.addContact);

router.put('/:id', auth.requireSignin, auth.isAdmin,
    contactController.updateContact);

router.delete('/:id', auth.requireSignin, auth.isAdmin,
    contactController.deleteContact);

router.delete('/', auth.requireSignin, auth.isAdmin,
    contactController.deleteAllContacts);

module.exports = router;