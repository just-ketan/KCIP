'use strict';

/** Returns an ISO-8601 timestamp suitable for API responses and logs. */
const nowIso = () => new Date().toISOString();

module.exports = { nowIso };
