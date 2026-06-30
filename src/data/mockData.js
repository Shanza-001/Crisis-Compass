export const CRISIS_TYPES = [
  { id: 'trapped', label: 'Trapped / Rescue Needed', icon: '🆘', priority: 1 },
  { id: 'medical', label: 'Medical Emergency', icon: '🏥', priority: 2 },
  { id: 'water', label: 'No Clean Water', icon: '💧', priority: 3 },
  { id: 'food', label: 'No Food', icon: '🍞', priority: 4 },
  { id: 'shelter', label: 'Lost Shelter', icon: '🏠', priority: 5 },
  { id: 'power', label: 'No Power / Communication', icon: '⚡', priority: 6 },
];

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ur', label: 'اردو' },
  { code: 'ar', label: 'العربية' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'bn', label: 'বাংলা' },
];

export const TRANSLATIONS = {
  en: {
    title: 'Crisis Compass',
    tagline: 'Signal for help. Guide rescue.',
    reportBtn: 'I Need Help',
    volunteerBtn: 'I Want to Help',
    dashboardBtn: 'Aid Dashboard',
    selectNeed: 'What do you need most right now?',
    yourLocation: 'Your approximate location',
    peopleCount: 'How many people need help?',
    submit: 'Send SOS Signal',
    submitted: 'Your signal has been sent. Help is being coordinated.',
  },
  ur: {
    title: 'کرائسس کمپاس',
    tagline: 'مدد کے لیے اشارہ دیں۔',
    reportBtn: 'مجھے مدد چاہیے',
    volunteerBtn: 'میں مدد کرنا چاہتا ہوں',
    dashboardBtn: 'امدادی ڈیش بورڈ',
    selectNeed: 'ابھی آپ کو سب سے زیادہ کیا ضرورت ہے؟',
    yourLocation: 'آپ کا تقریبی مقام',
    peopleCount: 'کتنے لوگوں کو مدد کی ضرورت ہے؟',
    submit: 'SOS سگنل بھیجیں',
    submitted: 'آپ کا سگنل بھیج دیا گیا ہے۔',
  },
  es: {
    title: 'Crisis Compass',
    tagline: 'Pide ayuda. Guía el rescate.',
    reportBtn: 'Necesito ayuda',
    volunteerBtn: 'Quiero ayudar',
    dashboardBtn: 'Panel de ayuda',
    selectNeed: '¿Qué necesitas más ahora mismo?',
    yourLocation: 'Tu ubicación aproximada',
    peopleCount: '¿Cuántas personas necesitan ayuda?',
    submit: 'Enviar señal SOS',
    submitted: 'Tu señal fue enviada.',
  },
};

export const MOCK_REPORTS = [
  { id: 1, type: 'trapped', location: 'Sector 4, North District', people: 6, time: '8 min ago', status: 'urgent', lat: 30.18, lng: 67.01 },
  { id: 2, type: 'medical', location: 'Village Khanpur, Block B', people: 2, time: '15 min ago', status: 'urgent', lat: 30.21, lng: 67.05 },
  { id: 3, type: 'water', location: 'Relief Camp 3', people: 45, time: '22 min ago', status: 'responding', lat: 30.15, lng: 66.98 },
  { id: 4, type: 'food', location: 'Old Town Market Area', people: 120, time: '31 min ago', status: 'responding', lat: 30.20, lng: 67.03 },
  { id: 5, type: 'shelter', location: 'East Bridge Community', people: 18, time: '45 min ago', status: 'pending', lat: 30.17, lng: 67.07 },
  { id: 6, type: 'trapped', location: 'Hillside Road 12', people: 3, time: '52 min ago', status: 'urgent', lat: 30.22, lng: 66.95 },
  { id: 7, type: 'medical', location: 'School Grounds Camp', people: 8, time: '1 hr ago', status: 'resolved', lat: 30.19, lng: 67.00 },
  { id: 8, type: 'water', location: 'Riverside District', people: 200, time: '1 hr ago', status: 'responding', lat: 30.16, lng: 67.09 },
];