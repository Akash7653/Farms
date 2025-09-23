export const translations = {
  en: {
    // Navigation
    appName: 'AgriSmart',
    dashboard: 'Dashboard',
    cropPrediction: 'Crop Prediction',
    diseaseDetection: 'Disease Detection',
    consultations: 'Consultations',
    uploadImage: 'Upload Image',
    subscribe: 'Subscribe',
  subscriptionSuccess: "Thanks — you'll receive AgriSmart updates in your inbox.",
  subscriptionModalTitle: 'Subscription Confirmed',
  subscriptionModalMessage: "You're subscribed to AgriSmart — you'll receive updates and news in your inbox.",
  analytics: 'Analytics',

  // Hero / Landing
  heroTitle: 'Smart Farming Solutions',
  heroSubtitle: 'Empower your farm with AI-driven crop prediction, disease detection, expert consultations, and real-time market insights.',
  heroSlide1Title: 'Smart Crop Prediction',
  heroSlide1Subtitle: 'AI recommendations for optimal farming',
  heroSlide1Description: 'Get personalized crop suggestions based on soil analysis, climate data, and market demand.',
  heroSlide2Title: 'Disease Detection',
  heroSlide2Subtitle: 'Early detection protects your crops',
  heroSlide2Description: 'Upload crop images for instant disease identification using our advanced AI.',
  heroSlide3Title: 'Expert Consultations',
  heroSlide3Subtitle: 'Connect with agricultural experts',
  heroSlide3Description: 'Book appointments with certified agronomists for personalized guidance.',
  heroSlide4Title: 'Market Analytics',
  heroSlide4Subtitle: 'Make informed decisions',
  heroSlide4Description: 'Maximize your farm profits with real-time market data and analytics.',
  startJourney: 'Start Your Journey',
  watchDemo: 'Watch Demo',

  // Key features (used on hero/landing)
  feature1Name: 'High Accuracy',
  feature1Subtitle: 'AI models trained on diverse datasets',
  feature2Name: 'Trusted Experts',
  feature2Subtitle: 'Verified agronomists and consultants',
  feature3Name: 'Extensive Marketplace',
  feature3Subtitle: 'Quality inputs and tools',
  feature4Name: 'Actionable Insights',
  feature4Subtitle: 'Market trends and profit forecasts',

    // Soil types & climate
    soilTypeAlluvial: 'Alluvial',
    soilTypeBlack: 'Black (Regur)',
    soilTypeRedYellow: 'Red & Yellow',
    soilTypeLaterite: 'Laterite',
    soilTypeDesert: 'Desert',
    soilTypeMountain: 'Mountain',
    soilTypeSaline: 'Saline',
    soilTypePeatOrganic: 'Peat & Organic',
    climate: 'Climate Type',
    climateTropicalWet: 'Tropical Wet',
    climateTropicalDry: 'Tropical Dry',
    climateSubtropical: 'Subtropical',
    climateTemperate: 'Temperate',
    climateArid: 'Arid',
    climateSemiArid: 'Semi-Arid',
    waterSource: 'Water Source',
    waterSourceRiverCanal: 'River / Canal',
    waterSourceGroundwater: 'Groundwater',
    waterSourceRainwater: 'Rainwater',
    waterSourceMixed: 'Mixed',
    waterSourceLimited: 'Limited',

    // Farm inputs
    budget: 'Budget',
    farmSize: 'Farm Size',
      cropPredictionTitle: 'CropPrediction',
      cropPredictionSubtitle: 'Get personalized crop recommendations based on your land, climate, and market signals.',
      location: 'Location',
    getCropRecommendations: 'Get Crop Recommendations',
    soilPHLabel: 'Soil pH',
    acidicLabel: 'Acidic (4)',
    neutralLabel: 'Neutral (7)',
    alkalineLabel: 'Alkaline (10)',
    annualRainfall: 'Annual Rainfall (mm)',
    avgTemperature: 'Avg. Temperature (°C)',
    availableWorkers: 'Available Workers',
    budgetCurrency: 'Budget (₹)',
    farmSizeHectares: 'Farm Size (hectares)',
    analyzingDataLong: 'Analyzing your data using advanced AI algorithms...',
    recommendedCrops: 'Recommended Crops for Your Land',
    expectedProfit: 'Expected Profit',
    expectedYield: 'Expected Yield',
    durationLabel: 'Duration',
    marketDemandLabel: 'Market Demand',
    riskLevelLabel: 'Risk Level',
    seasonLabel: 'Season',
    selectThisCrop: 'Select this crop',

  // Reference panel
  referenceResultsTitle: 'Reference Results',
  referenceResultsSubtitle: 'Quick summary of predicted crops for comparison',
  referenceNoData: 'No reference data yet. Submit the form to generate recommendations.',

    // Disease Detection
    diseaseDetectionTitle: 'AI Disease Detection',
    diseaseDetectionSubtitle: 'Upload crop images for instant disease diagnosis using our advanced AI.',
    takePhoto: 'Take Photo',
    openCamera: 'Open Camera',
    analyzeForDiseases: 'Analyze for Diseases',
    detectionResultTitle: 'Detection Result',
    severityLow: 'Low',
    severityMedium: 'Medium',
    severityHigh: 'High',
    confidence: 'Confidence',
    primaryCauses: 'Primary Causes',
    treatmentOptions: 'Treatment Options',
    preventionMeasures: 'Prevention Measures',
    capturePhoto: 'Capture Photo',
    severity: 'Severity',

    diseases: {
      lateBlight: {
        name: 'Late Blight',
        description: 'Late blight affects potatoes and tomatoes, causing dark lesions on leaves and rapid crop loss in humid conditions.',
        causes: [
          'High humidity (>90%)',
          'Temperatures between 15–20°C',
          'Prolonged leaf wetness',
          'Poor air circulation',
          'Infected seed tubers'
        ],
        treatments: [
          'Apply copper-based fungicides',
          'Use systemic fungicides such as metalaxyl',
          'Remove and destroy infected plants',
          'Improve drainage and air circulation',
          'Apply protective sprays every 7–14 days'
        ],
        prevention: [
          'Use certified disease-free seed',
          'Plant resistant varieties',
          'Maintain proper spacing for air flow',
          'Avoid overhead irrigation',
          'Monitor fields regularly for early detection'
        ]
      },
      earlyBlight: {
        name: 'Early Blight',
        description: 'Early blight is identified by concentric rings on leaves and can reduce yields if unmanaged.',
        causes: [
          'High temperatures (24–29°C)',
          'High humidity',
          'Plant stress',
          'Poor nutrition',
          'Wounds from insects or pruning'
        ],
        treatments: [
          'Apply chlorothalonil-based fungicides',
          'Remove affected leaves',
          'Improve plant nutrition',
          'Follow proper watering practices',
          'Rotate crops to reduce soil-borne inoculum'
        ],
        prevention: [
          'Maintain correct plant spacing',
          'Water at soil level rather than on leaves',
          'Use mulch to reduce soil splash',
          'Prune lower branches regularly',
          'Use balanced fertilization'
        ]
      }
    },

    cameraAccessError: 'Unable to access the camera. Please check permissions or use file upload instead.',

    // Common phrases
    loading: 'Loading...',
    analyzing: 'Analyzing...',
    selectLanguage: 'Select Language',
    close: 'Close',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    search: 'Search',
    filter: 'Filter',
    sort: 'Sort',

    // Marketplace
    marketplaceTitle: 'Agricultural Marketplace',
    categoriesLabel: 'Categories',
    whyChooseUs: 'Why Choose Us',
    showingProducts: 'Showing {count} products',
    sortByPopularity: 'Sort by: Popularity',
    sortPriceLowHigh: 'Price: Low to High',
    sortPriceHighLow: 'Price: High to Low',
    sortNewest: 'Newest',
    sortRating: 'Top Rated',
    searchProducts: 'Search products or keywords',
    fastDelivery: 'Fast Delivery',
    qualityAssured: 'Quality Assured',
    easyReturns: 'Easy Returns',
    fastDeliveryBadge: 'Fast',
    organicBadge: 'Organic',
    saleBadge: 'Sale',
    outOfStock: 'Out of stock',
    addToCartBtn: 'Add to Cart',
    addedCount: 'Added ({count})',
    noProductsFound: 'No products found',
    tryAdjustingSearch: 'Try adjusting your search or filters',
    brand: 'Brand',
    usage: 'Usage',
    addToCart: 'Add to Cart',
    cart: 'Cart',

    // Consultations
    consultationsTitle: 'Expert Agricultural Consultations',
    bookConsultation: 'Book Consultation',
    consultExpert: 'Consult Expert',
    orderTreatment: 'Order Treatment',

    // Analytics
    analyticsTitle: 'Market Analytics & Insights',
    helpingFarmers: 'Helping farmers grow better!',
    footerStayUpdatedTitle: 'Stay updated with AgriSmart',
    footerStayUpdatedSubtitle: 'Get the latest farming insights, weather updates, and market analysis delivered to your inbox.',

    chatbotGreeting: 'Hello! I\'m AgriSmart Bot. I can help with crop recommendations, disease identification, market insights, and farming best practices. How can I help you today?',
    chatbotName: 'AgriSmart Bot',
    chatbotTagline: 'Ask me about crops, diseases, markets, and more',
    quickTopics: 'Quick topics',
    askPlaceholder: 'Ask me anything about farming (e.g., crop suggestions, disease help...)',
    cropSuggestions: 'Crop suggestions',
    diseaseIdentification: 'Disease identification',
    weatherForecast: 'Weather forecast',
    marketPrices: 'Market prices',
    fertilizerRecommendations: 'Fertilizer recommendations',

    botResponses: {
      greeting: 'Hello! I\'m AgriSmart Bot. I can help with crop recommendations, disease identification, market insights, and farming best practices. How can I help you today?',
      cropSuggestions: 'Based on your location and soil type, I recommend rice for the Kharif season and wheat for the Rabi season. Would you like variety recommendations?',
      diseaseIdentification: 'I can help identify crop diseases. Please upload an image via the Disease Detection feature or describe the symptoms (e.g., yellowing leaves, spots, wilting). Which crop is affected?',
      weatherForecast: 'The current weather is favorable with moderate rainfall expected. Monitor for sudden changes that may affect crops.',
      marketPrices: 'Latest market prices: Rice ₹2,850/quintal, Wheat ₹2,100/quintal. Which crop are you interested in?',
      fertilizerRecommendations: 'For balanced growth, use NPK 16-16-16 at recommended rates. For organic options, use vermicompost.',
      thanks: "You're welcome! Happy farming 🚜",
      default: 'Could you be more specific? I can help with crop recommendations, disease identification, market prices, weather updates, or fertilizer suggestions.'
    }
  },
  
  hi: {
    // Navigation
    appName: 'एग्रीस्मार्ट',
    dashboard: 'डैशबोर्ड',
    cropPrediction: 'फसल भविष्यवाणी',
    diseaseDetection: 'रोग का पता लगाना',
    consultations: 'परामर्श',
    marketplace: 'बाज़ार',
    analytics: 'विश्लेषण',
  signIn: 'साइन इन करें',
  signOut: 'साइन आउट',
  signOutConfirm: 'क्या आप वाकई साइन आउट करना चाहते हैं?',
  welcomeBack: 'वापसी पर स्वागत है',
  joinAgriSmart: 'एग्रीस्मार्ट में जुड़ें',
  fullName: 'पूरा नाम',
  enterFullName: 'अपना पूरा नाम दर्ज करें',
  emailAddress: 'ईमेल पता',
  enterEmail: 'अपना ईमेल दर्ज करें',
  password: 'पासवर्ड',
  enterPassword: 'अपना पासवर्ड दर्ज करें',
  mobileNumber: 'मोबाइल नंबर',
  enterMobileNumber: 'अपना मोबाइल नंबर दर्ज करें',
  country: 'देश',
  selectYourCountry: 'अपना देश चुनें',
  preferredLanguage: 'पसंदीदा भाषा',
  signingIn: 'साइन इन हो रहा है...',
  creatingAccount: 'खाता बनाया जा रहा है...',
  createAccount: 'खाता बनाएं',
  dontHaveAccount: 'क्या खाता नहीं है?',
  alreadyHaveAccount: 'क्या पहले से एक खाता है?',
  signUp: 'साइन अप',
  whyJoinAgriSmart: 'एग्रीस्मार्ट में शामिल क्यों हों?',
  benefitCropRecommendations: 'AI-आधारित फसल सिफारिशें',
  benefitDiseaseDetection: 'रोग का पता लगाना और उपचार',
  benefitConsultations: 'विशेषज्ञ कृषि परामर्श',
  benefitAnalytics: 'रीयल-टाइम बाजार विश्लेषण',
  benefitMultiLanguageSupport: 'बहु-भाषा समर्थन',
    
    // Hero Section
    heroTitle: 'स्मार्ट खेती समाधान',
    heroSubtitle: 'AI-संचालित फसल भविष्यवाणी, रोग का पता लगाने, विशेषज्ञ परामर्श और रीयल-टाइम बाजार विश्लेषण के साथ अपनी खेती को सशक्त बनाएं।',
  heroSlide1Title: 'स्मार्ट फसल भविष्यवाणी',
  heroSlide1Subtitle: 'इष्टतम खेती के लिए AI-आधारित सिफारिशें',
  heroSlide1Description: 'मृदा विश्लेषण, जलवायु डेटा और बाजार मांग के आधार पर व्यक्तिगत फसल सुझाव प्राप्त करें',
  heroSlide2Title: 'रोग पता लगाना',
  heroSlide2Subtitle: 'प्रारंभिक पहचान आपके फसल की रक्षा करती है',
  heroSlide2Description: 'हमारी उन्नत AI तकनीक के साथ तत्काल रोग पहचान के लिए फसल छवियां अपलोड करें',
  heroSlide3Title: 'विशेषज्ञ परामर्श',
  heroSlide3Subtitle: 'कृषि विशेषज्ञों से जुड़ें',
  heroSlide3Description: 'व्यक्तिगत मार्गदर्शन के लिए प्रमाणित कृषि इंजीनियरों के साथ अपॉइंटमेंट बुक करें',
  heroSlide4Title: 'बाज़ार विश्लेषण',
  heroSlide4Subtitle: 'सूचित निर्णय लें',
  heroSlide4Description: 'आपके खेत के लाभ को अधिकतम करने के लिए वास्तविक-समय बाजार डेटा और विश्लेषण',
    startJourney: 'अपनी यात्रा शुरू करें',
    watchDemo: 'डेमो देखें',
    
    // Crop Prediction
    cropPredictionTitle: 'AI-संचालित फसल भविष्यवाणी',
    cropPredictionSubtitle: 'अपनी भूमि की विशेषताओं, जलवायु परिस्थितियों और बाजार विश्लेषण के आधार पर व्यक्तिगत फसल सिफारिशें प्राप्त करें',
    location: 'स्थान',
    soilType: 'मिट्टी का प्रकार',
    soilTypeAlluvial: 'जलोढ़',
    soilTypeBlack: 'काली (रेगुर)',
    soilTypeRedYellow: 'लाल और पीली',
    soilTypeLaterite: 'लेटराइट',
    soilTypeDesert: 'रेगिस्तानी',
    soilTypeMountain: 'पर्वतीय',
    soilTypeSaline: 'लवणीय',
    soilTypePeatOrganic: 'पीट और जैविक',
    climate: 'जलवायु प्रकार',
    climateTropicalWet: 'उष्णकटिबंधीय आर्द्र',
    climateTropicalDry: 'उष्णकटिबंधीय शुष्क',
    climateSubtropical: 'उपोष्णकटिबंधीय',
    climateTemperate: 'समशीतोष्ण',
    climateArid: 'शुष्क',
    climateSemiArid: 'अर्ध-शुष्क',
    waterSource: 'पानी का स्रोत',
    waterSourceRiverCanal: 'नदी/नहर',
    waterSourceGroundwater: 'भूमिगत जल',
    waterSourceRainwater: 'वर्षा जल',
    waterSourceMixed: 'मिश्रित',
    waterSourceLimited: 'सीमित',
    budget: 'बजट',
    farmSize: 'खेत का आकार',
    getCropRecommendations: 'फसल सिफारिशें प्राप्त करें',
    soilPHLabel: 'मृदा pH',
    acidicLabel: 'अम्लीय (4)',
    neutralLabel: 'तटस्थ (7)',
    alkalineLabel: 'क्षारीय (10)',
    annualRainfall: 'वार्षिक वर्षा (मिमी)',
    avgTemperature: 'औसत तापमान (°C)',
    availableWorkers: 'उपलब्ध मजदूर',
    budgetCurrency: 'बजट (₹)',
    farmSizeHectares: 'खेत का आकार (हेक्टेयर)',
    analyzingDataLong: 'उन्नत AI एल्गोरिद्म से आपके डेटा का विश्लेषण किया जा रहा है...',
    recommendedCrops: 'आपकी भूमि के लिए अनुशंसित फसलें',
    expectedProfit: 'अपेक्षित लाभ',
    expectedYield: 'अपेक्षित उत्पादन',
    durationLabel: 'अवधि',
    marketDemandLabel: 'बाज़ार मांग',
    riskLevelLabel: 'जोखिम स्तर',
    seasonLabel: 'मौसम',
    selectThisCrop: 'इस फसल का चयन करें',
    
    // Disease Detection
    diseaseDetectionTitle: 'AI रोग का पता लगाना',
    diseaseDetectionSubtitle: 'हमारी उन्नत AI तकनीक के साथ तत्काल रोग निदान के लिए फसल की छवियां अपलोड करें।',
    uploadImage: 'एक छवि अपलोड करें',
    takePhoto: 'फोटो लें',
    openCamera: 'कैमरा खोलें',
    analyzeForDiseases: 'रोगों के लिए विश्लेषण करें',
  detectionResultTitle: 'पता लगाने का परिणाम',
  severityLow: 'कम',
  severityMedium: 'मध्यम',
  severityHigh: 'उच्च',
  confidence: 'विश्वास',
  primaryCauses: 'प्राथमिक कारण',
  treatmentOptions: 'उपचार विकल्प',
  preventionMeasures: 'रोकथाम के उपाय',
  capturePhoto: 'फ़ोटो लें',
  severity: 'तीव्रता',
  diseases: {
      lateBlight: {
        name: 'लेट ब्लाइट',
        description: 'लेट ब्लाइट आलू और टमाटर को प्रभावित करता है, आर्द्र परिस्थितियों में तेज फसल हानि का कारण बनता है।',
        causes: [
          'अत्यधिक आर्द्रता (>90%)',
          '15-20°C के बीच तापमान',
          'पत्तियों पर लंबे समय तक नमी',
          'खराब वायु संचार',
          'संक्रमित बीज ट्यूबर'
        ],
        treatments: [
          'तुरंत तांबे-आधारित कवकनाशी लागू करें',
          'मेटालाक्सिल जैसे सिस्टमिक कवकनाशी का उपयोग करें',
          'संक्रमित पौधों को हटा कर नष्ट करें',
          'नाली और वायु प्रवाह में सुधार करें',
          '7-14 दिनों में सुरक्षात्मक स्प्रे करें'
        ],
        prevention: [
          'प्रमाणित रोग-मुक्त बीज का उपयोग करें',
          'प्रतिरोधी किस्में लगाएं',
          'वायु संचार के लिए सही अंतर बनाए रखें',
          'ओवरहेड सिंचाई से बचें',
          'नियमित निगरानी और जल्दी पता लगाना'
        ]
      },
      earlyBlight: {
        name: 'अर्ली ब्लाइट',
        description: 'अर्ली ब्लाइट पत्तियों पर परिक्रमिक अंगूठियों द्वारा पहचाना जाता है और नियंत्रण न होने पर उपज कम कर देता है।',
        causes: [
          'उच्च तापमान (24-29°C)',
          'उच्च आर्द्रता',
          'पौधों पर दबाव',
          'खराब पोषण',
          'कीट या छंटाई से चोटें'
        ],
        treatments: [
          'क्लोरोथैलोनिल युक्त कवकनाशी लागू करें',
          'प्रभावित पत्तियों को तुरंत हटा दें',
          'पौध पोषण में सुधार करें',
          'उचित सिंचाई प्रथाएँ अपनाएं',
          'फसल चक्र रणनीतियाँ अपनाएं'
        ],
        prevention: [
          'सही पौधा अंतर बनाए रखें',
          'पत्तियों पर पानी न डालें, जमीन पर पानी दें',
          'मिट्टी की छींट से बचने के लिए मुल्च का उपयोग करें',
          'निचले शाखाओं की नियमित छंटाई',
          'संतुलित उर्वरक उपयोग'
        ]
      }
    },
    
    // Common phrases
    loading: 'लोड हो रहा है...',
    analyzing: 'विश्लेषण कर रहे हैं...',
    selectLanguage: 'भाषा चुनें',
    close: 'बंद करें',
    cancel: 'रद्द करें',
    confirm: 'पुष्टि करें',
    save: 'सेव करें',
    edit: 'संपादित करें',
    delete: 'हटाएं',
    search: 'खोजें',
    filter: 'फिल्टर',
    sort: 'क्रमबद्ध करें',
    
    // Marketplace
    marketplaceTitle: 'कृषि बाज़ार',
  categoriesLabel: 'श्रेणियाँ',
  whyChooseUs: 'हमें क्यों चुनें',
  showingProducts: 'प्रदर्शित {count} उत्पाद',
  sortByPopularity: 'लोकप्रियता के अनुसार छांटें',
  sortPriceLowHigh: 'कीमत: कम से ज्यादा',
  sortPriceHighLow: 'कीमत: ज्यादा से कम',
  sortNewest: 'नवीनतम',
  sortRating: 'शीर्ष रेटेड',
  searchProducts: 'उत्पाद या कीवर्ड खोजें',
  fastDelivery: 'त्वरित डिलीवरी',
  qualityAssured: 'गुणवत्ता आश्वासन',
  easyReturns: 'आसान रिटर्न',
  fastDeliveryBadge: 'त्वरित',
  organicBadge: 'ऑर्गेनिक',
  saleBadge: 'छुट',
  outOfStock: 'स्टॉक में नहीं',
  addToCartBtn: 'कार्ट में जोड़ें',
  addedCount: 'जोड़ा गया ({count})',
  noProductsFound: 'कोई उत्पाद नहीं मिला',
  tryAdjustingSearch: 'कृपया अपनी खोज या फ़िल्टर समायोजित करें',
  brand: 'ब्रांड',
  usage: 'उपयोग',
    addToCart: 'कार्ट में जोड़ें',
    cart: 'कार्ट',
    
    // Consultations
    consultationsTitle: 'विशेषज्ञ कृषि परामर्श',
    bookConsultation: 'परामर्श बुक करें',
  consultExpert: 'विशेषज्ञ से परामर्श करें',
  orderTreatment: 'उपचार का ऑर्डर करें',
    
    // Analytics
    analyticsTitle: 'बाजार विश्लेषण और अंतर्दृष्टि'
    ,
    helpingFarmers: 'किसानों की मदद करना बेहतर बनाना!',
    footerStayUpdatedTitle: 'एग्रीस्मार्ट के साथ अपडेट रहें',
  footerStayUpdatedSubtitle: 'नवीनतम खेती अंतर्दृष्टि, मौसम अपडेट और बाजार विश्लेषण अपने इनबॉक्स में प्राप्त करें।',
  subscribe: 'सदस्यता लें',
  subscriptionSuccess: 'धन्यवाद — आप AgriSmart अपडेट्स अपने ईमेल पर प्राप्त करेंगे।',
  chatbotGreeting: 'नमस्ते! मैं AgriSmart बॉट हूँ। मैं फसल सिफारिशों, रोग पहचान, बाजार अंतर्दृष्टि और कृषि सर्वोत्तम अभ्यासों में मदद करने के लिए यहाँ हूँ। आप क्या जानना चाहेंगे?',
    chatbotName: 'AgriSmart बॉट',
    chatbotTagline: 'फसलों, रोगों, बाजारों और अधिक के बारे में मुझसे पूछें',
    quickTopics: 'त्वरित विषय',
    askPlaceholder: 'किसी भी चीज़ के बारे में पूछें (उदा., फसल सुझाव, रोग सहायता...)',
    cropSuggestions: 'फसल सुझाव',
    diseaseIdentification: 'रोग पहचान',
    weatherForecast: 'मौसम पूर्वानुमान',
    marketPrices: 'बाज़ार मूल्य',
    fertilizerRecommendations: 'उर्वरक सुझाव'
    ,
    botResponses: {
      greeting: 'नमस्ते! मैं AgriSmart बॉट हूँ। मैं फसल सिफारिशें, रोग पहचान, बाजार अंतर्दृष्टि और कृषि सर्वोत्तम अभ्यासों में मदद करने के लिए यहाँ हूँ। आप क्या जानना चाहेंगे?',
      cropSuggestions: 'आपके स्थान और मिट्टी के प्रकार के आधार पर, मैं खारिफ के लिए धान और रबी के लिए गेहूं की सलाह दूँगा। क्या आप किस्म सुझाव चाहते हैं?',
      diseaseIdentification: 'मैं रोग पहचान में मदद कर सकता हूँ। कृपया Disease Detection फीचर से इमेज अपलोड करें या लक्षण बताएं (पीले पत्ते, दाग़, झुलसा आदि)। कौन सी फसल प्रभावित है?',
      weatherForecast: 'वर्तमान मौसम अनुकूल है और मध्यम वर्षा की संभावना है। अचानक बदलावों के लिए सावधानी रखें।',
      marketPrices: 'हाल की बाजार कीमतें: धान ₹2,850/क्विंटल, गेहूं ₹2,100/क्विंटल। किस फसल में रुचि है?',
      fertilizerRecommendations: 'संतुलित वृद्धि के लिए NPK 16-16-16 सुझाया जाता है। जैविक विकल्प के लिए वर्मी कम्पोस्ट का उपयोग करें।',
      thanks: 'स्वागत है! शुभ खेती 🚜',
      default: 'क्या आप अधिक विशिष्ट हो सकते हैं? मैं फसल सिफारिशें, रोग पहचान, बाजार कीमतें, मौसम अपडेट या उर्वरक सुझावों में मदद कर सकता हूँ।'
    },
    cameraAccessError: 'कैमरा एक्सेस करने में असमर्थ। कृपया अनुमति जांचें या फ़ाइल अपलोड का उपयोग करें।',
  },
  cameraAccessError: 'कैमरा तक पहुंचने में असमर्थ। कृपया अनुमतियाँ जांचें या फ़ाइल अपलोड का उपयोग करें।',
  
  te: {
    // Navigation
    appName: 'అగ్రిస్మార్ట్',
    dashboard: 'డాష్‌బోర్డ్',
    cropPrediction: 'పంట అంచనా',
    diseaseDetection: 'వ్యాధి గుర్తింపు',
    consultations: 'సలహాలు',
    marketplace: 'మార్కెట్‌ప్లేస్',
    analytics: 'విశ్లేషణలు',
  signIn: 'సైన్ ఇన్',
  signOut: 'సైన్ అవుట్',
  signOutConfirm: 'మీరు నిజంగా సైన్ అవుట్ చేయాలనుకుంటున్నారా?',
    welcomeBack: ' తిరిగి స్వాగతం',
    joinAgriSmart: 'అగ్రిస్మార్ట్‌లో చేరండి',
    fullName: 'పూర్తి పేరు',
    enterFullName: 'మీ పూర్తి పేరు ఇవ్వండి',
    emailAddress: 'ఇమెయిల్ చిరునామా',
    enterEmail: 'మీ ఇమెయిల్ ఇవ్వండి',
    password: 'పాస్వర్డ్',
    enterPassword: 'మీ పాస్వర్డ్ నమోదు చేయండి',
    mobileNumber: 'మొబైల్ నంబర్',
    enterMobileNumber: 'మీ మొబైల్ నంబర్ నమోదు చేయండి',
    country: 'దేశం',
    selectYourCountry: 'మీ దేశాన్ని ఎంచుకోండి',
    preferredLanguage: 'ఇష్టమైన భాష',
    signingIn: 'సైన్ ఇన్ అవుతోంది...',
    creatingAccount: 'ఖాతా సృష్టిస్తున్నాం...',
    createAccount: 'ఖాతా సృష్టించండి',
    dontHaveAccount: 'ఖాతా లేదు?',
    alreadyHaveAccount: 'ఇప్పటికే ఖాతా ఉందా?',
    signUp: 'సైన్ అప్',
    whyJoinAgriSmart: 'ఎందుకు అగ్రిస్మార్ట్‌లో చేరాలి?',
    benefitCropRecommendations: 'AI-చేత పంట సిఫార్సులు',
    benefitDiseaseDetection: 'వ్యాధి గుర్తింపు మరియు చికిత్స',
    benefitConsultations: 'నిపుణుల సలహాలు',
    benefitAnalytics: 'నేరుగా మార్కెట్ విశ్లేషణ',
    benefitMultiLanguageSupport: 'బహుభాషా మద్దతు',
    
    // Hero Section
    heroTitle: 'స్మార్ట్ వ్యవసాయ పరిష్కారాలు',
    heroSubtitle: 'AI-ఆధారిత పంట అంచనాలు, వ్యాధి గుర్తింపు, నిపుణుల సలహాలు మరియు రియల్-టైమ్ మార్కెట్ విశ్లేషణలతో మీ వ్యవసాయాన్ని శక్తివంతం చేయండి।',
  heroSlide1Title: 'స్మార్ట్ పంట అంచనా',
  heroSlide1Subtitle: 'ఆప్టిమల్ ఫార్మింగ్ కోసం AI-ఆధారిత సిఫార్సులు',
  heroSlide1Description: 'నెత్తురు విశ్లేషణ, వాతావరణ డేటా మరియు మార్కెట్ డిమాండ్ ఆధారంగా వ్యక్తిగత పంట సూచనలు పొందండి',
  heroSlide2Title: 'వ్యాధి గుర్తింపు',
  heroSlide2Subtitle: 'ఇంకుముందుగా గుర్తించడం మీ పంటను రక్షిస్తుంది',
  heroSlide2Description: 'మా అధునాతన AI సాంకేతికతతో తక్షణంగా వ్యాధి గుర్తింపుకు పంట చిత్రాలను అప్లోడ్ చేయండి',
  heroSlide3Title: 'నిపుణుల పరామర్శలు',
  heroSlide3Subtitle: 'వ్యవసాయ నిపుణులతో కనెక్ట్ అవ్వండి',
  heroSlide3Description: 'వ్యక్తిగత మార్గదర్శకానికి ప్రామాణిక వ్యవసాయ ఇంజనీర్‌లతో అపాయింట్‌మెంట్ బుక్ చేయండి',
  heroSlide4Title: 'మార్కెట్ విశ్లేషణలు',
  heroSlide4Subtitle: 'తెలివైన నిర్ణయాలు తీసుకోండి',
  heroSlide4Description: 'మీ వ్యవసాయ లాభాన్ని గరిష్టం చేయడానికి రియల్-టైమ్ మార్కెట్ డేటా మరియు విశ్లేషణలు',
    startJourney: 'మీ ప్రయాణం ప్రారంభించండి',
    watchDemo: 'డెమో చూడండి',
    
    // Crop Prediction
    cropPredictionTitle: 'AI-ఆధారిత పంట అంచనా',
    cropPredictionSubtitle: 'మీ భూమి లక్షణాలు, వాతావరణ పరిస్థితులు మరియు మార్కెట్ విశ్లేషణ ఆధారంగా వ్యక్తిగత పంట సిఫార్సులను పొందండి',
    location: 'స్థానం',
    soilType: 'మట్టి రకం',
    soilTypeAlluvial: 'అల్లూవియల్',
    soilTypeBlack: 'బ్లాక్ (రెగుర్)',
    soilTypeRedYellow: 'ఎరుపు & పసుపు',
    soilTypeLaterite: 'లేటరైట్',
    soilTypeDesert: 'ఎడారి',
    soilTypeMountain: 'పర్వత',
    soilTypeSaline: 'ఉప్పు',
    soilTypePeatOrganic: 'పీట్ & ఆర్గానిక్',
    climate: 'వాతావరణ రకం',
    climateTropicalWet: 'ఉష్ణమండల తడి',
    climateTropicalDry: 'ఉష్ణమండల పొడి',
    climateSubtropical: 'ఉపఉష్ణమండల',
    climateTemperate: 'శీతల',
    climateArid: 'పొడి',
    climateSemiArid: 'అర్ధ-పొడి',
    waterSource: 'నీటి మూలం',
    waterSourceRiverCanal: 'నది/కాలువ',
    waterSourceGroundwater: 'గ్రౌండ్‌వాటర్',
    waterSourceRainwater: 'వర్షపు నీరు',
    waterSourceMixed: 'మిశ్రమం',
    waterSourceLimited: 'పరిమిత',
  annualRainfall: 'వార్షిక వర్షపాతం (మిమీ)',
  avgTemperature: 'సగటు ఉష్ణోగ్రత (°C)',
  availableWorkers: 'కార్మికులు',
  budgetCurrency: 'బడ్జెట్ (₹)',
  farmSizeHectares: 'ఫార్మ్ పరిమాణం (హెక్టేర్లు)',
    budget: 'బడ్జెట్',
    farmSize: 'వ్యవసాయ భూమి పరిమాణం',
    getCropRecommendations: 'పంట సిఫార్సులను పొందండి',
    
    // Disease Detection
    diseaseDetectionTitle: 'AI వ్యాధి గుర్తింపు',
    diseaseDetectionSubtitle: 'మా అధునాతన AI సాంకేతికతతో తక్షణ వ్యాధి నిర్ధారణ కోసం పంట చిత్రాలను అప్‌లోడ్ చేయండి।',
    uploadImage: 'చిత్రాన్ని అప్‌లోడ్ చేయండి',
    takePhoto: 'ఫోటో తీయండి',
    openCamera: 'కెమెరా తెరవండి',
    analyzeForDiseases: 'వ్యాధుల కోసం విశ్లేషించండి',
    
    // Common phrases
    loading: 'లోడ్ అవుతోంది...',
    analyzing: 'విశ్లేషిస్తోంది...',
  selectLanguage: 'భాష ఎంచుకోండి',
  close: 'మూసివేయండి',
  recommendedCrops: 'మీ భూమి కోసం ప్రతిపాదిత పంటలు',
  detectionResultTitle: 'పరిశీలన ఫలితం',
  severityLow: 'తక్కువ',
  severityMedium: 'మధ్యస్థ',
  severityHigh: 'అధిక',
  confidence: 'నమ్మకం',
  primaryCauses: 'ప్రధాన కారణాలు',
  treatmentOptions: 'చికిత్స ఎంపికలు',
  preventionMeasures: 'నివారణ చర్యలు',
  capturePhoto: 'ఫోటో తీసుకోండి',
  severity: 'తీవ్రత',
    cancel: 'రద్దు చేయండి',
    confirm: 'నిర్ధారించండి',
    save: 'సేవ్ చేయండి',
    edit: 'సవరించండి',
    delete: 'తొలగించండి',
    search: 'వెతకండి',
    filter: 'ఫిల్టర్',
    sort: 'క్రమబద్ధీకరించండి',
    
    // Marketplace
    marketplaceTitle: 'వ్యవసాయ మార్కెట్‌ప్లేస్',
    categoriesLabel: 'వర్గాలు',
    whyChooseUs: 'మాతో ఎందుకు?',
    showingProducts: '{count} ఉత్పత్తులు చూపిస్తున్నాము',
    sortByPopularity: 'ప్రసిద్ధత ప్రకారం వర్గీకరించండి',
    sortPriceLowHigh: 'ధర: తక్కువ నుండి ఎక్కువ',
    sortPriceHighLow: 'ధర: ఎక్కువ నుండి తక్కువ',
    sortNewest: 'తాజావి',
    sortRating: 'తరతమ్య రేటింగ్',
    searchProducts: 'ఉత్పత్తులను లేదా కీవర్డులను శోధించండి',
    fastDelivery: 'తక్షణ పంపిణీ',
    qualityAssured: 'నాణ్యత నిర్ధారించబడింది',
    easyReturns: 'సులభ రిటర్న్లు',
    fastDeliveryBadge: 'త్వరగా',
    organicBadge: 'సేంద్రీయ',
    saleBadge: 'సేల్',
    outOfStock: 'స్టాక్ లేదు',
    addToCartBtn: 'కార్టులో జత చేయండి',
    addedCount: 'జోడించబడింది ({count})',
    noProductsFound: 'ఎలాంటి ఉత్పత్తులు కనబడలేదు',
    tryAdjustingSearch: 'దయచేసి మీ శోధన లేదా ఫిల్టర్లను సర్దుబాటు చేయండి',
    brand: 'బ్రాండ్',
    usage: 'వినియోగం',
    addToCart: 'కార్ట్‌కు జోడించండి',
    cart: 'కార్ట్',
    
    // Consultations
    consultationsTitle: 'నిపుణుల వ్యవసాయ సలహాలు',
    bookConsultation: 'సలహా బుక్ చేయండి',
  consultExpert: 'నిపుణుడితో సంప్రదించండి',
  orderTreatment: 'చికిత్స ఆర్డర్ చేయండి',
    
    // Analytics
    analyticsTitle: 'మార్కెట్ విశ్లేషణలు మరియు అంతర్దృష్టులు'
    ,
    helpingFarmers: 'రైతులను మెరుగ్గా పెంచటానికి సహాయం చేయటం!',
    footerStayUpdatedTitle: 'AgriSmartతో తాజా సమాచారం పొందండి',
  footerStayUpdatedSubtitle: 'తాజా వ్యవసాయ అవగాహనలు, వాతావరణ నవీకరణలు మరియు మార్కెట్ విశ్లేషణ మీ ఇన్బాక్స్‌కి పంపబడతాయి.',
  subscribe: 'సబ్‌స్క్రయిబ్ చేయండి',
  subscriptionSuccess: 'ధన్యవాదాలు — మీరు AgriSmart నవీకరణలను మీ ఇమెయిల్‌కి అందుకుంటారు.',
  chatbotGreeting: 'హలో! నేను AgriSmart బాట్. పంట సిఫార్సులు, వ్యాధి గుర్తింపు, మార్కెట్ సూచనలు మరియు వ్యవసాయ ఉత్తమ పద్ధతులలో మీకు సహాయం చేయడానికి నేను ఇక్కడ ఉన్నాను. మీరు ఏమి తెలుసుకోవాలనుకుంటున్నారు?',
    chatbotName: 'AgriSmart బాట్',
    chatbotTagline: 'పంటలు, వ్యాధులు, మార్కెట్లు మరియు మరిన్నింటి గురించి నన్ను అడగండి',
    quickTopics: 'త్వరిత థీమ్స్',
    askPlaceholder: 'వ్యవసాయంపై ఏదైనా అడగండి (ఉదా: పంట సూచనలు, వ్యాధి సహాయం...)',
    cropSuggestions: 'పంట సూచనలు',
    diseaseIdentification: 'రోగ గుర్తింపు',
    weatherForecast: 'వాతావరణ సమాచారం',
    marketPrices: 'మార్కెట్ ధరలు',
    fertilizerRecommendations: 'అవసరమైన సారాంశ సూచనలు'
  },
  
  ta: {
    // Navigation
    appName: 'அக்ரிஸ்மார்ட்',
    dashboard: 'டாஷ்போர்டு',
    cropPrediction: 'பயிர் கணிப்பு',
    diseaseDetection: 'நோய் கண்டறிதல்',
    consultations: 'ஆலோசனைகள்',
    marketplace: 'சந்தை',
    analytics: 'பகுப்பாய்வு',
  signIn: 'உள்நுழைக',
  signOut: 'வெளியேறு',
  signOutConfirm: 'உங்கள் கணக்கில் இருந்து வெளியேறுவீர்களா?',
  welcomeBack: 'மீண்டும் வருகை வரவேற்கப்படுகிறது',
  joinAgriSmart: 'அக்ரிஸ்மார்ட்டில் இணைளை',
  fullName: 'முழு பெயர்',
  enterFullName: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
  emailAddress: 'மின்னஞ்சல் முகவரி',
  enterEmail: 'உங்கள் மின்னஞ்சலை உள்ளிடவும்',
  password: 'கடவுச்சொல்',
  enterPassword: 'உங்கள் கடவுச்சொல்லை உள்ளிடவும்',
  mobileNumber: 'கைபேசி எண்',
  enterMobileNumber: 'உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்',
  country: 'நாடு',
  selectYourCountry: 'உங்கள் நாட்டைத் தேர்ந்தெடுக்கவும்',
  preferredLanguage: 'விரும்பிய மொழி',
  signingIn: 'உள்நுழைகிறது...',
  creatingAccount: 'கணக்கு உருவாக்கப்படுகிறது...',
  createAccount: 'கணக்கு உருவாக்கு',
  dontHaveAccount: 'கணக்கு இல்லை?',
  alreadyHaveAccount: 'ஏற்கனவே கணக்கு இருக்கிறதா?',
  signUp: 'சைது பதிவு',
  whyJoinAgriSmart: 'எ 왜 அக்ரிஸ்மார்டில் சேர வேண்டும்?',
  benefitCropRecommendations: 'AI-அடிப்படையிலான பயிர் பரிந்துரைகள்',
  benefitDiseaseDetection: 'நோய் கண்டறிதலும் சிகிச்சையும்',
  benefitConsultations: 'நிபுணர் ஆலோசனைகள்',
  benefitAnalytics: 'நேரடி சந்தை பகுப்பாய்வு',
  benefitMultiLanguageSupport: 'பல மொழி ஆதரவு',
    
    // Hero Section
    heroTitle: 'ஸ்மார்ட் விவசாய தீர்வுகள்',
    heroSubtitle: 'AI-இயக்கப்படும் பயிர் கணிப்புகள், நோய் கண்டறிதல், நிபுணர் ஆலோசனைகள் மற்றும் நிகழ்நேர சந்தை பகுப்பாய்வுகளுடன் உங்கள் விவசாயத்தை வலுப்படுத்துங்கள்.',
  heroSlide1Title: 'ஸ்மார்ட் பயிர் கணிப்பு',
  heroSlide1Subtitle: 'சிறந்த வேளாண்மைக்கான AI-அடிப்படையிலான பரிந்துரைகள்',
  heroSlide1Description: 'மண்ணு பகுப்பாய்வு, காலநிலை தரவு மற்றும் சந்தை தேவையின் அடிப்படையில் தனிப்பட்ட பயிர் பரிந்துரைகளைப் பெறுங்கள்',
  heroSlide2Title: 'நோய் கண்டறிதல்',
  heroSlide2Subtitle: 'முன்னேற்றமான கண்டுபிடிப்பு உங்கள் பயிரைக் காப்பாற்றும்',
  heroSlide2Description: 'எங்கள் மேம்பட்ட AI தொழில்நுட்பத்துடன் உடனடி நோய் கண்டறிதலுக்காக பயிர் படங்களை பதிவேற்றவும்',
  heroSlide3Title: 'நிபுணர் ஆலோசனைகள்',
  heroSlide3Subtitle: 'விவசாய நிபுணர்களுடன் இணைக்கவும்',
  heroSlide3Description: 'தனிப்பட்ட வழிகாட்டலுக்காக சான்றளிக்கப்பட்ட விவசாய பொறியாளர்களுடன் நேரம் ஏற்பாடு செய்யவும்',
  heroSlide4Title: 'சந்தை பகுப்பாய்வு',
  heroSlide4Subtitle: 'அறிவார்ந்த முடிவுகளை எடுக்கவும்',
  heroSlide4Description: 'உங்கள் வேளாண் லாபத்தை максимाइज செய்ய விரைவு-நேர சந்தை தரவு மற்றும் பகுப்பாய்வுகள்',
    startJourney: 'உங்கள் பயணத்தைத் தொடங்குங்கள்',
    watchDemo: 'டெமோவைப் பார்க்கவும்',
    
    // Crop Prediction
    cropPredictionTitle: 'AI-இயக்கப்படும் பயிர் கணிப்பு',
    cropPredictionSubtitle: 'உங்கள் நில பண்புகள், காலநிலை நிலைமைகள் மற்றும் சந்தை பகுப்பாய்வின் அடிப்படையில் தனிப்பயனாக்கப்பட்ட பயிர் பரிந்துரைகளைப் பெறுங்கள்',
    location: 'இடம்',
    soilType: 'மண் வகை',
    soilTypeAlluvial: 'அல்லூவியல்',
    soilTypeBlack: 'கருப்பு (ரெகூர்)',
    soilTypeRedYellow: 'சிவப்பு & மஞ்சள்',
    soilTypeLaterite: 'லேட்டரைட்',
    soilTypeDesert: 'பாலைவனம்',
    soilTypeMountain: 'மலை',
    soilTypeSaline: 'உப்பு',
    soilTypePeatOrganic: 'பீட் & காரிக',
    climate: 'காலநிலை வகை',
    climateTropicalWet: 'வெப்பமண்டல ஈரமான',
    climateTropicalDry: 'வெப்பமண்டல உலர்ந்த',
    climateSubtropical: 'உபவெப்பமண்டல',
    climateTemperate: 'சமவெப்ப',
    climateArid: 'உலர்ந்த',
    climateSemiArid: 'அரை-உலர்ந்த',
    waterSource: 'நீர் ஆதாரம்',
    waterSourceRiverCanal: 'நதி/கால்வாய்',
    waterSourceGroundwater: 'நிலத்தடி நீர்',
    waterSourceRainwater: 'மழைநீர்',
    waterSourceMixed: 'கலந்த',
    waterSourceLimited: 'வரையறுக்கப்பட்டது',
  annualRainfall: 'வாராந்திர மழை (மிமீ)',
  avgTemperature: 'சராசரி வெப்பநிலை (°C)',
  availableWorkers: 'கிடைக்கும் பணியாளர்கள்',
  budgetCurrency: 'பட்ஜெட் (₹)',
  farmSizeHectares: 'பண்ணை அளவு (ஹெக்டேர்கள்)',
    budget: 'பட்ஜெட்',
    farmSize: 'பண்ணை அளவு',
    getCropRecommendations: 'பயிர் பரிந்துரைகளைப் பெறுங்கள்',
    
    // Disease Detection
    diseaseDetectionTitle: 'AI நோய் கண்டறிதல்',
    diseaseDetectionSubtitle: 'எங்கள் மேம்பட்ட AI தொழில்நுட்பத்துடன் உடனடி நோய் கண்டறிதலுக்காக பயிர் படங்களை பதிவேற்றவும்.',
    uploadImage: 'ஒரு படத்தை பதிவேற்றவும்',
    takePhoto: 'புகைப்படம் எடுக்கவும்',
    openCamera: 'கேமராவைத் திறக்கவும்',
    analyzeForDiseases: 'நோய்களுக்கு பகுப்பாய்வு செய்யவும்',
    diseases: {
      lateBlight: {
        name: 'லேட் பிளைட்',
        description: 'லேட் பிளைட் உருளைக் கிழங்கு மற்றும் தக்காளியை பாதிக்கிறது; ஈரமான சூழ்நிலைகளில் இலைகளில் கருப்பு தழைகள் மற்றும் விரைவான பயிர் இழப்புகளை உண்டாக்கும்.',
        causes: [
          'அதிக ஈரப்பதம் (>90%)',
          '15-20°C சூழ்நிலை',
          'இலையின் நீண்ட நேரம் ஈரமாக இருக்கல்',
          'மிகக் குறைந்த காற்றோட்டம்',
          'புராவை பாதித்த விதைகள்'
        ],
        treatments: [
          'காப்பர் அடிப்படையிலான பூஞ்சை மருந்துகளை உடனே பயன்படுத்தவும்',
          'மெட்டாலாக்சில் போன்ற சிஸ்டமிக் பூஞ்சை மருந்துகளைப் பயன்படுத்தவும்',
          'சேதமடைந்த செடிகளை அகற்றிச் கொல்லவும்',
          'நீர் ஓட்டம் மற்றும் காற்றோட்டத்தை மேம்படுத்தவும்',
          'ஒவ்வொரு 7–14 நாட்களாகக் காப்பு சிந்து பாய்ச்சி'
        ],
        prevention: [
          'சான்றளிக்கப்பட்ட நோயில்லாத விதைகள் பயன்படுத்தவும்',
          'எரிமா எதிர்ப்பு வகைகளை நட்டு வளர்க்கவும்',
          'பயிர்களுக்கு போதுமான இடைவெளி கொடுக்கவும்',
          'மேலிருந்து நீர் ஊற்றுவதைத் தவிர்க்கவும்',
          'துரித கண்டறிதலுக்கும் தொடர்ந்து கண்காணிப்பும்'
        ]
      },
      earlyBlight: {
        name: 'அர்லி பிளைட்',
        description: 'அர்லி பிளைட் இலைகளில் சுற்றிய அமைவுகளில் மையமில்லா வட்டப் போதைப்புகளை உருவாக்கி பயிர் உற்பத்தியில் குறைவு ஏற்படுத்தும்.',
        causes: [
          'அதிக வெப்பநிலை (24-29°C)',
          'அதிக ஈரப்பதம்',
          'பயிர் நெருக்கம்',
          'போலியான ஊட்டச்சத்து குறைவு',
          'பூச்சி தாக்கங்கள் அல்லது கிளை வெட்டு காயங்கள்'
        ],
        treatments: [
          'கிளோரோத்தாலோனில் அடிப்படையிலான பூஞ்சை மருந்துகளைப் பயன்பாடு',
          'பாதிக்கப்பட்ட இலையை அகற்றவும்',
          'பயிரின் ஊட்டச்சத்துவத்தை மேம்படுத்தவும்',
          'சரியான நீர் நிர்வாகத்தை பின்பற்றவும்',
          'மண்ணின் கொடைக்கலை குறைக்கும் பயிர் சுழற்சி'
        ],
        prevention: [
          'மற்ற மெளல்ஸ் இடைவெளிகளை பராமரிக்கவும்',
          'இலைகளுக்கு நேரடியான நீரை தவிர்க்கவும்',
          'மண் தழுவலைக் குறைக்க மூலையும் முறைகள் பயன்படுத்து',
          'கீழ் கிளைகளை முறையாக சுத்தம் செய்தல்',
          'சமநிலை உரம் பயன்படுத்துதல்'
        ]
      }
    },
    // Common phrases
    loading: 'ஏற்றுகிறது...',
    analyzing: 'பகுப்பாய்வு செய்கிறது...',
    selectLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    close: 'மூடு',
    cancel: 'ரத்து செய்',
    confirm: 'உறுதிப்படுத்து',
    save: 'சேமி',
    edit: 'திருத்து',
    delete: 'நீக்கு',
    search: 'தேடு',
    filter: 'வடிகட்டி',
    sort: 'வரிசைப்படுத்து',
    
    // Marketplace
    marketplaceTitle: 'விவசாய சந்தை',
    categoriesLabel: 'வகைகள்',
    whyChooseUs: 'எங்களை ஏன் தேர்வு செய்வது?',
    showingProducts: '{count} தயாரிப்புகள் காண்பிக்கப்படுகின்றன',
    sortByPopularity: 'பிரபலம் அடிப்படையில் வரிசையிடு',
    sortPriceLowHigh: 'விலை: குறைந்தது அதிகம்',
    sortPriceHighLow: 'விலை: அதிகம் முதல் குறைவு',
    sortNewest: 'புது',
    sortRating: 'முன்னணி மதிப்பீடு',
    searchProducts: 'தயாரிப்புகள் அல்லது மற்றும் வார்த்தைகளை தேடு',
    fastDelivery: 'விரைவு டெலிவரி',
    qualityAssured: 'தர நிச்சயம்',
    easyReturns: 'எளிய திருப்பங்கள்',
    fastDeliveryBadge: 'விரைவில்',
    organicBadge: 'ஆர்கானிக்',
    saleBadge: 'விற்பனை',
    outOfStock: 'பொருள் இல்லை',
    addToCartBtn: 'வாங்குதலுக்குச் சேர்',
    addedCount: 'சேர்க்கப்பட்டது ({count})',
    noProductsFound: 'தயாரிப்புகள் கிடைக்கவில்லை',
    tryAdjustingSearch: 'உங்கள் தேடலை அல்லது வடிகட்டுதலை சரிசெய்ய முயற்சி செய்யவும்',
    brand: 'பிராண்ட்',
    usage: 'பயன்பாடு',
    addToCart: 'கார்ட்டில் சேர்க்கவும்',
    cart: 'கார்ட்',
    
    // Consultations
    consultationsTitle: 'நிபுணர் விவசாய ஆலோசனைகள்',
    bookConsultation: 'ஆலோசனை பதிவு செய்யவும்',
  consultExpert: 'நிபுணரைத் தொடர்பு கொள்ளவும்',
  orderTreatment: 'சிகிச்சையை ஆர்டர் செய்',
    
    // Analytics
    analyticsTitle: 'சந்தை பகுப்பாய்வு மற்றும் நுண்ணறிவுகள்'
    ,
    helpingFarmers: 'விவசாயிகளை வளர்க்க உதவுகிறோம்!',
    footerStayUpdatedTitle: 'AgriSmart உடன் தகவல் பெறுங்கள்',
    footerStayUpdatedSubtitle: 'சமீபத்திய வேளாண் தகவல்கள், காலநிலை புதுப்பிப்புகள் மற்றும் சந்தை பகுப்பாய்வுகளை உங்கள் இன்பாக்ஸில் பெறுங்கள்.',
    chatbotGreeting: 'வணக்கம்! நான் AgriSmart பாட்டி. பயிர்ப் பரிந்துரைகள், நோய் அடையாளம், சந்தை அறிவுரை மற்றும் மீண்டும் உதவிகளுக்கு உதவ நான் இங்கே இருக்கிறேன். நீங்கள் என்ன தெரிந்து கொள்ள விரும்புகிறீர்கள்?',
    chatbotName: 'AgriSmart பாட்டு',
    chatbotTagline: 'பயிர்கள், நோய்கள், சந்தைகள் மற்றும் மேலும் பற்றி என்னிடம் கேளுங்கள்',
    quickTopics: 'அவ்வாறு விசயங்கள்',
    askPlaceholder: 'விவசாயம் பற்றி ஏதேனும் கேளுங்கள் (உதா: பயிர் ஆலோசனை, நோய் உதவி...)',
    cropSuggestions: 'பயிர் பரிந்துரைகள்',
    diseaseIdentification: 'நோய் அடையாளம்',
    weatherForecast: 'வானிலை முன்னறிவு',
    marketPrices: 'சந்தை விலைகள்',
    fertilizerRecommendations: ' உரவுக்கேற்றத் தகவல்கள்'
  },
  
  kn: {
    // Navigation
    appName: 'ಅಗ್ರಿಸ್ಮಾರ್ಟ್',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    cropPrediction: 'ಬೆಳೆ ಮುನ್ಸೂಚನೆ',
    diseaseDetection: 'ರೋಗ ಪತ್ತೆ',
    consultations: 'ಸಲಹೆಗಳು',
    marketplace: 'ಮಾರುಕಟ್ಟೆ',
    analytics: 'ವಿಶ್ಲೇಷಣೆ',
  signIn: 'ಸೈನ್ ಇನ್',
  signOut: 'ಸೈನ್ ಔಟ್',
  signOutConfirm: 'ನೀವು ಖಂಡಿತವಾಗಿಯೂ ಸೈನ್ ಔಟ್ ಮಾಡಬೇಕೆ?',
  welcomeBack: 'ಮರುಕಾಲಕ್ಕೆ ಸ್ವಾಗತ',
  joinAgriSmart: 'ಅಗ್ರಿಸ್ಮಾರ್ಟ್‌ನಲ್ಲಿ ಸೇರಿ',
  fullName: 'ಪೂರ್ಣ ಹೆಸರು',
  enterFullName: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
  emailAddress: 'ಇಮೇಲ್ ವಿಳಾಸ',
  enterEmail: 'ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ',
  password: 'ಗುಪ್ತಪದ',
  enterPassword: 'ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ',
  mobileNumber: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
  enterMobileNumber: 'ನಿಮ್ಮ ಮೊಬೈಲ್ ನಂಬರ್ ನಮೂದಿಸಿ',
  country: 'ದೇಶ',
  selectYourCountry: 'ನಿಮ್ಮ ದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  preferredLanguage: 'ಪ್ರಿಯ ಭಾಷೆ',
  signingIn: 'ಸೈನ್ ಇನ್ ಆಗುತ್ತಿದೆ...',
  creatingAccount: 'ಖಾತೆಯನ್ನು ಸೃಷ್ಟಿಸಲಾಗುತ್ತಿದೆ...',
  createAccount: 'ಖಾತೆ ರಚಿಸಿ',
  dontHaveAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?',
  alreadyHaveAccount: 'ಈಗಾಗಲೇ ಖಾತೆಯಿದೆಯೇ?',
  signUp: 'ಸೈನ್ ಅಪ್',
  whyJoinAgriSmart: 'ಯಾಕೆ ಅಗ್ರಿಸ್ಮಾರ್ಟ್ ಸೇರಬೇಕು?',
  benefitCropRecommendations: 'AI ಚಾಲಿತ ಬೆಳೆ ಶಿಫಾರಸುಗಳು',
  benefitDiseaseDetection: 'ರೋಗ ಪತ್ತೆ ಮತ್ತು ಚಿಕಿತ್ಸೆಯನ್ನು',
  benefitConsultations: 'ತರಬೇತಿ ಸಲಹೆಗಳು',
  benefitAnalytics: 'ನೈಜ-ಸಮಯ ಮಾರುಕಟ್ಟೆ ವಿಶ್ಲೇಷಣೆ',
  benefitMultiLanguageSupport: 'ಬಹು-ಭಾಷಾ ಬೆಂಬಲ',
    
    // Hero Section
    heroTitle: 'ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಪರಿಹಾರಗಳು',
    heroSubtitle: 'AI-ಚಾಲಿತ ಬೆಳೆ ಮುನ್ಸೂಚನೆಗಳು, ರೋಗ ಪತ್ತೆ, ತಜ್ಞರ ಸಲಹೆಗಳು ಮತ್ತು ನೈಜ-ಸಮಯದ ಮಾರುಕಟ್ಟೆ ವಿಶ್ಲೇಷಣೆಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಕೃಷಿಯನ್ನು ಶಕ್ತಿಯುತಗೊಳಿಸಿ.',
  heroSlide1Title: 'ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಮುನ್ಸೂಚನೆ',
  heroSlide1Subtitle: 'ಉತ್ತಮ ಕೃಷಿಗೆ AI ಆಧಾರಿತ ಶಿಫಾರಸುಗಳು',
  heroSlide1Description: 'ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ, ಹವಾಮಾನ ಡೇಟಾ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಬೇಡಿಕೆ ಯಾಧಾರಿತ ವೈಯಕ್ತಿಕ ಬೆಳೆ ಸಲಹೆಗಳು ಪಡೆಯಿರಿ',
  heroSlide2Title: 'ರೋಗ ಪತ್ತೆ',
  heroSlide2Subtitle: ' ಬೇಗಗRecognಾ ಪತ್ತೆಯು ನಿಮ್ಮ ಬೆಳೆ ರಕ್ಷಿಸುತ್ತದೆ',
  heroSlide2Description: 'ನಮ್ಮ ಅತ್ಯಾಧುನಿಕ AI ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ ತಕ್ಷಣವೇ ರೋಗ ಪತ್ತೆಗಾಗಿ ಬೆಳೆ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  heroSlide3Title: 'ನಿಪುಣರ ಸಲಹೆಗಳು',
  heroSlide3Subtitle: 'ಕೃಷಿ ತಜ್ಞರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ',
  heroSlide3Description: 'ವೈಯಕ್ತಿಕ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಪ್ರಮಾಣಿತ ಕೃಷಿ ಇಂಜಿನಿಯರ್‌ಗಳನ್ನು ಬುಕ್ ಮಾಡಿ',
  heroSlide4Title: 'ಮಾರ್ಕೆಟ್ ವಿಶ್ಲೇಷಣೆ',
  heroSlide4Subtitle: 'ಮಾಹಿತಿಯ ಆಧಾರದ ಮೇಲೆ ನಿರ್ಧಾರಗಳನ್ನು ಕೈಗೊಳ್ಳಿ',
  heroSlide4Description: 'ನಿಮ್ಮ ಕೃಷಿ ಲಾಭವನ್ನು ಗರಿಷ್ಠಗೊಳಿಸಲು ರಿಯಲ್-ಟೈಮ್ ಮಾರುಕಟ್ಟೆ ಡೇಟಾ ಮತ್ತು ವಿಶ್ಲೇಷಣೆಗಳು',
    startJourney: 'ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿ',
    watchDemo: 'ಡೆಮೋ ವೀಕ್ಷಿಸಿ',
    
    // Crop Prediction
    cropPredictionTitle: 'AI-ಚಾಲಿತ ಬೆಳೆ ಮುನ್ಸೂಚನೆ',
    cropPredictionSubtitle: 'ನಿಮ್ಮ ಭೂಮಿಯ ಗುಣಲಕ್ಷಣಗಳು, ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗಳು ಮತ್ತು ಮಾರುಕಟ್ಟೆ ವಿಶ್ಲೇಷಣೆಯ ಆಧಾರದ ಮೇಲೆ ವೈಯಕ್ತಿಕ ಬೆಳೆ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ',
    location: 'ಸ್ಥಳ',
    soilType: 'ಮಣ್ಣಿನ ಪ್ರಕಾರ',
    soilTypeAlluvial: 'ಅಲ್ಯೂವಿಯಲ್',
    soilTypeBlack: 'ಕಪ್ಪು (ರೆಗುರ)',
    soilTypeRedYellow: 'ಕೆಂಪು ಮತ್ತು ಹಳದಿ',
    soilTypeLaterite: 'ಲೇಟರೈಟ್',
    soilTypeDesert: 'ಮರುಭೂಮಿ',
    soilTypeMountain: 'ಪರ್ವತ',
    soilTypeSaline: 'ಉಪ್ಪು',
    soilTypePeatOrganic: 'ಪೀಟ್ ಮತ್ತು ಆರ್ಗಾನಿಕ್',
    climate: 'ಹವಾಮಾನ ಪ್ರಕಾರ',
    climateTropicalWet: 'ಉಷ್ಣಮಂಡಲ ತೇವ',
    climateTropicalDry: 'ಉಷ್ಣಮಂಡಲ ಒಣ',
    climateSubtropical: 'ಉಪಉಷ್ಣಮಂಡಲ',
    climateTemperate: 'ಶೀತಲ',
    climateArid: 'ಒಣ',
    climateSemiArid: 'ಅರ್ಧ-ಒಣ',
    waterSource: 'ನೀರಿನ ಮೂಲ',
    waterSourceRiverCanal: 'ನದಿ/ಕ್ಯಾನಲ್',
    waterSourceGroundwater: 'ಭೂಗತ ನೀರು',
    waterSourceRainwater: 'ಮಳೆ ನೀರು',
    waterSourceMixed: 'ಮಿಶ್ರಿತ',
    waterSourceLimited: 'ಸೀಮಿತ',
  annualRainfall: 'ವಾರ್ಷಿಕ ಮಳೆ (ಮಿಮಿ)',
  avgTemperature: 'ಸರಾಸರಿ ತಾಪಮಾನ (°C)',
  availableWorkers: 'ಲಭ್ಯವಿರುವ ಕಾರ್ಮಿಕರು',
  budgetCurrency: 'ಬಜೆಟ್ (₹)',
  farmSizeHectares: 'ಫಾರ್ಮ್ ಗಾತ್ರ (ಹೆಕ್ಟೇਰ)',
    budget: 'ಬಜೆಟ್',
    farmSize: 'ಫಾರ್ಮ್ ಗಾತ್ರ',
    getCropRecommendations: 'ಬೆಳೆ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ',
    
    // Disease Detection
    diseaseDetectionTitle: 'AI ರೋಗ ಪತ್ತೆ',
    diseaseDetectionSubtitle: 'ನಮ್ಮ ಸುಧಾರಿತ AI ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ ತ್ವರಿತ ರೋಗ ರೋಗನಿರ್ಣಯಕ್ಕಾಗಿ ಬೆಳೆ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    uploadImage: 'ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    takePhoto: 'ಫೋಟೋ ತೆಗೆಯಿರಿ',
    openCamera: 'ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ',
    analyzeForDiseases: 'ರೋಗಗಳಿಗಾಗಿ ವಿಶ್ಲೇಷಿಸಿ',
    
    // Common phrases
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    analyzing: 'ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...',
  selectLanguage: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
  close: 'ಮುಚ್ಚಿ',
  recommendedCrops: 'ನಿಮ್ಮ ಭೂಮಿಗಾಗಿ ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು',
  detectionResultTitle: 'ಗುರುತಿಸುವಿಕೆ ಫಲಿತಾಂಶ',
  severityLow: 'ಕಡಿಮೆ',
  severityMedium: 'ಮಧ್ಯಮ',
  severityHigh: 'ಹೆಚ್ಚು',
  confidence: 'ನಂಬಿಕೆ',
  primaryCauses: 'ಪ್ರಾಥಮಿಕ ಕಾರಣಗಳು',
  treatmentOptions: 'ಚಿಕಿತ್ಸಾ ಆಯ್ಕೆಗಳು',
  preventionMeasures: 'ತಡೆ ಕ್ರಮಗಳು',
  capturePhoto: 'ಫೋಟೋ ತೆಗೆಯಿರಿ',
  severity: 'ತೀವ್ರತೆ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    confirm: 'ದೃಢೀಕರಿಸಿ',
    save: 'ಉಳಿಸಿ',
    edit: 'ಸಂಪಾದಿಸಿ',
    delete: 'ಅಳಿಸಿ',
    search: 'ಹುಡುಕಿ',
    filter: 'ಫಿಲ್ಟರ್',
    sort: 'ವಿಂಗಡಿಸಿ',
    
    // Marketplace
    marketplaceTitle: 'ಕೃಷಿ ಮಾರುಕಟ್ಟೆ',
    categoriesLabel: 'ವರ್ಗಗಳು',
    whyChooseUs: 'ನಮ್ಮನ್ನು ಏಕೆ ಆರಿಸಬೇಕು',
    showingProducts: '{count} ಉತ್ಪನ್ನಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ',
    sortByPopularity: 'ಜನಪ್ರಿಯತೆ ಮೂಲಕ ಶ್ರೇಣೀಕರಿಸಿ',
    sortPriceLowHigh: 'ಬೆಲೆ: ಕಡಿಮೆಯಿಂದ ಹೆಚ್ಚಿಗೆ',
    sortPriceHighLow: 'ಬೆಲೆ: ಹೆಚ್ಚಿಂದ ಕಡಿಮೆ',
    sortNewest: 'ಹೊಸದು',
    sortRating: 'ಆಗಾಗ್ಗೆ ರೇಟೆಡ್',
    searchProducts: 'ಉತ್ಪನ್ನಗಳು ಅಥವಾ ಕೀವರ್ಡ್‌ಗಳನ್ನು ಹುಡುಕಿ',
    fastDelivery: 'ತ್ವರಿತ ವಿತರಣೆ',
    qualityAssured: 'ಗುಣಮಟ್ಟ ಖಾತ್ರಿ',
    easyReturns: 'ಸರಳ ರಿಟರ್ನ್ಸ್',
    fastDeliveryBadge: 'ತೆವಿಗೆ',
    organicBadge: 'ಸేంద್ರೀಯ',
    saleBadge: 'ಮಾರಾಟ',
    outOfStock: 'ಸ್ಟಾಕ್ ಇಲ್ಲ',
    addToCartBtn: 'ಕಾರ್ಟ್ ಸೇರಿಸಿ',
    addedCount: 'ಸೇರಿಸಲಾಗಿದೆ ({count})',
    noProductsFound: 'ಯಾವುದೇ ಉತ್ಪನ್ನಗಳೂ ಕಂಡುಬಂದಿಲ್ಲ',
    tryAdjustingSearch: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹುಡುಕಾಟ ಅಥವಾ ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಸರಿಹೊಂದಿಸಿ',
    brand: 'ಬ್ರ್ಯಾಂಡ್',
    usage: 'ಬಳಕೆ',
    addToCart: 'ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ',
    cart: 'ಕಾರ್ಟ್',
    
    // Consultations
    consultationsTitle: 'ತಜ್ಞರ ಕೃಷಿ ಸಲಹೆಗಳು',
    bookConsultation: 'ಸಲಹೆ ಬುಕ್ ಮಾಡಿ',
  consultExpert: 'ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ',
  orderTreatment: 'ಚಿಕಿತ್ಸಾ آر್ಡರ್ ಮಾಡಿ',
    
    // Analytics
    analyticsTitle: 'ಮಾರುಕಟ್ಟೆ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಒಳನೋಟಗಳು'
    ,
    helpingFarmers: 'ಕೃಷಕರನ್ನು ಬೆಳೆಸಲು ಸಹಾಯ!',
    footerStayUpdatedTitle: 'AgriSmart ನೊಂದಿಗೆ ತಾಜಾ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಿರಿ',
    footerStayUpdatedSubtitle: 'ಇತ್ತೀಚಿನ ಕೃಷಿ ಅಂಶಗಳು, ಹವಾಮಾನ تازهಗಳು ಮತ್ತು ಮಾರುಕಟ್ಟೆ ವಿಶ್ಲೇಷಣೆಗಳನ್ನು ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್‌ಗೆ ಪಡೆಯಿರಿ.',
    chatbotGreeting: 'ಹಲೋ! ನಾನು AgriSmart ಬಾಟ್. ನಾನು ಪೋಷಣ ಸಲಹೆಗಳು, ರೋಗಗಳನ್ನು ಗುರುತಿಸುವುದು, ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ ಮತ್ತು ಕೃಷಿ ಉತ್ತಮ ವಿಧಾನಗಳಲ್ಲಿ ಸಹಾಯ ಮಾಡಲು ಇಲ್ಲಿದ್ದೇನೆ. ನೀವು ಏನು ತಿಳಿದಿರಲು ಬಯಸುತ್ತೀರಿ?',
    chatbotName: 'AgriSmart ಬಾಟ್',
    chatbotTagline: 'ಎಲ್ಲಾ ಕೃಷಿ ವಿಚಾರಗಳು ಬಗ್ಗೆ கேளுங்கள்',
    quickTopics: 'ತ್ವರಿತ ವಿಷಯಗಳು',
    askPlaceholder: 'ವಿಹಿತ ಪ್ರಶ್ನೆ ಕೇಳಿ (ಉದಾ: ಫೈಲ್ಗಳನ್ನು ಸಲಹೆ, ರೋಗ ಸಹಾಯ...)',
    cropSuggestions: 'ಬೆಳೆ ಸಲಹೆಗಳು',
    diseaseIdentification: 'ರೋಗ ಗುರುತು',
    weatherForecast: 'ಹವಾಮಾನ ಭವಿಷ್ಯವाणी',
    marketPrices: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
    fertilizerRecommendations: 'ವಿಶೇಷ ಖತ೯ರಗಳು'
  }
};

export const useTranslation = (language: string) => {
  const normalize = (lang: string) => {
    if (!lang) return 'en';
    const l = lang.toLowerCase();
    if (l === 'en' || l.startsWith('en') || l.includes('english')) return 'en';
    if (l === 'hi' || l.includes('hindi')) return 'hi';
    if (l === 'te' || l.includes('telugu')) return 'te';
    if (l === 'ta' || l.includes('tamil')) return 'ta';
    if (l === 'kn' || l.includes('kannada')) return 'kn';
    // default fallback
    return 'en';
  };

  const t = (key: string): string => {
    const langCode = normalize(language) as keyof typeof translations;
    const parts = key.split('.');
    const get = (obj: unknown, pathParts: string[]) => {
      let cur: unknown = obj;
      for (const p of pathParts) {
        if (cur == null || typeof cur !== 'object') return undefined;
        cur = (cur as Record<string, unknown>)[p];
      }
      return cur as unknown;
    };

    const translation = get(translations[langCode], parts);
    if (typeof translation === 'string') return translation;

    // Fallback to English if translation not found or not a string
    const fallback = get(translations.en, parts);
    if (typeof fallback === 'string') return fallback;

    return key;
  };

  return { t };
};

// raw getter for nested values (arrays/objects) when needed
export const raw = (language: string, key: string) => {
  const normalize = (lang: string) => {
    if (!lang) return 'en';
    const l = lang.toLowerCase();
    if (l === 'en' || l.startsWith('en') || l.includes('english')) return 'en';
    if (l === 'hi' || l.includes('hindi')) return 'hi';
    if (l === 'te' || l.includes('telugu')) return 'te';
    if (l === 'ta' || l.includes('tamil')) return 'ta';
    if (l === 'kn' || l.includes('kannada')) return 'kn';
    return 'en';
  };

  const parts = key.split('.');
  const get = (obj: unknown, pathParts: string[]) => {
    let cur: unknown = obj;
    for (const p of pathParts) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = (cur as Record<string, unknown>)[p];
    }
    return cur;
  };

  const langCode = normalize(language);
  return get(translations[langCode as keyof typeof translations], parts) ?? get(translations.en, parts);
};