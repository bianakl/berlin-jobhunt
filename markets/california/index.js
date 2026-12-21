// Everything the browser needs for this market. Picked up automatically by
// src/markets.js — no other file has to list this folder.
import config from './config.js';
import companies from './companies.js';
import relocation from './relocation.js';

export default { ...config, companies, relocation };
