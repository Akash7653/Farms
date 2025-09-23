import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CropPrediction from './components/CropPrediction';
import DiseaseDetection from './components/DiseaseDetection';
import Consultations from './components/Consultations';
import Marketplace from './components/Marketplace';
import Analytics from './components/Analytics';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import AuthModal from './components/AuthModal';

type AppUser = { language?: string; name?: string } | null;

function App() {
  const [currentUser, setCurrentUser] = useState<AppUser>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const handleAuth = (user: { language?: string; name?: string }) => {
    setCurrentUser(user);
    if (user.language) {
      setCurrentLanguage(user.language);
    }
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    // keep language as-is but collapse any open modals
    setShowAuthModal(false);
  };


  const handleLanguageChange = (language: string) => {
    setCurrentLanguage(language);
    if (currentUser) {
      setCurrentUser({ ...(currentUser as Record<string, unknown>), language });
    }
  };

  return (
    <div id="dashboard" className={`min-h-screen bg-white text-gray-900`}>
      <Navbar
        currentUser={currentUser}
        onAuthClick={() => setShowAuthModal(true)}
        onSignOut={handleSignOut}
        onLanguageChange={handleLanguageChange}
        currentLanguage={currentLanguage}
      />
      {/* Block interactive content until the user signs in */}
      {!currentUser ? (
        <div className="min-h-screen flex items-center justify-center">
          <div className="max-w-xl p-8 bg-white/90 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Welcome to AgriSmart</h2>
            <p className="text-gray-700 mb-6">Please sign in or create an account to access the platform.</p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-green-500 text-white px-4 py-2 rounded-lg"
              >
                Sign In / Sign Up
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <Hero currentLanguage={currentLanguage} onGetStarted={() => setShowAuthModal(true)} />
          <CropPrediction currentLanguage={currentLanguage} />
          <DiseaseDetection currentLanguage={currentLanguage} />
          <Consultations currentLanguage={currentLanguage} />
          <Marketplace currentLanguage={currentLanguage} />
          <Analytics currentLanguage={currentLanguage} />
          <Footer />
          <ChatBot currentLanguage={currentLanguage} />
        </>
      )}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuth={handleAuth}
        currentLanguage={currentLanguage}
      />
    </div>
  );
}

export default App;