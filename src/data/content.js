// -----------------------------------------------------------------------------
// All page content lives here. Everything is sourced from the resume.
// -----------------------------------------------------------------------------

export const about = {
  paragraphs: [
    'I’m a Full-Stack Developer and final-stretch B.Tech student in Artificial Intelligence & Data Science at Chennai Institute of Technology.',
    'I’ve shipped production websites end to end — a corporate site for Minaliya on Next.js and a scroll-driven experience for Voko Run Club on React — and I’m comfortable moving across the stack from UI to API to database.',
    'Alongside product work I do applied ML research: neural-network intrusion detection, and lightweight attention modules for photoacoustic image reconstruction.',
  ],
}

export const education = {
  school: 'Chennai Institute of Technology',
  degree: 'B.Tech — Artificial Intelligence & Data Science',
  period: '2023 – 2027',
  score: 'CGPA 7.76 / 10',
}

export const stats = [
  { value: 7.76, suffix: ' / 10', label: 'CGPA' },
  { value: 2000, prefix: '', suffix: '+', label: 'Student events coordinated' },
  { value: 1000, suffix: '+', label: 'Symposium participants managed' },
  { value: 15, suffix: '', label: 'U-Net variants designed in research' },
]

export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'C++', 'C', 'PHP', 'Swift', 'HTML5', 'CSS3'],
  },
  {
    group: 'Core CS',
    items: ['OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap 5', 'Three.js', 'Vite'],
  },
  {
    group: 'Backend & Frameworks',
    items: ['Node.js', 'Express.js', 'NestJS', '.NET'],
  },
  {
    group: 'Databases',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Supabase', 'SQLite', 'Firebase'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['Docker', 'AWS', 'Google Cloud', 'Azure', 'Vercel', 'Jenkins', 'Git', 'GitHub'],
  },
  {
    group: 'AI/ML & Data',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV', 'Pandas', 'NumPy', 'Matplotlib'],
  },
]

// Continuous marquee row under the skills grid.
export const marqueeSkills = [
  'React',
  'Next.js',
  'Three.js',
  'Node.js',
  'Express.js',
  'NestJS',
  'Tailwind CSS',
  'MongoDB',
  'PostgreSQL',
  'Docker',
  'AWS',
  'Google Cloud',
  'PyTorch',
  'TensorFlow',
  'scikit-learn',
  'OpenCV',
  'Python',
  'Java',
]

export const experience = [
  {
    company: 'Shibaura Institute of Technology',
    role: 'Research & Project Intern',
    period: 'Jul 2026 – Aug 2026',
    location: 'Japan (Onsite)',
    points: [
      'Designed 15 U-Net variants for sparse-view photoacoustic tomography reconstruction.',
      'Developed a novel hybrid attention module matching 94% of CBAM’s SSIM gain with a 95% parameter reduction.',
      'Built a Radon-based simulation pipeline and a 100% accurate CNN classifier for adaptive reconstruction.',
    ],
  },
  {
    company: 'Thanthi TV',
    role: '2026 Election Data Operations',
    period: 'May 2026',
    location: 'Chennai (Onsite)',
    points: [
      'Handled live election data entry and real-time result updates during election coverage.',
      'Monitored incoming result data for accuracy, consistency, and timely broadcasting support.',
      'Supported software-based election data handling processes for real-time reporting and analysis.',
    ],
  },
  {
    company: 'Chennai Institute of Technology',
    role: 'Research Intern',
    period: 'May 2025 – Jun 2025',
    location: 'Chennai (Onsite)',
    points: [
      'Authored a review paper on neural-network-based intrusion detection systems, evaluating CNN, RNN, and GNN architectures for enterprise network security.',
      'Examined real-time deployment challenges, adversarial robustness, and explainable AI to outline scalable, resilient IDS design approaches.',
    ],
  },
  {
    company: 'Ogrelix',
    role: 'Web Development Intern',
    period: 'Jun 2024 – Jul 2024',
    location: 'Chennai (Hybrid)',
    points: [
      'Full-stack developer with hands-on experience building a centralized classroom management platform.',
      'Skilled across both front-end and back-end development, with a focus on practical, usable solutions.',
    ],
  },
]

// Personal / open-source projects, sourced from github.com/AmbrishJr.
// `link` always points straight at the GitHub repo.
export const projects = [
  {
    name: 'Anomaly Lens — Multimodal Edge AI for Visual Quality Inspection',
    blurb:
      'Edge-deployed visual inspection system detecting quality defects in real time with a lightweight computer-vision pipeline, plus a RAG-powered LLM reasoning layer over a vector DB that auto-generates root-cause analysis for each defect.',
    stack: ['OpenCV', 'Edge AI', 'RAG', 'Vector DB', 'LLM Reasoning', 'ML Pipeline'],
    link: 'https://github.com/AmbrishJr/ANOMALY-LENS---Multimodal-Edge-AI-for-Visual-Quality-Inspection-with-RAG-Powered-Root-Cause-Analysis',
    tag: 'Python',
  },
  {
    name: 'SimCBAM — Photoacoustic Image Reconstruction for Blood Vessels',
    blurb:
      "A hybrid attention module for sparse-view photoacoustic tomography reconstruction of human blood vessels, built and evaluated across 15 U-Net variants — matching 94% of CBAM's SSIM gain with a 95% parameter reduction.",
    stack: ['PyTorch', 'U-Net', 'Attention Mechanisms', 'Image Reconstruction'],
    link: 'https://github.com/AmbrishJr/SimCBAM-sparse-view-vessel-reconstruction',
    tag: 'Python',
  },
  {
    name: 'Machine Learning Indian Sign Language Model with 3D Avatar',
    blurb:
      'Web app that translates speech and text into Indian Sign Language using animated 3D avatars, with real-time translation and interactive learning modules — improving digital accessibility for the deaf community.',
    stack: ['React.js', 'Three.js', 'WebGL', 'Node.js', 'Express.js', 'MongoDB', 'ML'],
    link: 'https://github.com/AmbrishJr/Machine-Learning-Indian-Sign-Language-Model-with-3D-avatar-',
    liveLink: 'https://isl-app-with-3-d-avatar.vercel.app/',
    tag: 'JavaScript',
  },
  {
    name: 'Smart Attendance System — Face Recognition + RFID',
    blurb:
      'Hybrid attendance system combining facial recognition with RFID verification for accurate, tamper-resistant tracking. Haar Cascade + LBPH/FaceNet for detection and recognition, with a TensorFlow pipeline for training and inference.',
    stack: ['Python', 'OpenCV', 'Haar Cascade', 'LBPH', 'FaceNet', 'TensorFlow', 'NumPy'],
    link: 'https://github.com/AmbrishJr/SMART-ATTENDENCE-SYSTEM-',
    tag: 'Python',
  },
  {
    name: 'AICoach — AI Interview Assistant',
    blurb:
      'Full-stack interview practice platform with live in-browser coaching: MediaPipe BlazeFace checks framing and eye contact while the Web Speech API scores pace, filler words and silences. Adds a Groq-powered coach chatbot, session analytics, tech-news summaries and real session-based auth.',
    stack: ['React', 'TypeScript', 'MediaPipe', 'Web Speech API', 'Groq', 'Express', 'Drizzle'],
    link: 'https://github.com/AmbrishJr/AI-INTERVIEW-ASSISTANT',
    liveLink: 'https://ai-interview-assistant-green.vercel.app',
    tag: 'TypeScript',
  },
  {
    name: 'AutoRCA-X — Agentic Debugger',
    blurb:
      'Multi-agent debugging workspace that takes an error log to a reviewed code fix. Seven LangGraph agents run triage → evidence → memory → analysis → fix → validation → report over read-only source, with SQLite incident history, streaming progress and human approval gating — every fix backed by real failing-before / passing-after tests.',
    stack: ['LangGraph', 'Python', 'Next.js', 'SQLite', 'OpenAI', 'Gemini', 'SSE'],
    link: 'https://github.com/AmbrishJr/Agentic-Debugger-An-AI-Powered-Multi-Agent-System-for-Automated-Root-Cause-Analysis-and-Code-Repai',
    liveLink: 'https://autorca-frontend.vercel.app/',
    tag: 'Python',
  },
  {
    name: 'Neural IDS — Enterprise Intrusion Detection',
    blurb:
      'Research code for a paper on enterprise network intrusion detection — benchmarks MLP, CNN-1D, BiLSTM, CNN-LSTM, ensembles and autoencoders against classical baselines on UNSW-NB15, scored on macro-F1, MCC, FPR, ROC-AUC, PR-AUC and per-flow inference latency.',
    stack: ['Python', 'PyTorch', 'Scikit-learn', 'UNSW-NB15', 'Research'],
    link: 'https://github.com/AmbrishJr/Neural-IDS-Enterprise',
    tag: 'Python',
  },
  {
    name: 'Concentration Tracker — Attention & Cheating Detector',
    blurb:
      'Real-time attention monitor built on MediaPipe FaceMesh that fuses eye-aspect-ratio blink detection, iris gaze tracking and head-pose estimation into a weighted concentration score, with a live overlay, distraction warnings and a 468-point landmark wireframe.',
    stack: ['Python', 'MediaPipe', 'OpenCV', 'Computer Vision'],
    link: 'https://github.com/AmbrishJr/Conecntration-Tracker-and-Interview-Cheating-Detector-',
    tag: 'Python',
  },
  {
    name: 'Drowsiness Detection System',
    blurb:
      'Driver drowsiness detector that watches for prolonged eye closure using Haar Cascade face and eye detection and fires an audio alert before fatigue turns dangerous — a lightweight OpenCV + Pygame pipeline that runs on a plain webcam.',
    stack: ['Python', 'OpenCV', 'Haar Cascade', 'Pygame'],
    link: 'https://github.com/AmbrishJr/Drowsiness-Detection-System',
    tag: 'Python',
  },
]

// Client / freelance web development work.
// `repoLink` is optional — leave it null for private repos.
export const freelanceProjects = [
  {
    name: 'Minaliya Oils',
    blurb:
      'Responsive corporate website designed, built, and deployed end to end on Next.js — modern UI, intuitive navigation, and full mobile responsiveness. Managed the project from requirements to launch.',
    stack: ['Next.js', 'UI/UX', 'Deployment'],
    liveLink: 'https://www.minaliya.com',
    repoLink: null,
  },
  {
    name: 'Voko Run Club',
    blurb:
      'Dynamic website for a Chennai-based run club, built with reusable React components and smooth scroll-based transitions for an engaging, interactive experience.',
    stack: ['React.js', 'Scroll animation', 'Responsive UI'],
    liveLink: 'https://www.vokoclub.in',
    repoLink: null,
  },
  {
    name: 'CLUB SZN',
    blurb:
      'Event booking platform for a Chennai social community. Members can browse events, book tickets, and pay via UPI. Organizers use a dashboard to verify payments and scan QR tickets at the door.',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    liveLink: 'https://clubszn.in',
    repoLink: null,
  },
]

export const codingProfiles = [
  {
    platform: 'LeetCode',
    handle: 'Ambrishs_26',
    url: 'https://leetcode.com/u/Ambrishs_26/',
    solved: '500+ problems',
    rating: 'Max Rating: 1736',
    highlight: 'Top 18.73% · Global Rank: 1,62,588',
  },
  {
    platform: 'CodeChef',
    handle: 'ambrishs06',
    url: 'https://www.codechef.com/users/ambrishs06',
    solved: '500+ problems',
    rating: 'Max Rating: 1628',
    highlight: '3 Stars · Global Rank: 12,655',
  },
]

export const achievements = [
  {
    title: 'TCS CodeVita — Season 13',
    detail: 'Cleared Round 1 & Round 2. All-India Rank 5303.',
  },
  {
    title: 'Rajasthan Digifest × TiE Global Hackathon',
    detail: 'Finalist.',
  },
  {
    title: 'Google Big Code 2026',
    detail: 'Cleared Round 1 — Top 1000 students.',
  },
]

export const certifications = [
  { name: 'CCNA: Enterprise Networking, Security & Automation', issuer: 'Cisco', date: 'Nov 2025' },
  { name: 'Python Essentials 1 & 2', issuer: 'Cisco', date: 'May 2026' },
  { name: 'Introduction to Modern AI', issuer: 'Cisco', date: 'Jun 2026' },
  { name: 'CyberOps Associate', issuer: 'Cisco', date: 'Jun 2026' },
  { name: 'Cloud Computing', issuer: 'NPTEL', date: 'Oct 2024' },
  { name: 'Reinforcement Learning', issuer: 'NPTEL', date: 'Nov 2025' },
]

export const languages = [
  { name: 'English', level: 'Proficient' },
  { name: 'Kannada', level: 'Native' },
  { name: 'Hindi', level: 'Intermediate' },
  { name: 'Japanese (JLPT N4)', level: 'Beginner — learning' },
]

export const volunteering = [
  {
    org: 'Yuvenza Youth Club',
    note: 'Coordinated and managed 2000+ student events — planning and execution.',
    year: '2024',
  },
  {
    org: 'Takshashila Cultural Fest',
    note: 'Sponsorship coordination, outreach, and sponsor management.',
    year: '2024 – 2025',
  },
  {
    org: 'Talos Technical Symposium',
    note: 'Organized technical events and coordinated 1000+ participants.',
    year: '2025',
  },
]
