export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'facilities'
  | 'results'
  | 'notices'
  | 'contact';

export const PAGE_IDS: PageId[] = [
  'home',
  'about',
  'academics',
  'facilities',
  'results',
  'notices',
  'contact',
];

export const PAGE_TITLES: Record<PageId, string> = {
  home: 'The Beam Of Hope Sr. Sec. School | Punhana, Nuh (Haryana)',
  about: 'About Us | The Beam Of Hope Sr. Sec. School',
  academics: 'Academics (Classes 1–12) | The Beam Of Hope Sr. Sec. School',
  facilities: 'Campus Facilities | The Beam Of Hope Sr. Sec. School',
  results: 'Results & Achievements | The Beam Of Hope Sr. Sec. School',
  notices: 'Notice Board | The Beam Of Hope Sr. Sec. School',
  contact: 'Contact & Admission | The Beam Of Hope Sr. Sec. School',
};
