// Registry of every market. Each folder under /markets with an index.js is a
// market; its folder name is its id. Adding a market = adding a folder (see
// markets/README.md). Which market is *active* is decided in config/market.js.
const modules = import.meta.glob('../markets/*/index.js', { eager: true });

export const DEFAULT_MARKET_ID = 'berlin';

export const MARKETS = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => {
    const id = path.split('/').at(-2);
    const market = mod.default;
    if (!/^[a-z0-9-]+$/.test(id)) {
      throw new Error(`markets/${id}: folder names must be lowercase letters, digits or dashes (it becomes the URL path).`);
    }
    if (market.id !== id) {
      throw new Error(`markets/${id}/config.js has id "${market.id}" — it must match its folder name "${id}".`);
    }
    return [id, market];
  })
);

if (!MARKETS[DEFAULT_MARKET_ID]) {
  throw new Error(`Default market "${DEFAULT_MARKET_ID}" has no folder under /markets.`);
}
