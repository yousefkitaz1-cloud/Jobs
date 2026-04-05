import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'tr' : 'en');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-[#0f0f13] border-b border-white/10 backdrop-blur-md px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">J</div>
          <span className="text-xl font-bold text-white">Job<span className="text-blue-500">Linker</span></span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-6">
          <Link to="/"
            className={`text-sm font-medium transition ${isActive('/') ? 'text-blue-400' : 'text-gray-400 hover:text-white'}`}>
            {t('navbar.home')}
          </Link>
          <Link to="/saved"
            className={`text-sm font-medium transition ${isActive('/saved') ? 'text-blue-400' : 'text-gray-400 hover:text-white'}`}>
            {t('navbar.savedJobs')}
          </Link>

          {/* Language Toggle */}
          <button onClick={toggleLang}
            className="flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-sm font-medium text-gray-300 hover:bg-white/10 transition">
            🌐 {i18n.language === 'en' ? 'EN' : 'TR'}
          </button>

          {/* Login Button */}
          <Link to="/login"
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition shadow-lg shadow-blue-500/20">
            {t('navbar.login')}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;