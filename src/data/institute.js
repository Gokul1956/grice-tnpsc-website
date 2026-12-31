export const INSTITUTE = {
  shortName: 'GRICE',
  fullName: 'Gokul and Rahul Institute for Competitive Exam',
  tamilTagline: 'உங்கள் அரசுப் பணி கனவு நனவாகட்டும்',
  englishTagline: '20+ Years of Excellence in TNPSC Coaching at Affordable Fees',
  location: 'Melur, Madurai, Tamil Nadu',
  locationShort: 'Melur, Madurai',
  phoneDisplay: '+91 9952150505',
  phoneHref: 'tel:+919952150505',
  whatsappNumber: '919952150505',
  whatsappBaseUrl: 'https://wa.me/919952150505',
  email: 'gokulakrishnan59@yahoo.co.in',
  emailHref: 'mailto:gokulakrishnan59@yahoo.co.in',
  scheduleDays: 'Every Saturday & Sunday',
  scheduleDaysShort: 'Sat & Sun',
  scheduleTime: '10:30 AM – 4:30 PM',
  scheduleMode: 'Offline Weekend Classes',
  founders: 'Gokul and Rahul',
  leadFaculty: {
    name: 'Mr. A. Selvakumar',
    role: 'State Tax Officer',
    initials: 'AS',
    experience: '20+ Years',
  },
};

export const COURSES = [
  {
    id: 'group-2',
    value: 'TNPSC Group 2 & 2A',
    badge: 'Flagship Batch',
    title: 'TNPSC Group 2 & 2A',
    subtitle: 'Comprehensive Prelims + Mains Foundation Program',
    mode: 'Offline Weekend Batch',
    schedule: 'Sat & Sun, 10:30 AM – 4:30 PM',
    description:
      'Structured classroom preparation designed to build strong conceptual clarity across Prelims and Mains with regular testing and mentor feedback.',
    highlights: [
      'Prelims + Mains foundation coverage',
      'General Tamil / General English classes',
      'Aptitude & Mental Ability problem-solving',
      'Regular topic-wise & full Mock Tests',
    ],
    idealFor: 'Degree holders, college students & working aspirants',
  },
  {
    id: 'group-4',
    value: 'TNPSC Group 4 & VAO',
    badge: 'High-Focus Batch',
    title: 'TNPSC Group 4 & VAO',
    subtitle: 'Full Syllabus Mastery & OMR Exam Readiness',
    mode: 'Offline Weekend Batch',
    schedule: 'Sat & Sun, 10:30 AM – 4:30 PM',
    description:
      'Result-oriented weekend coaching covering the complete Group 4 & VAO syllabus, backed by repeated revision cycles and exam-hall OMR practice.',
    highlights: [
      'Full syllabus coverage from basics to advanced',
      'Regular structured revision sessions',
      'Previous year question paper analysis',
      'Dedicated OMR sheet practice tests',
    ],
    idealFor: 'First-time aspirants, students & repeat exam takers',
  },
];

export const TRUST_BADGES = [
  { label: '20+ Years Experience', sub: 'Proven Legacy' },
  { label: 'Affordable Fees', sub: 'Quality for All' },
  { label: 'Weekend Offline Batches', sub: 'Sat & Sun, 10:30–4:30' },
  { label: 'Melur, Madurai', sub: 'Classroom Coaching' },
];

export const WHY_GRICE = [
  {
    id: 'legacy',
    icon: 'award',
    title: '20+ Years Legacy',
    description:
      'Over two decades of trusted TNPSC mentoring led by experienced faculty who understand evolving exam patterns and student needs.',
    accent: 'Since 20+ Years',
  },
  {
    id: 'fees',
    icon: 'wallet',
    title: 'Affordable Fees',
    description:
      'Founded with a mission to make high-quality government exam coaching accessible to every deserving aspirant in and around Melur.',
    accent: 'Student-Friendly',
  },
  {
    id: 'weekend',
    icon: 'calendar',
    title: 'Weekend Flexibility',
    description:
      'Every Saturday & Sunday (10:30 AM – 4:30 PM) offline classes designed specifically for college students and working aspirants.',
    accent: 'Sat & Sun Offline',
  },
  {
    id: 'guidance',
    icon: 'target',
    title: 'Focused Test Series & Personal Guidance',
    description:
      'Regular mock tests, previous year question analysis, OMR practice, and direct doubt-clearing with personal attention in the classroom.',
    accent: 'Exam Ready',
  },
];

export const SCHEDULE_FLOW = [
  {
    time: '10:30 AM – 1:00 PM',
    title: 'Core Concept Classes',
    detail: 'In-depth classroom lectures covering General Studies, General Tamil / General English, and Aptitude fundamentals.',
  },
  {
    time: '1:00 PM – 1:45 PM',
    title: 'Midday Break & Peer Study',
    detail: 'Recharge, review classroom notes, and discuss key concepts with fellow aspirants.',
  },
  {
    time: '1:45 PM – 4:30 PM',
    title: 'Revision, PYQ & Test Practice',
    detail: 'Previous year question analysis, structured revision, OMR & mock test practice, and doubt clarification.',
  },
];

export const MEDIUM_OPTIONS = ['Tamil', 'English', 'Both'];
export const TIME_OPTIONS = [
  { value: 'Morning', label: 'Morning (9 AM – 12 PM)' },
  { value: 'Afternoon', label: 'Afternoon (12 PM – 4 PM)' },
  { value: 'Evening', label: 'Evening (4 PM – 8 PM)' },
];

export const STORAGE_KEY = 'grice_callback_requests_v1';

/**
 * Validates a 10-digit Indian mobile number (digits only, starts with 6-9).
 */
export function validateIndianPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) {
    return { valid: false, digits, error: 'Please enter your 10-digit mobile number.' };
  }
  if (digits.length < 10) {
    return {
      valid: false,
      digits,
      error: `Enter ${10 - digits.length} more digit${10 - digits.length === 1 ? '' : 's'} (10-digit mobile number).`,
    };
  }
  if (digits.length > 10) {
    return { valid: false, digits: digits.slice(0, 10), error: 'Mobile number must be exactly 10 digits.' };
  }
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return { valid: false, digits, error: 'Enter a valid Indian mobile number starting with 6, 7, 8, or 9.' };
  }
  return { valid: true, digits, error: '' };
}

/**
 * Builds a pre-filled WhatsApp URL with the student's callback request details.
 */
export function buildWhatsAppUrl({ name, phone, course, medium, preferredTime, isQuick = false }) {
  const lines = [
    'Hello GRICE, I would like to request a callback for TNPSC coaching.',
    '',
    `Name: ${name}`,
    `Mobile: +91 ${phone}`,
    `Course: ${course}`,
  ];
  if (medium) lines.push(`Medium: ${medium}`);
  if (preferredTime) lines.push(`Preferred Callback Time: ${preferredTime}`);
  if (isQuick) lines.push('Submitted via: Website Quick Callback Card');
  lines.push('', 'Location preference: Melur, Madurai (Weekend Offline Batch)');

  const text = encodeURIComponent(lines.join('\n'));
  return `${INSTITUTE.whatsappBaseUrl}?text=${text}`;
}

export function loadSavedRequests() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRequests(requests) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    return true;
  } catch {
    return false;
  }
}

export function formatRequestTimestamp(isoString) {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return isoString;
  }
}

export function generateCsvContent(requests) {
  const headers = ['Name', 'Phone', 'Course', 'Medium', 'Preferred Time', 'Source', 'Submitted At'];
  const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const rows = requests.map((req) =>
    [
      req.name,
      `+91 ${req.phone}`,
      req.course,
      req.medium || '-',
      req.preferredTime || '-',
      req.source || 'Main Form',
      formatRequestTimestamp(req.createdAt),
    ]
      .map(escapeCell)
      .join(',')
  );
  return [headers.map(escapeCell).join(','), ...rows].join('\n');
}
