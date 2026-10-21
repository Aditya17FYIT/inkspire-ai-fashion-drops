import { describe, expect, it } from 'vitest';
import { TOKEN_ADVANCE_PAISE, DEFAULT_THRESHOLD, artworkIsPrintable, compareDemand, safeDestination } from '@/lib/pilot-rules';
describe('pilot rules', () => {
  it('charges a 99 rupee token advance', () => expect(TOKEN_ADVANCE_PAISE).toBe(99 * 100));
  it('starts production at 20 paid preorders by default', () => expect(DEFAULT_THRESHOLD).toBe(20));
  it('ranks preorders ahead of votes and likes', () => expect(compareDemand({preorderCount: 1,votes: 0,likes: 0},{preorderCount: 0,votes: 1000,likes: 10000})).toBeLessThan(0));
  it('ranks votes ahead of likes on equal preorders', () => expect(compareDemand({preorderCount: 0,votes: 1,likes: 0},{preorderCount: 0,votes: 0,likes: 1000})).toBeLessThan(0));
  it('rejects images smaller than the print requirement', () => { expect(artworkIsPrintable(2399,3000)).toBe(false); expect(artworkIsPrintable(2400,2999)).toBe(false); expect(artworkIsPrintable(2400,3000)).toBe(true); });
  it('rejects external login destinations', () => { expect(safeDestination('//evil.example')).toBe('/gallery'); expect(safeDestination('/orders')).toBe('/orders'); });
});