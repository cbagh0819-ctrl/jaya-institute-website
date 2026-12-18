export const INSTITUTE_INFO = {
  name: 'Jaya Typewriting Stenography & Computer Institute',
  shortName: 'Jaya Institute',
  tagline: 'Quality Over Quantity — Shaping Government & Corporate Careers Since 1991',
  since: 1991,
  phoneDisplay: '070089 05382',
  phoneHref: 'tel:+917008905382',
  whatsappNumber: '917008905382',
  upiId: 'Q525087572@ybl',
  upiPayeeName: 'Jaya Institute Sambalpur',
  address:
    'Naya Para Hindi High School Lane, Near Ashoka Hotel, Golebazar, Sambalpur, Odisha 768001',
  hours: 'Opens 7:00 AM – Closes 8:00 PM (Mon–Sat)',
  googleRating: '4.9',
  googleReviewsCount: '162+',
  justdialRating: '4.7',
  justdialVotes: '169',
  facebookRating: '5.0',
  mapsPlaceUrl:
    'https://www.google.com/maps/place/Jaya+Typewriting+Stenography+%26+Computer+Institute/@21.4666425,83.9713838,17z/data=!3m1!4b1!4m6!3m5!1s0x3a211719c244efdd:0xc2ff1761dacd09b2!8m2!3d21.4666425!4d83.9739587!16s%2Fg%2F11qmr1dywj',
  coordinates: { lat: 21.4666425, lng: 83.9739587 },
};

export function buildUpiUrl({ courseTitle, amount }) {
  const params = new URLSearchParams({
    pa: INSTITUTE_INFO.upiId,
    pn: INSTITUTE_INFO.upiPayeeName,
    cu: 'INR',
    tn: `Admission Fee - ${courseTitle}`.slice(0, 60),
  });
  if (amount) {
    params.set('am', String(amount));
  }
  return `upi://pay?${params.toString()}`;
}

export const COURSES = [
  {
    id: 'stenography',
    category: 'typing-steno',
    title: 'Stenography (Shorthand)',
    fee: '₹500 – ₹750 / mo',
    feeAmount: 500,
    badge: 'Govt Exam Popular',
    duration: '6 – 12 Months',
    target: 'SSC Steno, OSSC, OSSSC, High Court & Railways',
    description:
      'Structured Pitman shorthand training from fundamentals to high-speed dictation (80–100+ WPM) and accurate transcription.',
    highlights: [
      'Daily dictation & transcription practice',
      'Exam-oriented speed & accuracy drills',
      'Individual attention for beginners',
    ],
  },
  {
    id: 'manual-typing',
    category: 'typing-steno',
    title: 'Manual & Computer Typing',
    fee: '₹500 – ₹750 / mo',
    feeAmount: 500,
    badge: 'Skill Test Essential',
    duration: '3 – 6 Months',
    target: 'Clerk, Junior Assistant, Court & State Govt Tests',
    description:
      'Build true touch-typing muscle memory on classic manual typewriters and modern desktop keyboards with zero-look accuracy.',
    highlights: [
      '30 to 45+ WPM speed progression',
      'Real manual typewriters & PC practice',
      'Weekly timed mock skill tests',
    ],
  },
  {
    id: 'tally-prime',
    category: 'computer-office',
    title: 'Tally Prime with GST',
    fee: 'Contact for Batch Fee',
    badge: 'Job Ready',
    duration: '3 Months',
    target: 'Accountants, Commerce Students & Business Owners',
    description:
      'Hands-on accounting training covering company creation, vouchers, inventory, GST billing, TDS, and financial reporting.',
    highlights: [
      'Practical voucher & GST return workflows',
      'Real-world business case studies',
      'Certificate upon completion',
    ],
  },
  {
    id: 'dca-excel',
    category: 'computer-office',
    title: 'DCA & Advanced MS Excel',
    fee: 'Contact for Batch Fee',
    badge: 'Beginner Friendly',
    duration: '3 – 6 Months',
    target: 'Students, Job Seekers & Office Staff',
    description:
      'Complete Diploma in Computer Applications including Computer Basics, MS Word, Advanced Excel (formulas & pivot tables), PowerPoint & Internet.',
    highlights: [
      '1-on-1 practical lab sessions',
      'Spreadsheet automation & reporting',
      'Official office productivity skills',
    ],
  },
  {
    id: 'programming',
    category: 'tech-media',
    title: 'Programming (C, C++, Java)',
    fee: 'Contact for Batch Fee',
    badge: 'Foundation',
    duration: '3 – 6 Months',
    target: 'School, College (+2 / +3 / BCA) & IT Aspirants',
    description:
      'Clear conceptual and practical coding lessons in C, C++, and Java with logic-building exercises and doubt-clearing support.',
    highlights: [
      'Strong programming & OOP fundamentals',
      'Guided lab coding assignments',
      'Supportive faculty mentoring',
    ],
  },
  {
    id: 'video-editing',
    category: 'tech-media',
    title: 'Video Editing & Digital Media',
    fee: 'Contact for Batch Fee',
    badge: 'Creative Skill',
    duration: '2 – 3 Months',
    target: 'Creators, Freelancers & Media Aspirants',
    description:
      'Learn practical timeline editing, transitions, audio syncing, color basics, and exporting for YouTube, reels, and commercial projects.',
    highlights: [
      'Hands-on project-based editing',
      'Modern desktop workstations',
      'Practical portfolio guidance',
    ],
  },
];

export const ONLINE_COURSES = [
  {
    id: 'canva-pro',
    title: 'Canva Basic to Advance',
    duration: '15 Days',
    price: '₹1,500',
    priceAmount: 1500,
    certificate: 'With Certificate',
    image: './images/online-canva.jpg',
    badge: 'Creative Design',
    description:
      'Master social media graphics, posters, resumes, reels, brand kits, and AI design tools in Canva from scratch.',
    highlights: [
      'Social media posts, banners & thumbnails',
      'Brand kits, animations & print-ready PDFs',
      'Verified completion certificate included',
    ],
  },
  {
    id: 'android-dev',
    title: 'Android App Development',
    duration: '1 Month',
    price: '₹3,000',
    priceAmount: 3000,
    certificate: 'With Certificate',
    image: './images/online-android.jpg',
    badge: 'Mobile Tech',
    description:
      'Build real Android mobile applications with modern UI layouts, navigation, APIs, and APK deployment.',
    highlights: [
      'Android Studio & UI layout mastery',
      'Build & test your own working app',
      'Verified completion certificate included',
    ],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    duration: '3 Months',
    price: '₹4,500',
    priceAmount: 4500,
    certificate: 'With Certificate',
    image: './images/online-genai.jpg',
    badge: 'Trending Skill',
    description:
      'Learn prompt engineering, AI productivity workflows, LLM tools, image/video generation, and AI-assisted coding.',
    highlights: [
      'Prompt engineering & AI automation',
      'Practical AI tools for jobs & freelancing',
      'Verified completion certificate included',
    ],
  },
  {
    id: 'game-dev',
    title: 'Game Development',
    duration: '3 Months',
    price: '₹4,500',
    priceAmount: 4500,
    certificate: 'With Certificate',
    image: './images/online-gamedev.jpg',
    badge: 'Interactive 2D/3D',
    description:
      'Design and program interactive 2D & 3D games including character physics, scoring, levels, and playable builds.',
    highlights: [
      'Game mechanics, physics & level design',
      'Build & export playable mini-games',
      'Verified completion certificate included',
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Ethical Hacking',
    duration: '2 Months',
    price: '₹3,500',
    priceAmount: 3500,
    certificate: 'With Certificate',
    image: './images/online-cybersecurity.jpg',
    badge: 'High Demand',
    description:
      'Understand network security, ethical hacking fundamentals, vulnerability assessment, and safe digital defense.',
    highlights: [
      'Network security & threat analysis basics',
      'Hands-on ethical hacking lab concepts',
      'Verified completion certificate included',
    ],
  },
];

export const SERVICES = [
  {
    id: 'website-build',
    title: 'Website Build',
    priceRange: '₹500 – ₹10,000/-',
    startingAmount: 500,
    badge: 'Fast Delivery',
    description:
      'Modern, mobile-responsive websites for local businesses, coaching institutes, portfolios, and shops — ready to launch online.',
    highlights: [
      'Responsive mobile & desktop design',
      'Google Maps, WhatsApp & contact integration',
      'GitHub Pages / domain hosting setup',
    ],
  },
  {
    id: 'app-build',
    title: 'App Build (Android)',
    priceRange: '₹1,500 – ₹10,000/-',
    startingAmount: 1500,
    badge: 'Custom Mobile App',
    description:
      'Custom Android applications for businesses, billing/catalogs, coaching institutes, and college/startup projects.',
    highlights: [
      'Clean, user-friendly Android UI',
      'Custom features & database/API support',
      'Tested APK build ready to install',
    ],
  },
  {
    id: 'game-build',
    title: 'Game Build (2D / 3D)',
    priceRange: '₹2,000 – ₹15,000/-',
    startingAmount: 2000,
    badge: 'Interactive Build',
    description:
      'Engaging 2D & 3D games, educational quiz games, and custom playable builds tailored to your concept and budget.',
    highlights: [
      'Custom 2D / 3D gameplay & levels',
      'Score systems, audio & smooth controls',
      'Playable build for mobile or PC',
    ],
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'exterior',
    src: './images/exterior-signboard.jpg',
    category: 'Exterior',
    title: 'Institute Entrance & Signboard (Since 1991)',
    caption:
      'Main entrance at Naya Para Hindi High School Lane, Sambalpur showing our heritage signboard since 1991.',
  },
  {
    id: 'typewriting-hall',
    src: './images/typewriting-hall.jpg',
    category: 'Typewriting Hall',
    title: 'Main Typewriting Hall',
    caption:
      'Dedicated practice hall lined with manual typewriters, revolving chairs, and well-ventilated seating.',
  },
  {
    id: 'ac-lab',
    src: './images/ac-computer-lab.jpg',
    category: 'Computer Lab',
    title: 'Air-Conditioned Computer Lab',
    caption:
      'Comfortable AC computer lab equipped with desktop workstations and wall-mounted display screen.',
  },
  {
    id: 'students-practicing',
    src: './images/students-practicing.jpg',
    category: 'Classroom',
    title: 'Guided Practical Sessions',
    caption:
      'Students practicing computer applications and typing skills with dedicated individual workstations.',
  },
  {
    id: 'manual-typewriters',
    src: './images/manual-typewriters.jpg',
    category: 'Typewriting Hall',
    title: 'Classic Manual Typewriter Row',
    caption:
      'Rows of well-maintained manual typewriters for building finger strength, rhythm, and exam accuracy.',
  },
  {
    id: 'classroom-session',
    src: './images/classroom-session.jpg',
    category: 'Classroom',
    title: 'Active Training Hall',
    caption:
      'Spacious dual-row practice hall where students train side by side on typing and computer modules.',
  },
  {
    id: 'workstations',
    src: './images/computer-workstations.jpg',
    category: 'Computer Lab',
    title: 'Desktop Computer Workstations',
    caption:
      'Individual PCs with full-size keyboards and cushioned chairs for long, comfortable practice hours.',
  },
  {
    id: 'dual-workstations',
    src: './images/dual-workstations.jpg',
    category: 'Computer Lab',
    title: 'Practical Lab Desks',
    caption:
      'Clean, organized wooden workstations designed for focused learning in Tally, Excel, and coding.',
  },
  {
    id: 'desk-row',
    src: './images/desk-row-partition.jpg',
    category: 'Computer Lab',
    title: 'Lab Partition & Seating',
    caption:
      'Quiet, distraction-free computer practice bay separated by glass partitioning.',
  },
  {
    id: 'practice-room',
    src: './images/interior-practice-room.jpg',
    category: 'Classroom',
    title: 'Practice Room Interior',
    caption:
      'View into the practice room with glass entrance, wooden desks, and dedicated study environment.',
  },
];

export const REVIEWS = [
  {
    id: 1,
    author: 'Verified Google Reviewer',
    platform: 'Google Reviews',
    rating: 5,
    quote: 'Overall, it’s a great place for beginners to learn useful skills.',
    tag: 'Beginner Friendly',
  },
  {
    id: 2,
    author: 'Verified Google Reviewer',
    platform: 'Google Reviews',
    rating: 5,
    quote: 'Nice environment and teachers are friendly.',
    tag: 'Supportive Faculty',
  },
  {
    id: 3,
    author: 'Verified Google Reviewer',
    platform: 'Google Reviews',
    rating: 5,
    quote: 'Great experience and perfect learning in this institution.',
    tag: 'Quality Training',
  },
  {
    id: 4,
    author: 'Local Student Feedback',
    platform: 'Justdial (4.7★ • 169 Votes)',
    rating: 5,
    quote:
      'Teachers give one-to-one attention and clear every doubt patiently. Clean environment with regular practical typing and computer tasks.',
    tag: '1-on-1 Mentorship',
  },
];

export const BATCH_TIMINGS = [
  'Morning Batch (7:00 AM – 10:00 AM)',
  'Mid-Day Batch (10:00 AM – 2:00 PM)',
  'Afternoon Batch (2:00 PM – 5:00 PM)',
  'Evening Batch (5:00 PM – 8:00 PM)',
];
