export const personalInfo = {
  name: 'Marwa Mefteh',
  title: 'Software Engineering Student',
  location: 'Sfax, Tunisia',
  email: 'marwa.mefteh@outlook.com',
  phone: '+216 26 063 702',
  linkedin: 'https://www.linkedin.com/in/marwa-mefteh-28a481295',
  github: 'https://github.com/MarwaGi',
  cv: '/marwa-portfolio/Marwa_CV_DPC.pdf',
  availability: 'Open to Internship Opportunities',
  bio: 'Passionate about building intelligent software solutions and transforming data into meaningful insights. I enjoy combining software engineering, data analytics and emerging technologies to solve real-world problems.',
  interests: [
    'Software Engineering',
    'Data Engineering',
    'Data Analytics',
    'Machine Learning',
    'SAP Technologies',
    'Cloud Computing',
  ],
}

export const experiences = [
  {
    id: 1,
    company: 'École de technologie supérieure (ÉTS Montréal)',
    location: 'Montréal, Canada',
    role: 'SAP Maintenance Analytics Intern',
    period: 'July – August 2026',
    type: 'Internship',
    color: '#183B2E',
    description: [
      'Created SAP CDS views and OData services for maintenance data exposure.',
      'Designed SAP Fiori dashboards displaying MTTR, MTBF, availability, failures and downtime KPIs.',
      'Implemented Python-based predictive maintenance models integrated with SAP S/4HANA.',
    ],
    tags: ['SAP S/4HANA', 'ABAP CDS', 'OData', 'SAP Fiori', 'Python'],
  },
  {
    id: 2,
    company: 'Safety Arsenal Technology Provider & Safety Arsenal Bâtiment',
    location: 'Tunisia',
    role: 'Software Development Intern',
    period: 'August – September 2025',
    type: 'Internship',
    color: '#345747',
    description: [
      'Integrated Dolibarr v21 ERP with WooCommerce e-commerce platform.',
      'Developed PHP scripts and REST API integrations for seamless data flow.',
      'Automated data synchronisation between the ERP and e-commerce systems.',
      'Deployed the complete solution on OVHcloud infrastructure.',
    ],
    tags: ['PHP', 'REST API', 'Dolibarr', 'WooCommerce', 'OVHcloud'],
  },
  {
    id: 3,
    company: 'FINLOGIK',
    location: 'Sfax, Tunisia',
    role: 'Software Testing and Development Intern',
    period: 'February – May 2024',
    type: 'Internship',
    color: '#AAB6A5',
    description: [
      'Tested application performance and identified bottlenecks using Apache JMeter.',
      'Automated browser-based regression tests using Python and Selenium WebDriver.',
      'Contributed to the development of a web application built with React.js and Node.js.',
    ],
    tags: ['JMeter', 'Selenium', 'Python', 'React.js', 'Node.js'],
  },
]

export const projects = [
  {
    id: 1,
    title: 'RepairHub',
    subtitle: 'Repair Management Platform',
    year: '2026',
    description:
      'A microservices-based repair management platform enabling end-to-end tracking of repair requests, technician assignment and service lifecycle management using a modern distributed architecture.',
    technologies: ['Java', 'Spring Boot', 'Microservices', 'SOAP', 'gRPC', 'Docker'],
    category: 'Software Engineering',
    accent: '#183B2E',
    hasLink: false,
  },
  {
    id: 2,
    title: 'IT Employment DSS',
    subtitle: 'Decision Support System',
    year: '2026',
    description:
      'A business intelligence decision support system for the IT employment market, featuring a star-schema data warehouse, ETL pipelines, OLAP cubes and interactive Power BI dashboards.',
    technologies: ['SQL Server', 'SSIS', 'SSAS', 'Power BI'],
    category: 'Data & BI',
    accent: '#345747',
    hasLink: false,
  },
  {
    id: 3,
    title: 'Ahna Maak',
    subtitle: 'Well-Being Platform',
    year: '2026',
    description:
      'A full-stack well-being platform combining mental health support with LLM-powered conversational features, built on a RESTful microservice architecture.',
    technologies: ['Angular', 'Node.js', 'MongoDB', 'REST APIs', 'LLM'],
    category: 'Full Stack',
    accent: '#AAB6A5',
    hasLink: false,
  },
  {
    id: 4,
    title: 'KidLearn',
    subtitle: 'Mobile Learning Application',
    year: '2026',
    description:
      'A cross-platform mobile learning application for children, featuring gamified lessons, progress tracking and real-time Firebase synchronization.',
    technologies: ['Flutter', 'Firebase'],
    category: 'Mobile',
    accent: '#D9D0C5',
    hasLink: false,
  },
  {
    id: 5,
    title: 'Home Insurance Claims Prediction',
    subtitle: 'Machine Learning Model',
    year: '2025',
    description:
      'A supervised machine learning pipeline for predicting home insurance claim outcomes, applying data mining techniques including feature engineering, model selection and validation.',
    technologies: ['Python', 'Data Mining', 'Supervised ML', 'Scikit-learn'],
    category: 'Machine Learning',
    accent: '#183B2E',
    hasLink: false,
  },
  {
    id: 6,
    title: 'RaceConnect',
    subtitle: 'Sports Event Management Platform',
    year: '2025',
    description:
      'A sports event management application supporting marathon organisation and participant registration, built with C# and .NET.',
    technologies: ['C#', '.NET'],
    category: 'Full Stack',
    accent: '#345747',
    hasLink: false,
  },
]

export const skillCategories = [
  {
    name: 'Programming Languages',
    icon: 'Code',
    skills: ['Python', 'Java', 'C#', 'JavaScript', 'PHP'],
  },
  {
    name: 'Software Development',
    icon: 'Layers',
    skills: ['Spring Boot', '.NET', 'Angular', 'React.js', 'Node.js', 'Flutter', 'Microservices'],
  },
  {
    name: 'Data & Business Intelligence',
    icon: 'BarChart3',
    skills: ['SQL', 'ETL', 'SSIS', 'SSAS', 'Power BI', 'Data Analytics', 'Data Mining'],
  },
  {
    name: 'SAP Technologies',
    icon: 'Database',
    skills: ['SAP S/4HANA', 'ABAP CDS', 'OData', 'SAP Fiori'],
  },
  {
    name: 'Databases & DevOps',
    icon: 'Server',
    skills: ['MySQL', 'SQL Server', 'MongoDB', 'Firebase', 'Docker', 'Git', 'GitHub'],
  },
]

export const education = [
  {
    id: 1,
    degree: 'Engineering Degree in Software Engineering and Decisional Computing',
    institution: 'International Institute of Technology (IIT)',
    location: 'Sfax, Tunisia',
    period: '2024 – Expected 2027',
    current: true,
  },
  {
    id: 2,
    degree: "Bachelor's Degree in Big Data and Data Analytics",
    institution: 'Higher Institute of Computer Science and Multimedia (ISIMS)',
    location: 'Sfax, Tunisia',
    period: '2021 – 2024',
    current: false,
  },
  {
    id: 3,
    degree: 'National Baccalaureate in Computer Science',
    institution: 'Majida Boulila High School',
    location: 'Tunisia',
    period: '2021',
    current: false,
  },
]

export const certifications = [
  {
    id: 1,
    title: 'Data Fundamentals',
    issuer: 'IBM SkillsBuild',
    logo: 'IBM',
    color: '#183B2E',
  },
  {
    id: 2,
    title: 'Data Classification',
    issuer: 'IBM SkillsBuild',
    logo: 'IBM',
    color: '#345747',
  },
  {
    id: 3,
    title: 'Data Usability for Organizations',
    issuer: 'IBM SkillsBuild',
    logo: 'IBM',
    color: '#183B2E',
  },
  {
    id: 4,
    title: 'SAP ABAP Core Data Services (CDS Views) for S/4HANA',
    issuer: 'Udemy',
    logo: 'Udemy',
    color: '#345747',
  },
]
