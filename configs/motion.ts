// Timings and speeds of the moving parts of the home page. Times are in milliseconds.

// Carousels that turn by themselves (training posters, research and community cards, members).
export const CAROUSEL_DELAY_MS = {
  default: 4500,
  members: 3800,
  projects: 6000,
} as const;

// A carousel repeats its slides until it has at least this many, so that the ring can close with few items.
export const CAROUSEL_MIN_SLIDES = 8;

// How far the carousel viewport reaches past the text column, in pixels: the gap between two cards.
export const CAROUSEL_EDGE_OFFSET_PX = 16;

// The partner logo band: pixels per frame at about 60 frames a second, and the least number of logos in the row before it loops.
export const MARQUEE_SPEED = { default: 0.8, partners: 0.7 } as const;
export const MARQUEE_MIN_ITEMS = 14;

// The typed line of the hero.
export const TYPING_MS = {
  type: 70,
  erase: 35,
  hold: 1800,
  pause: 350,
} as const;
