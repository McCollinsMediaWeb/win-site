import win from '@/content/seed/win.json';

export const SEEDS = { 'win': win };
export const BRANDS = Object.keys(SEEDS);
export const MAIN = 'win';

export function isBrand(b) {
  return Object.prototype.hasOwnProperty.call(SEEDS, b);
}
