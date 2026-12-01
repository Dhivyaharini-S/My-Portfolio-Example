// =====================================================================
// EDIT YOUR CONTENT HERE. Every section of the site reads from this file.
// Everything below comes from the resume. Add more only when it is true.
// =====================================================================

export const profile = {
  name: 'S. Dhivyaharini',
  fullName: 'Dhivyaharini Senthil Ganesh', // as written on the resume
  role: 'UI/UX Developer | AI Enthusiast | Full Stack Developer',
  tagline: 'Designing Better Experiences. Building Intelligent Solutions.',
  intro:
    'B.Sc. AI and Data Science student from Salem, building user-focused web applications with React.js, ASP.NET Core and AI coding tools.',
  location: 'Salem, Tamil Nadu, India',
  email: 'harini0909slm@gmail.com',
  photo: '/assets/images/profile.webp',
  photoFallback: '/assets/images/profile.jpg',
  resumePdf: '/assets/Resume_Dhivyaharini.pdf',
  resumePreviews: ['/assets/images/resume-1.jpg', '/assets/images/resume-2.jpg'],
}

// Leave a link as '' to hide its icon. Add your GitHub URL below.
export const socials = {
  linkedin: 'https://linkedin.com/in/dhivyaharinisenthilganesh',
  github: '',
}

export const about = {
  paragraphs: [
    'I am a B.Sc. student in Artificial Intelligence and Data Science at Padmavani Arts and Science College for Women (2023 to 2026), with a CGPA of 8.92. I completed my higher secondary studies at Govt Girls Higher Secondary School with 75.3%.',
    'I am trained in web technologies, UI/UX design, React.js and prompt engineering. My focus is Hybrid AI Full Stack development: building with ASP.NET Core and using AI coding tools to move from idea to working application faster.',
    'I enjoy designing interfaces that are clear to use and building the application behind them. My goal is to grow as a full stack developer who creates practical, user-focused web applications with AI-assisted development.',
  ],
  facts: [
    { label: 'Degree', value: 'B.Sc. AI and Data Science' },
    { label: 'CGPA', value: '8.92' },
    { label: 'College', value: 'Padmavani Arts and Science College for Women' },
    { label: 'Languages', value: 'Tamil, English, Kannada' },
  ],
  languages: [
    { name: 'Tamil', level: 'Read, write and speak' },
    { name: 'English', level: 'Read, write and speak' },
    { name: 'Kannada', level: 'Speak' },
  ],
}

// Skills come only from the resume.
export const skills = [
  {
    title: 'Frontend Development',
    icon: 'layout',
    items: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React.js'],
  },
  {
    title: 'Backend Development',
    icon: 'server',
    items: ['C#', 'ASP.NET Core', 'MVC'],
  },
  {
    title: 'Database Management',
    icon: 'database',
    items: ['MS SQL'],
  },
  {
    title: 'Programming Foundation',
    icon: 'code',
    items: ['C', 'C++', 'OOPs'],
  },
  {
    title: 'UI/UX Design',
    icon: 'pen',
    items: ['UI/UX Design'],
  },
  {
    title: 'AI Tools and Technologies',
    icon: 'spark',
    items: ['Prompt Engineering', 'ChatGPT', 'Gemini', 'Google Flow', 'Claude', 'Devin', 'Copilot', 'GitHub'],
  },
]

export const interests = [
  {
    title: 'UI/UX Design',
    icon: 'pen',
    text: 'Creating interfaces that are simple to understand and pleasant to use.',
  },
  {
    title: 'Artificial Intelligence',
    icon: 'brain',
    text: 'Learning how AI and data science can solve everyday problems.',
  },
  {
    title: 'Full Stack Development',
    icon: 'layers',
    text: 'Building both the interface and the application logic behind it.',
  },
  {
    title: 'Web Application Development',
    icon: 'globe',
    text: 'Developing practical web applications with React.js and ASP.NET Core.',
  },
  {
    title: 'AI-Powered Solutions',
    icon: 'spark',
    text: 'Using AI coding tools to build and improve software with AI-assisted development.',
  },
  {
    title: 'Prompt Engineering',
    icon: 'chat',
    text: 'Writing clear prompts to get useful results from AI tools. Completed a traineeship in it.',
  },
]

// Projects named in the resume. Only fill the optional fields once they are true:
//   tech: [], features: [], github: '', demo: '', image: '/assets/projects/your-file.webp'
export const projects = [
  {
    title: 'Movies App',
    type: 'React.js training project',
    description:
      'A movie application with a dedicated sign-in screen for accessing the app, scored 80% during the internship.',
    tech: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    features: [],
    github: 'https://github.com/Dhivyaharini-S/Movie-App',
    demo: 'https://movie-app-rouge-ten-88.vercel.app/',
    image: '/assets/projects/movies-app.png',
    imageFit: 'contain',
  },
  {
    title: 'Sketch Prompt',
    type: 'Prompt engineering project',
    description:
      'Project built during the Prompt Engineering traineeship at AI ALIA / SOFTECH, scored 95%.',
    tech: ['Prompt Engineering'],
    features: [],
    github: 'https://github.com/Dhivyaharini-S/Sketch-Prompt',
    demo: 'https://sketch-prompt-six.vercel.app',
    image: '/assets/projects/sketch-prompt.png',
  },
]

// Certificates, training, achievements. Add "image" (e.g. '/assets/certificates/name.webp')
// and "link" (credential URL) when you have them.
export const certificates = [
  {
    title: 'Hybrid AI Full Stack Developer using AI Coding Tools',
    issuer: 'AI ALIA / SOFTECH',
    kind: 'Internship',
    date: 'Aug 2026 to Nov 2026',
    detail: '4 months. Stipend-based, real-time development.',
    image: '',
    link: '',
  },
  {
    title: 'Prompt Engineering Traineeship',
    issuer: 'AI ALIA / SOFTECH',
    kind: 'Training',
    date: '3 months',
    detail: 'Assignment 100%, assessment 86%, project score 95% (Sketch Prompt).',
    image: '/assets/certificates/prompt-engineering-traineeship.png',
    link: 'https://aialia.com/certificates/training/aipe07202601.pdf',
  },
  {
    title: 'UI/UX Developer | React JS Training',
    issuer: 'AI ALIA / SOFTECH',
    kind: 'Training',
    date: '3 months',
    detail: 'Assignment 95%, assessment 91%. Project score 80% (Movies App).',
    image: '/assets/certificates/ui-react-js-training.png',
    link: 'https://aialia.com/certificates/training/uirj05202601.pdf',
  },
  {
    title: 'Best UI/UX Developer Award',
    issuer: 'AI ALIA Anniversary',
    kind: 'Achievement',
    date: '',
    detail: 'Recognition received at the AI ALIA anniversary.',
    image: '/assets/certificates/best-uiux-developer-award.png',
    link: 'https://aialia.com/certificates/awards/aiawd06202601.pdf',
  },
 ]

// Resume lists these under certifications; issuer and dates are not stated, so they are left blank.
export const licenses = [
  {
    name: 'Data Visualization Using AI Tools',
    issuer: '',
    date: '',
    credentialId: '',
    link: '',
    note: 'External AI certification. Also attended as a workshop.',
  },
   {
    name: 'Typing, Junior Grade (English)',
    issuer: '',
    date: '',
    credentialId: '',
    link: '',
    note: 'Additional certification.',
  },
  {
    name: 'Claude 101 Badge',
    issuer: 'Claude AI',
    date: '12.10.2026',
    credentialId: 'e33377134e2836fc583e2f1a6a4b4d5b',
    link: 'https://academy.claude.com/verify/e33377134e2836fc583e2f1a6a4b4d5b',
    note: 'Badge earned for completing the Claude 101 course.',
  },
  {
    name: 'Claude Code 101 Badge',
    issuer: 'Claude AI',
    date: '20.11.2026',
    credentialId: '2e0fae8751b148fb7ad135bab2b744f1',
    link: 'https://academy.claude.com/verify/2e0fae8751b148fb7ad135bab2b744f1',
    note: 'Badge earned for completing the Claude Code 101 course.',
  },
  {
    name: 'Typing, Senior Grade (English)',
    issuer: '',
    date: '',
    credentialId: '',
    link: '',
    note: 'Additional certification.',
   }
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'interests', label: 'Interests' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]
