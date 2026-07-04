/**
 * User Controller.
 * Handles incoming HTTP requests for user resources.
 * We query Prisma directly here to avoid the boilerplate of a separate models layer,
 * keeping the architecture simple and highly readable.
 */

import { Request, Response } from 'express';
import prisma from '../config/db';

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { email, name } = req.body;
    const user = await prisma.user.create({
      data: { email, name }
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user' });
  }
};
