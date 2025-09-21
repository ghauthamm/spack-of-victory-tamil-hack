import React, { createContext, useContext, useState, useEffect } from 'react';

interface LanguageContextType {
  language: 'en' | 'ta';
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    home: 'Home',
    patientPortal: 'Patient Portal',
    doctorPortal: 'Doctor Portal',
    findHospitals: 'Find Hospitals',
    healthAwareness: 'Health Awareness',
    emergency: 'Emergency',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    
    // Home Page
    welcomeTitle: 'Rural Healthcare Platform',
    welcomeSubtitle: 'Connecting rural communities with quality healthcare services',
    getStarted: 'Get Started',
    learnMore: 'Learn More',
    
    // Features
    onlineConsultation: 'Online Consultation',
    digitalRecords: 'Digital Records',
    emergencyServices: 'Emergency Services',
    healthEducation: 'Health Education',
    
    // Patient Portal
    bookAppointment: 'Book Appointment',
    myAppointments: 'My Appointments',
    medicalRecords: 'Medical Records',
    prescriptions: 'Prescriptions',
    uploadRecords: 'Upload Records',
    
    // Doctor Portal
    viewAppointments: 'View Appointments',
    patientHistory: 'Patient History',
    uploadPrescription: 'Upload Prescription',
    sendReminder: 'Send Reminder',
    
    // Emergency
    nearbyHospitals: 'Nearby Hospitals',
    ambulanceService: 'Ambulance Service',
    emergencyContacts: 'Emergency Contacts',
    
    // Forms
    name: 'Name',
    email: 'Email',
    password: 'Password',
    phone: 'Phone Number',
    symptoms: 'Symptoms',
    submit: 'Submit',
    cancel: 'Cancel',
    
    // Messages
    loginSuccess: 'Login successful',
    registrationSuccess: 'Registration successful',
    appointmentBooked: 'Appointment booked successfully',
    error: 'An error occurred',
  },
  ta: {
    // Navigation
    home: 'முகப்பு',
    patientPortal: 'நோயாளர் போர்ட்டல்',
    doctorPortal: 'மருத்துவர் போர்ட்டல்',
    findHospitals: 'மருத்துவமனைகளை தேடு',
    healthAwareness: 'சுகாதார விழிப்புணர்வு',
    emergency: 'அவசரம்',
    login: 'உள்நுழை',
    register: 'பதிவு செய்',
    logout: 'வெளியேறு',
    
    // Home Page
    welcomeTitle: 'கிராமப்புற சுகாதார தளம்',
    welcomeSubtitle: 'கிராமப்புற சமுதாயங்களை தரமான சுகாதார சேவைகளுடன் இணைக்கிறது',
    getStarted: 'தொடங்குங்கள்',
    learnMore: 'மேலும் அறிக',
    
    // Features
    onlineConsultation: 'ஆன்லைன் ஆலோசனை',
    digitalRecords: 'டிஜிட்டல் பதிவுகள்',
    emergencyServices: 'அவசர சேவைகள்',
    healthEducation: 'சுகாதார கல்வி',
    
    // Patient Portal
    bookAppointment: 'அப்பாயின்ட்மென்ட் புக் செய்',
    myAppointments: 'என் அப்பாயின்ட்மென்ட்கள்',
    medicalRecords: 'மருத்துவ பதிவுகள்',
    prescriptions: 'மருந்து பரிந்துரைகள்',
    uploadRecords: 'பதிவுகளை பதிவேற்று',
    
    // Doctor Portal
    viewAppointments: 'அப்பாயின்ட்மென்ட்களைப் பார்',
    patientHistory: 'நோயாளர் வரலாறு',
    uploadPrescription: 'மருந்து பரிந்துரையை பதிவேற்று',
    sendReminder: 'நினைவூட்டல் அனுப்பு',
    
    // Emergency
    nearbyHospitals: 'அருகில் உள்ள மருத்துவமனைகள்',
    ambulanceService: 'ஆம்புலன்ஸ் சேவை',
    emergencyContacts: 'அவசர தொடர்புகள்',
    
    // Forms
    name: 'பெயர்',
    email: 'மின்னஞ்சல்',
    password: 'கடவுச்சொல்',
    phone: 'தொலைபேசி எண்',
    symptoms: 'அறிகுறிகள்',
    submit: 'சமர்ப்பிக்க',
    cancel: 'ரத்து செய்',
    
    // Messages
    loginSuccess: 'உள்நுழைவு வெற்றிகரமாக',
    registrationSuccess: 'பதிவு வெற்றிகரமாக',
    appointmentBooked: 'அப்பாயின்ட்மென்ட் வெற்றிகரமாக புக் செய்யப்பட்டது',
    error: 'பிழை ஏற்பட்டது',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'en' | 'ta'>(() => {
    const saved = localStorage.getItem('language');
    return (saved as 'en' | 'ta') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ta' : 'en');
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};