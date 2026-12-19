import { describe, expect, it } from 'vitest';
import { weddingAssetUrl } from './wedding-assets';
import opening from '@/assets/jasmine-green-opening.asset.json';
import video from '@/assets/jasmine-green-loop.asset.json';
import music from '@/assets/wedding-music.asset.json';
import card from '@/assets/natural-jasmine-card.asset.json';
import venue from '@/assets/poruwa-garden.asset.json';

describe('Portable wedding media', () => {
  it.each([opening, video, music, card, venue])('resolves $original_filename outside Lovable', asset => {
    expect(weddingAssetUrl(asset)).toBe(`https://isuruekmi.lovable.app${asset.url}`);
  });
  it('supports downloaded media served locally', () => {
    expect(weddingAssetUrl(video, '/media/')).toBe(`/media${video.url}`);
  });
  it('preserves replacement files and external links', () => {
    expect(weddingAssetUrl({ url: '/my-video.mp4' })).toBe('/my-video.mp4');
    expect(weddingAssetUrl({ url: 'https://example.com/video.mp4' })).toBe('https://example.com/video.mp4');
  });
});