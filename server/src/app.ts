/**
 * SkillSprint - Main Express Application Server Setup
 * Purpose: Express app declaration, CORS configuration, JSON parsing, API routing, and error handling.
 * Author: SkillSprint Engineering
 */

import express from 'express';
import cors from 'cors';
import forgeRoutes from './routes/forge.routes';

const app = express();
const allowedOrigins = ['https://app.skillsprint.com', 'https://admin.skillsprint.com'];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser or same-origin requests with no Origin header
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('CORS policy: origin not allowed'));
    },
  })
);
app.use(express.json());

// API Routes
app.use('/api/v1/forge', forgeRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'SkillSprint Operating System API', timestamp: new Date() });
});

export default app;
