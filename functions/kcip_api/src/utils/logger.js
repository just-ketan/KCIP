'use strict';

const { nowIso } = require('./date');

const write = (level, event, context = {}) => {
    process.stdout.write(`${JSON.stringify({ timestamp: nowIso(), level, event, ...context })}\n`);
};

module.exports = Object.freeze({
    info: (event, context) => write('info', event, context),
    warn: (event, context) => write('warn', event, context),
    error: (event, context) => write('error', event, context)
});
