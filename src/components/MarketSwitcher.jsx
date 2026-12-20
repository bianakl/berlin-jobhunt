import React from 'react';
import market, { MARKET_LIST, marketPath } from '../config/market';

// Market badge next to the logo, doubling as the switcher. Changing it is a
// full page load to that market's path ("/" for Berlin, "/us" for US), since
// the active market is fixed for the lifetime of the page.
export default function MarketSwitcher() {
  return (
    <select
      aria-label="Market"
      data-testid="market-switcher"
      value={market.id}
      onChange={(e) => window.location.assign(marketPath(e.target.value))}
      className="text-[10px] font-medium px-1 py-0.5 rounded cursor-pointer outline-none"
      style={{ background: 'var(--accent-faint)', color: 'var(--accent)', border: '1px solid var(--accent-muted)' }}
    >
      {MARKET_LIST.map((m) => (
        <option key={m.id} value={m.id}>{m.cityLabel}</option>
      ))}
    </select>
  );
}
