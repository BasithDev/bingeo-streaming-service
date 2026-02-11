/**
 * Application Entry Point
 * Composition root - wire up dependencies and start server
 */

import 'dotenv/config';
import express from 'express';
import { config } from './config/env.js';
import { router } from './http/routes.js';

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api', router);

// Start server
app.listen(config.port, () => {
  console.log(`🚀 bingeo-streaming-service running on port ${config.port}`);
  console.log(`   Environment: ${config.nodeEnv}`);
});
