/**
 * Express application composition.
 *
 * This file only configures shared HTTP middleware and mounts focused route
 * modules. Business and infrastructure behavior is implemented in service,
 * controller, DAO, and mail modules.
 */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const pinoHttp = require('pino-http');
const { config } = require('./config');
const { logger } = require('./logger');
const { errorHandler } = require('./middleware/errorHandler');

const healthRoutes = require('./routes/healthRoutes');
const contactRoutes = require('./routes/contactRoutes');
const consultationRoutes = require('./routes/consultationRoutes');
const careerRoutes = require('./routes/careerRoutes');

const app = express();

app.set('trust proxy', config.trustProxy);
app.disable('x-powered-by');

// Security and request parsing middleware.
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(pinoHttp({ logger }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '1mb' }));

// Restrict browser origins in production; explicit local Angular origin for development.
const corsOptions = {
  origin(origin, callback) {
    if (!origin || config.corsOrigins.includes('*') || config.corsOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Origin not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

// Route modules.
app.use(healthRoutes);
app.use(contactRoutes);
app.use(consultationRoutes);
app.use(careerRoutes);

// Centralized final error handler.
app.use(errorHandler);

module.exports = app;
