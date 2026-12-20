# Markets

Each folder here is one market (a city or country). The folder name is the
market's id and its URL path: `markets/us/` is served at `/us`. Berlin is the
default market and is served at `/`.

Nothing outside this folder lists the markets. The app (`src/markets.js`), the
market switcher and the `/api` functions (`api/_markets.js`) all find them by
looking at which folders exist.

```
markets/<id>/
  config.js      names, currency, locations, per-market wording   (browser)
  companies.js   starter pack of companies to import              (browser)
  relocation.js  "Moving to …" guide                              (browser)
  ai.js          salary data + prompt wording for the AI features (server only)
  index.js       bundles the three browser files; copy it unchanged
```

## Add a city

1. **Copy a folder.** Copy the market closest to the new one, e.g.
   `cp -r markets/berlin markets/london`. The folder name must be lowercase
   letters, digits or dashes; it becomes the URL (`/london`).
2. **`config.js`**: set `id` to the folder name (the build fails if they
   differ), then `brandName`, `pageTitle`, `pwaDescription`, `cityLabel`
   (fills `{city}` in the UI text), `currencySymbol` / `currencyCode`,
   `defaultLocation`, `preferredLocationsPlaceholder`, `levelBossName`.
   Clear out `copy` and only add an entry when a shared sentence reads wrong
   with the city dropped in (see `markets/us/config.js` for examples). Keys are
   the ones in `src/lib/i18n.js`.
3. **`companies.js`**: replace the list. Keep each `id` unique and prefixed
   `c-`. Leave `atsType` / `atsSlug` empty if you don't know the company's
   careers board.
4. **`relocation.js`**: rewrite the topics for this place. A topic without a
   `de` block falls back to English. Keep `sources` links on every topic.
5. **`ai.js`**: rewrite `salaryContext` with local salary data (say in the
   comment how verified it is) and the six short prompt fields.
6. **Check it:** `npm run dev`, open `http://localhost:5173/<id>`, and look at
   the dashboard, Companies (import the starter pack), Relocation and Profile
   (market value estimate).

That's it: no database change, no route, no registry to edit. Users' data
for the new market is kept apart automatically (synced rows carry the
market id; browser storage keys get an `@<id>` suffix).

### Only if needed

- **New careers-board provider.** If a company list uses an ATS host not yet
  in `connect-src` of the Content-Security-Policy in `vercel.json`, add it
  there, or live job fetching for those companies will be blocked.
- **Changing the default market.** It's `DEFAULT_MARKET_ID` in both
  `src/markets.js` and `api/_markets.js`. The default keeps the old,
  unsuffixed browser storage keys, so changing it would hide existing users'
  data; don't do this lightly.
