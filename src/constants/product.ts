/**
 * The public product as visitors see it. To rename it, change "name" in
 * product.json (it is also the browser tab's title, via app.config.js).
 */
import product from './product.json';

// ===========================================================================
// Settings
// ===========================================================================

/** The public name. */
export const PRODUCT_NAME: string = product.name;
/** The one-sentence description on the landing page. */
export const PRODUCT_SENTENCE =
  'Upload a class set of handwritten writing and get every mistake marked, ready to copy onto the paper or share.';
/**
 * The landing page video (30 to 60 seconds): a link to an .mp4 file, or a
 * YouTube/Vimeo "embed" link. Empty = no video shown yet.
 */
export const LANDING_VIDEO_URL = '';
/**
 * Days saved data (and the names in it) are kept. The nightly clean-up in the
 * database uses the same number: supabase/updates/2026-11-25-retention.sql.
 */
export const RETENTION_DAYS = 30;

// ===========================================================================
