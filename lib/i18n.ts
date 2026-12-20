import type { CardLang, Occasion, Religion, UiLang } from "./types";

type Dict = Record<string, { en: string; hi: string }>;

export const UI: Dict = {
  appName: { en: "Nyota", hi: "न्योता" },
  tagline: { en: "Invite your beloved ones", hi: "अपनों को प्यार भरा न्योता" },
  heroTitle: { en: "Beautiful Indian invitations, ready in minutes", hi: "सुंदर भारतीय निमंत्रण पत्र, कुछ ही मिनटों में" },
  heroSub: { en: "Wedding, reception, birthday and shraddhanjali cards for Hindu, Muslim, Buddhist and Jain families. Free, no login. Share by link, download as image or PDF.", hi: "हिंदू, मुस्लिम, बौद्ध और जैन परिवारों के लिए विवाह, रिसेप्शन, जन्मदिन और श्रद्धांजलि कार्ड। मुफ़्त, बिना लॉगिन। लिंक से भेजें, फोटो या PDF डाउनलोड करें।" },
  start: { en: "Create an invitation", hi: "निमंत्रण बनाएँ" },
  chooseOccasion: { en: "Choose the occasion", hi: "अवसर चुनें" },
  chooseReligion: { en: "Choose religion and card language", hi: "धर्म और कार्ड की भाषा चुनें" },
  chooseTemplate: { en: "Choose a design", hi: "डिज़ाइन चुनें" },
  fillDetails: { en: "Fill in the details", hi: "विवरण भरें" },
  marriage: { en: "Marriage", hi: "विवाह" },
  reception: { en: "Reception", hi: "रिसेप्शन" },
  birthday: { en: "Birthday", hi: "जन्मदिन" },
  death: { en: "Shraddhanjali", hi: "श्रद्धांजलि" },
  hindu: { en: "Hindu", hi: "हिंदू" },
  muslim: { en: "Muslim", hi: "मुस्लिम" },
  buddhist: { en: "Buddhist", hi: "बौद्ध" },
  jain: { en: "Jain", hi: "जैन" },
  langEn: { en: "English", hi: "अंग्रेज़ी" },
  langHi: { en: "Hindi", hi: "हिंदी" },
  langBoth: { en: "Both", hi: "दोनों" },
  cardLanguage: { en: "Card language", hi: "कार्ड की भाषा" },
  religion: { en: "Religion", hi: "धर्म" },
  next: { en: "Next", hi: "आगे" },
  back: { en: "Back", hi: "पीछे" },
  designs: { en: "designs", hi: "डिज़ाइन" },
  details: { en: "Details", hi: "विवरण" },
  functions: { en: "Functions", hi: "कार्यक्रम" },
  venue: { en: "Venue", hi: "स्थान" },
  photos: { en: "Photos", hi: "फोटो" },
  addFunction: { en: "Add function", hi: "कार्यक्रम जोड़ें" },
  remove: { en: "Remove", hi: "हटाएँ" },
  up: { en: "Up", hi: "ऊपर" },
  functionName: { en: "Function name", hi: "कार्यक्रम का नाम" },
  date: { en: "Date", hi: "दिनांक" },
  time: { en: "Time", hi: "समय" },
  venueName: { en: "Venue name", hi: "स्थान का नाम" },
  venueAddress: { en: "Full address", hi: "पूरा पता" },
  mapUrl: { en: "Google Maps link (optional)", hi: "गूगल मैप लिंक (वैकल्पिक)" },
  dressCode: { en: "Dress code (optional)", hi: "ड्रेस कोड (वैकल्पिक)" },
  message: { en: "Personal message", hi: "संदेश" },
  rsvp: { en: "RSVP / contact numbers", hi: "संपर्क नंबर" },
  hosts: { en: "Invited by / family names", hi: "निवेदक / परिवार" },
  addPhotos: { en: "Add photos (up to 8)", hi: "फोटो जोड़ें (अधिकतम 8)" },
  heroPhoto: { en: "Main photo", hi: "मुख्य फोटो" },
  makeMain: { en: "Make main", hi: "मुख्य बनाएँ" },
  publish: { en: "Publish and get link", hi: "प्रकाशित करें और लिंक पाएँ" },
  saveChanges: { en: "Save changes", hi: "बदलाव सहेजें" },
  saving: { en: "Saving...", hi: "सहेजा जा रहा है..." },
  published: { en: "Your invitation is ready!", hi: "आपका निमंत्रण तैयार है!" },
  shareLink: { en: "Share link", hi: "शेयर लिंक" },
  editLink: { en: "Private edit link (keep it safe, don't share)", hi: "निजी संपादन लिंक (सुरक्षित रखें, शेयर न करें)" },
  copy: { en: "Copy", hi: "कॉपी" },
  copied: { en: "Copied", hi: "कॉपी हुआ" },
  whatsapp: { en: "WhatsApp", hi: "व्हाट्सऐप" },
  share: { en: "Share", hi: "शेयर" },
  downloadImage: { en: "Download image", hi: "फोटो डाउनलोड" },
  downloadPdf: { en: "Download PDF", hi: "PDF डाउनलोड" },
  openInvite: { en: "Open invitation", hi: "निमंत्रण खोलें" },
  preparing: { en: "Preparing...", hi: "तैयार हो रहा है..." },
  programme: { en: "Programme", hi: "कार्यक्रम" },
  map: { en: "Open map", hi: "मैप खोलें" },
  gallery: { en: "Gallery", hi: "गैलरी" },
  daysToGo: { en: "days to go", hi: "दिन बाकी" },
  myInvites: { en: "My invitations on this device", hi: "इस डिवाइस पर मेरे निमंत्रण" },
  edit: { en: "Edit", hi: "संपादित करें" },
  free: { en: "Free for everyone. No login needed.", hi: "सभी के लिए मुफ़्त। लॉगिन की ज़रूरत नहीं।" },
  howItWorks: { en: "How it works", hi: "कैसे काम करता है" },
  step1: { en: "Pick occasion and religion", hi: "अवसर और धर्म चुनें" },
  step2: { en: "Choose from 40 Indian designs", hi: "40 भारतीय डिज़ाइनों में से चुनें" },
  step3: { en: "Add names, functions, venue and photos", hi: "नाम, कार्यक्रम, स्थान और फोटो जोड़ें" },
  step4: { en: "Share link on WhatsApp, download image or PDF", hi: "व्हाट्सऐप पर लिंक भेजें, फोटो या PDF डाउनलोड करें" },
  report: { en: "Report this page", hi: "इस पेज की शिकायत करें" },
  notFound: { en: "Invitation not found", hi: "निमंत्रण नहीं मिला" },
  preview: { en: "Preview", hi: "पूर्वावलोकन" },
  colours: { en: "Colours", hi: "रंग" },
  required: { en: "Please fill the main name first.", hi: "कृपया पहले मुख्य नाम भरें।" },
  views: { en: "views", hi: "बार देखा गया" },
};

export function t(lang: UiLang, key: keyof typeof UI | string): string {
  const e = UI[key];
  if (!e) return key;
  return e[lang];
}

// ---------------- Field labels per occasion ----------------
export const FIELD_LABELS: Record<Occasion, Partial<Record<string, { en: string; hi: string; ph?: string }>>> = {
  marriage: {
    name1: { en: "Bride's name", hi: "वधू का नाम", ph: "Priya" },
    family1: { en: "Bride's parents", hi: "वधू के माता-पिता", ph: "D/o Mr. & Mrs. Ramesh Sharma" },
    name2: { en: "Groom's name", hi: "वर का नाम", ph: "Rahul" },
    family2: { en: "Groom's parents", hi: "वर के माता-पिता", ph: "S/o Mr. & Mrs. Suresh Verma" },
    mainDate: { en: "Wedding date", hi: "विवाह तिथि" },
  },
  reception: {
    name1: { en: "Bride's name", hi: "वधू का नाम", ph: "Priya" },
    family1: { en: "Bride's family", hi: "वधू का परिवार", ph: "D/o Mr. & Mrs. Ramesh Sharma" },
    name2: { en: "Groom's name", hi: "वर का नाम", ph: "Rahul" },
    family2: { en: "Groom's family", hi: "वर का परिवार", ph: "S/o Mr. & Mrs. Suresh Verma" },
    mainDate: { en: "Reception date", hi: "रिसेप्शन तिथि" },
  },
  birthday: {
    name1: { en: "Birthday person's name", hi: "जन्मदिन वाले का नाम", ph: "Aarav" },
    age: { en: "Age (turning)", hi: "उम्र", ph: "1" },
    family1: { en: "Parents / family", hi: "माता-पिता / परिवार", ph: "Mr. & Mrs. Gupta" },
    mainDate: { en: "Party date", hi: "समारोह की तिथि" },
  },
  death: {
    name1: { en: "Name of the departed", hi: "दिवंगत का नाम", ph: "Late Shri Ram Prasad Sharma" },
    dob: { en: "Date of birth", hi: "जन्म तिथि" },
    dod: { en: "Date of passing", hi: "निधन तिथि" },
    family1: { en: "Grieving family", hi: "शोकाकुल परिवार", ph: "Sharma family" },
    mainDate: { en: "Prayer meet date", hi: "प्रार्थना सभा तिथि" },
  },
};

// ---------------- Card text ----------------
export const CARD: Record<Occasion, Record<string, { en: string; hi: string }>> = {
  marriage: {
    heading: { en: "Wedding Invitation", hi: "शुभ विवाह" },
    line: { en: "request the honour of your presence at the wedding of", hi: "के शुभ विवाह के पावन अवसर पर आप सपरिवार सादर आमंत्रित हैं" },
    joiner: { en: "weds", hi: "संग" },
    hostsLabel: { en: "With best compliments from", hi: "दर्शनाभिलाषी" },
  },
  reception: {
    heading: { en: "Wedding Reception", hi: "स्वागत समारोह" },
    line: { en: "invite you to bless the newly-weds at the reception of", hi: "नवदम्पति को आशीर्वाद देने हेतु आप सादर आमंत्रित हैं" },
    joiner: { en: "&", hi: "एवं" },
    hostsLabel: { en: "Hosted by", hi: "निवेदक" },
  },
  birthday: {
    heading: { en: "Birthday Celebration", hi: "जन्मदिन समारोह" },
    line: { en: "Please join us to celebrate the birthday of", hi: "के जन्मदिन के शुभ अवसर पर आप सादर आमंत्रित हैं" },
    joiner: { en: "", hi: "" },
    hostsLabel: { en: "With love from", hi: "शुभेच्छु" },
  },
  death: {
    heading: { en: "Shraddhanjali", hi: "श्रद्धांजलि" },
    line: { en: "With deep sorrow we inform you of the passing of our beloved", hi: "अत्यंत दुःख के साथ सूचित करते हैं कि हमारे प्रिय" },
    joiner: { en: "", hi: "" },
    hostsLabel: { en: "Grieving family", hi: "शोकाकुल परिवार" },
  },
};

export const CARD_COMMON = {
  date: { en: "Date", hi: "दिनांक" },
  time: { en: "Time", hi: "समय" },
  venue: { en: "Venue", hi: "स्थान" },
  programme: { en: "Programme", hi: "कार्यक्रम" },
  rsvp: { en: "RSVP", hi: "संपर्क" },
  turns: { en: "turns", hi: "वर्ष" },
  prayer: { en: "Prayer meet", hi: "प्रार्थना सभा" },
  deathLine2: { en: "May the departed soul rest in peace.", hi: "ईश्वर दिवंगत आत्मा को शांति प्रदान करें।" },
  deathLine2Muslim: { en: "May Allah grant them Jannah.", hi: "अल्लाह उन्हें जन्नत में आला मुक़ाम अता फ़रमाए।" },
  deathLine2Buddhist: { en: "May they attain Nirvana.", hi: "उन्हें निर्वाण की प्राप्ति हो।" },
  deathLine2Jain: { en: "May the soul attain Moksha.", hi: "आत्मा को मोक्ष की प्राप्ति हो।" },
};

/** Text for the card in the selected language(s). For "both" returns [hi, en]. */
export function cardText(lang: CardLang, e: { en: string; hi: string }): string[] {
  if (lang === "en") return [e.en];
  if (lang === "hi") return [e.hi];
  return [e.hi, e.en];
}

export function formatDate(iso: string, lang: "en" | "hi"): string {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00Z");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function deathLine2(religion: Religion) {
  if (religion === "muslim") return CARD_COMMON.deathLine2Muslim;
  if (religion === "buddhist") return CARD_COMMON.deathLine2Buddhist;
  if (religion === "jain") return CARD_COMMON.deathLine2Jain;
  return CARD_COMMON.deathLine2;
}
