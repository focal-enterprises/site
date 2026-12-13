/**
 * ISMB (Indian Standard Medium Weight Beams), IS 808:1989 values.
 * Dimensions in mm, weight in kg/m. h = depth, b = flange width, tf = flange
 * thickness, tw = web thickness.
 *
 * Sources (cross-checked row by row):
 *  1. https://teshigroup.com/downloads/teshi-is-808-ismb-beam-sizes-weights.pdf (IS 808:1989 table)
 *  2. https://www.slideshare.net/slideshow/24318702-is8081989steeltable/8757809 (IS 808:1989, Table 2.1)
 *  Also checked against BIS's IS 808:2021 text: https://services.bis.gov.in/tmp/1734063706.pdf
 *
 * Disagreements:
 *  - ISMB 200: the standard gives 24.2 kg/m. Some mill sheets and older
 *    handbooks (SP 6) quote 25.4 kg/m for the same 200 x 100 x 5.7 section.
 *    We use the standard, 24.2.
 *  - 1989 vs 2021 (2021 in brackets): 300 = 46.0 (46.02), 400 = 61.5 (61.55),
 *    550 = 104 (103.64), 600 = 123 (121.00); 600 tf 20.3 in both.
 *    We use IS 808:1989.
 *  - Several web aggregator pages (steelcalculator, infralens) print other
 *    figures (for example ISMB 100 at 75 mm wide, 11.5 kg/m); they disagree
 *    with each other and with the standard, so they are not used.
 */
export interface Ismb {
  size: number; // the designation number: ISMB 200 -> 200
  h: number;
  b: number;
  tf: number;
  tw: number;
  weight: number;
}

export const ismb: readonly Ismb[] = [
  { size: 100, h: 100, b: 50, tf: 7.0, tw: 4.7, weight: 8.9 },
  { size: 125, h: 125, b: 70, tf: 8.0, tw: 5.0, weight: 13.3 },
  { size: 150, h: 150, b: 75, tf: 8.0, tw: 5.0, weight: 15.0 },
  { size: 175, h: 175, b: 85, tf: 9.0, tw: 5.8, weight: 19.6 },
  { size: 200, h: 200, b: 100, tf: 10.0, tw: 5.7, weight: 24.2 },
  { size: 225, h: 225, b: 110, tf: 11.8, tw: 6.5, weight: 31.1 },
  { size: 250, h: 250, b: 125, tf: 12.5, tw: 6.9, weight: 37.3 },
  { size: 300, h: 300, b: 140, tf: 13.1, tw: 7.7, weight: 46.0 },
  { size: 350, h: 350, b: 140, tf: 14.2, tw: 8.1, weight: 52.4 },
  { size: 400, h: 400, b: 140, tf: 16.0, tw: 8.9, weight: 61.5 },
  { size: 450, h: 450, b: 150, tf: 17.4, tw: 9.4, weight: 72.4 },
  { size: 500, h: 500, b: 180, tf: 17.2, tw: 10.2, weight: 86.9 },
  { size: 550, h: 550, b: 190, tf: 19.3, tw: 11.2, weight: 104 },
  { size: 600, h: 600, b: 210, tf: 20.3, tw: 12.0, weight: 123 },
];

export const DEFAULT_ISMB = 200;
