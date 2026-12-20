import { supabase } from './supabase';
import market from '../config/market';

export const SYNC_FIELDS = [
  'jobs',
  'companies',
  'profile',
  'streak',
  'achievements',
  'dark_mode',
  'cv_name',
  // cv_text and market_value are localStorage-only:
  // cv_text is high-sensitivity PII (full CV); market_value is regeneratable.
];

// Until sql/2026-market-scoping.sql has run, scout_user_data has no `market`
// column and its primary key is just (id). Every existing row is Berlin data,
// so the Berlin build falls back to the legacy id-only queries when it sees
// that schema; this keeps sync working whichever of merge/migration lands
// first. Other markets never fall back, so they can't touch Berlin's rows.
// 42703 = undefined column, 42P10 = no unique constraint matching ON CONFLICT,
// PGRST204 = column missing from PostgREST's schema cache.
const LEGACY_SCHEMA_CODES = new Set(['42703', '42P10', 'PGRST204']);

function canUseLegacySchema(error) {
  return market.id === 'berlin' && error && LEGACY_SCHEMA_CODES.has(error.code);
}

/**
 * Push full state snapshot to Supabase (upsert).
 * Scoped by (id, market) so the Berlin and US deployments never mix data
 * for a shared account.
 * @param {string} userId
 * @param {object} data - keys matching SYNC_FIELDS
 */
export async function pushToSupabase(userId, data) {
  const updated_at = new Date().toISOString();
  let { error } = await supabase
    .from('scout_user_data')
    .upsert(
      { id: userId, market: market.id, ...data, updated_at },
      { onConflict: 'id,market' }
    );
  if (canUseLegacySchema(error)) {
    ({ error } = await supabase
      .from('scout_user_data')
      .upsert({ id: userId, ...data, updated_at }, { onConflict: 'id' }));
  }
  if (error) throw error;
}

/**
 * Pull state from Supabase for the given user, scoped to this deployment's market.
 * Returns the data object or null if no row exists.
 * @param {string} userId
 */
export async function pullFromSupabase(userId) {
  const columns = 'jobs, companies, profile, streak, achievements, dark_mode, cv_name';
  let { data, error } = await supabase
    .from('scout_user_data')
    .select(columns)
    .eq('id', userId)
    .eq('market', market.id)
    .maybeSingle();
  if (canUseLegacySchema(error)) {
    ({ data, error } = await supabase
      .from('scout_user_data')
      .select(columns)
      .eq('id', userId)
      .maybeSingle());
  }
  if (error) throw error;
  return data;
}
