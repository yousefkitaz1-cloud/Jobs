import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendEmail = async (e) => {
    e.preventDefault();
    if (!email.includes('@')) { setError(t('login.emailError')); return; }
    setError(''); setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 1000);
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();
    if (code.length < 4) { setError(t('forgotPassword.codeError')); return; }
    setError(''); setStep(3);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (newPassword.length < 6) { setError(t('forgotPassword.passwordError')); return; }
    if (newPassword !== confirmPassword) { setError(t('forgotPassword.matchError')); return; }
    setError(''); setStep(4);
  };

  return (
    <div className="min-h-screen bg-[#0f0f13] flex items-center justify-center px-4">
      <div className="relative w-full max-w-md">

        {/* Glow */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition
                  ${step > s ? 'bg-green-500 text-white' :
                    step === s ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' :
                    'bg-white/10 text-gray-500'}`}>
                  {step > s ? '✓' : s}
                </div>
                {s < 3 && (
                  <div className={`h-0.5 w-12 mx-1 rounded transition ${step > s ? 'bg-green-500' : 'bg-white/10'}`} />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <>
              <h2 className="text-2xl font-bold text-center text-white mb-2">{t('forgotPassword.title')}</h2>
              <p className="text-center text-gray-500 text-sm mb-6">{t('forgotPassword.subtitle')}</p>
              <form onSubmit={handleSendEmail} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">{t('forgotPassword.emailLabel')}</label>
                  <input
                    type="text" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                </div>
                <button type="submit" disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition shadow-lg shadow-blue-500/30 disabled:opacity-60">
                  {loading ? t('forgotPassword.sending') : t('forgotPassword.sendCode')}
                </button>
              </form>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <h2 className="text-2xl font-bold text-center text-white mb-2">{t('forgotPassword.checkEmail')}</h2>
              <p className="text-center text-gray-500 text-sm mb-6">
                {t('forgotPassword.codeSentTo')} <span className="text-blue-400 font-medium">{email}</span>
              </p>
              <form onSubmit={handleVerifyCode} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">{t('forgotPassword.codeLabel')}</label>
                  <input
                    type="text" value={code} onChange={(e) => setCode(e.target.value)}
                    placeholder={t('forgotPassword.codePlaceholder')} maxLength={8}
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-lg tracking-widest"
                  />
                  {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                </div>
                <button type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition shadow-lg shadow-blue-500/30">
                  {t('forgotPassword.verifyCode')}
                </button>
                <button type="button" onClick={() => setStep(1)}
                  className="w-full text-sm text-gray-500 hover:text-blue-400 transition">
                  {t('forgotPassword.differentEmail')}
                </button>
              </form>
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <h2 className="text-2xl font-bold text-center text-white mb-2">{t('forgotPassword.newPassword')}</h2>
              <p className="text-center text-gray-500 text-sm mb-6">{t('forgotPassword.newPasswordSubtitle')}</p>
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">{t('forgotPassword.newPasswordLabel')}</label>
                  <input
                    type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">{t('forgotPassword.confirmPasswordLabel')}</label>
                  <input
                    type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-600 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                </div>
                <button type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition shadow-lg shadow-blue-500/30">
                  {t('forgotPassword.resetButton')}
                </button>
              </form>
            </>
          )}

          {/* STEP 4 - Success */}
          {step === 4 && (
            <div className="text-center py-4">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-green-400 mb-2">{t('forgotPassword.successTitle')}</h2>
              <p className="text-gray-500 text-sm mb-6">{t('forgotPassword.successMessage')}</p>
              <Link to="/login"
                className="block w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition text-center shadow-lg shadow-blue-500/30">
                {t('forgotPassword.goToLogin')}
              </Link>
            </div>
          )}

          {step !== 4 && (
            <p className="text-center text-sm text-gray-600 mt-6">
              {t('forgotPassword.backToLogin')}{' '}
              <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">
                {t('forgotPassword.backToLoginLink')}
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;