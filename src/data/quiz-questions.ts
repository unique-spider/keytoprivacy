import type { Localized } from "./escape-levels";

export type QuizOption = {
  id: string;
  label: Localized;
  points: 0 | 1 | 2 | 3;
};

export type QuizQuestion = {
  id: string;
  topic: string;
  text: Localized;
  options: QuizOption[];
};

const opts = (
  pairs: [string, Localized, 0 | 1 | 2 | 3][],
): QuizOption[] => pairs.map(([id, label, points]) => ({ id, label, points }));

export const quizQuestions: QuizQuestion[] = [
  {
    id: "browser",
    topic: "browser",
    text: { en: "Which browser do you use most?", ta: "நீங்கள் அதிகம் பயன்படுத்தும் பிரௌசர் எது?" },
    options: opts([
      ["chrome", { en: "Chrome", ta: "Chrome" }, 3],
      ["edge-samsung", { en: "Edge or Samsung Internet", ta: "Edge அல்லது Samsung Internet" }, 3],
      ["safari", { en: "Safari", ta: "Safari" }, 2],
      ["firefox", { en: "Firefox", ta: "Firefox" }, 1],
      ["brave", { en: "Brave", ta: "Brave" }, 0],
    ]),
  },
  {
    id: "search",
    topic: "search",
    text: { en: "Which search engine do you use by default?", ta: "இயல்பாக நீங்கள் பயன்படுத்தும் தேடல் இயந்திரம் எது?" },
    options: opts([
      ["google", { en: "Google", ta: "Google" }, 3],
      ["bing-yahoo", { en: "Bing or Yahoo", ta: "Bing அல்லது Yahoo" }, 2],
      ["ddg-startpage", { en: "DuckDuckGo or Startpage", ta: "DuckDuckGo அல்லது Startpage" }, 0],
    ]),
  },
  {
    id: "email",
    topic: "email",
    text: { en: "Has your primary email been the same Gmail/Outlook account, used everywhere, for years?", ta: "உங்கள் முதன்மை மின்னஞ்சல் ஆண்டுகளாக எல்லா இடங்களிலும் பயன்படுத்தப்படும் ஒரே Gmail/Outlook கணக்கா?" },
    options: opts([
      ["yes-everything", { en: "Yes — 5+ years, used for everything", ta: "ஆம் — 5+ ஆண்டுகள், எல்லாவற்றுக்கும் பயன்படுத்தப்படுகிறது" }, 3],
      ["yes-couple-years", { en: "Yes, but only a couple of years", ta: "ஆம், ஆனால் ஒரு சில ஆண்டுகள் மட்டும்" }, 2],
      ["aliases-sometimes", { en: "I sometimes use aliases for signups", ta: "பதிவுகளுக்கு நான் சில நேரங்களில் alias பயன்படுத்துகிறேன்" }, 1],
      ["proton-aliased", { en: "Encrypted email (Proton etc.) with aliases", ta: "Alias-களுடன் encrypted மின்னஞ்சல் (Proton போன்றவை)" }, 0],
    ]),
  },
  {
    id: "messaging",
    topic: "messaging",
    text: { en: "Where do your most sensitive conversations actually happen?", ta: "உங்கள் மிக முக்கியமான உரையாடல்கள் உண்மையில் எங்கு நடக்கின்றன?" },
    options: opts([
      ["whatsapp-only", { en: "WhatsApp, exclusively", ta: "WhatsApp மட்டும்" }, 3],
      ["mostly-whatsapp", { en: "Mostly WhatsApp, a little Signal", ta: "பெரும்பாலும் WhatsApp, சிறிது Signal" }, 2],
      ["mostly-signal", { en: "Mostly Signal", ta: "பெரும்பாலும் Signal" }, 1],
      ["signal-for-sensitive", { en: "Signal for anything sensitive", ta: "முக்கியமான எதற்கும் Signal" }, 0],
    ]),
  },
  {
    id: "photos",
    topic: "photos",
    text: { en: "Do your photos auto-backup to Google Photos or iCloud with face grouping on?", ta: "உங்கள் புகைப்படங்கள் முக குழுவாக்கலுடன் Google Photos அல்லது iCloud-க்கு தானாக பேக்அப் ஆகுமா?" },
    options: opts([
      ["yes-always", { en: "Yes, always, haven't touched the settings", ta: "ஆம், எப்போதும், செட்டிங்ஸை தொடவே இல்லை" }, 3],
      ["yes-unchecked", { en: "Yes, but I've never checked what's on", ta: "ஆம், ஆனால் என்ன இயங்குகிறது என்று பார்த்ததில்லை" }, 2],
      ["thought-about-it", { en: "I've thought about turning it off", ta: "அணைக்க வேண்டும் என்று நினைத்திருக்கிறேன்" }, 1],
      ["off-or-encrypted", { en: "Off, or using an encrypted alternative", ta: "அணைக்கப்பட்டுள்ளது, அல்லது encrypted மாற்று" }, 0],
    ]),
  },
  {
    id: "phone-os",
    topic: "phone OS",
    text: { en: "What phone operating system do you run?", ta: "நீங்கள் எந்த மொபைல் ஆபரேட்டிங் சிஸ்டத்தை பயன்படுத்துகிறீர்கள்?" },
    options: opts([
      ["stock-android", { en: "Stock Android with all Google apps", ta: "எல்லா Google ஆப்களுடன் Stock Android" }, 3],
      ["ios-default", { en: "iOS, default settings", ta: "iOS, இயல்பான செட்டிங்ஸ்" }, 2],
      ["partly-degoogled", { en: "Android with some Google services disabled", ta: "சில Google சேவைகள் முடக்கப்பட்ட Android" }, 1],
      ["grapheneos", { en: "GrapheneOS or fully de-Googled", ta: "GrapheneOS அல்லது முழுவதும் டி-கூகுளாக்கப்பட்டது" }, 0],
    ]),
  },
  {
    id: "permissions",
    topic: "permissions",
    text: { en: "Have you ever reviewed which apps have mic, camera, or location access?", ta: "எந்த ஆப்களுக்கு மைக், கேமரா, அல்லது இருப்பிட அனுமதி உள்ளது என்று ஒருபோதும் பரிசோதித்திருக்கிறீர்களா?" },
    options: opts([
      ["never", { en: "Never", ta: "ஒருபோதும் இல்லை" }, 3],
      ["once-long-ago", { en: "Once, a long time ago", ta: "ஒரு முறை, வெகு காலத்திற்கு முன்பு" }, 2],
      ["occasionally", { en: "Occasionally", ta: "எப்போதாவது" }, 1],
      ["regularly", { en: "Regularly", ta: "தொடர்ந்து" }, 0],
    ]),
  },
  {
    id: "2fa",
    topic: "2FA",
    text: { en: "Which of your accounts have two-factor authentication (2FA) turned on?", ta: "உங்கள் எந்த கணக்குகளில் இரு-படி சரிபார்ப்பு (2FA) இயக்கப்பட்டுள்ளது?" },
    options: opts([
      ["none", { en: "None", ta: "எதுவும் இல்லை" }, 3],
      ["one-account", { en: "Just one — email or bank", ta: "ஒன்று மட்டும் — மின்னஞ்சல் அல்லது வங்கி" }, 2],
      ["most-important", { en: "Most of the important ones", ta: "பெரும்பாலான முக்கியமானவை" }, 1],
      ["everything", { en: "Everything that matters", ta: "முக்கியமான அனைத்தும்" }, 0],
    ]),
  },
  {
    id: "password-reuse",
    topic: "password reuse",
    text: { en: "Do you reuse the same password across different sites?", ta: "வேறு வேறு தளங்களில் ஒரே பாஸ்வேர்டை மீண்டும் பயன்படுத்துகிறீர்களா?" },
    options: opts([
      ["most-sites", { en: "Yes, on most sites", ta: "ஆம், பெரும்பாலான தளங்களில்" }, 3],
      ["unimportant-sites", { en: "Yes, but only unimportant sites", ta: "ஆம், ஆனால் முக்கியமற்ற தளங்களில் மட்டும்" }, 2],
      ["rarely", { en: "Rarely", ta: "அரிதாக" }, 1],
      ["never-manager", { en: "Never — I use a password manager", ta: "ஒருபோதும் இல்லை — பாஸ்வேர்டு மேலாளர் பயன்படுத்துகிறேன்" }, 0],
    ]),
  },
  {
    id: "vpn",
    topic: "VPN",
    text: { en: "Do you use a VPN on public Wi-Fi or mobile data?", ta: "பொது Wi-Fi அல்லது மொபைல் டேட்டாவில் VPN பயன்படுத்துகிறீர்களா?" },
    options: opts([
      ["never-heard", { en: "I didn't know I should", ta: "இதைத் தெரிந்திருக்கவில்லை" }, 3],
      ["no", { en: "No", ta: "இல்லை" }, 2],
      ["sometimes", { en: "Sometimes", ta: "சில நேரங்களில்" }, 1],
      ["always-audited", { en: "Always, an audited no-logs VPN", ta: "எப்போதும், ஆடிட் செய்யப்பட்ட no-logs VPN" }, 0],
    ]),
  },
  {
    id: "data-brokers",
    topic: "data brokers",
    text: { en: "Have you ever checked what data brokers or people-search sites have on you?", ta: "டேட்டா ப்ரோக்கர்கள் அல்லது மனித தேடல் தளங்களில் உங்களைப் பற்றி என்ன இருக்கிறது என்று சரிபார்த்திருக்கிறீர்களா?" },
    options: opts([
      ["never-heard", { en: "Never heard of this", ta: "இதைப் பற்றி கேட்டதே இல்லை" }, 3],
      ["no", { en: "No, never checked", ta: "இல்லை, சரிபார்த்ததில்லை" }, 2],
      ["once", { en: "Once", ta: "ஒரு முறை" }, 1],
      ["regularly", { en: "Yes, I opt out regularly", ta: "ஆம், தொடர்ந்து ஆப்ட்-அவுட் செய்கிறேன்" }, 0],
    ]),
  },
  {
    id: "whatsapp-privacy",
    topic: "WhatsApp usage",
    text: { en: "On WhatsApp, who can see your last seen, photo, and status?", ta: "WhatsApp-இல் உங்கள் last seen, புகைப்படம், status-ஐ யார் பார்க்க முடியும்?" },
    options: opts([
      ["everyone", { en: "Everyone", ta: "அனைவரும்" }, 3],
      ["all-contacts", { en: "All my contacts", ta: "என் எல்லா தொடர்புகளும்" }, 2],
      ["contacts-except", { en: "Contacts, except a few I've excluded", ta: "தொடர்புகள், சிலரைத் தவிர்த்து" }, 1],
      ["nobody", { en: "Nobody / hidden", ta: "யாரும் இல்லை / மறைக்கப்பட்டுள்ளது" }, 0],
    ]),
  },
  {
    id: "upi-apps",
    topic: "UPI apps",
    text: { en: "How many UPI apps do you have installed, and have you reviewed their permissions?", ta: "எத்தனை UPI ஆப்கள் நிறுவப்பட்டுள்ளன, அவற்றின் அனுமதிகளை பரிசோதித்திருக்கிறீர்களா?" },
    options: opts([
      ["many-unchecked", { en: "3 or more, never reviewed permissions", ta: "3 அல்லது அதற்கு மேல், அனுமதிகளை பரிசோதித்ததில்லை" }, 3],
      ["couple-unchecked", { en: "1-2, haven't reviewed permissions", ta: "1-2, அனுமதிகளை பரிசோதிக்கவில்லை" }, 2],
      ["reviewed-some", { en: "1-2, and I've reviewed permissions", ta: "1-2, அனுமதிகளை பரிசோதித்திருக்கிறேன்" }, 1],
      ["minimal-reviewed", { en: "Minimal apps, permissions reviewed and tightened", ta: "குறைந்த ஆப்கள், அனுமதிகள் பரிசோதிக்கப்பட்டு கட்டுப்படுத்தப்பட்டுள்ளன" }, 0],
    ]),
  },
  {
    id: "truecaller",
    topic: "Truecaller",
    text: { en: "Is your number listed on Truecaller, searchable by anyone with your name and photo?", ta: "உங்கள் எண் Truecaller-இல் பட்டியலிடப்பட்டு, யாரும் உங்கள் பெயர் மற்றும் புகைப்படத்தால் தேட முடியுமா?" },
    options: opts([
      ["yes-never-checked", { en: "Probably — I've never checked", ta: "இருக்கலாம் — ஒருபோதும் சரிபார்த்ததில்லை" }, 3],
      ["yes-know", { en: "Yes, I know it's listed", ta: "ஆம், பட்டியலிடப்பட்டுள்ளது எனக்குத் தெரியும்" }, 2],
      ["requested-removal", { en: "Requested removal, not sure it worked", ta: "அகற்ற கோரிக்கை வைத்துள்ளேன், வேலை செய்ததா என்று தெரியவில்லை" }, 1],
      ["not-listed", { en: "Not listed / confirmed removed", ta: "பட்டியலிடப்படவில்லை / அகற்றப்பட்டதாக உறுதிசெய்யப்பட்டுள்ளது" }, 0],
    ]),
  },
];

export const MAX_QUIZ_SCORE = quizQuestions.length * 3;
