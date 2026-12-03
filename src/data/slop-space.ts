export interface SpaceFind {
  slug: string;
  title: string;
  objectId: string;
  distance: string;
  confidence: 1 | 2 | 3 | 4 | 5;
  confidenceLabel: string;
  summary: string;
  date: string;
}

export const SPACE_FINDS: SpaceFind[] = [
  {
    slug: 'nearby-cold-world',
    title: 'A failed star 85 light-years away, hiding next to a brighter neighbor',
    objectId: 'CWISE J021322.97+383204.1',
    distance: '~85 ly',
    confidence: 5,
    confidenceLabel: 'Confirmed on two telescopes',
    summary:
      'A cold brown dwarf — too small to ignite like a sun, about as hot as a pizza oven — drifting through our corner of the Milky Way. Space telescopes blurred it into a brighter star next door until sharper ground photos caught it moving.',
    date: 'December 3, 2026',
  },
  {
    slug: 'jwst-photobomb-failed-star',
    title: 'A nearby failed star that photobombed a James Webb deep-galaxy search',
    objectId: 'COSMOS2025 665004',
    distance: '~2,740 ly',
    confidence: 5,
    confidenceLabel: 'Confirmed by spectrum and motion',
    summary:
      'Astronomers pointed the James Webb Space Telescope at what looked like a galaxy from the dawn of the universe. Its spectrum and motion across the sky reveal a cold brown dwarf floating 1,800 light-years above the Milky Way’s disk instead.',
    date: 'December 3, 2026',
  },
  {
    slug: 'the-star-that-vanished-in-dust',
    title: 'A steady star that suddenly went 22× dimmer behind a cloud of dust',
    objectId: 'Gaia DR4 6847340813826419200',
    distance: '~11,000–14,000 ly',
    confidence: 4,
    confidenceLabel: 'Confirmed across six telescopes · cause still open',
    summary:
      'After eight rock-steady years, this distant star dropped to less than 5% of its brightness in 2019 while glowing brighter in infrared — the signature of a giant dust cloud absorbing and re-radiating its light. Six years later, it is still only halfway back.',
    date: 'December 3, 2026',
  },
  {
    slug: 'the-star-escaping-the-milky-way',
    title: 'A runaway star flying fast enough to escape the Milky Way',
    objectId: 'DESI 2305843022006328308',
    distance: '~20,000 ly',
    confidence: 4,
    confidenceLabel: 'Strong candidate · needs a second measurement',
    summary:
      'Clocked at roughly 1.6 million miles per hour (~710 km/s) — faster than the galaxy’s gravity can hold — this star looks bound for intergalactic space. Years of steady brightness rule out the usual close-companion illusion.',
    date: 'December 3, 2026',
  },
  {
    slug: 'gaia-dr4-dark-ghost',
    title: 'A Sun-like star orbiting an invisible, ultra-heavy dead star',
    objectId: 'Gaia DR4 5805568321200905728 (J1636−7338)',
    distance: '~3,700 ly',
    confidence: 4,
    confidenceLabel: 'Strong candidate · neutron star or dead-star pair',
    summary:
      'A normal star is being swung around every 3.4 years by an unseen partner nearly twice as massive as the Sun. It gives off no visible or ultraviolet glow, leaving a neutron star or a pair of burnt-out white dwarfs as the top suspects.',
    date: 'December 3, 2026',
  },
  {
    slug: 'the-star-wrapped-in-a-145k-ring',
    title: 'A small orange star wrapped in a massive, freezing ring of dust',
    objectId: 'Gaia DR4 4404112795931977984 (IRAS F15452−0120)',
    distance: '~336 ly',
    confidence: 3,
    confidenceLabel: 'Real infrared glow · needs one sharp photo',
    summary:
      'About 12% of this star’s total energy is being soaked up and re-emitted as cold infrared heat at −128 °C — rivaling the dustiest planetary debris rings ever found, pending one sharp infrared photo to rule out a background galaxy.',
    date: 'December 3, 2026',
  },
];
