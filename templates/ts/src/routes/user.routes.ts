/**
 * User Routes.
 * Maps HTTP verbs and endpoints to the corresponding controller functions.
 */

import { Router } from 'express';
import { getUsers, createUser } from '../controllers/user.controller';

const router = Router();

// Maps GET and POST requests for /users to the controller logic
router.get('/', getUsers);
router.post('/', createUser);

export default router;
