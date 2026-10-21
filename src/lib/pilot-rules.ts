export const TOKEN_ADVANCE_PAISE = 9900;
export const DEFAULT_THRESHOLD = 20;
export const MIN_ARTWORK_WIDTH = 2400;
export const MIN_ARTWORK_HEIGHT = 3000;
export function artworkIsPrintable(width: number, height: number) {
  return width >= MIN_ARTWORK_WIDTH && height >= MIN_ARTWORK_HEIGHT;
}
export function compareDemand(a: {preorderCount: number; votes: number; likes: number}, b: {preorderCount: number; votes: number; likes: number}) {
  return b.preorderCount - a.preorderCount || b.votes - a.votes || b.likes - a.likes;
}
export function safeDestination(value: string | null) {
  return value?.startsWith('/') && !value.startsWith('//') && !value.includes('\\') ? value : '/gallery';
}