/**
 * User Routes.
 * Maps HTTP verbs and endpoints to the corresponding controller functions.
 */

const express = require('express');
const { getUsers, createUser } = require('../controllers/user.controller');

const router = express.Router();

// Maps GET and POST requests for /users to the controller logic
router.get('/', getUsers);
router.post('/', createUser);

module.exports = router;
