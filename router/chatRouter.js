const express = require("express");
const router = express.Router();
const { searchUser, addContact, getContacts } = require('../controllers/chatcontroller');

router.get('/users/:username', searchUser);
router.post('/contacts', addContact);
router.get('/contacts/:currentUser', getContacts);

module.exports = router;