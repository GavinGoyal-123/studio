export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  postedDate: string;
  description: string;
  logo: string;
};

export type Internship = Job;

export type Alumni = {
  id: string;
  name: string;
  avatar: string;
  company: string;
  role: string;
  field: string;
  graduationYear: number;
};

export const jobs: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Developer',
    company: 'Innovate Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    postedDate: '2 days ago',
    logo: 'company-logo-1',
    description: `Innovate Inc. is seeking a Senior Frontend Developer to build and maintain our next-generation web applications. You will work with a team of talented engineers to design and implement user-facing features. Requirements: 5+ years of experience with React, TypeScript, and modern JavaScript frameworks. Strong understanding of web performance and accessibility.`,
  },
  {
    id: 'job-2',
    title: 'Backend Engineer (Node.js)',
    company: 'Data Solutions LLC',
    location: 'New York, NY',
    type: 'Full-time',
    postedDate: '5 days ago',
    logo: 'company-logo-2',
    description: `Join Data Solutions LLC as a Backend Engineer. You will be responsible for developing and maintaining our server-side logic, defining and maintaining our central database, and ensuring high performance and responsiveness to requests from the front-end. Requirements: Proficiency in Node.js, experience with RESTful APIs, and knowledge of SQL/NoSQL databases.`,
  },
  {
    id: 'job-3',
    title: 'UX/UI Designer',
    company: 'Creative Minds',
    location: 'Remote',
    type: 'Contract',
    postedDate: '1 week ago',
    logo: 'company-logo-3',
    description: `Creative Minds is looking for a talented UX/UI Designer to create amazing user experiences. The ideal candidate should have an eye for clean and artful design, possess superior UI skills and be able to translate high-level requirements into interaction flows and artifacts. Requirements: A strong portfolio of successful UX/UI design projects. Proficiency in Figma, Sketch, or Adobe XD.`,
  },
  {
    id: 'job-4',
    title: 'Product Manager',
    company: 'Synergy Corp.',
    location: 'Austin, TX',
    type: 'Full-time',
    postedDate: '1 day ago',
    logo: 'company-logo-4',
    description: `We are looking for an experienced Product Manager to join our team. You will be responsible for the product planning and execution throughout the Product Lifecycle, including: gathering and prioritizing product and customer requirements, defining the product vision, and working closely with engineering, sales, marketing and support to ensure revenue and customer satisfaction goals are met.`,
  },
];

export const internships: Internship[] = [
  {
    id: 'int-1',
    title: 'Software Engineering Intern',
    company: 'Innovate Inc.',
    location: 'San Francisco, CA',
    type: 'Part-time',
    postedDate: '3 days ago',
    logo: 'company-logo-1',
    description: `An exciting opportunity for students to gain hands-on experience in software development. You will work on real projects and be mentored by our senior engineers. Requirements: Currently pursuing a degree in Computer Science or related field. Basic knowledge of a programming language like Python or JavaScript.`,
  },
  {
    id: 'int-2',
    title: 'Data Science Intern',
    company: 'Data Solutions LLC',
    location: 'New York, NY',
    type: 'Part-time',
    postedDate: '1 week ago',
    logo: 'company-logo-2',
    description: `As a Data Science Intern, you will assist our data team in collecting, cleaning, and analyzing data to derive meaningful insights. Requirements: Enrolled in a quantitative field like Statistics, Mathematics, or Computer Science. Familiarity with Python (Pandas, NumPy) and SQL.`,
  },
  {
    id: 'int-3',
    title: 'Marketing Intern',
    company: 'Creative Minds',
    location: 'Remote',
    type: 'Part-time',
    postedDate: '4 days ago',
    logo: 'company-logo-3',
    description: `Our Marketing team is looking for an enthusiastic intern to help with our digital marketing campaigns. This is a great opportunity to learn about social media marketing, content creation, and SEO. Requirements: Excellent communication skills. Passion for marketing and social media trends.`,
  },
];

export const alumni: Alumni[] = [
  {
    id: 'alum-1',
    name: 'Jane Doe',
    avatar: 'user-avatar-1',
    company: 'Google',
    role: 'Senior Software Engineer',
    field: 'Tech',
    graduationYear: 2018,
  },
  {
    id: 'alum-2',
    name: 'John Smith',
    avatar: 'user-avatar-2',
    company: 'McKinsey & Company',
    role: 'Management Consultant',
    field: 'Consulting',
    graduationYear: 2020,
  },
  {
    id: 'alum-3',
    name: 'Emily Jones',
    avatar: 'user-avatar-3',
    company: 'Goldman Sachs',
    role: 'Investment Banking Analyst',
    field: 'Finance',
    graduationYear: 2021,
  },
];

export const userProfile = {
  name: 'Alex Ray',
  email: 'alex.ray@university.edu',
  skills: 'React, TypeScript, Node.js, UI/UX Design Principles, Figma',
  education: 'B.S. in Computer Science, University of Example (2020 - 2024)',
  experience: 'Software Engineer Intern at Tech Corp (Summer 2023). Developed and maintained features for a customer-facing web application.',
  resumeText: `Alex Ray
alex.ray@university.edu | (123) 456-7890 | linkedin.com/in/alexray

Education
B.S. in Computer Science, University of Example (Expected Graduation: May 2024)
GPA: 3.8/4.0

Skills
Languages: JavaScript, TypeScript, Python, HTML/CSS
Frameworks & Libraries: React, Node.js, Express.js
Tools: Git, Docker, Figma, Webpack

Experience
Software Engineer Intern | Tech Corp | Summer 2023
- Developed and shipped 5+ new features for a customer-facing web application using React and TypeScript.
- Collaborated with a team of 10 engineers in an agile environment, participating in daily stand-ups and sprint planning.
- Improved application performance by 15% by optimizing API calls and implementing code-splitting.

Projects
Personal Portfolio Website
- Designed and built a responsive personal portfolio using Next.js and Tailwind CSS to showcase my projects and skills.
`,
};
