import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const fakeJobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'TechCorp',
    location: 'Istanbul',
    source: 'LinkedIn',
    salary: '₺25,000 - ₺35,000',
    type: 'Full Time',
    posted: '2 days ago',
    applyUrl: 'https://linkedin.com',
    description: `We are looking for a talented Frontend Developer to join our growing team at TechCorp.\n\nYou will be responsible for building and maintaining high-quality web applications using modern technologies.`,
    responsibilities: [
      'Build responsive UI components using React.js',
      'Collaborate with designers and backend developers',
      'Write clean, maintainable code',
      'Optimize applications for maximum performance',
      'Participate in code reviews',
    ],
    requirements: [
      '2+ years of experience with React.js',
      'Strong knowledge of HTML, CSS, JavaScript',
      'Experience with REST APIs',
      'Familiarity with Git version control',
      'Good communication skills in English',
    ],
  },
  {
    id: 2,
    title: 'React Developer',
    company: 'Softway',
    location: 'Ankara',
    source: 'Indeed',
    salary: '₺30,000 - ₺40,000',
    type: 'Full Time',
    posted: '1 day ago',
    applyUrl: 'https://indeed.com',
    description: `Softway is seeking an experienced React Developer to help build our next-generation platform.`,
    responsibilities: [
      'Develop new features using React.js and TypeScript',
      'Work closely with the product team',
      'Maintain and improve existing codebase',
      'Write unit and integration tests',
    ],
    requirements: [
      '3+ years of React.js experience',
      'TypeScript knowledge is a plus',
      'Experience with state management (Redux/Zustand)',
      'Understanding of agile methodologies',
    ],
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    company: 'Designify',
    location: 'Istanbul',
    source: 'Glassdoor',
    salary: '₺20,000 - ₺28,000',
    type: 'Full Time',
    posted: '3 days ago',
    applyUrl: 'https://glassdoor.com',
    description: `Designify is looking for a creative UI/UX Designer to craft beautiful user experiences.`,
    responsibilities: [
      'Design wireframes, prototypes, and mockups',
      'Conduct user research and usability testing',
      'Collaborate with developers to implement designs',
      'Maintain design system and style guides',
    ],
    requirements: [
      'Proficiency in Figma or Adobe XD',
      '2+ years of UI/UX design experience',
      'Strong portfolio of previous work',
      'Understanding of responsive design principles',
    ],
  },
  {
    id: 4,
    title: 'Backend Developer',
    company: 'CloudBase',
    location: 'Izmir',
    source: 'LinkedIn',
    salary: '₺35,000 - ₺50,000',
    type: 'Full Time',
    posted: '5 days ago',
    applyUrl: 'https://linkedin.com',
    description: `CloudBase is hiring a Backend Developer to work on our cloud infrastructure and APIs.`,
    responsibilities: [
      'Design and build RESTful APIs',
      'Manage databases and optimize queries',
      'Ensure security and performance of backend services',
      'Write technical documentation',
    ],
    requirements: [
      'Experience with Node.js or Python',
      'Knowledge of SQL and NoSQL databases',
      'Familiarity with cloud platforms (AWS/GCP)',
      'Understanding of microservices architecture',
    ],
  },
  {
    id: 5,
    title: 'Full Stack Developer',
    company: 'DevHouse',
    location: 'Istanbul',
    source: 'Indeed',
    salary: '₺40,000 - ₺55,000',
    type: 'Full Time',
    posted: '1 day ago',
    applyUrl: 'https://indeed.com',
    description: `DevHouse is looking for a Full Stack Developer to work on exciting client projects.`,
    responsibilities: [
      'Build both frontend and backend features',
      'Work with React.js and Node.js',
      'Deploy applications to cloud platforms',
      'Mentor junior developers',
    ],
    requirements: [
      '4+ years of full stack experience',
      'Strong React.js and Node.js skills',
      'Experience with PostgreSQL or MongoDB',
      'Ability to work independently',
    ],
  },
  {
    id: 6,
    title: 'Data Analyst',
    company: 'DataViz',
    location: 'Ankara',
    source: 'LinkedIn',
    salary: '₺22,000 - ₺30,000',
    type: 'Full Time',
    posted: '4 days ago',
    applyUrl: 'https://linkedin.com',
    description: `DataViz is seeking a Data Analyst to help us make sense of large datasets.`,
    responsibilities: [
      'Analyze large datasets and generate insights',
      'Create dashboards and visual reports',
      'Work with business teams to define KPIs',
      'Build predictive models',
    ],
    requirements: [
      'Proficiency in Python or R',
      'Experience with SQL',
      'Knowledge of data visualization tools',
      'Strong analytical thinking',
    ],
  },
  {
    id: 7,
    title: 'Mobile Developer',
    company: 'AppFactory',
    location: 'Bursa',
    source: 'Glassdoor',
    salary: '₺28,000 - ₺38,000',
    type: 'Full Time',
    posted: '6 days ago',
    applyUrl: 'https://glassdoor.com',
    description: `AppFactory needs a Mobile Developer to build cross-platform mobile applications.`,
    responsibilities: [
      'Build mobile apps using React Native',
      'Integrate with backend APIs',
      'Publish apps to App Store and Google Play',
      'Fix bugs and improve performance',
    ],
    requirements: [
      '2+ years of React Native experience',
      'Knowledge of iOS and Android platforms',
      'Experience with REST APIs',
      'Familiarity with app store submission process',
    ],
  },
  {
    id: 8,
    title: 'DevOps Engineer',
    company: 'InfraNet',
    location: 'Istanbul',
    source: 'LinkedIn',
    salary: '₺45,000 - ₺60,000',
    type: 'Full Time',
    posted: '2 days ago',
    applyUrl: 'https://linkedin.com',
    description: `InfraNet is looking for a DevOps Engineer to manage and scale our infrastructure.`,
    responsibilities: [
      'Manage CI/CD pipelines',
      'Monitor system performance and uptime',
      'Automate infrastructure with Terraform',
      'Collaborate with development teams',
    ],
    requirements: [
      'Experience with Docker and Kubernetes',
      'Knowledge of CI/CD tools (Jenkins, GitHub Actions)',
      'Familiarity with cloud platforms',
      'Strong scripting skills (Bash, Python)',
    ],
  },
];

const sourceColors = {
  LinkedIn: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Indeed: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Glassdoor: 'bg-green-500/10 text-green-400 border-green-500/20',
};

function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const found = fakeJobs.find((j) => j.id === parseInt(id));
      setJob(found || null);
      setLoading(false);
    }, 500);
  }, [id]);

  const handleApply = () => {
    if (!job?.applyUrl?.startsWith('http')) {
      alert('Invalid application link.');
      return;
    }
    window.open(job.applyUrl, '_blank');
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen bg-[#0f0f13]">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!job) return (
    <div className="min-h-screen bg-[#0f0f13] text-center py-40">
      <p className="text-5xl mb-4">😕</p>
      <p className="text-gray-400 text-lg">{t('jobDetail.notFound')}</p>
      <button onClick={() => navigate('/')}
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-500">
        {t('jobDetail.backToHome')}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0f0f13] px-4 py-8">
      <div className="max-w-3xl mx-auto">

        <button onClick={() => navigate(-1)}
          className="text-blue-400 hover:text-blue-300 text-sm mb-6 flex items-center gap-1">
          {t('jobDetail.backToResults')}
        </button>

        {/* Header Card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-4">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white">{job.title}</h1>
              <p className="text-gray-400 mt-1">{job.company} · {job.location}</p>
            </div>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${sourceColors[job.source] || 'bg-gray-500/10 text-gray-400 border-gray-500/20'}`}>
              {job.source}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { icon: '💼', text: job.type },
              { icon: '📍', text: job.location },
              { icon: '💰', text: job.salary },
              { icon: '🕐', text: job.posted },
            ].map((tag) => (
              <span key={tag.text} className="bg-white/5 border border-white/10 text-gray-400 text-sm px-3 py-1 rounded-full">
                {tag.icon} {tag.text}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            <button onClick={handleApply}
              className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition shadow-lg shadow-blue-500/30">
              {t('jobDetail.applyNow')}
            </button>
            <button onClick={() => setSaved(!saved)}
              className={`px-5 py-3 rounded-xl border-2 font-bold transition text-xl
                ${saved ? 'border-red-500/50 text-red-400 bg-red-500/10' : 'border-white/10 text-gray-600 hover:border-red-500/30 hover:text-red-400'}`}>
              {saved ? '♥' : '♡'}
            </button>
          </div>
        </div>

        {/* About */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-4">
          <h2 className="text-lg font-bold text-white mb-3">{t('jobDetail.aboutRole')}</h2>
          <p className="text-gray-400 leading-relaxed whitespace-pre-line">{job.description}</p>
        </div>

        {/* Responsibilities */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-4">
          <h2 className="text-lg font-bold text-white mb-3">{t('jobDetail.responsibilities')}</h2>
          <ul className="space-y-2">
            {job.responsibilities.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-400">
                <span className="text-blue-400 mt-1">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Requirements */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-3">{t('jobDetail.requirements')}</h2>
          <ul className="space-y-2">
            {job.requirements.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-400">
                <span className="text-blue-400 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <button onClick={handleApply}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition shadow-lg shadow-blue-500/30">
          {t('jobDetail.applyNow')}
        </button>
      </div>
    </div>
  );
}

export default JobDetailPage;