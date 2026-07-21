'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const config = require('./config');
const requestId = require('./middleware/request-id');
const requestLogger = require('./middleware/request-logger');
const responseWrapper = require('./middleware/response-wrapper');
const notFound = require('./middleware/not-found');
const errorHandler = require('./middleware/error-handler');
const registerRoutes = require('./routes');

const app = express();

app.disable('x-powered-by');
app.use(requestId);
app.use(requestLogger);
app.use(helmet());
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json({ limit: config.requestBodyLimit }));
app.use(express.urlencoded({ extended: false, limit: config.requestBodyLimit }));
app.use(responseWrapper);

registerRoutes(app);

// Root API descriptor
app.get("/", (req, res) => {
    res.success({
        service: "KCIP API",
        version: "1.0.0",
        status: "running",
        endpoints: {
            health: "/health",
            api: "/api/v1"
        }
    });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;
