// Server-side market lookup for the /api functions. Each market's AI prompt
// fragments live in markets/<id>/ai.js (kept apart from the client bundle).
// Client requests pass `market` (a folder name under /markets) in the body.
import { readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const DEFAULT_MARKET_ID = 'berlin';
const MARKETS_DIR = fileURLToPath(new URL('../markets/', import.meta.url));

// Only folder names that really exist are ever imported, so a request can't
// steer the dynamic import anywhere else.
const KNOWN = new Set(
  readdirSync(MARKETS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(`${MARKETS_DIR}${d.name}/ai.js`))
    .map((d) => d.name)
);

const cache = new Map();

export async function getMarket(market) {
  const id = KNOWN.has(market) ? market : DEFAULT_MARKET_ID;
  if (!cache.has(id)) {
    const mod = await import(`../markets/${id}/ai.js`);
    cache.set(id, { id, ...mod.default });
  }
  return cache.get(id);
}
