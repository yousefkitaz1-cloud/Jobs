import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import JobCard from '../components/JobCard';

const fakeJobs = [
  { id: 1, title: 'Frontend Developer', company: 'TechCorp', location: 'Istanbul', source: 'LinkedIn', salary: '₺25,000 - ₺35,000' },
  { id: 2, title: 'React Developer', company: 'Softway', location: 'Ankara', source: 'Indeed', salary: '₺30,000 - ₺40,000' },
  { id: 3, title: 'UI/UX Designer', company: 'Designify', location: 'Istanbul', source: 'Glassdoor', salary: '₺20,000 - ₺28,000' },
  { id: 4, title: 'Backend Developer', company: 'CloudBase', location: 'Izmir', source: 'LinkedIn', salary: '₺35,000 - ₺50,000' },
  { id: 5, title: 'Full Stack Developer', company: 'DevHouse', location: 'Istanbul', source: 'Indeed', salary: '₺40,000 - ₺55,000' },
  { id: 6, title: 'Data Analyst', company: 'DataViz', location: 'Ankara', source: 'LinkedIn', salary: '₺22,000 - ₺30,000' },
  { id: 7, title: 'Mobile Developer', company: 'AppFactory', location: 'Bursa', source: 'Glassdoor', salary: '₺28,000 - ₺38,000' },
  { id: 8, title: 'DevOps Engineer', company: 'InfraNet', location: 'Istanbul', source: 'LinkedIn', salary: '₺45,000 - ₺60,000' },
];

const JOBS_PER_PAGE = 4;

function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const title = searchParams.get('title') || '';
  const location = searchParams.get('location') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const filtered = fakeJobs.filter((job) => {
        const matchTitle = job.title.toLowerCase().includes(title.toLowerCase());
        const matchLocation = location === 'All Locations' || location === '' || job.location === location;
        return matchTitle && matchLocation;
      });
      setResults(filtered);
      setLoading(false);
    }, 800);
  }, [title, location]);

  const totalPages = Math.ceil(results.length / JOBS_PER_PAGE);
  const paginated = results.slice((currentPage - 1) * JOBS_PER_PAGE, currentPage * JOBS_PER_PAGE);

  return (
    <div className="min-h-screen bg-[#0f0f13] px-4 py-8">
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white">
            {t('search.resultsFor')} <span className="text-blue-400">"{title}"</span>
          </h2>
          {location && location !== 'All Locations' && (
            <p className="text-gray-500 text-sm mt-1">📍 {location}</p>
          )}
        </div>

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {!loading && results.length === 0 && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-gray-400 text-lg">{t('search.noResults')} "{title}"</p>
            <button onClick={() => navigate('/')}
              className="mt-4 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-xl transition">
              {t('search.backToSearch')}
            </button>
          </div>
        )}

        {!loading && paginated.length > 0 && (
          <>
            <p className="text-gray-500 text-sm mb-4">{results.length} {t('search.jobsFound')}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {paginated.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button key={page} onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 rounded-full font-medium text-sm transition
                      ${currentPage === page
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                        : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'}`}>
                    {page}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default SearchResultsPage;