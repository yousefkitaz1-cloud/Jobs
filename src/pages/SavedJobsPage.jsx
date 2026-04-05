import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import JobCard from '../components/JobCard';

const fakeSavedJobs = [
  { id: 1, title: 'Frontend Developer', company: 'TechCorp', location: 'Istanbul', source: 'LinkedIn', salary: '₺25,000 - ₺35,000' },
  { id: 3, title: 'UI/UX Designer', company: 'Designify', location: 'Istanbul', source: 'Glassdoor', salary: '₺20,000 - ₺28,000' },
];

function SavedJobsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const isLoggedIn = false;

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#0f0f13] flex flex-col items-center justify-center px-4">
        <div className="relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="relative bg-white/5 border border-white/10 rounded-2xl p-10 text-center max-w-sm">
            <p className="text-6xl mb-4">🔐</p>
            <h2 className="text-2xl font-bold text-white mb-2">{t('savedJobs.loginRequired')}</h2>
            <p className="text-gray-400 mb-6">{t('savedJobs.loginMessage')}</p>
            <button
              onClick={() => navigate('/login')}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold transition shadow-lg shadow-blue-500/30"
            >
              {t('savedJobs.goToLogin')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f13] px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-6">{t('savedJobs.title')}</h2>
        {fakeSavedJobs.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🤍</p>
            <p className="text-gray-400 text-lg">{t('savedJobs.noSaved')}</p>
            <button
              onClick={() => navigate('/')}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-500 transition"
            >
              {t('savedJobs.searchJobs')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fakeSavedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SavedJobsPage;