export const SCHOOL_INFO = {
  name: 'The Beam Of Hope Sr. Sec. School',
  shortName: 'The Beam Of Hope',
  tagline: 'Sr. Sec. School, Punhana',
  udise: '06200107303',
  affiliation: 'HBSE - Haryana State Board',
  affiliationShort: 'HBSE Affiliated',
  established: 2017,
  session: '2026–27',
  address:
    '17K, Bassdalla / Village Mubarikpur, Block Punhana, District Nuh (Mewat), Haryana – 122508',
  primaryPhone: '+91 90502 20786',
  primaryPhoneRaw: '919050220786',
  secondaryPhone: '+91 70159 00729',
  secondaryPhoneRaw: '917015900729',
  timings: 'Monday – Saturday (8:00 AM – 2:00 PM)',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Punhana%2C+Nuh%2C+Haryana+122508',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Punhana,%20Nuh,%20Haryana%20122508&t=&z=13&ie=UTF8&iwloc=&output=embed',
  defaultWhatsAppMessage:
    'Hello The Beam Of Hope Sr. Sec. School, I would like to inquire about admissions for the 2026–27 session.',
} as const;

export const SCHOOL_IMAGES = {
  heroClassroom: '/src/assets/images/about_students_classroom_1798392434678.jpg',
  library: '/src/assets/images/facility_library_1798392436014.jpg',
  computerLab: '/src/assets/images/facility_computer_lab_1798392435533.jpg',
  prizeCeremony: '/src/assets/images/school_prize_ceremony_1798392435516.jpg',
} as const;

export const TRUST_STATS = [
  {
    value: 'Since 2017',
    label: 'Years of Trust',
    detail: 'Serving families across Punhana',
  },
  {
    value: 'Class 1 to 12',
    label: 'Complete Schooling',
    detail: 'Seamless academic progression',
  },
  {
    value: '100%',
    label: 'Dedicated Faculty',
    detail: 'Mentorship & personal attention',
  },
  {
    value: 'Smart',
    label: 'Digital Classrooms',
    detail: 'Interactive Digiboard learning',
  },
] as const;

export interface AcademicWing {
  id: string;
  wingNumber: string;
  title: string;
  classes: string;
  defaultClassValue: string;
  summary: string;
  focusAreas: string[];
  subjects: string[];
  assessmentNote: string;
  streams?: {
    name: string;
    subjects: string;
  }[];
}

export const ACADEMIC_WINGS: AcademicWing[] = [
  {
    id: 'primary',
    wingNumber: '01',
    title: 'Primary Wing',
    classes: 'Classes 1–5',
    defaultClassValue: 'Class 1',
    summary:
      'Strong foundation in language, mathematics, moral values, and joyful creative learning.',
    focusAreas: [
      'Phonics, reading fluency, and clear handwriting habits',
      'Hands-on foundational numeracy and everyday problem solving',
      'Activity-based learning, drawing, storytelling, and good manners',
    ],
    subjects: ['English', 'Hindi', 'Mathematics', 'EVS', 'General Knowledge', 'Art & Craft'],
    assessmentNote: 'Continuous worksheet evaluations and gentle periodic progress reviews shared with parents.',
  },
  {
    id: 'middle',
    wingNumber: '02',
    title: 'Middle Wing',
    classes: 'Classes 6–8',
    defaultClassValue: 'Class 6',
    summary:
      'Conceptual clarity across core subjects, structured computer basics, and personality development.',
    focusAreas: [
      'Strong conceptual transition in Science and Mathematics',
      'Practical computer lab sessions covering fundamentals and digital literacy',
      'Debates, GK quizzes, and stage confidence building',
    ],
    subjects: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Computer', 'Sanskrit / Urdu'],
    assessmentNote: 'Regular unit tests, project work, and half-yearly / annual examinations aligned with HBSE standards.',
  },
  {
    id: 'secondary',
    wingNumber: '03',
    title: 'Secondary Wing',
    classes: 'Classes 9–10',
    defaultClassValue: 'Class 9',
    summary:
      'Focused HBSE Board exam preparation with chapter-wise testing, doubt clearing, and disciplined study habits.',
    focusAreas: [
      'Complete syllabus mastery with previous-year HBSE board paper practice',
      'Pre-board examinations and individualized weakness tracking',
      'Dedicated doubt-clearing periods and parent-teacher review meetings',
    ],
    subjects: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Optional / IT'],
    assessmentNote: 'Weekly test series, mock board exams, and transparent performance updates for parents.',
  },
  {
    id: 'senior-secondary',
    wingNumber: '04',
    title: 'Senior Secondary',
    classes: 'Classes 11–12',
    defaultClassValue: 'Class 11',
    summary:
      'Dedicated academic streams for Arts, Commerce, and Science guided by experienced faculty and career mentorship.',
    focusAreas: [
      'Structured board preparation for HBSE Class 12 examinations',
      'Subject-specialist teachers across Science, Commerce, and Arts',
      'Higher education and career pathway counseling after Class 12',
    ],
    subjects: ['English Core', 'Hindi Core', 'Stream-Specific Core & Electives'],
    assessmentNote: 'Stream-wise unit assessments, practical exam readiness, and multiple full-syllabus pre-boards.',
    streams: [
      {
        name: 'Science',
        subjects: 'Physics, Chemistry, Mathematics / Biology',
      },
      {
        name: 'Commerce',
        subjects: 'Accountancy, Business Studies, Economics',
      },
      {
        name: 'Arts / Humanities',
        subjects: 'History, Political Science, Geography, Sociology',
      },
    ],
  },
];

export interface FacilityItem {
  id: string;
  icon: 'monitor' | 'cpu' | 'book' | 'droplets' | 'trophy' | 'shield';
  title: string;
  subtitle: string;
  description: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'smart-classrooms',
    icon: 'monitor',
    title: 'Smart Classrooms (Digiboard)',
    subtitle: 'Visual & interactive teaching',
    description:
      'Digital boards help teachers turn complex science, math, and social science concepts into clear visual lessons students remember longer.',
  },
  {
    id: 'computer-lab',
    icon: 'cpu',
    title: 'Modern Computer Lab',
    subtitle: 'Practical digital literacy',
    description:
      'Dedicated workstations give students guided hands-on practice in essential computer operations, typing, office tools, and foundational IT.',
  },
  {
    id: 'school-library',
    icon: 'book',
    title: 'Well-Stocked School Library',
    subtitle: 'Quiet reading & reference',
    description:
      'Textbooks, reference guides, GK handbooks, newspapers, and storybooks encourage independent reading habits across every age group.',
  },
  {
    id: 'safe-water-hygiene',
    icon: 'droplets',
    title: 'Safe Drinking Water & Hygiene',
    subtitle: 'Clean & well-maintained campus',
    description:
      'Purified drinking water stations, regularly sanitized classrooms, and clean washrooms support student health every school day.',
  },
  {
    id: 'co-curricular',
    icon: 'trophy',
    title: 'Co-Curricular & GK Competitions',
    subtitle: 'All-round student growth',
    description:
      'Regular GK quizzes, speech competitions, cultural programs, and prize ceremonies help students develop confidence beyond textbooks.',
  },
  {
    id: 'safe-coed',
    icon: 'shield',
    title: 'Safe Co-Ed Environment',
    subtitle: 'Respect, care & discipline',
    description:
      'A supportive, closely supervised campus where boys and girls learn together with dignity, mutual respect, and strong moral values.',
  },
];

export type NoticeCategory = 'All' | 'Admissions' | 'Exams' | 'Events';

export interface NoticeItem {
  id: string;
  category: Exclude<NoticeCategory, 'All'>;
  date: string;
  title: string;
  summary: string;
  details: string;
  isUrgent?: boolean;
}

export const NOTICES: NoticeItem[] = [
  {
    id: 'admissions-2026-27',
    category: 'Admissions',
    date: 'Session 2026–27',
    title: 'Admissions Open for Classes 1st to 12th',
    summary:
      'Registration forms are available at the school office and online via the inquiry form for Arts, Commerce, and Science streams.',
    details:
      'Parents seeking admission for Classes 1 to 12 (Session 2026–27) may visit the school campus between 8:00 AM and 2:00 PM (Monday to Saturday) with the student’s Birth Certificate, Aadhaar Card, Previous Class Report Card / SLC, and passport-size photographs.',
    isUrgent: true,
  },
  {
    id: 'annual-exams',
    category: 'Exams',
    date: 'Exam Cell',
    title: 'Annual Examination & Board Revision Schedule',
    summary:
      'Dedicated revision classes and pre-board tests for HBSE Classes 10th and 12th are conducted prior to final examinations.',
    details:
      'Students of Classes 9th to 12th must maintain regular attendance during revision weeks. Printed subject-wise date sheets and roll number instructions are distributed directly through class teachers.',
  },
  {
    id: 'ptm-schedule',
    category: 'Events',
    date: 'Parent Desk',
    title: 'Parent–Teacher Meeting (PTM) Schedule',
    summary:
      'Regular PTMs are held on the last Saturday of each month to discuss student attendance, test results, and personal progress.',
    details:
      'We warmly request at least one parent or guardian to attend every Parent–Teacher Meeting between 9:00 AM and 1:00 PM to review notebooks, unit test performance, and study guidance for the coming month.',
  },
  {
    id: 'gk-quiz-event',
    category: 'Events',
    date: 'Activities',
    title: 'Annual GK Competition & Prize Distribution',
    summary:
      'Inter-class General Knowledge quiz and merit recognition ceremony celebrating academic discipline and participation.',
    details:
      'Students across Primary, Middle, and Senior wings participate in age-appropriate General Knowledge and speech competitions. Top performers and disciplined attendance holders are honored with trophies and merit certificates.',
  },
];

export const ACHIEVEMENT_HIGHLIGHTS = [
  {
    title: 'HBSE Board Exam Distinctions',
    meta: 'Classes 10th & 12th · Merit Focus',
    description:
      'Structured weekly testing, NCERT/HBSE aligned notes, and attentive revision help our senior students consistently achieve strong board results.',
  },
  {
    title: 'Annual Prize Distribution Ceremony',
    meta: 'Merit Shields & Trophies',
    description:
      'Honoring academic rank-holders, 100% attendance achievers, and dedicated participants across all wings in the presence of proud parents.',
  },
  {
    title: 'GK Competitions & Stage Activities',
    meta: 'Primary to Senior Secondary',
    description:
      'Regular quizzes, essay writing, and morning assembly presentations sharpen general awareness, communication skills, and self-belief.',
  },
] as const;

export const CLASS_OPTIONS = [
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
] as const;

export const STREAM_OPTIONS = ['Science', 'Commerce', 'Arts / Humanities'] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SCHOOL_INFO.primaryPhoneRaw}?text=${encodeURIComponent(message)}`;
}
