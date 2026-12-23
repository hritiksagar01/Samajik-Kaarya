import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Security configuration warnings for local dev fallbacks
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@gaurishankarfoundation.org';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const JWT_SECRET = process.env.JWT_SECRET || '';

let effectivePassword = ADMIN_PASSWORD;
let effectiveSecret = JWT_SECRET;

if (!process.env.ADMIN_PASSWORD || !process.env.JWT_SECRET) {
  console.warn(
    '[SECURITY WARNING] ADMIN_PASSWORD or JWT_SECRET is missing in .env. ' +
      'Please copy .env.example to .env and configure strong credentials before deploying.'
  );
  if (!effectivePassword) {
    effectivePassword = 'Gaurishankar@2026';
  }
  if (!effectiveSecret) {
    effectiveSecret = crypto.randomBytes(32).toString('hex');
  }
}

// Paths
const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const DIST_DIR = path.join(__dirname, 'dist');
const CONTENT_FILE = path.join(DATA_DIR, 'content.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

// Ensure directories exist
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Default Seed Content (100% grounded in Gaurishankar Jankalyan Foundation MCA/MSME/Form-106 filings)
const DEFAULT_CONTENT = {
  branding: {
    orgName: 'Gaurishankar Jankalyan Foundation',
    shortName: 'Gaurishankar',
    tagline: 'Section 8 Non-Profit Foundation • India',
    motto: 'Serving Humanity with Dignity, Compassion & Transparency.',
    logoUrl: '/images/logo.jpeg',
    ctaLabel: 'Support / Contact',
    cin: 'U88900UP2026NPL252577',
    section8Licence: '191883',
    pan: 'AANCG4087B',
    tan: 'ALDG24209D',
    udyam: 'UDYAM-UP-66-0048059',
    urn: 'AANCG4087BE20261',
    din106: 'AANCG4087BE2026101',
    incorporationDate: '14 September 2026',
    commencementDate: '15 September 2026',
    jurisdiction: 'Whole of India',
  },
  hero: {
    badge: 'MCA Section 8 Licensed • Licence No. 191883',
    title: 'Compassionate Service.\nLasting Social\nImpact Across India.',
    subtitle:
      'Gaurishankar Jankalyan Foundation is a registered non-profit company dedicated to uplifting children, women, senior citizens, persons with disabilities, and underserved communities without discrimination.',
    primaryCta: 'Support Our Mission',
    secondaryCta: 'Our Purpose & Charter',
    imageUrl: '/images/hero-community.jpg',
  },
  stats: [
    {
      id: 'stat-1',
      value: 'Sec. 8',
      label: 'MCA Licensed Non-Profit',
    },
    {
      id: 'stat-2',
      value: '16+',
      label: 'Core Welfare Objects (MOA)',
    },
    {
      id: 'stat-3',
      value: 'Pan-India',
      label: 'Territorial Mandate',
    },
    {
      id: 'stat-4',
      value: '100%',
      label: 'Surplus Reinvested in Mission',
    },
  ],
  purpose: {
    badge: 'OUR PURPOSE',
    title: 'Driven by Compassion, Guided by Integrity.',
    description:
      'Incorporated under Section 8 of the Companies Act, 2013 on 14 September 2026, Gaurishankar Jankalyan Foundation applies 100% of its income and property strictly towards charitable and public welfare objectives—with zero dividend distribution to members.',
    imageUrl: '/images/purpose-photo.jpg',
    badgeTitle: 'Verified & Transparent',
    badgeSubtitle:
      'CIN: U88900UP2026NPL252577 • Provisional Tax Reg. u/s 332 (Form 106)',
    ctaLabel: 'Explore Our Gallery & Charter',
    points: [
      'Inclusive social welfare for children, women, elderly, persons with disabilities & EWS families without caste, creed, gender, or religious discrimination.',
      'Community help centres, day-care, childcare, social counselling, referral, and guidance services.',
      'Women’s empowerment through legal awareness, vocational skill development, and livelihood support.',
      'Health, hygiene, sanitation, nutrition, education, and disaster relief & rehabilitation programmes.',
      'Zero profit distribution: governed strictly by our registered e-MOA (INC-13) and audited annually.',
    ],
  },
  gallerySection: {
    badge: 'GRASSROOTS ACTION',
    title: 'Field Activity Gallery',
    subtitle:
      'Snapshots of our core welfare pillars across child education, women’s empowerment, senior care, and community outreach programmes.',
    bottomCta: 'View Official Dossier & File Inquiries',
  },
  gallery: [
    {
      id: 'gal-1',
      title: 'Child Education & Nutrition Drive',
      category: 'Child Welfare',
      date: '2026 Focus',
      imageUrl: '/images/gallery-1.jpg',
      description:
        'Supporting care, protection, foundational education, notebooks, nutrition, and holistic development for children from economically weaker backgrounds.',
    },
    {
      id: 'gal-2',
      title: 'Women’s Skill & Livelihood Workshop',
      category: 'Women Empowerment',
      date: '2026 Focus',
      imageUrl: '/images/gallery-2.jpg',
      description:
        'Empowering women through vocational skill training, legal awareness programmes, counselling, and sustainable community livelihood initiatives.',
    },
    {
      id: 'gal-3',
      title: 'Senior Care & Health Outreach Camp',
      category: 'Health & Elders',
      date: '2026 Focus',
      imageUrl: '/images/gallery-3.jpg',
      description:
        'Organizing health, hygiene, sanitation, nutrition awareness, and compassionate social inclusion support for senior citizens and persons with disabilities.',
    },
    {
      id: 'gal-4',
      title: 'Community Guidance & Help Desk',
      category: 'Citizen Support',
      date: '2026 Focus',
      imageUrl: '/images/gallery-4.jpg',
      description:
        'Providing social counselling, welfare referral, emergency relief coordination, and participatory community awareness programmes.',
    },
  ],
  infographicsSection: {
    badge: 'OFFICIAL PUBLICATIONS',
    title: 'Visual Charters & Welfare Frameworks',
    description:
      'Expand to inspect our high-resolution visual mission charters summarizing our inclusive welfare pillars, community development roadmap, and institutional accountability.',
    showLabel: 'View Official Posters',
    hideLabel: 'Hide Infographics',
  },
  infographics: [
    {
      id: 'info-1',
      title: 'Four Pillars of Inclusive Social Welfare',
      category: 'Official Poster',
      date: 'Charter 2026',
      imageUrl: '/images/info-graphic-1.svg',
      description:
        'Visual overview of Gaurishankar Jankalyan Foundation’s mandate: Child Education, Women’s Empowerment, Senior & Disability Care, and Equitable Community Harmony.',
    },
    {
      id: 'info-2',
      title: 'Community Development & Public Utility Model',
      category: 'Official Poster',
      date: 'Charter 2026',
      imageUrl: '/images/info-graphic-2.svg',
      description:
        'Holistic framework integrating shelter support, health & nutrition, clean environment awareness, education, and citizen guidance centres across India.',
    },
  ],
  pillars: [
    {
      id: 'pil-1',
      number: '01',
      title: 'Inclusive & Equal',
      description: 'Welfare delivered without discrimination of caste, creed, gender, religion, or status.',
    },
    {
      id: 'pil-2',
      number: '02',
      title: 'Child Protection',
      description: 'Care, foundational education, nutrition, and safe growth for vulnerable children.',
    },
    {
      id: 'pil-3',
      number: '03',
      title: 'Women Empowerment',
      description: 'Skill development, livelihood pathways, counselling, and legal awareness.',
    },
    {
      id: 'pil-4',
      number: '04',
      title: 'Elderly & Inclusion',
      description: 'Dignity, referral care, and accessibility support for seniors and PwDs.',
    },
    {
      id: 'pil-5',
      number: '05',
      title: 'Health & Relief',
      description: 'Sanitation, hygiene, nutrition camps, and rapid disaster rehabilitation.',
    },
    {
      id: 'pil-6',
      number: '06',
      title: 'Accountable & Audited',
      description: 'Section 8 governance with zero dividends and transparent annual reporting.',
    },
  ],
  leadership: {
    badge: 'FOUNDING STEWARDSHIP',
    title: 'Board of Directors & Founding Subscribers',
    subtitle:
      'Committed stewards overseeing compliance, ethical governance, and grassroots execution under the Companies Act, 2013.',
    members: [
      {
        id: 'dir-1',
        name: 'Ramesh Tiwari',
        role: 'Founder Director & Subscriber',
        din: 'DIN: 11945565',
        location: 'New Delhi, India',
        bio: 'Founding subscriber guiding strategic social welfare outreach, institutional partnerships, and transparent Section 8 governance.',
        imageUrl: '/images/leader-2.jpeg',
        imageVerified: false,
      },
      {
        id: 'dir-2',
        name: 'Krishna Kumar',
        role: 'Director & Founding Subscriber',
        din: 'DIN: 11870494',
        location: 'Sant Ravidas Nagar (Bhadohi), UP',
        bio: 'Supports local registered office coordination, rural welfare engagement, and community help-desk operations across Sant Ravidas Nagar (Bhadohi).',
        imageUrl: '/images/leader-1.jpeg',
        imageVerified: true,
      },
      {
        id: 'dir-3',
        name: 'Dheeraj Chauhan',
        role: 'Director & Subscriber',
        din: 'DIN: 11945566',
        location: 'Aligarh, Uttar Pradesh',
        bio: 'Oversees community mobilization, volunteer networks, and capacity-building programmes across Uttar Pradesh.',
        imageUrl: '',
        imageVerified: false,
      },
    ],
  },
  documents: {
    badge: 'STATUTORY COMPLIANCE & TRANSPARENCY',
    title: 'Official Registrations & Public Dossier',
    subtitle:
      'Verify our statutory credentials directly. Click “Preview Document” to inspect any official filing or download a PDF copy for institutional, CSR, or donor due diligence.',
    items: [
      {
        id: 'doc-coi',
        title: 'Certificate of Incorporation',
        authority: 'Ministry of Corporate Affairs (CRC Manesar)',
        reference: 'CIN: U88900UP2026NPL252577',
        date: '14 Sep 2026',
        type: 'PDF',
        url: '/docs/certificate-of-incorporation.pdf',
        summary:
          'Official certificate confirming incorporation of Gaurishankar Jankalyan Foundation as a Company Limited by Shares under Section 8 of the Companies Act, 2013.',
      },
      {
        id: 'doc-sec8',
        title: 'Section 8 Non-Profit Licence',
        authority: 'Registrar of Companies, CRC Manesar',
        reference: 'Licence No. 191883',
        date: '14 Sep 2026',
        type: 'PDF',
        url: '/docs/section-8-licence.pdf',
        summary:
          'Statutory licence under Section 8(1) prohibiting dividends and mandating that all income and property be applied solely to promoting charitable objects.',
      },
      {
        id: 'doc-form106',
        title: 'Provisional Registration Order (Form 106)',
        authority: 'Income Tax Department (u/s 332(8))',
        reference: 'URN: AANCG4087BE20261',
        date: '13 Oct 2026',
        type: 'PDF',
        url: '/docs/form-106-provisional-registration.pdf',
        summary:
          'Order granting provisional registration for Public Religious and Charitable activities for Tax Years 2026-27 to 2028-29 (DIN: AANCG4087BE2026101).',
      },
      {
        id: 'doc-udyam',
        title: 'Udyam (MSME) Registration Certificate',
        authority: 'Ministry of MSME, Govt. of India',
        reference: 'UDYAM-UP-66-0048059',
        date: '03 Oct 2026',
        type: 'PDF',
        url: '/docs/udyam-msme-certificate.pdf',
        summary:
          'Registered as a Micro Enterprise in Services (NIC 88900 — Other social work activities without accommodation n.e.c.) with DIC Sant Ravidas Nagar (Bhadohi).',
      },
      {
        id: 'doc-moa',
        title: 'e-Memorandum of Association (INC-13)',
        authority: 'MCA Filing — Section 4 & 8 Charter',
        reference: 'SRN 1-27357133997',
        date: '09 Sep 2026',
        type: 'PDF',
        url: '/docs/emoa-inc-13.pdf',
        summary:
          'Complete 8-page foundational charter detailing all 16 primary charitable objects, ancillary powers, Pan-India scope, and non-profit governance clauses.',
      },
      {
        id: 'doc-aoa',
        title: 'e-Articles of Association (INC-31)',
        authority: 'MCA Filing — Table F Governance Rules',
        reference: 'Companies Act, 2013',
        date: '09 Sep 2026',
        type: 'PDF',
        url: '/docs/eaoa-inc-31.pdf',
        summary:
          'Official internal governance articles regulating board proceedings, general meetings, audited accounts, and statutory compliance.',
      },
    ],
  },
  office: {
    badge: 'VERIFIED HEADQUARTERS',
    title: 'Registered Office & Grievance Desk',
    subtitle:
      'Visit our officially registered headquarters in Sant Ravidas Nagar (Bhadohi), Uttar Pradesh, or submit a citizen inquiry, grievance, or collaboration request directly below.',
    imageUrl: '/images/office-plaque.jpeg',
    verifiedLabel: 'OFFICIALLY VERIFIED PREMISES',
    officeName: 'Registered Office (Bhadohi, UP)',
    address:
      'C/O Meera Devi, 69, Gohilao Gotiya S R Nagar, Gohilaon, Sant Ravidas Nagar (Bhadohi), Uttar Pradesh — 221402, India',
    hours: 'Monday – Saturday: 10:00 AM – 6:00 PM IST',
    email: 'rtiwari4953@gmail.com',
    phone: '+91 99903 75326',
    altPhone: '+91 78368 91310',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Gohilaon+Sant+Ravidas+Nagar+Bhadohi+Uttar+Pradesh+221402',
    formTitle: 'Citizen Grievance & Inquiry Desk',
    formSubtitle:
      'Have a welfare request, legal awareness query, CSR proposal, or volunteer application? Our desk reviews every message promptly.',
  },
  footer: {
    focusAreas: [
      'Child Care & Education',
      'Women’s Empowerment & Skills',
      'Senior Citizen & PwD Inclusion',
      'Health, Hygiene & Nutrition',
      'Disaster Relief & Rehabilitation',
      'Social Counselling & Referrals',
    ],
    tagline: 'Registered Section 8 Non-Profit Company • Whole of India Mandate',
  },
};

const DEFAULT_INQUIRIES = [
  {
    id: 'inq-seed-1',
    name: 'Anjali Verma',
    phone: '+91 98110 44210',
    email: 'anjali.verma@example.org',
    category: 'Volunteer / Join Foundation',
    message:
      'Namaste, I am a teacher based in Bhadohi and would love to volunteer on weekends for the child education and nutrition awareness drive.',
    status: 'New',
    date: '20 Dec 2026, 11:30 AM',
  },
  {
    id: 'inq-seed-2',
    name: 'Prakash Narayan',
    phone: '+91 94500 88219',
    email: 'prakash.n@example.org',
    category: 'Community Welfare & Outreach',
    message:
      'Requesting information on organizing a health and hygiene awareness camp for senior citizens in our gram panchayat near Aurai.',
    status: 'In Review',
    date: '18 Dec 2026, 04:15 PM',
  },
];

// JSON Helpers
function readJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) {
      writeJson(filePath, fallback);
      return fallback;
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err.message);
    return fallback;
  }
}

function writeJson(filePath, data) {
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, filePath);
}

// Seed files automatically on startup
if (!fs.existsSync(CONTENT_FILE)) {
  writeJson(CONTENT_FILE, DEFAULT_CONTENT);
  console.log('Seeded data/content.json with Gaurishankar Jankalyan Foundation defaults.');
}
if (!fs.existsSync(INQUIRIES_FILE)) {
  writeJson(INQUIRIES_FILE, DEFAULT_INQUIRIES);
  console.log('Seeded data/inquiries.json with initial sample records.');
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Static assets
app.use('/uploads', express.static(UPLOADS_DIR));

// Multer configuration for disk image uploads (up to 25MB, images only)
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.jpg';
    const safeExt = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'].includes(ext)
      ? ext
      : '.jpg';
    const base = path
      .basename(file.originalname || 'image', ext)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 32);
    cb(null, `${Date.now()}-${base || 'asset'}${safeExt}`);
  },
});

const fileFilter = (_req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files (JPG, PNG, WebP, GIF, SVG) are permitted.'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 25 * 1024 * 1024 },
});

// JWT Verification Middleware
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Please sign in.' });
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({ error: 'Missing authentication token.' });
  }
  try {
    const decoded = jwt.verify(token, effectiveSecret);
    req.user = decoded;
    return next();
  } catch (_err) {
    return res.status(401).json({ error: 'Session expired or invalid token. Please sign in again.' });
  }
}

// Utility: format timestamp cleanly
function formatInquiryDate(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

// --- API ROUTES ---

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    organization: 'Gaurishankar Jankalyan Foundation',
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Admin Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const emailMatch = String(email).trim().toLowerCase() === ADMIN_EMAIL.trim().toLowerCase();
  const passwordMatch = String(password) === effectivePassword;

  if (!emailMatch || !passwordMatch) {
    return res.status(401).json({ error: 'Invalid administrator credentials.' });
  }

  const token = jwt.sign(
    {
      email: ADMIN_EMAIL,
      role: 'admin',
      org: 'Gaurishankar Jankalyan Foundation',
    },
    effectiveSecret,
    { expiresIn: '7d' }
  );

  return res.json({
    success: true,
    token,
    user: {
      email: ADMIN_EMAIL,
      role: 'admin',
    },
  });
});

// Verify JWT Token
app.get('/api/auth/verify', requireAuth, (req, res) => {
  res.json({
    valid: true,
    user: {
      email: req.user.email,
      role: req.user.role,
    },
  });
});

// Get Site Content
app.get('/api/content', (_req, res) => {
  const content = readJson(CONTENT_FILE, DEFAULT_CONTENT);
  res.json(content);
});

// Update Site Content (Protected)
app.put('/api/content', requireAuth, (req, res) => {
  const updated = req.body;
  if (!updated || typeof updated !== 'object' || Array.isArray(updated)) {
    return res.status(400).json({ error: 'Invalid content payload.' });
  }
  try {
    writeJson(CONTENT_FILE, updated);
    return res.json({
      success: true,
      message: 'Website content saved successfully.',
      content: updated,
    });
  } catch (err) {
    console.error('Failed to save content.json:', err);
    return res.status(500).json({ error: 'Failed to persist site content.' });
  }
});

// Upload Image Asset (Protected)
app.post('/api/upload', requireAuth, (req, res) => {
  upload.single('image')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'File exceeds the 25MB maximum upload limit.' });
      }
      return res.status(400).json({ error: err.message });
    }
    if (err) {
      return res.status(400).json({ error: err.message || 'Image upload failed.' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided. Use field name "image".' });
    }

    return res.json({
      success: true,
      url: `/uploads/${req.file.filename}`,
      filename: req.file.filename,
      size: req.file.size,
    });
  });
});

// Submit Citizen Grievance / Inquiry (Public)
app.post('/api/inquiries', (req, res) => {
  const { name, phone, email, category, message } = req.body || {};

  if (!name || !String(name).trim()) {
    return res.status(400).json({ error: 'Full Name is required.' });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return res.status(400).json({ error: 'A valid Email Address is required.' });
  }
  if (!message || String(message).trim().length < 5) {
    return res.status(400).json({ error: 'Please enter a brief message describing your inquiry or grievance.' });
  }

  const newInquiry = {
    id: `inq-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name: String(name).trim().slice(0, 120),
    phone: String(phone || '').trim().slice(0, 40),
    email: String(email).trim().slice(0, 120),
    category: String(category || 'General Query / Partnership').trim().slice(0, 100),
    message: String(message).trim().slice(0, 3000),
    status: 'New',
    date: formatInquiryDate(new Date()),
  };

  try {
    const existing = readJson(INQUIRIES_FILE, []);
    const list = Array.isArray(existing) ? existing : [];
    list.unshift(newInquiry);
    writeJson(INQUIRIES_FILE, list);

    return res.status(201).json({
      success: true,
      message: 'Your submission has been logged with the Foundation desk.',
      inquiry: newInquiry,
    });
  } catch (err) {
    console.error('Failed to save inquiry:', err);
    return res.status(500).json({ error: 'Could not save inquiry right now. Please try again.' });
  }
});

// List Inquiries (Protected)
app.get('/api/inquiries', requireAuth, (_req, res) => {
  const inquiries = readJson(INQUIRIES_FILE, []);
  res.json(Array.isArray(inquiries) ? inquiries : []);
});

// Update Inquiry Status (Protected)
app.patch('/api/inquiries/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};
  const allowedStatuses = ['New', 'In Review', 'Resolved'];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      error: `Invalid status. Allowed values: ${allowedStatuses.join(', ')}`,
    });
  }

  try {
    const existing = readJson(INQUIRIES_FILE, []);
    const list = Array.isArray(existing) ? existing : [];
    const idx = list.findIndex((item) => item.id === id);

    if (idx === -1) {
      return res.status(404).json({ error: 'Inquiry record not found.' });
    }

    list[idx] = { ...list[idx], status };
    writeJson(INQUIRIES_FILE, list);

    return res.json({
      success: true,
      inquiry: list[idx],
    });
  } catch (err) {
    console.error('Failed to update inquiry status:', err);
    return res.status(500).json({ error: 'Could not update inquiry status.' });
  }
});

// Delete Inquiry (Protected, helpful utility for CMS)
app.delete('/api/inquiries/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  try {
    const existing = readJson(INQUIRIES_FILE, []);
    const list = Array.isArray(existing) ? existing : [];
    const filtered = list.filter((item) => item.id !== id);
    if (filtered.length === list.length) {
      return res.status(404).json({ error: 'Inquiry record not found.' });
    }
    writeJson(INQUIRIES_FILE, filtered);
    return res.json({ success: true });
  } catch (err) {
    console.error('Failed to delete inquiry:', err);
    return res.status(500).json({ error: 'Could not delete inquiry.' });
  }
});

// Serve built Vite SPA (Single-server deployment)
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.method !== 'GET') return next();
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) return next();
    return res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

// 404 handler for unknown API routes
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.listen(PORT, () => {
  console.log(`\nGaurishankar Jankalyan Foundation server running at http://localhost:${PORT}`);
  console.log(`  - API Health:   http://localhost:${PORT}/api/health`);
  console.log(`  - Uploads dir:  ${UPLOADS_DIR}`);
  console.log(`  - Data dir:     ${DATA_DIR}`);
  console.log(`  - Admin Email:  ${ADMIN_EMAIL}\n`);
});
