import React, { useState } from 'react';
import { Menu, X, Globe, User, LogOut } from 'lucide-react';
import { useTranslation, translations } from '../utils/translations';

interface NavbarProps {
  currentUser: { name?: string } | null;
  onAuthClick: () => void;
  onSignOut?: () => void;
  onLanguageChange: (lang: string) => void;
  currentLanguage: string;
}

const Navbar: React.FC<NavbarProps> = ({ 
  currentUser, 
  onAuthClick, 
  onSignOut, 
  onLanguageChange, 
  currentLanguage 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { t } = useTranslation(currentLanguage);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'kn', name: 'ಕನ್ನಡ' }
  ];

  // Workaround: sometimes a missing translation falls back to English; prefer a localized section title if available
  const consultationsLabel = (() => {
    const label = t('consultations');
    // if current language isn't English and the label equals the English fallback, try an alternative key
    if (currentLanguage !== 'en' && label === translations.en.consultations) {
      const alt = t('consultationsTitle');
      return alt === 'consultationsTitle' ? label : alt;
    }
    return label;
  })();

  const navItems = [
    { name: t('dashboard'), href: '#dashboard' },
    { name: t('cropPrediction'), href: '#prediction' },
    { name: t('diseaseDetection'), href: '#disease' },
    { name: consultationsLabel, href: '#consultations' },
    { name: t('marketplace'), href: '#marketplace' },
    { name: t('analytics'), href: '#analytics' }
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
              <a href="#dashboard" className="flex-shrink-0 flex items-center">
              <img
                src="/assets/logo-farm.svg"
                alt="AgriSmart logo"
                className="w-8 h-8 rounded"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
              <span className="ml-2 text-xl font-bold text-gray-800">{t('appName')}</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-green-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Right side items */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center space-x-1 text-gray-600 hover:text-green-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{languages.find(lang => lang.code === currentLanguage)?.name}</span>
              </button>
              
              {isLanguageOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => {
                        onLanguageChange(language.code);
                        setIsLanguageOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                        currentLanguage === language.code ? 'bg-green-50 text-green-600' : 'text-gray-700'
                      }`}
                    >
                      {language.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* User Authentication */}
            {currentUser ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-gray-600" />
                  <span className="text-sm text-gray-700">{currentUser.name}</span>
                </div>
                {/* theme toggle removed - app uses single light theme */}
                <button onClick={onSignOut} className="text-sm text-red-500">{t('signOut') || 'Sign out'}</button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                {/* theme toggle removed - app uses single light theme */}
                <button onClick={onAuthClick} className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                  {t('signIn')}
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-green-500 focus:outline-none focus:text-green-500"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-green-500 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            
            {/* Mobile Language Selector */}
            <div className="px-3 py-2">
              <div className="text-sm font-medium text-gray-700 mb-2">{t('selectLanguage')}</div>
              <div className="space-y-1">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => {
                      onLanguageChange(language.code);
                      setIsMenuOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                      currentLanguage === language.code 
                        ? 'bg-green-50 text-green-600' 
                        : 'text-gray-600 hover:text-green-500 hover:bg-gray-50'
                    }`}
                  >
                    {language.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Auth */}
            <div className="px-3 py-2">
              {currentUser ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-700">
                    <User className="w-4 h-4" />
                    <span>{currentUser.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      onAuthClick();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center space-x-2 text-red-600 hover:text-red-700 text-sm"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t('signOut')}</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onAuthClick();
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                  {t('signIn')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;