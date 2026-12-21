// All the text on the site lives here, so you can update it without touching the layout.
import { img } from './images';

export const profile = {
  // Your live web address. Link previews (LinkedIn, WhatsApp, Telegram) need it
  // to find the share image. Change it if your portfolio lives somewhere else.
  siteUrl: 'https://portfolio.easywebsofts.com',
  name: 'Amir Mohammed',
  short: 'Amir',
  title: 'AI Developer | Full-Stack & Integration Engineer',
  location: 'Addis Ababa, Ethiopia',
  email: 'Amir2mohammed12@gmail.com',
  phone: '+251 913 122 306',
  linkedin: 'https://www.linkedin.com/in/amir-mohammed-83872a144',
  github: 'https://github.com/amir935',
  // Every "Download CV" button points here. On Hostinger, upload your CV (any
  // file name) to public_html/cv/ and the newest PDF there is served.
  cvUrl: '/cv/',
};

export const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#power', label: 'Power Platform' },
  { href: '#mulesoft', label: 'MuleSoft' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
];

export const heroFacts = [
  { value: '5+', label: 'years shipping' },
  { value: '~300', label: 'engineers supported' },
  { value: '3', label: 'disciplines' },
];

export const marquee = [
  'LLM integration',
  'Retrieval-augmented generation',
  'Power Apps',
  'Power Automate',
  'Power BI',
  'MuleSoft',
  'React & Node.js',
  'SharePoint',
];

/* ---------------- Evangadi Forum case study ---------------- */

export const caseMeta = [
  { label: 'Role', value: 'Full-stack developer' },
  { label: 'Type', value: 'Web app · AI-powered' },
  { label: 'Frontend', value: 'React 19 · Vite' },
  { label: 'Backend & AI', value: 'Express · MySQL · Gemini' },
];

export const caseStats = [
  { value: 17, label: 'REST endpoints across auth, Q&A and RAG' },
  { value: 4, label: 'AI features: search, coach, fit & RAG' },
  { value: 7, label: 'Product surfaces, public to private' },
  { value: 38, label: 'UI states designed & documented' },
];

export const features = [
  {
    num: 'i. The feed',
    title: 'A dashboard that reads like a conversation',
    text: 'The home view greets the learner, surfaces quick actions, and summarises the newest threads. Your own posts carry a slim accent so you can find them at a glance.',
    ticks: [
      'Keyword search plus AI similarity search from the header',
      'Live counts: questions, replies, unanswered, yours',
      'Protected routes behind a global AuthContext',
    ],
    shots: [{ img: img.dashboard, label: '/dashboard', caption: 'Dashboard — discussion feed', alt: 'Dashboard with discussion feed', scroll: true }],
  },
  {
    num: 'ii. Asking well',
    title: 'An AI draft coach that helps people ask better',
    text: 'Good answers start with good questions. The ask page pairs a markdown editor with a checklist and optional AI suggestions, so the author always stays in control of what gets posted.',
    ticks: [
      'Markdown toolbar with live character count',
      'Validation enforced on both client and server',
      'Each new question is embedded automatically for semantic search',
    ],
    shots: [{ img: img.ask, label: '/questions/ask', caption: 'Ask a question with AI draft coach', alt: 'Ask a question page', scroll: true }],
  },
  {
    num: 'iii. The thread',
    title: 'Readable threads, related questions & answer fit',
    text: 'Questions render as rich markdown with code blocks. A sidebar recommends related threads found by vector similarity, and an "answer fit" check scores how well a draft reply actually addresses the question.',
    ticks: [
      'Cosine-similarity recommendations per question',
      'Edit and delete for questions and answers',
      'Guard rails: no answering your own question',
    ],
    shots: [{ img: img.questionDetail, label: '/questions/:questionHash', caption: 'Question detail with related questions', alt: 'Question detail page', scroll: true }],
  },
  {
    num: 'iv. Knowledge base',
    title: 'Ask your course PDFs, and get cited answers',
    text: 'A private library where learners upload readings and lab specs. Each PDF is parsed, chunked and embedded, then searchable by meaning, with AI answers grounded only in that document.',
    ticks: [
      'Upload, preview, semantic search and Ask AI in one view',
      'Per-user isolation: no one else sees your uploads',
      'Cascade delete removes the file and its vectors',
    ],
    shots: [
      { img: img.ragLibrary, label: '/rag-documents', caption: 'Knowledge base — private PDF library', alt: 'Private PDF library' },
      { img: img.ragReader, label: 'reader', caption: 'Reader with semantic search and Ask AI', alt: 'PDF reader with semantic search and Ask AI' },
    ],
  },
  {
    num: 'v. First impressions',
    title: 'Authentication with a warm welcome',
    text: 'A split-screen sign-in and register flow with Framer Motion transitions. Passwords are hashed with bcrypt, sessions use signed JWTs, and an Axios interceptor handles expired tokens globally.',
    ticks: ['Inline validation, processing and network-error states', 'Automatic token attachment and 401 redirect'],
    shots: [
      { img: img.login, label: '/auth', caption: 'Sign in', alt: 'Sign in page' },
      { img: img.register, label: '/auth?mode=register', caption: 'Create an account', alt: 'Register page' },
    ],
  },
];

export const uiStates = [
  { img: img.stateLoading, title: 'Loading', sub: 'Skeleton feed', caption: 'Loading skeletons' },
  { img: img.stateEmpty, title: 'Empty', sub: 'A friendly first step', caption: 'Empty feed' },
  { img: img.stateValidation, title: 'Validation', sub: 'Clear, inline rules', caption: 'Form validation' },
  { img: img.stateSubmitting, title: 'Submitting', sub: 'Optimistic feedback', caption: 'Submitting an answer' },
  { img: img.stateUploading, title: 'Uploading', sub: 'Progress you can trust', caption: 'Uploading a PDF' },
];

export const pipeline = [
  { title: 'Upload', text: 'PDF validated and stored per user', code: 'multer' },
  { title: 'Parse', text: 'Text extracted page by page', code: 'pdf-parse' },
  { title: 'Chunk', text: 'Overlapping paragraph windows', code: 'chunker' },
  { title: 'Embed', text: 'Vectors generated for each chunk', code: '@google/genai' },
  { title: 'Retrieve', text: 'Top-k by cosine similarity', code: 'mysql2' },
  { title: 'Answer', text: 'Grounded reply with citations', code: 'Gemini' },
];

/* ---------------- Power Platform ---------------- */
// visual: 'shot' (screenshot), 'flow' (tall screenshot that scrolls on hover),
// or an illustration name ('audit', 'recon') when client data is confidential.

export const powerProjects = [
  {
    title: 'Bus Management App',
    kicker: 'Power Apps · Canvas app',
    hue: '#f97316',
    featured: true,
    visual: 'bus',
    text: "A canvas app for running a bus company from one screen: today's bookings, departures and earnings at a glance, operators and their routes, a weekly activity calendar with the next departures, and a booking list with each trip's status.",
    tags: ['Power Apps', 'Canvas app', 'Dashboard', 'Bookings', 'Scheduling'],
  },
  {
    title: 'Field Reports App',
    kicker: 'Power Apps · Canvas app',
    hue: '#a855f7',
    visual: 'shot',
    img: img.ppFieldReports,
    caption: 'Field Reports — Power Apps canvas app',
    alt: 'Field Reports app listing hazard reports with Approved, Awaiting review and Needs info statuses',
    text: 'A mobile-friendly Canvas app where staff on the ground log safety and operations issues, such as trip hazards, fuel drips and oil leaks. Each report moves through a review workflow: Awaiting review, Needs info, then Approved.',
    tags: ['Power Apps', 'Canvas app', 'Review workflow'],
  },
  {
    title: 'Audit Application',
    kicker: 'Power Apps · SharePoint',
    hue: '#d946ef',
    visual: 'audit',
    text: 'A Canvas app where auditors score each criterion, record deviations as they find them, and save everything to SharePoint, so every audit is consistent and traceable.',
    tags: ['Power Apps', 'SharePoint lists', 'Scored criteria'],
  },
  {
    title: 'Audit Dashboard',
    kicker: 'Power BI',
    hue: '#f2c811',
    visual: 'shot',
    img: img.ppAuditDashboard,
    caption: 'Audit dashboard — Power BI',
    alt: 'Power BI dashboard with audit status, scope and age-bucket charts by audit name',
    text: "A Power BI dashboard that tracks status, scope and age buckets (under 90 days to over 270) across many audits, giving managers one place to see what's open, what's late and where to focus.",
    tags: ['Power BI', 'Data modelling', 'Age buckets'],
  },
  {
    title: 'Purchase-Order Processing Flow',
    kicker: 'Power Automate · SharePoint',
    hue: '#3b82f6',
    visual: 'flow',
    img: img.ppPoFlow,
    caption: 'Purchase-order processing — Power Automate flow',
    alt: 'Power Automate flow that gets, cleans and merges domestic and international PO CSV files, then processes each item',
    text: 'A scheduled flow that pulls the domestic and international PO CSV files from SharePoint, cleans each one, merges them into a single dataset and then processes every PO line, with no copy-and-paste needed.',
    tags: ['Power Automate', 'Scheduled flow', 'SharePoint', 'CSV parsing'],
  },
  {
    title: 'Approval Workflow with Escalation',
    kicker: 'Power Automate · SharePoint · Approvals',
    hue: '#22c55e',
    visual: 'flow',
    img: img.ppApprovalFlow,
    caption: 'Approval workflow with escalation — Power Automate flow',
    alt: 'Power Automate flow: SharePoint trigger, manager lookup in a try/catch scope, manager approval, escalation and finance approval branches, then update item',
    text: "Starts when a request is added to SharePoint. It looks up the requester's manager inside a Try/Catch scope with a fallback, sends the approval, then branches for escalations and for requests that need an extra finance sign-off, before writing the final status back to the item.",
    tags: ['Power Automate', 'Approvals', 'Try/Catch', 'SharePoint'],
  },
  {
    title: 'DM-to-GL Reconciliation',
    kicker: 'Power Apps · Power Automate · Office Scripts',
    hue: '#0ea5e9',
    visual: 'recon',
    text: 'Replaced a manual Excel VLOOKUP routine with an automated reconciliation. Office Scripts prepare the data, Power Automate runs the checks, and mismatches are flagged as exceptions for review.',
    tags: ['Power Apps', 'Power Automate', 'SharePoint', 'Office Scripts'],
  },
];

/* ---------------- MuleSoft ---------------- */

export const muleProjects = [
  {
    title: 'Phone Verification Batch Job',
    kicker: 'MuleSoft · Batch · Anypoint Studio',
    hue: '#00a0df',
    wide: true,
    visual: 'shot',
    img: img.mulePhoneVerification,
    caption: 'Phone verification batch job — MuleSoft flow',
    alt: 'MuleSoft flow: HTTP listener, transform, batch job with choice routing, regex validation and HTTP request in a try scope, error handlers, aggregators and database inserts',
    text: 'A batch job that verifies phone numbers at scale. Records are routed by department, checked against a regex and then confirmed with an external verification API. Valid numbers are written to the database in bulk through aggregators, while bad formats are caught with On Error Continue, saved and logged so the batch keeps running.',
    tags: ['MuleSoft', 'Batch processing', 'Error handling', 'HTTP Request', 'Database'],
  },
  {
    title: 'Configurable Data Masking',
    kicker: 'DataWeave 2.0 · MuleSoft',
    hue: '#a78bfa',
    wide: true,
    visual: 'shot',
    img: img.muleDataweaveMask,
    caption: 'Data masking — DataWeave transform',
    alt: 'DataWeave script with a recursive MaskData function that masks objects, strings and arrays based on the program query parameter',
    text: 'A reusable DataWeave function that walks any JSON payload recursively (objects, arrays and strings) and masks sensitive values. The program passed in the request decides the rule: full mask, partial mask that keeps the first characters, or value-only masking, using a shared function module.',
    tags: ['DataWeave 2.0', 'Recursion', 'Data privacy', 'Reusable modules'],
  },
];

/* ---------------- Experience ---------------- */

export const experience = [
  {
    when: '2024 – Present',
    where: 'Evangadi Inc. · Addis Ababa',
    role: 'Software Engineer & Technical Mentor',
    points: [
      'Built a Tutor Session Management System (React/Vite, Node.js/Express, MySQL, JWT) with role-based access and session workflows',
      'Built a video and audio review tool with checklists, automated notifications, bi-weekly summaries and Word export',
      'Build AI features with the Anthropic API, using prompt engineering and tool integration',
      'Consult on MuleSoft and AI development (RAG, tool use, MCP) and have supported ~300 engineers in MuleSoft',
    ],
  },
  {
    when: '2025 – Present',
    where: 'Freelance · US-based client',
    role: 'Power Platform Consultant',
    points: [
      'Built a DM-to-GL reconciliation solution with Power Apps, Power Automate, SharePoint and Office Scripts',
      'Built a scored audit application in Power Apps with deviation tracking',
      'Delivered a Power BI dashboard covering audit status, scope and aging',
    ],
  },
  {
    when: '2021 – 2024',
    where: 'Craft Software',
    role: 'MuleSoft Integration Specialist & Consultant',
    points: [
      'Delivered end-to-end MuleSoft integrations, including Salesforce data migrations and on-premise-to-cloud database migrations',
      'Designed real-time and async Mule flows with DataWeave, and deployed them to CloudHub with monitoring and rollback strategies',
      'Built Dell Boomi processes linking Salesforce, databases and SFTP, and managed API proxies and security policies in Apigee',
      'Developed Java web applications with Spring, Hibernate and Servlets',
    ],
  },
];

/* ---------------- More projects ---------------- */

// Each project card: `tag` is the badge, `tech` the chips. `cover` is optional:
// add a screenshot to /assets, export it in lib/images.js and set `cover: img.yourShot`.
// Without one, the card draws a cover from the tag. On hover, the cover shows an eye
// (opens `demo` if set, otherwise enlarges the cover image) and a GitHub icon (`github`).
export const projects = [
  { tag: 'AI', title: 'AI-Integrated Evangadi Forum', text: 'Full-stack Q&A community with auth, markdown threads, semantic search on question embeddings, an AI draft coach and RAG over course documents.', tech: ['React', 'Express', 'MySQL', 'Gemini', 'RAG'], cover: img.forumCover, demo: 'https://forum.easywebsofts.com', github: 'https://github.com/amir935/Evangadi_Forum' },
  { tag: 'Web', title: 'Netflix Clone', text: 'Netflix-style streaming UI in React with a hero banner, a slideshow and trending and genre rows, filled with live movie data from the TMDB API.', tech: ['React', 'Vite', 'Axios', 'TMDB API', 'Swiper'], cover: img.netflixClone, demo: 'https://movieflix.easywebsofts.com/', github: 'https://github.com/amir935/Netflix-clone' },
  { tag: 'AI', title: 'AI Chat Application', text: 'React/Vite front end and Express back end with auth, a streaming chat UI and Gemini behind a server-side API.', tech: ['React', 'Vite', 'Express', 'Gemini'], cover: img.aiChat, demo: 'https://chat-bot.easywebsofts.com', github: 'https://github.com/amir935/chatGpt-clone' },
  { tag: 'AI', title: 'Study Helper Telegram Bot', text: 'Python bot that gives grade 9–12 students homework help in Amharic and English through an LLM.', tech: ['Python', 'Telegram Bot', 'LLM'], github: 'https://github.com/amir935/study-helper' },
  { tag: 'Full-stack', title: 'Scholarship Interview Evaluation', text: 'Scores scholarship applicants live during video interviews: 10 rated questions in English and Amharic, pass/fail eligibility criteria, autosave, and a one-click Excel export of scores and comments.', tech: ['React', 'Express', 'MySQL', 'ExcelJS'], cover: img.interviewSheet, github: 'https://github.com/amir935/evangadi-interview' },
  { tag: 'Full-stack', title: 'Tutor Coordination Platform', text: 'Weekly scheduling, video review checklist, role-based access and an admin review panel (React, Node.js, MySQL).', tech: ['React', 'Node.js', 'MySQL'], cover: img.tutorSchedule, demo: 'https://evangadi.easywebsofts.com/', github: 'https://github.com/amir935/evangadi' },
  { tag: 'Integration', title: 'Phone Verification API', text: "MuleSoft API for verifying users' phone numbers, built as part of an end-to-end integration project.", tech: ['MuleSoft', 'Batch', 'REST API'], cover: img.mulePhoneVerification, github: 'https://github.com/amir935/phone_verify' },
  { tag: 'Integration', title: 'COVID-19 Tracking Integration', text: 'Mule batch job that picks up new COVID-19 case files, validates each record against a database, creates cases in Salesforce and routes failures to their own table, plus a Bulk API v2 load flow.', tech: ['MuleSoft', 'DataWeave', 'Batch', 'Salesforce'], cover: img.covidFlow, github: 'https://github.com/amir935/covide-shime' },
  { tag: 'Integration', title: 'Pharmacord API', text: 'Reworked DataWeave transformations in an API where a Java service issued JWTs and MuleSoft ran the flows.', tech: ['MuleSoft', 'DataWeave', 'Java', 'JWT'], cover: img.muleDataweaveMask, github: 'https://github.com/amir935/project' },
];

/* ---------------- Stack ---------------- */

export const stack = [
  { title: 'Frontend', sub: 'Interface & interaction', tags: ['Next.js', 'React 19', 'Vite', 'React Router 7', 'Framer Motion', 'Axios', 'React Markdown', 'Lucide', 'Vitest', 'Testing Library'] },
  { title: 'Backend', sub: 'APIs, data & security', tags: ['Node.js', 'Express', 'Java / Spring Boot', 'Python', 'MySQL', 'MongoDB', 'JWT', 'REST APIs'] },
  { title: 'AI', sub: 'LLMs in real products', tags: ['Anthropic API', 'Google Gemini', 'RAG', 'Embeddings', 'Tool use', 'MCP', 'Prompt engineering'] },
  { title: 'Integration', sub: 'Systems that talk to each other', tags: ['MuleSoft Anypoint', 'DataWeave', 'CloudHub', 'Dell Boomi', 'Apigee', 'Salesforce', 'ActiveMQ', 'REST & SOAP'] },
  { title: 'Power Platform', sub: 'Low-code automation', tags: ['Power Apps', 'Power Automate', 'Power BI', 'SharePoint', 'SPFx', 'Office Scripts'] },
];

/* ---------------- Gallery ---------------- */

export const gallery = [
  { img: img.landing, caption: 'Landing page', path: '/' },
  { img: img.login, caption: 'Sign in', path: '/auth' },
  { img: img.questionDetail, caption: 'Question detail', path: '/questions/:id' },
  { img: img.myQuestions, caption: 'Your topics', path: '/my-questions' },
  { img: img.ragReader, caption: 'Knowledge base', path: '/rag-documents' },
  { img: img.ask, caption: 'Ask a question', path: '/questions/ask' },
  { img: img.register, caption: 'Register', path: '/auth' },
];
