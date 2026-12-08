import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

/**
 * Honda / PQM brand theme.
 * Extends Astryx "neutral" (white & black base, warm grays, Figtree type)
 * and overrides the palette with Honda brand colors:
 *  - Merah (red)   -> primary accent
 *  - Putih (white) -> body in light mode / on-accent text
 *  - Hitam (black) -> body in dark mode / primary ink (from neutral)
 *  - Kuning (yellow) -> secondary accent (yellow washes + brand vars in CSS)
 *
 * Token values are [light, dark] tuples for automatic mode switching.
 */
export const hondaTheme = defineTheme({
  name: 'honda',
  extends: neutralTheme,
  tokens: {
    // Red = primary accent (buttons, selected nav, links)
    '--color-accent': ['#E01F26', '#F5484E'],
    '--color-on-accent': ['#FFFFFF', '#FFFFFF'],
    // White (light) / near-black (dark) page background
    '--color-background-body': ['#FFFFFF', '#121110'],
    // Brand color washes used by Card/Badge color variants
    '--color-background-red': ['#FCE9EA', '#39191B'],
    '--color-background-yellow': ['#FFF4D6', '#352A10'],
  },
});
