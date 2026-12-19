/** Portable URLs: source exports do not include Lovable's asset proxy. */
export function weddingAssetUrl(
  asset: { url: string },
  base = import.meta.env['VITE_WEDDING_ASSET_BASE_URL'] || 'https://isuruekmi.lovable.app',
): string {
  if (!asset.url.startsWith('/__l5e/assets-v1/')) return asset.url;
  return `${base.replace(/\/+$/, '')}${asset.url}`;
}