import berlin from './markets/berlin';
import us from './markets/us';

// One deployment serves every market. The market comes from the first URL
// path segment ("/us" → US); anything else, including "/", is Berlin.
// Switching market is a full page load (see MARKET_LIST / marketPath), so
// every module can keep reading this as a plain constant.
export const DEFAULT_MARKET_ID = 'berlin';

const MARKETS = { berlin, us };

// Order shown in the market switcher.
export const MARKET_LIST = [berlin, us];

export function marketPath(id) {
  return id === DEFAULT_MARKET_ID ? '/' : `/${id}`;
}

function resolveMarketId() {
  if (typeof window === 'undefined') return DEFAULT_MARKET_ID;
  const first = window.location.pathname.split('/')[1]?.toLowerCase() || '';
  return MARKETS[first] && first !== DEFAULT_MARKET_ID ? first : DEFAULT_MARKET_ID;
}

const market = MARKETS[resolveMarketId()];

// All markets share one origin and therefore one localStorage. Per-market
// data (jobs, companies, profile, …) gets a market suffix so Berlin and US
// never overwrite each other. Berlin keeps the original, unsuffixed keys so
// existing users' data is picked up unchanged.
export function marketKey(key) {
  return market.id === DEFAULT_MARKET_ID ? key : `${key}@${market.id}`;
}

export default market;
