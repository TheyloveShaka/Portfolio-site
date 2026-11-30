export type ProjectSlice =
  | { kind: 'page'; src: string; width: number; height: number; label: string }
  | { kind: 'phones'; srcs: [string, string]; width: number; height: number; label: string }

export const projectSlices: Record<string, ProjectSlice[]> = {
  'kaga-systems': [
    { kind: 'page', src: '/projects/kaga-systems/s01.webp', width: 1000, height: 653, label: 'Hero' },
    { kind: 'page', src: '/projects/kaga-systems/s02.webp', width: 1000, height: 588, label: 'What we build' },
    { kind: 'page', src: '/projects/kaga-systems/s03.webp', width: 1000, height: 797, label: 'How it brings you money' },
    { kind: 'page', src: '/projects/kaga-systems/s04.webp', width: 1000, height: 528, label: 'Free audit' },
    { kind: 'page', src: '/projects/kaga-systems/s05.webp', width: 1000, height: 736, label: 'Ready-made designs' },
    { kind: 'page', src: '/projects/kaga-systems/s06.webp', width: 1000, height: 1144, label: 'Work' },
    { kind: 'page', src: '/projects/kaga-systems/s07.webp', width: 1000, height: 901, label: 'How a project runs' },
    { kind: 'page', src: '/projects/kaga-systems/s08.webp', width: 1000, height: 1021, label: 'Starting prices' },
  ],
  'the-venue-menu': [
    { kind: 'page', src: '/projects/the-venue-menu/s01.webp', width: 1000, height: 600, label: 'Hero' },
    { kind: 'page', src: '/projects/the-venue-menu/s02.webp', width: 1000, height: 794, label: 'Highly rated venues' },
    { kind: 'page', src: '/projects/the-venue-menu/s03.webp', width: 1000, height: 755, label: 'The menu' },
    { kind: 'page', src: '/projects/the-venue-menu/s04.webp', width: 1000, height: 438, label: 'Chosen by Hellen Mugisha' },
    { kind: 'page', src: '/projects/the-venue-menu/s05.webp', width: 1000, height: 508, label: 'What comes next' },
  ],
  'etaxi': [
    { kind: 'page', src: '/projects/etaxi/s01.webp', width: 1000, height: 625, label: 'Hero' },
    { kind: 'page', src: '/projects/etaxi/s02.webp', width: 1000, height: 724, label: 'Stages 1 and 2' },
    { kind: 'page', src: '/projects/etaxi/s03.webp', width: 1000, height: 875, label: 'Stages 3 and 4' },
    { kind: 'page', src: '/projects/etaxi/s04.webp', width: 1000, height: 999, label: 'Stages 5 and 6' },
    { kind: 'page', src: '/projects/etaxi/s05.webp', width: 1000, height: 625, label: 'Sit back' },
  ],
  'irongrid': [
    { kind: 'page', src: '/projects/irongrid/s01.webp', width: 1000, height: 1474, label: 'The build, first half' },
    { kind: 'page', src: '/projects/irongrid/s02.webp', width: 1000, height: 1730, label: 'The build, second half' },
    { kind: 'page', src: '/projects/irongrid/s03.webp', width: 1000, height: 594, label: 'About' },
    { kind: 'page', src: '/projects/irongrid/s04.webp', width: 1000, height: 617, label: 'What Irongrid builds' },
    { kind: 'page', src: '/projects/irongrid/s05.webp', width: 1000, height: 974, label: 'Team and process' },
    { kind: 'page', src: '/projects/irongrid/s06.webp', width: 1000, height: 671, label: 'Time, quality and price' },
    { kind: 'page', src: '/projects/irongrid/s07.webp', width: 1000, height: 926, label: 'Founder and contact' },
  ],
  'cheers': [
    { kind: 'page', src: '/projects/cheers/s01.webp', width: 1000, height: 626, label: 'Hero' },
    { kind: 'page', src: '/projects/cheers/s02.webp', width: 1000, height: 517, label: 'The latest collection' },
    { kind: 'page', src: '/projects/cheers/s03.webp', width: 1000, height: 487, label: 'Custom orders' },
    { kind: 'page', src: '/projects/cheers/s04.webp', width: 1000, height: 808, label: 'Brands and corporate supply' },
    { kind: 'page', src: '/projects/cheers/s05.webp', width: 1000, height: 411, label: 'Shop by category' },
    { kind: 'page', src: '/projects/cheers/s06.webp', width: 1000, height: 683, label: 'Tastings and wholesale' },
    { kind: 'page', src: '/projects/cheers/s07.webp', width: 1000, height: 692, label: 'Talk to our team' },
  ],
  'uwa': [
    { kind: 'page', src: '/projects/uwa/s01.webp', width: 1000, height: 625, label: 'Hero' },
    { kind: 'page', src: '/projects/uwa/s02.webp', width: 1000, height: 550, label: 'National parks' },
    { kind: 'page', src: '/projects/uwa/s03.webp', width: 1000, height: 613, label: 'Wildlife reserves' },
    { kind: 'page', src: '/projects/uwa/s04.webp', width: 1000, height: 833, label: 'Conservation facts' },
    { kind: 'page', src: '/projects/uwa/s05.webp', width: 1000, height: 871, label: 'Featured experiences' },
    { kind: 'page', src: '/projects/uwa/s06.webp', width: 1000, height: 884, label: 'Conservation mandate' },
    { kind: 'page', src: '/projects/uwa/s07.webp', width: 1000, height: 764, label: 'Mandate, continued' },
  ],
  'my-land-vault': [
    { kind: 'page', src: '/projects/my-land-vault/s01.webp', width: 1000, height: 625, label: 'The vault door' },
    { kind: 'page', src: '/projects/my-land-vault/s02.webp', width: 1000, height: 900, label: 'Plots and plot detail' },
    { kind: 'phones', srcs: ['/projects/my-land-vault/s03a.webp', '/projects/my-land-vault/s03b.webp'], width: 480, height: 960, label: 'Door and plot detail on a phone' },
  ],
}
