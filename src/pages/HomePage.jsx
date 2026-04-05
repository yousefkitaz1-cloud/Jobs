import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const allLocations = [
  'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Aksaray', 'Amasya', 'Ankara', 'Antalya',
  'Ardahan', 'Artvin', 'Aydın', 'Balıkesir', 'Bartın', 'Batman', 'Bayburt', 'Bilecik',
  'Bingöl', 'Bitlis', 'Bolu', 'Burdur', 'Bursa', 'Çanakkale', 'Çankırı', 'Çorum',
  'Denizli', 'Diyarbakır', 'Düzce', 'Edirne', 'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir',
  'Gaziantep', 'Giresun', 'Gümüşhane', 'Hakkari', 'Hatay', 'Iğdır', 'Isparta', 'İstanbul',
  'İzmir', 'Kahramanmaraş', 'Karabük', 'Karaman', 'Kars', 'Kastamonu', 'Kayseri', 'Kilis',
  'Kırıkkale', 'Kırklareli', 'Kırşehir', 'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa',
  'Mardin', 'Mersin', 'Muğla', 'Muş', 'Nevşehir', 'Niğde', 'Ordu', 'Osmaniye', 'Rize',
  'Sakarya', 'Samsun', 'Şanlıurfa', 'Siirt', 'Sinop', 'Şırnak', 'Sivas', 'Tekirdağ',
  'Tokat', 'Trabzon', 'Tunceli', 'Uşak', 'Van', 'Yalova', 'Yozgat', 'Zonguldak', 'Remote',
];

function HomePage() {
  const { t } = useTranslation();
  const [jobTitle, setJobTitle] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!jobTitle.trim()) {
      setError('Please enter a job title.');
      return;
    }
    setError('');
    navigate(`/search?title=${jobTitle}&location=${location || 'All Locations'}`);
  };

  return (
    <div className="min-h-screen bg-[#0f0f13]">

      {/* Hero */}
      <div className="relative flex flex-col items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
        {/* Glow effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-[200px] h-[200px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Badge */}
        <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
          10,000+ Active Jobs
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 text-center leading-tight">
          {t('home.title')} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            JobLinker
          </span>
        </h1>

        <p className="text-gray-400 text-lg mb-10 text-center max-w-xl">
          {t('home.subtitle')}
        </p>

        {/* Search Box */}
        <form onSubmit={handleSearch}
          className="w-full max-w-2xl bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1">
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder={t('home.jobTitlePlaceholder')}
                className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="md:w-44">
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-[#1e1e2e] border border-white/10 text-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">{t('home.allLocations')}</option>
                {allLocations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <button type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold transition shadow-lg shadow-blue-500/30">
              🔍 {t('home.searchButton')}
            </button>
          </div>
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </form>

        {/* Popular Tags */}
        <div className="flex flex-col items-center mt-8 gap-3">
          <p className="text-gray-600 text-sm">{t('home.popularSearches')}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['Frontend Developer', 'Backend Developer', 'UI/UX Designer', 'Data Analyst', 'React Developer'].map((tag) => (
              <button key={tag} onClick={() => setJobTitle(tag)}
                className="bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/40 text-gray-400 hover:text-blue-300 px-4 py-1.5 rounded-full text-sm transition">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-center gap-16 pb-20 px-4">
        {[
          { value: '10,000+', label: t('home.stats.jobs') },
          { value: '50+', label: t('home.stats.companies') },
          { value: '3', label: t('home.stats.platforms') },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              {stat.value}
            </p>
            <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;