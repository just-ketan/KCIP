'use strict';

const { randomUUID } = require('crypto');

/** Generates a RFC 4122 UUID for request tracing and correlation. */
const generateUuid = () => randomUUID();

module.exports = { generateUuid };
