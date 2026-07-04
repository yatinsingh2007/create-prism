/**
 * User Controller.
 * Handles incoming HTTP requests for user resources.
 * We query Prisma directly here to avoid the boilerplate of a separate models layer,
 * keeping the architecture simple and highly readable.
 */

const prisma = require('../config/db');

async function getUsers(req, res) {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
}

async function createUser(req, res) {
  try {
    const { email, name } = req.body;
    const user = await prisma.user.create({
      data: { email, name }
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user' });
  }
}

module.exports = {
  getUsers,
  createUser
};
