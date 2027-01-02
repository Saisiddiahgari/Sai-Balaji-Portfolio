// Replace empty values with your verified details. Empty links stay disabled.
export const profile = { name: 'Sai Balaji', role: 'Full Stack Developer', location: 'Hyderabad, India', email: 'siddiahgarisai@gmail.com', github: 'https://github.com/Saisiddiahgari', linkedin: 'https://www.linkedin.com/in/sai-siddiahgari-37545b294/', photo: '/profile.png', resume: '/Sai-Balaji-Resume.pdf', contactEndpoint: '' };
export const skills = [
    { title: 'Frontend', label: '01 / INTERFACE', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'] },
    { title: 'Backend', label: '02 / SERVICES', items: ['Node.js', 'Express.js', 'REST APIs'] },
    { title: 'Database', label: '03 / DATA', items: ['MongoDB', 'SQL', 'MySQL'] },
    { title: 'Developer tools', label: '04 / WORKFLOW', items: ['Git', 'GitHub', 'Postman', 'VS Code'] }
];
export const projects = [

    {
        id: 'jobs',
        title: 'HireAI - AI Powered Job Portal',
        type: 'FULL STACK / GENERATIVE AI',
        description: 'An AI-powered recruitment platform with job search, job applications, recruiter dashboards and intelligent resume analysis.',
        stack: [
            'React.js',
            'Node.js',
            'Express.js',
            'MongoDB',
            'Gemini AI',
            'JWT'
        ],
        features: [
            'AI Resume Analysis',
            'Job Search',
            'Job Posting',
            'Job Applications',
            'JWT Authentication'
        ],
        github: 'https://github.com/Saisiddiahgari/HireAI',
        live: 'https://hireai-gilt.vercel.app/'
    },

    { id: 'shop', title: 'E-Commerce Web Application', type: 'FULL STACK / COMMERCE', description: 'A responsive shopping experience with product discovery, search, cart functionality and REST API integration.', stack: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'], features: ['Product listing', 'Search', 'Shopping cart', 'REST APIs'], github: '', live: 'https://mern-ecom-azure.vercel.app/' },

    { id: 'users', title: 'User Management Application', type: 'FULL STACK / ADMIN', description: 'A MERN-based user management interface with CRUD operations and API integration.', stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'], features: ['Create users', 'Read records', 'Update users', 'Delete users'], github: '', live: '' },
    { id: 'forensics', title: 'Forensics Activity Logger', type: 'SOFTWARE / DIGITAL FORENSICS', description: 'A Forensics Activity Logger to Extract User Activity from Mobile Devices. Focused on organizing extracted activity for review.', stack: [], features: ['Mobile activity extraction', 'Activity review'], github: '', live: '' }
];
