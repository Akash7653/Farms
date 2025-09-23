import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, MapPin, Globe } from 'lucide-react';
import { useTranslation } from '../utils/translations';

type AuthUser = {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  country?: string;
  language?: string;
  joinDate?: string;
  farmingExperience?: number;
  landSize?: number;
};

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuth: (user: AuthUser) => void;
  currentLanguage?: string;
}
const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onAuth, currentLanguage = 'en' }) => {
  const { t } = useTranslation(currentLanguage);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    country: '',
    language: 'en'
  });
  const [loading, setLoading] = useState(false);

  const countries = [
    'India', 'USA', 'Canada', 'Australia', 'UK', 'Germany', 'France', 'Brazil', 'Other'
  ];

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'kn', name: 'ಕನ್ನಡ' },
    { code: 'gu', name: 'ગુજરાતી' },
    { code: 'bn', name: 'বাংলা' },
    { code: 'mr', name: 'मराठी' }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate authentication
    setTimeout(() => {
        const derivedName = formData.name?.trim() || (formData.email ? formData.email.split('@')[0] : 'Farmer');
        const user = {
          id: '1',
          name: derivedName,
          email: formData.email,
        phone: formData.phone,
        country: formData.country,
        language: formData.language,
        joinDate: new Date().toISOString(),
        farmingExperience: isLogin ? 5 : 0,
        landSize: isLogin ? 2.5 : 0
      };
      
      onAuth(user);
      onClose();
      setLoading(false);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {isLogin ? t('welcomeBack') : t('joinAgriSmart')}
            </h2>
            <button
              onClick={onClose}
              title={t('close')}
              aria-label={t('close')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <User className="w-4 h-4 mr-2" />
                  {t('fullName')}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder={t('enterFullName')}
                  required
                />
              </div>
            )}

            <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <Mail className="w-4 h-4 mr-2" />
                {t('emailAddress')}
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder={t('enterEmail')}
                required
              />
            </div>

            <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <Lock className="w-4 h-4 mr-2" />
                {t('password')}
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder={t('enterPassword')}
                required
              />
            </div>

            {!isLogin && (
              <>
                <div>
                  <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                    <Phone className="w-4 h-4 mr-2" />
                    {t('mobileNumber')}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder={t('enterMobileNumber')}
                    required
                  />
                </div>

                <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="w-4 h-4 mr-2" />
                    {t('country')}
                  </label>
                  <select
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    required
                    title={t('country')}
                    aria-label={t('country')}
                  >
                    <option value="">{t('selectYourCountry')}</option>
                    {countries.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>

                <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                    <Globe className="w-4 h-4 mr-2" />
                    {t('preferredLanguage')}
                  </label>
                  <select
                    value={formData.language}
                    onChange={(e) => handleInputChange('language', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    title={t('preferredLanguage')}
                    aria-label={t('preferredLanguage')}
                  >
                    {languages.map(lang => (
                      <option key={lang.code} value={lang.code}>{lang.name}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors font-semibold disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  {isLogin ? t('signingIn') : t('creatingAccount')}
                </div>
              ) : (
                isLogin ? t('signIn') : t('createAccount')
              )}
            </button>
          </form>

          {/* Toggle */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {isLogin ? t('dontHaveAccount') : t('alreadyHaveAccount')}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-green-500 hover:text-green-600 font-medium"
              >
                {isLogin ? t('signUp') : t('signIn')}
              </button>
            </p>
          </div>

          {/* Benefits */}
          {!isLogin && (
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">{t('whyJoinAgriSmart')}</h3>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• {t('benefitCropRecommendations')}</li>
                <li>• {t('benefitDiseaseDetection')}</li>
                <li>• {t('benefitConsultations')}</li>
                <li>• {t('benefitAnalytics')}</li>
                <li>• {t('benefitMultiLanguageSupport')}</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;