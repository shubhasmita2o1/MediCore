export type LangCode = "en" | "hi" | "mr";

export const LANG_LABELS: Record<LangCode, { short: string; native: string; label: string }> = {
  en: { short: "EN", native: "English", label: "English" },
  hi: { short: "हि", native: "हिन्दी", label: "Hindi" },
  mr: { short: "म", native: "मराठी", label: "Marathi" },
};

export type GovCopy = {
  orgTitle: string;
  orgSub: string;
  orgTagline: string;
  portalBoxHi: string;
  portalBoxEn: string;
  portalBoxSub: string;
  portalBoxLink: string;
  headerTicker: string;
  newsFlashBadge: string;
  readMore: string;
  viewAll: string;
  searchPlaceholder: string;
  loginBtn: string;
  openHmsBtn: string;
  nav: {
    home: string;
    about: string;
    hospitalServices: string;
    patientPortal: string;
    pharmacy: string;
    laboratory: string;
    departments: string;
    careers: string;
    vigilance: string;
  };
  messageTitle: string;
  messageRole: string;
  messageBody: string;
  welcomeEyebrow: string;
  welcomeTitle: string;
  welcomeDesc: string;
  learnMore: string;
  contactBtn: string;
  usefulTitle: string;
  departmentsTitle: string;
  rolesTitle: string;
  rolesSub: string;
  partnersTitle: string;
};

export const GOV_COPY: Record<LangCode, GovCopy> = {
  en: {
    orgTitle: "MediCore HMS",
    orgSub: "Hospital, Clinic, Dispensary & Patient Management Platform",
    orgTagline: "Built for Mumbai Port Authority Hospital",
    portalBoxHi: "मुंबई पत्तन प्राधिकरण रुग्णालय उपक्रम",
    portalBoxEn: "Mumbai Port Authority Deployment",
    portalBoxSub: "Dedicated Healthcare Operations & Patient Portal",
    portalBoxLink: "Staff & Patient Sign In",
    headerTicker:
      "MediCore HMS for Mumbai Port Authority — OPD Registration, Digital Health Records, Pharmacy Dispensing, Lab Verification & Bed Management (Demo Portal)",
    newsFlashBadge: "NEWS FLASH",
    readMore: "Read More",
    viewAll: "View All",
    searchPlaceholder: "Search...",
    loginBtn: "Login / Sign In",
    openHmsBtn: "Open HMS",
    nav: {
      home: "Home",
      about: "About MediCore",
      hospitalServices: "Clinical & Ops",
      patientPortal: "Patient Portal",
      pharmacy: "Pharmacy",
      laboratory: "Diagnostics",
      departments: "Modules",
      careers: "Role Access",
      vigilance: "AI & Safety",
    },
    messageTitle: "Platform Overview & Governance",
    messageRole: "MediCore HMS · Configured for Mumbai Port Authority",
    messageBody:
      "MediCore is a unified hospital management system designed to support accessible, transparent, and accountable healthcare delivery for Mumbai Port Authority employees, pensioners, maritime families, and citizens. From streamlined OPD token queues and electronic clinical notes to batch-monitored pharmacy dispensing, laboratory verification, and a dedicated self-service patient portal, MediCore connects every department on one role-aware platform while keeping qualified clinicians firmly in charge of every care decision.",
    welcomeEyebrow: "MEDICORE HMS · BUILT FOR MUMBAI PORT AUTHORITY",
    welcomeTitle: "Welcome to MediCore Hospital Management System",
    welcomeDesc:
      "Engineered in a clean government-portal layout for Mumbai Port Authority Hospital, MediCore unites administration, doctors, nurses, reception, pharmacy, laboratory, billing, and patients inside dedicated role-aware workspaces.",
    learnMore: "LOGIN / OPEN PORTAL",
    contactBtn: "PATIENT SIGN UP",
    usefulTitle: "Useful Information",
    departmentsTitle: "MediCore Modules & Departments",
    rolesTitle: "Role-Based Portal Access",
    rolesSub:
      "Every authorized hospital team member and patient receives a dedicated workspace allowlist inside MediCore. Select a role to inspect its modules and preview it live.",
    partnersTitle: "Aligned Digital Health & Government Standards",
  },
  hi: {
    orgTitle: "मेडीकोर (MediCore HMS)",
    orgSub: "अस्पताल, क्लिनिक, डिस्पेंसरी एवं रोगी प्रबंधन प्रणाली",
    orgTagline: "मुंबई पत्तन प्राधिकरण रुग्णालय के लिए निर्मित",
    portalBoxHi: "मुंबई पत्तन प्राधिकरण रुग्णालय उपक्रम",
    portalBoxEn: "Mumbai Port Authority Deployment",
    portalBoxSub: "समर्पित अस्पताल संचालन एवं रोगी सेवा पोर्टल",
    portalBoxLink: "स्टाफ व रोगी लॉगिन",
    headerTicker:
      "मुंबई पत्तन प्राधिकरण के लिए मेडीकोर एचएमएस — ओपीडी पंजीकरण, डिजिटल स्वास्थ्य रिकॉर्ड, फार्मेसी वितरण, लैब जांच एवं बेड प्रबंधन (डेमो पोर्टल)",
    newsFlashBadge: "ताज़ा सूचना",
    readMore: "और पढ़ें",
    viewAll: "सभी देखें",
    searchPlaceholder: "खोजें...",
    loginBtn: "लॉगिन / साइन इन",
    openHmsBtn: "पोर्टल खोलें",
    nav: {
      home: "मुख्य पृष्ठ",
      about: "मेडीकोर परिचय",
      hospitalServices: "नैदानिक व संचालन",
      patientPortal: "रोगी पोर्टल",
      pharmacy: "फार्मेसी",
      laboratory: "प्रयोगशाला",
      departments: "मॉड्यूल",
      careers: "भूमिका प्रवेश",
      vigilance: "AI व सुरक्षा",
    },
    messageTitle: "प्लेटफॉर्म उद्देश्य एवं प्रशासन",
    messageRole: "मेडीकोर एचएमएस · मुंबई पत्तन प्राधिकरण हेतु",
    messageBody:
      "मेडीकोर एक एकीकृत अस्पताल प्रबंधन प्रणाली है जिसे मुंबई पत्तन प्राधिकरण के कर्मचारियों, पेंशनभोगियों, समुद्री परिवारों और नागरिकों को सुलभ, पारदर्शी और गुणवत्तापूर्ण स्वास्थ्य सेवा प्रदान करने के लिए तैयार किया गया है। ओपीडी टोकन कतार, नैदानिक नोट्स, फार्मेसी स्टॉक निगरानी, लैब सत्यापन और समर्पित रोगी पोर्टल को एक सुरक्षित मंच पर जोड़ा गया है।",
    welcomeEyebrow: "मेडीकोर एचएमएस · मुंबई पत्तन प्राधिकरण के लिए निर्मित",
    welcomeTitle: "मेडीकोर अस्पताल प्रबंधन प्रणाली में आपका स्वागत है",
    welcomeDesc:
      "मेडीकोर अस्पताल प्रशासन, डॉक्टरों, नर्सों, रिसेप्शन, फार्मेसी, प्रयोगशाला, बिलिंग और रोगियों को अलग-अलग भूमिका-आधारित कार्यस्थलों से जोड़ता है।",
    learnMore: "लॉगिन / पोर्टल खोलें",
    contactBtn: "रोगी पंजीकरण",
    usefulTitle: "उपयोगी जानकारी",
    departmentsTitle: "मेडीकोर सेवाएं एवं मॉड्यूल",
    rolesTitle: "भूमिका-आधारित पोर्टल प्रवेश",
    rolesSub:
      "प्रत्येक अधिकृत स्टाफ सदस्य और रोगी को मेडीकोर में एक समर्पित कार्यस्थल मिलता है। किसी भी भूमिका का चयन करके तुरंत डेमो देखें।",
    partnersTitle: "डिजिटल स्वास्थ्य एवं शासकीय मानक",
  },
  mr: {
    orgTitle: "मेडीकोर (MediCore HMS)",
    orgSub: "रुग्णालय, क्लिनिक, डिस्पेंसरी व रुग्ण व्यवस्थापन प्रणाली",
    orgTagline: "मुंबई पत्तन प्राधिकरण रुग्णालयासाठी निर्मित",
    portalBoxHi: "मुंबई पत्तन प्राधिकरण रुग्णालय उपक्रम",
    portalBoxEn: "Mumbai Port Authority Deployment",
    portalBoxSub: "समर्पित रुग्णालय कामकाज व रुग्ण सेवा पोर्टल",
    portalBoxLink: "कर्मचारी व रुग्ण लॉगिन",
    headerTicker:
      "मुंबई पत्तन प्राधिकरणासाठी मेडीकोर एचएमएस — ओपीडी नोंदणी, डिजिटल आरोग्य नोंदी, फार्मसी वितरण, प्रयोगशाळा अहवाल आणि बेड व्यवस्थापन (डेमो पोर्टल)",
    newsFlashBadge: "ताज्या सूचना",
    readMore: "अधिक वाचा",
    viewAll: "सर्व पहा",
    searchPlaceholder: "शोधा...",
    loginBtn: "लॉगिन / साइन इन",
    openHmsBtn: "पोर्टल उघडा",
    nav: {
      home: "मुख्यपृष्ठ",
      about: "मेडीकोरबद्दल",
      hospitalServices: "वैद्यकीय सेवा",
      patientPortal: "रुग्ण पोर्टल",
      pharmacy: "फार्मसी",
      laboratory: "प्रयोगशाळा",
      departments: "विभाग",
      careers: "भूमिका प्रवेश",
      vigilance: "AI व सुरक्षा",
    },
    messageTitle: "प्रणाली उद्दिष्ट आणि प्रशासन",
    messageRole: "मेडीकोर एचएमएस · मुंबई पत्तन प्राधिकरणासाठी",
    messageBody:
      "मेडीकोर ही एकात्मिक रुग्णालय व्यवस्थापन प्रणाली असून मुंबई पत्तन प्राधिकरणाचे कर्मचारी, निवृत्तीवेतनधारक, कुटुंबीय आणि नागरिकांना सुलभ, पारदर्शक व गुणवत्तापूर्ण आरोग्य सेवा देण्यासाठी तयार केली आहे. ओपीडी रांग व्यवस्थापन, वैद्यकीय नोंदी, फार्मसी साठा, प्रयोगशाळा अहवाल आणि स्वतंत्र रुग्ण पोर्टल एकाच सुरक्षित व्यासपीठावर उपलब्ध आहेत.",
    welcomeEyebrow: "मेडीकोर एचएमएस · मुंबई पत्तन प्राधिकरणासाठी निर्मित",
    welcomeTitle: "मेडीकोर रुग्णालय व्यवस्थापन प्रणालीमध्ये आपले स्वागत आहे",
    welcomeDesc:
      "मेडीकोर रुग्णालय प्रशासन, डॉक्टर, परिचारिका, रिसेप्शन, फार्मसी, प्रयोगशाळा, बिलिंग आणि रुग्णांना स्वतंत्र भूमिका-आधारित प्रणालीद्वारे जोडते.",
    learnMore: "लॉगिन / पोर्टल उघडा",
    contactBtn: "रुग्ण नोंदणी",
    usefulTitle: "उपयुक्त माहिती",
    departmentsTitle: "मेडीकोर सेवा आणि विभाग",
    rolesTitle: "भूमिका-आधारित पोर्टल प्रवेश",
    rolesSub:
      "प्रत्येक अधिकृत कर्मचारी आणि रुग्णासाठी मेडीकोरमध्ये स्वतंत्र डॅशबोर्ड उपलब्ध आहे. कोणत्याही भूमिकेची निवड करून डेमो पहा.",
    partnersTitle: "डिजिटल आरोग्य आणि शासकीय मानके",
  },
};
