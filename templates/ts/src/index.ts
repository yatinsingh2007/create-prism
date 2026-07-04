/**
 * Main application entry point.
 * We mount routes here instead of scattering them to keep a clear overview of the API.
 */

import express, { Express } from 'express';
import userRoutes from './routes/user.routes';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON payloads so we can access req.body in controllers
app.use(express.json());

// Mount the user resource routes
app.use('/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
