import React, { useEffect, useState } from 'react';
import { useTranslation } from '../utils/translations';
import { Tractor, Leaf, BarChart3, Shield } from 'lucide-react';

interface HeroProps {
  onGetStarted?: () => void;
  currentLanguage?: string;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted, currentLanguage = 'en' }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const { t } = useTranslation(currentLanguage);

  const heroSlides = [
    {
      title: t('heroSlide1Title'),
      subtitle: t('heroSlide1Subtitle'),
      description: t('heroSlide1Description'),
      icon: Leaf,
      bg: 'bg-gradient-to-r from-green-500 to-emerald-600'
    },
    {
      title: t('heroSlide2Title'),
      subtitle: t('heroSlide2Subtitle'),
      description: t('heroSlide2Description'),
      icon: Shield,
      bg: 'bg-gradient-to-r from-blue-500 to-cyan-600'
    },
    {
      title: t('heroSlide3Title'),
      subtitle: t('heroSlide3Subtitle'),
      description: t('heroSlide3Description'),
      icon: Tractor,
      bg: 'bg-gradient-to-r from-purple-500 to-pink-600'
    },
    {
      title: t('heroSlide4Title'),
      subtitle: t('heroSlide4Subtitle'),
      description: t('heroSlide4Description'),
      icon: BarChart3,
      bg: 'bg-gradient-to-r from-orange-500 to-red-600'
    }
  ];

  // Enable carousel auto-rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const features = [
    { name: t('feature1Name'), count: '95%', subtitle: t('feature1Subtitle') },
    { name: t('feature2Name'), count: '1000+', subtitle: t('feature2Subtitle') },
    { name: t('feature3Name'), count: '500+', subtitle: t('feature3Subtitle') },
    { name: t('feature4Name'), count: '98%', subtitle: t('feature4Subtitle') }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 opacity-10"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-800 text-sm font-medium">
                <Sprout className="w-4 h-4 mr-2" />
                {t('heroSubtitle')}
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {t('heroTitle').split(' ').slice(0, 2).join(' ')}
                <span className="text-green-600 block">{t('heroTitle').split(' ').slice(2).join(' ') || ''}</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-lg">
                {t('heroSubtitle')}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onGetStarted && onGetStarted()}
                className="bg-green-500 text-white px-8 py-4 rounded-xl hover:bg-green-600 transition-all duration-300 transform hover:scale-105 font-semibold text-lg shadow-lg"
              >
                {t('startJourney')}
              </button>
              <button
                onClick={() => setIsVideoOpen(true)}
                className="border-2 border-green-500 text-green-500 px-8 py-4 rounded-xl hover:bg-green-50 transition-all duration-300 font-semibold text-lg"
              >
                {t('watchDemo')}
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center space-y-2">
                  <div className="text-2xl lg:text-3xl font-bold text-green-600">
                    {feature.count}
                  </div>
                  <div className="text-sm text-gray-600">{feature.subtitle}</div>
                  <div className="text-xs text-gray-500">{feature.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Carousel (sliding cards) */}
          <div className="relative h-96 lg:h-[500px]">
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              {heroSlides.map((slide, index) => {
                const IconComponent = slide.icon;
                return (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-1000 transform ${
                      index === currentSlide
                        ? 'translate-x-0 opacity-100'
                        : index < currentSlide
                          ? '-translate-x-full opacity-0'
                          : 'translate-x-full opacity-0'
                    }`}
                  >
                    <div className={`${slide.bg} h-full rounded-2xl p-8 text-white shadow-2xl`}>
                      <div className="flex flex-col h-full justify-between">
                        <div>
                          <div className="bg-white bg-opacity-20 rounded-full p-4 w-fit mb-6">
                            <IconComponent className="w-8 h-8" />
                          </div>
                          <h3 className="text-3xl font-bold mb-2">{slide.title}</h3>
                          <h4 className="text-xl font-medium opacity-90 mb-4">{slide.subtitle}</h4>
                          <p className="text-lg opacity-80 leading-relaxed">{slide.description}</p>
                        </div>
                        <div className="flex justify-center space-x-2 mt-6">
                          {heroSlides.map((_, i) => (
                            <button
                              key={i}
                              onClick={() => setCurrentSlide(i)}
                              className={`w-3 h-3 rounded-full transition-all ${
                                i === currentSlide ? 'bg-white' : 'bg-white bg-opacity-40'
                              }`}
                              aria-label={`Go to slide ${i + 1}`}
                              title={`Go to slide ${i + 1}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Demo Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">Platform Demo</h3>
              <button
                onClick={() => setIsVideoOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                aria-label="Close demo"
                title="Close demo"
              >
                ×
              </button>
            </div>
            <div className="aspect-video bg-black">
              <video
                className="w-full h-full"
                src="/assets/demo.mp4"
                controls
                playsInline
                preload="metadata"
                onError={(e) => {
                  const container = (e.currentTarget.parentElement as HTMLElement);
                  if (container) {
                    container.innerHTML = `
                      <iframe class="w-full h-full" src="https://www.kapwing.com/videos/68d2eac0229105ceca0ab058" title="${t('appName')} Demo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                    `;
                  }
                }}
              >
                Sorry, your browser doesn't support embedded videos.
              </video>
            </div>
            <div className="p-4 text-sm text-gray-600">
              Tip: place your demo file at <code>/public/assets/demo.mp4</code>. If missing, the embedded demo link will be shown instead.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Sprout: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 2L13 5H7l3-3zM6 6h8v8H6V6z" clipRule="evenodd" />
  </svg>
);

export default Hero;