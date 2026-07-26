import type { Localized } from "./escape-levels";

export type PolicyCategory =
  | "os-ecosystem"
  | "messaging-social"
  | "productivity"
  | "shopping-voice"
  | "video-conferencing"
  | "ai-assistants"
  | "cloud-storage"
  | "india-apps";

export const POLICY_CATEGORY_LABELS: Record<PolicyCategory, Localized> = {
  "os-ecosystem": { en: "Phone OS & Ecosystem", ta: "மொபைல் OS & இயற்சூழல்" },
  "messaging-social": { en: "Messaging & Social", ta: "மெசேஜிங் & சமூக ஊடகம்" },
  productivity: { en: "Productivity", ta: "உற்பத்தித்திறன்" },
  "shopping-voice": { en: "Shopping & Voice Assistants", ta: "ஷாப்பிங் & குரல் உதவியாளர்" },
  "video-conferencing": { en: "Video Conferencing", ta: "வீடியோ கான்ஃபரன்சிங்" },
  "ai-assistants": { en: "AI Assistants", ta: "AI உதவியாளர்கள்" },
  "cloud-storage": { en: "Cloud Storage", ta: "க்ளவுட் ஸ்டோரேஜ்" },
  "india-apps": { en: "India-specific Apps", ta: "இந்திய-குறிப்பிட்ட ஆப்கள்" },
};

/**
 * How seriously a trade-off should register with a reader. This is the one
 * deliberate exception to the site's otherwise monochrome palette — "high"
 * renders as an actual red alert, because severity here is a functional
 * signal (how much this should worry you), not brand decoration.
 */
export type Severity = "high" | "medium" | "low";

export type Con = {
  text: Localized;
  severity: Severity;
};

export type PolicyReview = {
  id: string;
  name: string;
  category: PolicyCategory;
  privacyUrl: string;
  termsUrl: string;
  lastReviewed: string;
  summary: Localized;
  eulaNote: Localized;
  pros: Localized[];
  cons: Con[];
  verdict: Localized;
};

export const policyReviews: PolicyReview[] = [
  {
    id: "google",
    name: "Google",
    category: "os-ecosystem",
    privacyUrl: "https://policies.google.com/privacy",
    termsUrl: "https://policies.google.com/terms",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Since a 2012 policy consolidation, Google combines what it learns about you across Search, Gmail, YouTube, Android, Maps, and Chrome into one profile, and uses that combined picture to personalize both search results and ads.",
      ta: "2012-ல் ஒரு கொள்கை ஒருங்கிணைப்புக்குப் பிறகு, Google உங்களைப் பற்றி Search, Gmail, YouTube, Android, Maps, Chrome ஆகியவற்றில் அறிவதை ஒரே சுயவிவரமாக இணைக்கிறது, இந்த இணைந்த படத்தைப் பயன்படுத்தி தேடல் முடிவுகளையும் விளம்பரங்களையும் தனிப்பயனாக்குகிறது.",
    },
    eulaNote: {
      en: "Google's own policy text says it lets \"specific partners collect information from your browser or device for advertising and measurement purposes using their own cookies\" — the sharing isn't limited to Google's ads alone.",
      ta: "Google-இன் சொந்த கொள்கை உரை, \"குறிப்பிட்ட பங்குதாரர்கள் தங்கள் சொந்த குக்கீகளைப் பயன்படுத்தி விளம்பரம் மற்றும் அளவீட்டு நோக்கங்களுக்காக உங்கள் பிரௌசர் அல்லது சாதனத்திலிருந்து தகவலைச் சேகரிக்க\" அனுமதிக்கிறது என்று கூறுகிறது — பகிர்வு Google-இன் விளம்பரங்களுக்கு மட்டும் மட்டுப்படுத்தப்படவில்லை.",
    },
    pros: [
      { en: "Google Takeout lets you export a full copy of your data across almost every service in one place", ta: "Google Takeout கிட்டத்தட்ட ஒவ்வொரு சேவையிலும் உள்ள உங்கள் தரவின் முழு நகலை ஒரே இடத்தில் ஏற்றுமதி செய்ய அனுமதிக்கிறது" },
      { en: "Auto-delete settings let you cap how long search, location, and YouTube history are kept (3 or 18 months)", ta: "தானியங்கி-நீக்க அமைப்புகள் தேடல், இருப்பிடம், YouTube வரலாறு எவ்வளவு காலம் வைக்கப்படும் என்பதை (3 அல்லது 18 மாதங்கள்) கட்டுப்படுத்த அனுமதிக்கின்றன" },
      { en: "Ad personalization explicitly excludes sensitive categories like race, religion, sexual orientation, and health", ta: "விளம்பர தனிப்பயனாக்கம் இனம், மதம், பாலியல் நோக்குநிலை, ஆரோக்கியம் போன்ற முக்கியமான வகைகளை வெளிப்படையாக விலக்குகிறது" },
    ],
    cons: [
      { severity: "high", text: { en: "The cross-service data combination has no full opt-out — it's been the default since 2012", ta: "குறுக்கு-சேவை தரவு இணைப்புக்கு முழு ஆப்ட்-அவுட் இல்லை — 2012 முதல் இது இயல்பானதாக உள்ளது" } },
      { severity: "high", text: { en: "Fined €50M (2019), €150M (2021), and €325M (2025) by France's CNIL over consent and cookie violations, including ads inserted into Gmail", ta: "Gmail-இல் விளம்பரங்கள் செருகப்பட்டதற்கு உட்பட ஒப்புதல் மற்றும் குக்கீ மீறல்களுக்காக பிரான்சின் CNIL €50M (2019), €150M (2021), €325M (2025) அபராதம் விதித்தது" } },
      { severity: "high", text: { en: "Fined $170M by the FTC/New York (2019) for collecting children's data on YouTube without parental consent", ta: "பெற்றோர் ஒப்புதல் இல்லாமல் YouTube-இல் குழந்தைகளின் தரவைச் சேகரித்ததற்காக FTC/நியூயார்க் (2019) $170M அபராதம் விதித்தது" } },
    ],
    verdict: {
      en: "If you use any Google product, assume they see the whole picture, not just that one app. Their export and delete tools are genuinely good — the underlying business model of combining everything isn't going away because you asked nicely.",
      ta: "நீங்கள் எந்த Google தயாரிப்பையும் பயன்படுத்தினால், அவர்கள் ஒரு ஆப்பை மட்டும் அல்ல, முழுப் படத்தையும் பார்க்கிறார்கள் என்று கருதுங்கள். அவர்களின் ஏற்றுமதி மற்றும் நீக்கும் கருவிகள் உண்மையிலேயே நல்லவை — எல்லாவற்றையும் இணைக்கும் அடிப்படை வணிக மாதிரி நீங்கள் கேட்டதால் மாறிவிடாது.",
    },
  },
  {
    id: "apple",
    name: "Apple",
    category: "os-ecosystem",
    privacyUrl: "https://www.apple.com/legal/privacy/en-ww/",
    termsUrl: "https://www.apple.com/legal/sla/",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Apple runs its own ad business but says it doesn't sell personal data and doesn't track you across other companies' apps for its own ads. Its App Tracking Transparency (ATT) feature, launched in 2021, forces every other app to ask your permission before tracking you across apps.",
      ta: "Apple தன் சொந்த விளம்பர வணிகத்தை நடத்துகிறது, ஆனால் தனிப்பட்ட தரவை விற்பதில்லை என்றும் தன் விளம்பரங்களுக்காக மற்ற நிறுவனங்களின் ஆப்களில் உங்களைக் கண்காணிப்பதில்லை என்றும் கூறுகிறது. 2021-ல் தொடங்கப்பட்ட App Tracking Transparency (ATT) அம்சம், மற்ற ஒவ்வொரு ஆப்பையும் ஆப்கள் முழுவதும் உங்களைக் கண்காணிப்பதற்கு முன் உங்கள் அனுமதியைக் கேட்க வைக்கிறது.",
    },
    eulaNote: {
      en: "Apple has no single \"Terms of Service\" like Google — the license terms are split across several documents (App Store, iCloud, software license) depending on what you're actually using.",
      ta: "Google-ஐப் போல Apple-க்கு ஒரே \"சேவை விதிமுறைகள்\" இல்லை — நீங்கள் உண்மையில் என்ன பயன்படுத்துகிறீர்கள் என்பதைப் பொறுத்து உரிம விதிமுறைகள் பல ஆவணங்களில் (App Store, iCloud, மென்பொருள் உரிமம்) பிரிக்கப்பட்டுள்ளன.",
    },
    pros: [
      { en: "App Tracking Transparency made cross-app tracking an explicit ask, not a silent default, across the entire App Store", ta: "App Tracking Transparency, முழு App Store முழுவதும் குறுக்கு-ஆப் கண்காணிப்பை ஒரு அமைதியான இயல்பாக அல்ல, ஒரு வெளிப்படையான கோரிக்கையாக மாற்றியது" },
      { en: "States it does not sell personal data and does not use its own ad identifier to track you across other apps", ta: "தனிப்பட்ட தரவை விற்பதில்லை என்றும் மற்ற ஆப்களில் உங்களைக் கண்காணிக்க தன் சொந்த விளம்பர அடையாளத்தைப் பயன்படுத்துவதில்லை என்றும் கூறுகிறது" },
    ],
    cons: [
      { severity: "medium", text: { en: "France's antitrust regulator fined Apple €150M (2025) for making ATT's consent flow needlessly harder for competing apps than for Apple's own", ta: "போட்டி ஆப்களுக்கு ATT-இன் ஒப்புதல் செயல்முறையை Apple-இன் சொந்த ஆப்களை விட தேவையின்றி கடினமாக்கியதற்காக பிரான்சின் போட்டி ஒழுங்குமுறையாளர் Apple-க்கு €150M (2025) அபராதம் விதித்தார்" } },
      { severity: "medium", text: { en: "France's CNIL fined Apple €8M (2022) because App Store ad-personalization IDs were on by default without valid consent", ta: "App Store விளம்பர-தனிப்பயனாக்க ஐடிகள் சரியான ஒப்புதல் இல்லாமல் இயல்பாகவே இயங்கியதற்காக பிரான்சின் CNIL Apple-க்கு €8M (2022) அபராதம் விதித்தது" } },
    ],
    verdict: {
      en: "Apple's privacy marketing is mostly earned — but \"we block other trackers\" and \"we compete fairly with those trackers\" turned out to be two separate promises, and regulators caught Apple breaking the second one.",
      ta: "Apple-இன் தனியுரிமை மார்க்கெட்டிங் பெரும்பாலும் தகுதியானது — ஆனால் \"நாங்கள் மற்ற டிராக்கர்களைத் தடுக்கிறோம்\" மற்றும் \"அந்த டிராக்கர்களுடன் நியாயமாக போட்டியிடுகிறோம்\" என்பவை இரண்டு தனித் தனி வாக்குறுதிகள் என்று தெரிந்தது, இரண்டாவதை Apple மீறியதை ஒழுங்குமுறையாளர்கள் பிடித்தனர்.",
    },
  },
  {
    id: "samsung",
    name: "Samsung",
    category: "os-ecosystem",
    privacyUrl: "https://www.samsung.com/us/account/privacy-policy/",
    termsUrl: "https://www.samsung.com/us/support/legal/LGL10000282/",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Samsung combines data across your Samsung Account, devices, and services, and — if you opt in to \"Improve personalized ads with Samsung account data\" — Samsung Ads can use your app usage, search terms, and browsing history to personalize ads.",
      ta: "Samsung உங்கள் Samsung Account, சாதனங்கள், சேவைகள் முழுவதும் தரவை இணைக்கிறது, மேலும் \"Samsung account தரவுடன் தனிப்பயனாக்கப்பட்ட விளம்பரங்களை மேம்படுத்து\" என்பதற்கு நீங்கள் ஒப்புக்கொண்டால், Samsung Ads உங்கள் ஆப் பயன்பாடு, தேடல் சொற்கள், உலாவல் வரலாற்றைப் பயன்படுத்தி விளம்பரங்களைத் தனிப்பயனாக்கலாம்.",
    },
    eulaNote: {
      en: "Samsung's own policy text acknowledges this ad-data sharing \"may constitute a sale\" under US state privacy laws — a rare moment of a company naming the practice plainly in its own document.",
      ta: "இந்த விளம்பர-தரவு பகிர்வு US மாநில தனியுரிமைச் சட்டங்களின் கீழ் \"ஒரு விற்பனையை உருவாக்கக்கூடும்\" என்று Samsung-இன் சொந்த கொள்கை உரையே ஒப்புக்கொள்கிறது — ஒரு நிறுவனம் தன் சொந்த ஆவணத்திலேயே இந்த நடைமுறையை வெளிப்படையாகக் குறிப்பிடும் அரிய தருணம்.",
    },
    pros: [
      { en: "A dedicated \"Do Not Sell or Share My Personal Information\" toggle exists on Galaxy phones and Samsung TVs", ta: "Galaxy மொபைல்கள் மற்றும் Samsung TV-களில் \"என் தனிப்பட்ட தகவலை விற்காதே/பகிராதே\" என்ற தனி டாகிள் உள்ளது" },
      { en: "Advertising ID reset and a self-service Privacy Rights Portal for data access requests", ta: "விளம்பர ஐடி மறுஅமைப்பு மற்றும் தரவு அணுகல் கோரிக்கைகளுக்கான சுயசேவை தனியுரிமை உரிமைகள் போர்ட்டல்" },
    ],
    cons: [
      { severity: "low", text: { en: "In 2015, Samsung's own Smart TV privacy policy warned that spoken words picked up by voice recognition \"will be among the data captured and transmitted to a third party\" (Nuance) — the wording was removed only after public backlash", ta: "2015-ல், Samsung-இன் சொந்த Smart TV தனியுரிமைக் கொள்கை, குரல் அங்கீகாரத்தால் பிடிக்கப்படும் பேசப்பட்ட வார்த்தைகள் \"ஒரு மூன்றாம் தரப்புக்கு (Nuance) பிடிக்கப்பட்டு அனுப்பப்படும் தரவில் இருக்கும்\" என்று எச்சரித்தது — பொது எதிர்ப்புக்குப் பிறகுதான் அந்த வார்த்தைகள் நீக்கப்பட்டன" } },
      { severity: "medium", text: { en: "A researcher later found not all voice recordings sent to that third party were encrypted, despite earlier claims that they were", ta: "முன்பு உரிமைகோரப்பட்ட போதிலும், அந்த மூன்றாம் தரப்புக்கு அனுப்பப்பட்ட அனைத்து குரல் பதிவுகளும் என்க்ரிப்ட் செய்யப்படவில்லை என்று ஒரு ஆராய்ச்சியாளர் பின்னர் கண்டறிந்தார்" } },
    ],
    verdict: {
      en: "The 2015 TV incident is a decade old and the wording was fixed — but it's a useful reminder to actually read what a \"smart\" device's microphone feature agrees to on your behalf. Third-party processing of voice data is still completely normal industry practice today.",
      ta: "2015 TV சம்பவம் ஒரு தசாப்தம் பழையது, வார்த்தைகளும் சரி செய்யப்பட்டன — ஆனால் ஒரு \"ஸ்மார்ட்\" சாதனத்தின் மைக்ரோஃபோன் அம்சம் உங்களுக்காக என்ன ஒப்புக்கொள்கிறது என்பதை உண்மையில் படிக்க வேண்டியதன் அவசியத்தை இது நினைவூட்டுகிறது. குரல் தரவை மூன்றாம் தரப்பினர் செயலாக்குவது இன்றும் தொழில்துறையில் முற்றிலும் இயல்பான நடைமுறையாகவே உள்ளது.",
    },
  },
  {
    id: "xiaomi",
    name: "Xiaomi (Mi / Redmi)",
    category: "os-ecosystem",
    privacyUrl: "https://www.mi.com/in/about/privacy/",
    termsUrl: "https://www.mi.com/in/about/privacy/",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Xiaomi's MIUI/HyperOS phones ship with a full suite of first-party apps — browser, cloud, account — all signed in through one Mi Account, which makes it straightforward for usage across those apps to be linked together.",
      ta: "Xiaomi-இன் MIUI/HyperOS மொபைல்கள் ஒரே Mi Account மூலம் உள்நுழையும் முழு முதல்-தரப்பு ஆப் தொகுப்புடன் (பிரௌசர், க்ளவுட், கணக்கு) வருகின்றன, இது அந்த ஆப்கள் முழுவதும் உள்ள பயன்பாட்டை இணைக்க எளிதாக்குகிறது.",
    },
    eulaNote: {
      en: "Xiaomi states Indian users' data is stored in India-based data centers, while the company also runs data centers elsewhere for other markets.",
      ta: "இந்திய பயனர்களின் தரவு இந்தியாவை அடிப்படையாகக் கொண்ட டேட்டா சென்டர்களில் சேமிக்கப்படுகிறது என்று Xiaomi கூறுகிறது, மற்ற சந்தைகளுக்கு நிறுவனம் வேறு இடங்களிலும் டேட்டா சென்டர்களை இயக்குகிறது.",
    },
    pros: [
      { en: "After the 2020 research below went public, Xiaomi shipped an opt-out toggle for the specific browser tracking that was found — a real, if reactive, fix", ta: "கீழே உள்ள 2020 ஆராய்ச்சி வெளியானதும், கண்டறியப்பட்ட குறிப்பிட்ட பிரௌசர் கண்காணிப்புக்கு Xiaomi ஒரு ஆப்ட்-அவுட் டாகிளை வெளியிட்டது — ஒரு உண்மையான, ஆனால் எதிர்வினையான, சரிசெய்தல்" },
    ],
    cons: [
      { severity: "high", text: { en: "A 2020 security researcher found the default Mi Browser recorded search queries and browsing history — even in Incognito mode — and sent it to servers in Singapore and Russia, affecting apps with 15+ million downloads", ta: "இயல்பான Mi Browser தேடல் வினவல்கள் மற்றும் உலாவல் வரலாற்றை — Incognito பயன்முறையிலும் கூட — பதிவு செய்து சிங்கப்பூர் மற்றும் ரஷ்யாவில் உள்ள சர்வர்களுக்கு அனுப்பியதை 2020-ல் ஒரு பாதுகாப்பு ஆராய்ச்சியாளர் கண்டறிந்தார், இது 15+ மில்லியன் பதிவிறக்கங்கள் கொண்ட ஆப்களைப் பாதித்தது" } },
      { severity: "high", text: { en: "A second researcher disputed Xiaomi's \"anonymized\" claim, showing the data was still tagged with a persistent device ID even in incognito mode", ta: "Xiaomi-இன் \"அநாமதேயமாக்கப்பட்டது\" என்ற கூற்றை இரண்டாவது ஆராய்ச்சியாளர் மறுத்தார், incognito பயன்முறையிலும் தரவு ஒரு நிலையான சாதன ஐடியுடன் குறியிடப்பட்டிருந்தது என்பதைக் காட்டினார்" } },
    ],
    verdict: {
      en: "If you use a Xiaomi/Redmi phone, the safest assumption is that the bundled first-party apps — the browser especially — are more invasive by default than a neutral alternative. Swapping the default browser is genuinely worth doing on these devices specifically.",
      ta: "நீங்கள் Xiaomi/Redmi மொபைலைப் பயன்படுத்தினால், மொகுப்பாக வரும் முதல்-தரப்பு ஆப்கள் — குறிப்பாக பிரௌசர் — ஒரு நடுநிலை மாற்றை விட இயல்பாகவே அதிக ஊடுருவலானவை என்று கருதுவது பாதுகாப்பானது. இந்த சாதனங்களில் குறிப்பாக இயல்பான பிரௌசரை மாற்றுவது உண்மையிலேயே செய்யத் தகுந்தது.",
    },
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    category: "messaging-social",
    privacyUrl: "https://www.whatsapp.com/legal/privacy-policy",
    termsUrl: "https://www.whatsapp.com/legal/terms-of-service",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Messages are end-to-end encrypted by default, so WhatsApp and Meta cannot read their content. But metadata — your phone number, device info, group memberships, and usage patterns — is shared with other Meta companies to \"improve ads and product experiences.\"",
      ta: "செய்திகள் இயல்பாகவே end-to-end encrypted, எனவே WhatsApp-ஆலும் Meta-ஆலும் அவற்றின் உள்ளடக்கத்தைப் படிக்க முடியாது. ஆனால் மெட்டாடேட்டா — உங்கள் மொபைல் எண், சாதனத் தகவல், குழு உறுப்பினர்கள், பயன்பாட்டு முறைகள் — \"விளம்பரங்கள் மற்றும் தயாரிப்பு அனுபவங்களை மேம்படுத்த\" மற்ற Meta நிறுவனங்களுடன் பகிரப்படுகிறது.",
    },
    eulaNote: {
      en: "The 2021 \"accept the new terms or lose access\" policy update — the one that pushed many Indians toward Signal and Telegram — is technically still the effective, live version of this policy.",
      ta: "2021-ல் \"புதிய விதிமுறைகளை ஏற்கவும் அல்லது அணுகலை இழக்கவும்\" என்ற கொள்கை புதுப்பிப்பு — பலரை Signal, Telegram-க்கு தள்ளியது — தொழில்நுட்ப ரீதியாக இன்னும் இந்தக் கொள்கையின் அமலான, நடப்பு பதிப்பாகவே உள்ளது.",
    },
    pros: [
      { en: "End-to-end encryption is on by default for everyone, with no separate setting to turn on", ta: "இயக்க தனி செட்டிங் தேவையின்றி, அனைவருக்கும் இயல்பாகவே end-to-end encryption இயங்குகிறது" },
      { en: "Disappearing Messages (24 hours/7 days/90 days) and 2025's Advanced Chat Privacy, which blocks exports and auto-downloads in flagged chats", ta: "மறையும் செய்திகள் (24 மணி நேரம்/7 நாட்கள்/90 நாட்கள்) மற்றும் 2025-இன் Advanced Chat Privacy, குறிக்கப்பட்ட உரையாடல்களில் ஏற்றுமதி மற்றும் தானியங்கி பதிவிறக்கத்தைத் தடுக்கிறது" },
    ],
    cons: [
      { severity: "high", text: { en: "Ireland's DPC fined WhatsApp €225M (2021) for failing to clearly explain its data practices to users and non-users", ta: "பயனர்கள் மற்றும் பயனர் அல்லாதவர்களுக்கு அதன் தரவு நடைமுறைகளை தெளிவாக விளக்கத் தவறியதற்காக அயர்லாந்தின் DPC WhatsApp-க்கு €225M (2021) அபராதம் விதித்தது" } },
      { severity: "high", text: { en: "India's CCI fined WhatsApp ₹213.14 crore (Nov 2024) over the 2021 forced consent update; a 5-year ban on ad-data-sharing with Meta was later overturned on appeal (Nov 2025), so that specific protection no longer applies even though the fine stands", ta: "2021 கட்டாய ஒப்புதல் புதுப்பிப்புக்காக இந்தியாவின் CCI WhatsApp-க்கு ₹213.14 கோடி (நவம்பர் 2024) அபராதம் விதித்தது; Meta-உடன் விளம்பர-தரவு பகிர்வுக்கான 5-ஆண்டு தடை பின்னர் மேல்முறையீட்டில் ரத்து செய்யப்பட்டது (நவம்பர் 2025), அபராதம் தொடர்ந்தாலும் அந்த குறிப்பிட்ட பாதுகாப்பு இனி பொருந்தாது" } },
    ],
    verdict: {
      en: "The encryption is real and it matters. But \"your messages are private\" and \"your metadata is private\" are two different claims — only the first one is actually true, and regulators in two different countries have fined Meta specifically over how honestly that distinction was communicated.",
      ta: "என்க்ரிப்ஷன் உண்மையானது, அது முக்கியமானது. ஆனால் \"உங்கள் செய்திகள் தனிப்பட்டவை\" மற்றும் \"உங்கள் மெட்டாடேட்டா தனிப்பட்டது\" என்பவை இரண்டு வெவ்வேறு கூற்றுகள் — முதலாவது மட்டுமே உண்மையானது, அந்த வேறுபாடு எவ்வளவு நேர்மையாக தெரிவிக்கப்பட்டது என்பதற்காக இரண்டு வெவ்வேறு நாடுகளின் ஒழுங்குமுறையாளர்கள் Meta-வுக்கு அபராதம் விதித்துள்ளனர்.",
    },
  },
  {
    id: "instagram",
    name: "Instagram",
    category: "messaging-social",
    privacyUrl: "https://privacycenter.instagram.com/policy",
    termsUrl: "https://help.instagram.com/termsofuse",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Instagram runs on the same unified Meta privacy policy as Facebook — data is explicitly combined across Instagram, Facebook, and Messenger for ad personalization.",
      ta: "Instagram, Facebook-ஐப் போலவே ஒரே ஒருங்கிணைந்த Meta தனியுரிமைக் கொள்கையில் இயங்குகிறது — விளம்பர தனிப்பயனாக்கத்திற்காக Instagram, Facebook, Messenger முழுவதும் தரவு வெளிப்படையாக இணைக்கப்படுகிறது.",
    },
    eulaNote: {
      en: "Instagram, Facebook, and Messenger technically share one privacy policy document — agreeing to one means agreeing to how all three handle your data together.",
      ta: "Instagram, Facebook, Messenger தொழில்நுட்ப ரீதியாக ஒரே தனியுரிமைக் கொள்கை ஆவணத்தைப் பகிர்கின்றன — ஒன்றை ஒப்புக்கொள்வது மூன்றும் உங்கள் தரவை எப்படி ஒன்றாகக் கையாள்கின்றன என்பதை ஒப்புக்கொள்வதாகும்.",
    },
    pros: [
      { en: "Teen Accounts (Sept 2024) default under-18 accounts to private, restrict who can message them, and filter sensitive content — rolled out to India in early 2025", ta: "Teen Accounts (செப்டம்பர் 2024) 18 வயதுக்குட்பட்டோரின் கணக்குகளை இயல்பாகவே தனிப்பட்டதாக்குகிறது, யார் மெசேஜ் அனுப்பலாம் என்பதைக் கட்டுப்படுத்துகிறது, முக்கியமான உள்ளடக்கத்தை வடிகட்டுகிறது — 2025 தொடக்கத்தில் இந்தியாவில் அறிமுகப்படுத்தப்பட்டது" },
    ],
    cons: [
      { severity: "high", text: { en: "Ireland's DPC fined Instagram €405M (2022) — the largest such fine at the time — for publicly exposing child users' contact details through a business-account feature and defaulting children's accounts to public", ta: "ஒரு பிசினஸ்-கணக்கு அம்சத்தின் மூலம் குழந்தை பயனர்களின் தொடர்பு விவரங்களை பொதுவில் வெளிப்படுத்தியதற்காகவும், குழந்தைகளின் கணக்குகளை இயல்பாகவே பொதுவானதாக அமைத்ததற்காகவும் அயர்லாந்தின் DPC Instagram-க்கு €405M (2022) — அந்த நேரத்தில் இது போன்ற மிகப்பெரிய அபராதம் — விதித்தது" } },
    ],
    verdict: {
      en: "Teen Accounts is a real, meaningful default-safety improvement worth knowing about if you manage a young person's account. The €405M fine over children's data being public by default shows exactly why that default mattered in the first place.",
      ta: "நீங்கள் ஒரு இளையவரின் கணக்கை நிர்வகித்தால், Teen Accounts தெரிந்துகொள்ள வேண்டிய உண்மையான, அர்த்தமுள்ள இயல்பான-பாதுகாப்பு முன்னேற்றம். குழந்தைகளின் தரவு இயல்பாகவே பொதுவாக இருந்ததற்கான €405M அபராதம், அந்த இயல்பு ஏன் முக்கியமானது என்பதைத் துல்லியமாகக் காட்டுகிறது.",
    },
  },
  {
    id: "facebook",
    name: "Facebook",
    category: "messaging-social",
    privacyUrl: "https://www.facebook.com/privacy/policy/",
    termsUrl: "https://www.facebook.com/terms/",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Facebook shares its unified privacy policy with Instagram and Messenger. In the EU, Meta introduced a \"Consent or Pay\" model in late 2023 — accept cross-service ad tracking, or pay a monthly fee to use it ad-free.",
      ta: "Facebook தன் ஒருங்கிணைந்த தனியுரிமைக் கொள்கையை Instagram, Messenger-உடன் பகிர்கிறது. EU-இல், Meta 2023 இறுதியில் \"Consent or Pay\" மாதிரியை அறிமுகப்படுத்தியது — குறுக்கு-சேவை விளம்பர கண்காணிப்பை ஏற்கவும், அல்லது விளம்பரமின்றி பயன்படுத்த மாத கட்டணம் செலுத்தவும்.",
    },
    eulaNote: {
      en: "The EU's \"pay or consent\" model was ruled illegal under the Digital Markets Act because it offered no free, less-personalized-but-equivalent alternative.",
      ta: "இலவசமான, குறைவான-தனிப்பயனாக்கப்பட்ட-ஆனால்-சமமான மாற்று எதுவும் வழங்கப்படாததால், EU-இன் \"pay or consent\" மாதிரி Digital Markets Act-இன் கீழ் சட்டவிரோதமானது என்று தீர்ப்பளிக்கப்பட்டது.",
    },
    pros: [
      { en: "The 2019 FTC settlement forced Meta to create an independent privacy oversight board and requires Zuckerberg to personally certify compliance every quarter — a structural check most companies don't have", ta: "2019 FTC தீர்வு Meta-வை ஒரு சுயாதீன தனியுரிமை மேற்பார்வை வாரியத்தை உருவாக்க கட்டாயப்படுத்தியது, ஒவ்வொரு காலாண்டிலும் இணக்கத்தை Zuckerberg தனிப்பட்ட முறையில் சான்றளிக்க வேண்டும் என்று கோருகிறது — பெரும்பாலான நிறுவனங்களிடம் இல்லாத ஒரு கட்டமைப்பு சரிபார்ப்பு" },
    ],
    cons: [
      { severity: "high", text: { en: "A $5 billion FTC fine (2019) over Cambridge Analytica-era privacy control failures — the largest privacy penalty by any government at the time", ta: "Cambridge Analytica-கால தனியுரிமை கட்டுப்பாட்டு தோல்விகளுக்காக $5 பில்லியன் FTC அபராதம் (2019) — அந்த நேரத்தில் எந்த அரசாங்கமும் விதித்த மிகப்பெரிய தனியுரிமை அபராதம்" } },
      { severity: "medium", text: { en: "A €200M EU fine (April 2025) — the first-ever Digital Markets Act penalty — over the \"pay or consent\" ad model", ta: "\"pay or consent\" விளம்பர மாதிரிக்காக €200M EU அபராதம் (ஏப்ரல் 2025) — முதல்-முறை Digital Markets Act அபராதம்" } },
    ],
    verdict: {
      en: "Facebook's own voluntary privacy improvements are thin — most of what protects you here was imposed by regulators, not offered proactively. Worth remembering when you're deciding how much to trust a default setting.",
      ta: "Facebook-இன் சொந்த தன்னார்வ தனியுரிமை முன்னேற்றங்கள் மெலிதானவை — இங்கு உங்களைப் பாதுகாக்கும் பெரும்பாலானவை முன்கூட்டியே வழங்கப்பட்டவை அல்ல, ஒழுங்குமுறையாளர்களால் திணிக்கப்பட்டவை. ஒரு இயல்பான செட்டிங்கை எவ்வளவு நம்புவது என்று முடிவு செய்யும்போது இதை நினைவில் கொள்ளுங்கள்.",
    },
  },
  {
    id: "microsoft",
    name: "Microsoft",
    category: "productivity",
    privacyUrl: "https://www.microsoft.com/en-us/privacy/privacystatement",
    termsUrl: "https://www.microsoft.com/en-us/servicesagreement/",
    lastReviewed: "2026-07-07",
    summary: {
      en: "One unified statement covers Windows, Microsoft 365/Office, and LinkedIn. It explicitly combines data \"from different contexts\" for personalization, and shares data with ad partners for ad relevance — including, by its own admission, Meta's Facebook.",
      ta: "ஒரே ஒருங்கிணைந்த அறிக்கை Windows, Microsoft 365/Office, LinkedIn ஆகியவற்றை உள்ளடக்குகிறது. தனிப்பயனாக்கத்திற்காக \"வெவ்வேறு சூழல்களிலிருந்து\" தரவை வெளிப்படையாக இணைக்கிறது, விளம்பர பொருத்தத்திற்காக Meta-இன் Facebook உட்பட விளம்பர பங்குதாரர்களுடன் தரவைப் பகிர்கிறது என்று ஒப்புக்கொள்கிறது.",
    },
    eulaNote: {
      en: "Microsoft explicitly states it does not use the content of your emails, chats, video calls, or voicemail to target ads — a specific, checkable carve-out most competitors don't spell out as clearly.",
      ta: "விளம்பரங்களை இலக்கு வைக்க உங்கள் மின்னஞ்சல்கள், அரட்டைகள், வீடியோ அழைப்புகள், குரலஞ்சல் உள்ளடக்கத்தைப் பயன்படுத்துவதில்லை என்று Microsoft வெளிப்படையாகக் கூறுகிறது — பெரும்பாலான போட்டியாளர்கள் இவ்வளவு தெளிவாகக் குறிப்பிடாத ஒரு குறிப்பிட்ட, சரிபார்க்கக்கூடிய விதிவிலக்கு.",
    },
    pros: [
      { en: "A Privacy Dashboard lets you view, export, and delete account-tied data in one place", ta: "ஒரு தனியுரிமை டாஷ்போர்டு கணக்குடன் இணைந்த தரவை ஒரே இடத்தில் பார்க்க, ஏற்றுமதி செய்ய, நீக்க அனுமதிக்கிறது" },
      { en: "A clear advertising-ID opt-out in Windows Settings, and an explicit no-ad-targeting-from-private-content policy", ta: "Windows Settings-இல் தெளிவான விளம்பர-ஐடி ஆப்ட்-அவுட், தனிப்பட்ட-உள்ளடக்கத்திலிருந்து-விளம்பர-இலக்கு-வைக்காத வெளிப்படையான கொள்கை" },
    ],
    cons: [
      { severity: "medium", text: { en: "France's CNIL fined Microsoft €60M (2022) because Bing's cookie banner made \"accept all\" one click and \"refuse all\" two", ta: "Bing-இன் குக்கீ பேனர் \"அனைத்தையும் ஏற்கவும்\" என்பதை ஒரு கிளிக்காகவும், \"அனைத்தையும் நிராகரி\" என்பதை இரண்டு கிளிக்காகவும் ஆக்கியதற்காக பிரான்சின் CNIL Microsoft-க்கு €60M (2022) அபராதம் விதித்தது" } },
      { severity: "high", text: { en: "Ireland's DPC fined LinkedIn (Microsoft-owned) €310M (2024) for improperly relying on \"consent\" and \"legitimate interest\" to justify behavioral ad targeting", ta: "நடத்தை-அடிப்படையிலான விளம்பர இலக்கு வைப்பை நியாயப்படுத்த \"ஒப்புதல்\" மற்றும் \"நியாயமான நலன்\" ஆகியவற்றை முறையற்ற முறையில் நம்பியதற்காக அயர்லாந்தின் DPC LinkedIn-க்கு (Microsoft-உடையது) €310M (2024) அபராதம் விதித்தது" } },
    ],
    verdict: {
      en: "The email/chat-content carve-out is a genuinely useful, specific promise worth holding them to. The LinkedIn fine is a reminder that \"professional network\" doesn't mean \"exempt from ad-targeting economics.\"",
      ta: "மின்னஞ்சல்/அரட்டை-உள்ளடக்க விதிவிலக்கு உண்மையிலேயே பயனுள்ளது, அவர்களைப் பொறுப்புக்குட்படுத்தத் தகுந்த ஒரு குறிப்பிட்ட வாக்குறுதி. LinkedIn அபராதம் \"தொழில்முறை நெட்வொர்க்\" என்பது \"விளம்பர-இலக்கு பொருளாதாரத்திலிருந்து விலக்கு\" என்று அர்த்தமல்ல என்பதை நினைவூட்டுகிறது.",
    },
  },
  {
    id: "amazon",
    name: "Amazon",
    category: "shopping-voice",
    privacyUrl: "https://www.amazon.in/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ",
    termsUrl: "https://www.amazon.in/gp/help/customer/display.html?nodeId=GLSBYFE9MGKKQXXM",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Amazon states it doesn't share your specific purchases or searches directly with ad companies, but does share an advertising ID and estimated ad value to help serve and measure Amazon ads. Since March 2025, all Alexa voice audio must be processed in Amazon's cloud — the fully on-device option was removed.",
      ta: "உங்கள் குறிப்பிட்ட வாங்குதல்கள் அல்லது தேடல்களை விளம்பர நிறுவனங்களுடன் நேரடியாகப் பகிர்வதில்லை என்று Amazon கூறுகிறது, ஆனால் Amazon விளம்பரங்களை வழங்க/அளவிட உதவ ஒரு விளம்பர ஐடி மற்றும் மதிப்பிடப்பட்ட விளம்பர மதிப்பைப் பகிர்கிறது. மார்ச் 2025 முதல், அனைத்து Alexa குரல் ஆடியோவும் Amazon-இன் க்ளவுட்டில் செயலாக்கப்பட வேண்டும் — முழுவதும் சாதனத்திலேயே செயலாக்கும் விருப்பம் அகற்றப்பட்டது.",
    },
    eulaNote: {
      en: "Since March 2025, there is no fully on-device option for Alexa — every voice request is sent to Amazon's servers even if you've set \"Don't Save Recordings.\"",
      ta: "மார்ச் 2025 முதல், Alexa-க்கு முழுவதும் சாதனத்திலேயே செயலாக்கும் விருப்பம் இல்லை — நீங்கள் \"பதிவுகளைச் சேமிக்காதே\" என்று அமைத்திருந்தாலும் ஒவ்வொரு குரல் கோரிக்கையும் Amazon-இன் சர்வர்களுக்கு அனுப்பப்படுகிறது.",
    },
    pros: [
      { en: "Voice-command deletion (\"Alexa, delete what I just said\"), 3/18-month auto-delete settings, and a personal data export tool", ta: "குரல்-கட்டளை நீக்கம் (\"Alexa, நான் இப்போது சொன்னதை நீக்கு\"), 3/18-மாத தானியங்கி-நீக்க அமைப்புகள், தனிப்பட்ட தரவு ஏற்றுமதி கருவி" },
      { en: "Echo devices have a physical microphone-off button that cuts power to the mic", ta: "Echo சாதனங்களில் மைக்ரோஃபோனுக்கான மின்சாரத்தை துண்டிக்கும் ஒரு பிசிக்கல் மைக்-ஆஃப் பட்டன் உள்ளது" },
    ],
    cons: [
      { severity: "high", text: { en: "The FTC and DOJ fined Amazon $25M (2023) for keeping children's Alexa voice recordings indefinitely and using them to improve Alexa despite promising deletion", ta: "குழந்தைகளின் Alexa குரல் பதிவுகளை காலவரையின்றி வைத்திருந்து, நீக்கம் செய்வதாக வாக்குறுதி அளித்த போதிலும் Alexa-வை மேம்படுத்த அவற்றைப் பயன்படுத்தியதற்காக FTC மற்றும் DOJ Amazon-க்கு $25M (2023) அபராதம் விதித்தன" } },
      { severity: "high", text: { en: "Ring (Amazon-owned) was fined $5.8M (2023) after employees were found watching customers' home camera footage — including in bathrooms and bedrooms — over several months", ta: "பல மாதங்களாக ஊழியர்கள் வாடிக்கையாளர்களின் வீட்டு கேமரா காட்சிகளை — குளியலறைகள், படுக்கையறைகள் உட்பட — பார்த்துக்கொண்டிருந்தது கண்டறியப்பட்டதால் Ring-க்கு (Amazon-உடையது) $5.8M (2023) அபராதம் விதிக்கப்பட்டது" } },
    ],
    verdict: {
      en: "The Ring case specifically is worth knowing if you're considering a home camera from them — the failure wasn't a hack, it was inadequate internal controls on who could watch your footage.",
      ta: "அவர்களிடமிருந்து ஒரு வீட்டு கேமராவைப் பரிசீலித்தால் Ring வழக்கு குறிப்பாகத் தெரிந்துகொள்ளத் தகுந்தது — தோல்வி ஒரு ஹேக் அல்ல, உங்கள் காட்சியை யார் பார்க்கலாம் என்பதில் போதுமான உள் கட்டுப்பாடுகள் இல்லாதது.",
    },
  },
  {
    id: "truecaller",
    name: "Truecaller",
    category: "india-apps",
    privacyUrl: "https://www.truecaller.com/legal/privacy-policy",
    termsUrl: "https://www.truecaller.com/legal",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Truecaller's database is built largely from other people's phones — when someone installs the app and allows contacts access, every number in their address book is added to Truecaller's database, including people who never installed the app or agreed to anything.",
      ta: "Truecaller-இன் தரவுத்தளம் பெரும்பாலும் மற்றவர்களின் மொபைல்களிலிருந்து கட்டமைக்கப்படுகிறது — ஒருவர் ஆப்பை நிறுவி தொடர்புகள் அணுகலை அனுமதித்தால், அவர்களின் முகவரிப் புத்தகத்தில் உள்ள ஒவ்வொரு எண்ணும் Truecaller-இன் தரவுத்தளத்தில் சேர்க்கப்படுகிறது, ஆப்பை ஒருபோதும் நிறுவாத அல்லது எதற்கும் ஒப்புக்கொள்ளாதவர்கள் உட்பட.",
    },
    eulaNote: {
      en: "A former senior Truecaller employee told journalists the number of people whose data was added with actual consent is \"negligible\" compared to those added via someone else's contact list.",
      ta: "வேறொருவரின் தொடர்பு பட்டியல் மூலம் சேர்க்கப்பட்டவர்களுடன் ஒப்பிடும்போது, உண்மையான ஒப்புதலுடன் தரவு சேர்க்கப்பட்டவர்களின் எண்ணிக்கை \"புறக்கணிக்கத்தக்கது\" என்று Truecaller-இன் முன்னாள் மூத்த ஊழியர் ஒருவர் பத்திரிகையாளர்களிடம் தெரிவித்தார்.",
    },
    pros: [
      { en: "A public unlisting tool (truecaller.com/unlisting) lets anyone — user or not — request their number's removal, usually within about a day", ta: "ஒரு பொது அன்-லிஸ்டிங் கருவி (truecaller.com/unlisting) யாரையும் — பயனராக இருந்தாலும் இல்லாவிட்டாலும் — தங்கள் எண்ணை அகற்ற கோர அனுமதிக்கிறது, பொதுவாக ஒரு நாளுக்குள்" },
    ],
    cons: [
      { severity: "medium", text: { en: "Multiple dark-web listings (2019-2020) of tens of millions of Indian Truecaller-linked records surfaced for sale; Truecaller denies any breach of its own systems", ta: "பத்து மில்லியன் கணக்கான இந்திய Truecaller-தொடர்பான பதிவுகள் விற்பனைக்கு டார்க்-வெப்பில் பல முறை (2019-2020) தோன்றின; Truecaller தன் சொந்த அமைப்புகளின் எந்த மீறலையும் மறுக்கிறது" } },
      { severity: "high", text: { en: "Truecaller's database is built largely without consent — most numbers in it belong to people who never installed the app or agreed to anything, and investigative reporting found India gets visibly weaker consent standards than the EU or Nigeria", ta: "Truecaller-இன் தரவுத்தளம் பெரும்பாலும் ஒப்புதல் இல்லாமல் கட்டமைக்கப்பட்டுள்ளது — அதில் உள்ள பெரும்பாலான எண்கள் ஆப்பை ஒருபோதும் நிறுவாத அல்லது எதற்கும் ஒப்புக்கொள்ளாதவர்களுக்குச் சொந்தமானவை, EU அல்லது நைஜீரியாவை விட இந்தியாவுக்கு காணக்கூடிய அளவு பலவீனமான ஒப்புதல் தரங்கள் வழங்கப்படுவதாக விசாரணை அறிக்கை கண்டறிந்துள்ளது" } },
    ],
    verdict: {
      en: "Unlisting yourself only fixes what's already in their database — it doesn't stop the next person who has your number from re-adding you the moment they install the app. This one is more about managing exposure than eliminating it.",
      ta: "உங்களை அன்-லிஸ்ட் செய்வது ஏற்கனவே அவர்களின் தரவுத்தளத்தில் உள்ளதை மட்டுமே சரிசெய்யும் — உங்கள் எண் இருக்கும் அடுத்தவர் ஆப்பை நிறுவும் தருணத்தில் உங்களை மீண்டும் சேர்ப்பதை இது நிறுத்தாது. இது அம்பலத்தை நீக்குவதை விட நிர்வகிப்பதைப் பற்றியது.",
    },
  },
  {
    id: "phonepe",
    name: "PhonePe",
    category: "india-apps",
    privacyUrl: "https://www.phonepe.com/privacy-policy/",
    termsUrl: "https://www.phonepe.com/terms-conditions/upi/",
    lastReviewed: "2026-07-07",
    summary: {
      en: "PhonePe collects bank details, transaction history, and income/expense range, and — for features like Video KYC — records and stores full video, audio, and location. It explicitly shares data with lending partners, credit bureaus, and insurance partners as part of cross-selling loans, insurance, and investment products.",
      ta: "PhonePe வங்கி விவரங்கள், பரிவர்த்தனை வரலாறு, வருமானம்/செலவு வரம்பைச் சேகரிக்கிறது, மேலும் Video KYC போன்ற அம்சங்களுக்கு முழு வீடியோ, ஆடியோ, இருப்பிடத்தை பதிவு செய்து சேமிக்கிறது. கடன்கள், காப்பீடு, முதலீட்டு தயாரிப்புகளின் குறுக்கு-விற்பனையின் ஒரு பகுதியாக கடன் பங்குதாரர்கள், கிரெடிட் பணியகங்கள், காப்பீட்டு பங்குதாரர்களுடன் தரவை வெளிப்படையாகப் பகிர்கிறது.",
    },
    eulaNote: {
      en: "PhonePe's policy states your profile is deliberately unified \"across PhonePe apps\" — one account, one combined profile across payments, insurance, and investment products.",
      ta: "உங்கள் சுயவிவரம் \"PhonePe ஆப்கள் முழுவதும்\" வேண்டுமென்றே ஒருங்கிணைக்கப்பட்டுள்ளது என்று PhonePe-இன் கொள்கை கூறுகிறது — கட்டணங்கள், காப்பீடு, முதலீட்டு தயாரிப்புகள் முழுவதும் ஒரு கணக்கு, ஒரு இணைந்த சுயவிவரம்.",
    },
    pros: [
      { en: "UPI transaction data must legally stay stored only within India, with RBI/NPCI audit access — a regulatory requirement, but it does mean your payment data doesn't leave the country", ta: "UPI பரிவர்த்தனை தரவு சட்டப்படி இந்தியாவிற்குள் மட்டுமே சேமிக்கப்பட வேண்டும், RBI/NPCI ஆடிட் அணுகலுடன் — ஒரு ஒழுங்குமுறை தேவை, ஆனால் உங்கள் கட்டணத் தரவு நாட்டை விட்டு வெளியேறாது என்று இது உறுதி செய்கிறது" },
      { en: "Multi-factor authentication (biometric/face ID + UPI PIN + password) for transactions", ta: "பரிவர்த்தனைகளுக்கு பல-காரணி அங்கீகாரம் (பயோமெட்ரிக்/முக அடையாளம் + UPI PIN + பாஸ்வேர்டு)" },
    ],
    cons: [
      { severity: "medium", text: { en: "A Karnataka High Court case (2022-2025) confirmed PhonePe can be legally compelled to hand over a user's confidential transaction data and account credentials to police under a routine investigation notice", ta: "வழக்கமான விசாரணை அறிவிப்பின் கீழ் ஒரு பயனரின் ரகசிய பரிவர்த்தனை தரவையும் கணக்கு நற்சான்றிதழ்களையும் காவல்துறையிடம் ஒப்படைக்க PhonePe சட்டப்படி கட்டாயப்படுத்தப்படலாம் என்று கர்நாடக உயர் நீதிமன்ற வழக்கு (2022-2025) உறுதிப்படுத்தியது" } },
      { severity: "low", text: { en: "The policy doesn't specify how long your data is retained beyond vague \"as lawfully required\" language", ta: "உங்கள் தரவு எவ்வளவு காலம் வைக்கப்படும் என்பதை கொள்கை \"சட்டப்படி தேவைப்படும் வரை\" என்ற தெளிவற்ற மொழிக்கு அப்பால் குறிப்பிடவில்லை" } },
    ],
    verdict: {
      en: "No major PhonePe data breach shows up in the public record, which matters. But remember any UPI app is legally reachable by law enforcement with far less friction than people assume — \"it's encrypted\" isn't the same as \"it's private from the government.\"",
      ta: "பொது பதிவில் எந்த பெரிய PhonePe தரவு மீறலும் தெரியவில்லை, இது முக்கியம். ஆனால் மக்கள் நினைப்பதை விட மிகக் குறைந்த சிரமத்துடன் எந்த UPI ஆப்பும் சட்டரீதியாக சட்ட அமலாக்கத்திற்கு எட்டக்கூடியது என்பதை நினைவில் கொள்ளுங்கள் — \"இது என்க்ரிப்ட் செய்யப்பட்டுள்ளது\" என்பது \"இது அரசாங்கத்திடமிருந்து தனிப்பட்டது\" என்று அர்த்தமல்ல.",
    },
  },
  {
    id: "zoom",
    name: "Zoom",
    category: "video-conferencing",
    privacyUrl: "https://www.zoom.com/en/trust/privacy/privacy-statement/",
    termsUrl: "https://www.zoom.com/en/trust/terms/",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Zoom has offered real, opt-in end-to-end encryption for meetings since October 2020 — but it comes with trade-offs: cloud recording, live transcription, and phone dial-in all stop working when it's on, and a meeting's host has to turn it on, not each participant.",
      ta: "அக்டோபர் 2020 முதல் Zoom உண்மையான, ஆப்ட்-இன் end-to-end encryption-ஐ மீட்டிங்குகளுக்கு வழங்குகிறது — ஆனால் இதற்கு சமரசங்கள் உள்ளன: இது இயங்கும்போது க்ளவுட் பதிவு, நேரடி டிரான்ஸ்கிரிப்ஷன், மொபைல் டயல்-இன் அனைத்தும் வேலை செய்யாது, ஒவ்வொரு பங்கேற்பாளரும் அல்ல, மீட்டிங் ஹோஸ்ட்தான் இதை இயக்க வேண்டும்.",
    },
    eulaNote: {
      en: "The FTC found that for years before 2020, Zoom told users its meetings had \"end-to-end, 256-bit encryption\" when they didn't — Zoom itself could access unencrypted meeting content the whole time.",
      ta: "2020-க்கு முன் பல ஆண்டுகளாக, Zoom தன் மீட்டிங்குகளுக்கு \"end-to-end, 256-bit encryption\" இருப்பதாக பயனர்களிடம் கூறியது, ஆனால் அது இல்லை என்று FTC கண்டறிந்தது — Zoom-ஏ அந்த முழு நேரமும் என்க்ரிப்ட் செய்யப்படாத மீட்டிங் உள்ளடக்கத்தை அணுக முடிந்தது.",
    },
    pros: [
      { en: "Real, opt-in end-to-end encryption is available for meetings up to 200 participants, with Zoom's own servers unable to see the encryption keys", ta: "200 பங்கேற்பாளர்கள் வரையிலான மீட்டிங்குகளுக்கு உண்மையான, ஆப்ட்-இன் end-to-end encryption கிடைக்கிறது, Zoom-இன் சொந்த சர்வர்களால் என்க்ரிப்ஷன் கீகளைப் பார்க்க முடியாது" },
      { en: "After a 2023 backlash, Zoom rewrote its terms to explicitly rule out training AI models on customer content without explicit consent", ta: "2023 எதிர்ப்புக்குப் பிறகு, வெளிப்படையான ஒப்புதல் இல்லாமல் வாடிக்கையாளர் உள்ளடக்கத்தில் AI மாடல்களைப் பயிற்றுவிப்பதை வெளிப்படையாக விலக்க Zoom தன் விதிமுறைகளை மீண்டும் எழுதியது" },
    ],
    cons: [
      { severity: "high", text: { en: "The FTC found Zoom falsely claimed end-to-end encryption for years, and some recordings sat unencrypted on Zoom's own servers for up to two months (2020 settlement)", ta: "Zoom பல ஆண்டுகளாக end-to-end encryption இருப்பதாக தவறாகக் கூறியது என்று FTC கண்டறிந்தது, சில பதிவுகள் Zoom-இன் சொந்த சர்வர்களில் இரண்டு மாதங்கள் வரை என்க்ரிப்ட் செய்யப்படாமல் இருந்தன (2020 தீர்வு)" } },
      { severity: "medium", text: { en: "True end-to-end encryption isn't the default — it must be turned on by the host, and disables cloud recording, live transcription, and phone dial-in when active", ta: "உண்மையான end-to-end encryption இயல்பானது அல்ல — ஹோஸ்ட் அதை இயக்க வேண்டும், இயங்கும்போது க்ளவுட் பதிவு, நேரடி டிரான்ஸ்கிரிப்ஷன், மொபைல் டயல்-இனை முடக்குகிறது" } },
      { severity: "medium", text: { en: "A March 2023 terms update briefly granted Zoom broad rights to use customer content, including meeting video/audio, to train AI models with no opt-out — reversed only after public backlash", ta: "மார்ச் 2023 விதிமுறை புதுப்பிப்பு, மீட்டிங் வீடியோ/ஆடியோ உட்பட வாடிக்கையாளர் உள்ளடக்கத்தை AI மாடல்களைப் பயிற்றுவிக்க பயன்படுத்த ஆப்ட்-அவுட் இல்லாமல் பரந்த உரிமைகளை Zoom-க்கு சுருக்கமாக வழங்கியது — பொது எதிர்ப்புக்குப் பிறகுதான் திரும்பப் பெறப்பட்டது" } },
    ],
    verdict: {
      en: "Zoom's encryption promise was fixed and made real, which is more than most companies do after getting caught. But the 2023 AI-training scare shows the same pattern can repeat with new technology — read what changes before you click \"I agree\" on an update.",
      ta: "Zoom-இன் என்க்ரிப்ஷன் வாக்குறுதி சரி செய்யப்பட்டு உண்மையாக்கப்பட்டது, இது பிடிபட்ட பிறகு பெரும்பாலான நிறுவனங்கள் செய்வதை விட அதிகம். ஆனால் 2023 AI-பயிற்சி பயம், புதிய தொழில்நுட்பத்துடன் அதே முறை மீண்டும் நிகழக்கூடும் என்பதைக் காட்டுகிறது — ஒரு புதுப்பிப்பில் \"நான் ஒப்புக்கொள்கிறேன்\" கிளிக் செய்வதற்கு முன் என்ன மாறுகிறது என்று படியுங்கள்.",
    },
  },
  {
    id: "chatgpt",
    name: "ChatGPT (OpenAI)",
    category: "ai-assistants",
    privacyUrl: "https://openai.com/policies/row-privacy-policy/",
    termsUrl: "https://openai.com/policies/row-terms-of-use/",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Free and Plus-tier ChatGPT conversations train OpenAI's models by default unless you turn training off in settings. The API and business/enterprise tiers don't train on your data unless you opt in — a meaningfully stricter default than the consumer app. In 2026, OpenAI began showing ads to free-tier users.",
      ta: "செட்டிங்ஸில் பயிற்சியை நீங்கள் அணைக்காவிட்டால், இலவச மற்றும் Plus-தர ChatGPT உரையாடல்கள் இயல்பாகவே OpenAI-இன் மாடல்களைப் பயிற்றுவிக்கும். நீங்கள் ஒப்புக்கொள்ளாத வரை API மற்றும் பிசினஸ்/நிறுவன தரங்கள் உங்கள் தரவில் பயிற்சி பெறாது — நுகர்வோர் ஆப்பை விட கணிசமாக கண்டிப்பான இயல்பு. 2026-ல், OpenAI இலவச-தர பயனர்களுக்கு விளம்பரங்களைக் காட்டத் தொடங்கியது.",
    },
    eulaNote: {
      en: "\"Temporary Chats\" aren't used for training and don't feed your memory — but they also don't save your conversation history, so it's an explicit trade: privacy for that one chat versus continuity.",
      ta: "\"தற்காலிக அரட்டைகள்\" பயிற்சிக்குப் பயன்படுத்தப்படாது, உங்கள் நினைவகத்தையும் சேர்க்காது — ஆனால் அவை உங்கள் உரையாடல் வரலாற்றையும் சேமிக்காது, எனவே இது ஒரு வெளிப்படையான பரிமாற்றம்: அந்த ஒரு அரட்டைக்கான தனியுரிமை vs தொடர்ச்சி.",
    },
    pros: [
      { en: "Advertisers get no access to your chats, chat history, memories, or personal details under OpenAI's 2026 ad policy — only aggregate ad-performance numbers", ta: "OpenAI-இன் 2026 விளம்பரக் கொள்கையின் கீழ் விளம்பரதாரர்களுக்கு உங்கள் அரட்டைகள், அரட்டை வரலாறு, நினைவுகள், தனிப்பட்ட விவரங்களுக்கு அணுகல் இல்லை — மொத்த விளம்பர-செயல்திறன் எண்கள் மட்டுமே" },
      { en: "Conversations and files can be exported or permanently deleted at any time from account settings", ta: "கணக்கு செட்டிங்ஸிலிருந்து எப்போது வேண்டுமானாலும் உரையாடல்களையும் ஃபைல்களையும் ஏற்றுமதி செய்யலாம் அல்லது நிரந்தரமாக நீக்கலாம்" },
      { en: "API and Enterprise/Team accounts don't train on your data by default — a meaningfully different, stricter default than the free consumer product", ta: "API மற்றும் நிறுவன/குழு கணக்குகள் இயல்பாக உங்கள் தரவில் பயிற்சி பெறாது — இலவச நுகர்வோர் தயாரிப்பை விட கணிசமாக வேறுபட்ட, கண்டிப்பான இயல்பு" },
    ],
    cons: [
      { severity: "high", text: { en: "Italy's data protection authority temporarily banned ChatGPT in 2023 and later fined OpenAI €15M (Dec 2024) for training on personal data without a legal basis, unclear disclosures, and no age-verification for minors", ta: "இத்தாலியின் தரவு பாதுகாப்பு ஆணையம் 2023-ல் ChatGPT-ஐ தற்காலிகமாக தடை செய்தது, சட்டப்பூர்வ அடிப்படையின்றி தனிப்பட்ட தரவில் பயிற்சி, தெளிவற்ற வெளிப்படுத்தல்கள், மைனர்களுக்கு வயது-சரிபார்ப்பு இல்லாதது ஆகியவற்றுக்காக பின்னர் OpenAI-க்கு €15M (டிசம்பர் 2024) அபராதம் விதித்தது" } },
      { severity: "medium", text: { en: "As of Feb 2026, marketing cookies are on by default for free-tier users to support ChatGPT's new ad business — opt-out is available in settings but it isn't the default", ta: "பிப்ரவரி 2026 நிலவரப்படி, ChatGPT-இன் புதிய விளம்பர வணிகத்தை ஆதரிக்க இலவச-தர பயனர்களுக்கு மார்க்கெட்டிங் குக்கீகள் இயல்பாகவே இயங்குகின்றன — ஆப்ட்-அவுட் செட்டிங்ஸில் உள்ளது, ஆனால் அது இயல்பானது அல்ல" } },
      { severity: "low", text: { en: "Consumer-tier conversations train OpenAI's models by default; you have to actively find and turn off the \"Improve the model for everyone\" setting to stop it", ta: "நுகர்வோர்-தர உரையாடல்கள் இயல்பாகவே OpenAI-இன் மாடல்களைப் பயிற்றுவிக்கும்; அதை நிறுத்த \"எல்லோருக்கும் மாடலை மேம்படுத்து\" செட்டிங்கை நீங்களே கண்டுபிடித்து அணைக்க வேண்டும்" } },
    ],
    verdict: {
      en: "The gap between the free product and the paid API is the whole story here — if you're pasting anything sensitive, using it through a business/API account with training off is a meaningfully different privacy posture than the free consumer app.",
      ta: "இலவச தயாரிப்புக்கும் கட்டண API-க்கும் இடையிலான இடைவெளிதான் இங்கு முழுக் கதை — முக்கியமான எதையாவது பேஸ்ட் செய்தால், பயிற்சி அணைக்கப்பட்ட ஒரு பிசினஸ்/API கணக்கு மூலம் பயன்படுத்துவது இலவச நுகர்வோர் ஆப்பை விட கணிசமாக வேறுபட்ட தனியுரிமை நிலைப்பாடு.",
    },
  },
  {
    id: "claude",
    name: "Claude (Anthropic)",
    category: "ai-assistants",
    privacyUrl: "https://www.anthropic.com/legal/privacy",
    termsUrl: "https://www.anthropic.com/legal/consumer-terms",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Claude's consumer plans (Free, Pro, Max) don't train on your conversations unless you explicitly opt in — the opposite default of most competitors. If you opt in, data is kept for 5 years; if you don't, standard conversations are kept for only 30 days.",
      ta: "Claude-இன் நுகர்வோர் திட்டங்கள் (Free, Pro, Max) நீங்கள் வெளிப்படையாக ஒப்புக்கொள்ளாத வரை உங்கள் உரையாடல்களில் பயிற்சி பெறாது — பெரும்பாலான போட்டியாளர்களின் இயல்புக்கு எதிரானது. நீங்கள் ஒப்புக்கொண்டால், தரவு 5 ஆண்டுகள் வைக்கப்படும்; ஒப்புக்கொள்ளாவிட்டால், இயல்பான உரையாடல்கள் 30 நாட்கள் மட்டுமே வைக்கப்படும்.",
    },
    eulaNote: {
      en: "Even if you never opt in to training, Anthropic's policy carves out an exception: conversations flagged for \"safety review\" can still be used to improve models and are kept far longer — up to 2 years for the conversation and 7 years for the safety score attached to it — and Anthropic doesn't disclose exactly what triggers a flag.",
      ta: "நீங்கள் ஒருபோதும் பயிற்சிக்கு ஒப்புக்கொள்ளாவிட்டாலும், Anthropic-இன் கொள்கை ஒரு விதிவிலக்கை வைத்திருக்கிறது: \"பாதுகாப்பு மதிப்பாய்வு\" என்று குறிக்கப்பட்ட உரையாடல்கள் மாடல்களை மேம்படுத்தப் பயன்படுத்தப்படலாம், மிக நீண்ட காலம் வைக்கப்படும் — உரையாடலுக்கு 2 ஆண்டுகள் வரை, அதனுடன் இணைக்கப்பட்ட பாதுகாப்பு மதிப்பெண்ணுக்கு 7 ஆண்டுகள் வரை — எது ஒரு குறியை தூண்டுகிறது என்பதை Anthropic சரியாக வெளிப்படுத்துவதில்லை.",
    },
    pros: [
      { en: "Model training is opt-in, not opt-out, for consumer plans — a stricter default than most major AI products", ta: "நுகர்வோர் திட்டங்களுக்கு மாடல் பயிற்சி ஆப்ட்-இன், ஆப்ட்-அவுட் அல்ல — பெரும்பாலான முக்கிய AI தயாரிப்புகளை விட கண்டிப்பான இயல்பு" },
      { en: "States it does not sell personal data, and Claude carries no third-party advertising", ta: "தனிப்பட்ட தரவை விற்பதில்லை என்று கூறுகிறது, Claude எந்த மூன்றாம் தரப்பு விளம்பரத்தையும் கொண்டிருக்கவில்லை" },
      { en: "Standard, non-training conversations are kept for only 30 days by default", ta: "இயல்பான, பயிற்சி-அல்லாத உரையாடல்கள் இயல்பாக 30 நாட்கள் மட்டுமே வைக்கப்படும்" },
    ],
    cons: [
      { severity: "high", text: { en: "In 2025, a federal judge found Anthropic had pirated more than 7 million books to train Claude's underlying models; Anthropic settled the resulting lawsuit for $1.5 billion — the largest copyright settlement in US history", ta: "2025-ல், Claude-இன் அடிப்படை மாடல்களைப் பயிற்றுவிக்க Anthropic 7 மில்லியனுக்கும் அதிகமான புத்தகங்களைத் திருடியதாக ஒரு கூட்டாட்சி நீதிபதி கண்டறிந்தார்; இதனால் ஏற்பட்ட வழக்கை Anthropic $1.5 பில்லியனுக்கு தீர்வு செய்தது — அமெரிக்க வரலாற்றில் மிகப்பெரிய பதிப்புரிமை தீர்வு" } },
      { severity: "medium", text: { en: "The \"opt out of training\" choice has an undisclosed carve-out for conversations flagged for safety review, which are still used for training and retained far longer (up to 7 years) regardless of your setting", ta: "\"பயிற்சியிலிருந்து ஆப்ட்-அவுட்\" தேர்வுக்கு பாதுகாப்பு மதிப்பாய்வுக்காக குறிக்கப்பட்ட உரையாடல்களுக்கு வெளிப்படுத்தப்படாத விதிவிலக்கு உள்ளது, அவை உங்கள் செட்டிங் இருந்தாலும் இன்னும் பயிற்சிக்குப் பயன்படுத்தப்பட்டு மிக நீண்ட காலம் (7 ஆண்டுகள் வரை) வைக்கப்படும்" } },
      { severity: "low", text: { en: "The safety-flag criteria aren't published, so there's no way to know in advance which of your conversations might qualify", ta: "பாதுகாப்பு-குறி அளவுகோல்கள் வெளியிடப்படவில்லை, எனவே உங்கள் எந்த உரையாடல்கள் தகுதி பெறும் என்று முன்கூட்டியே தெரிந்துகொள்ள வழி இல்லை" } },
    ],
    verdict: {
      en: "The opt-in-by-default stance genuinely puts Claude ahead of most competitors on paper. But \"we don't train on your data unless you allow it\" and \"we don't train on your data, full stop\" turned out to be different promises here too — and the $1.5B book-piracy settlement is a reminder that a company's data practices around training data acquisition matter as much as what it does with your own conversations.",
      ta: "ஆப்ட்-இன்-இயல்பான நிலைப்பாடு காகிதத்தில் Claude-ஐ பெரும்பாலான போட்டியாளர்களை விட முன்னால் வைக்கிறது. ஆனால் \"நீங்கள் அனுமதிக்காத வரை உங்கள் தரவில் பயிற்சி பெறமாட்டோம்\" மற்றும் \"உங்கள் தரவில் பயிற்சி பெறவே மாட்டோம்\" என்பவை இங்கும் வெவ்வேறு வாக்குறுதிகள் என்று தெரிந்தது — $1.5B புத்தக-திருட்டு தீர்வு, ஒரு நிறுவனத்தின் பயிற்சி-தரவு பெறுதல் நடைமுறைகள், உங்கள் சொந்த உரையாடல்களுடன் அது என்ன செய்கிறது என்பதைப் போலவே முக்கியம் என்பதை நினைவூட்டுகிறது.",
    },
  },
  {
    id: "gemini",
    name: "Gemini (Google)",
    category: "ai-assistants",
    privacyUrl: "https://support.google.com/gemini/answer/13594961",
    termsUrl: "https://policies.google.com/terms/generative-ai",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Free-tier Gemini conversations can be reviewed by human reviewers and used to improve Google's AI even when your \"Keep Activity\" setting is off — specifically to \"protect Google, users, and the public.\" Paid Gemini API and Vertex AI usage don't train on your data by default.",
      ta: "உங்கள் \"Keep Activity\" செட்டிங் அணைக்கப்பட்டிருந்தாலும், இலவச-தர Gemini உரையாடல்களை மனித மதிப்பாய்வாளர்கள் பரிசோதித்து Google-இன் AI-ஐ மேம்படுத்த பயன்படுத்தலாம் — குறிப்பாக \"Google, பயனர்கள், பொதுமக்களைப் பாதுகாக்க.\" கட்டண Gemini API மற்றும் Vertex AI பயன்பாடு இயல்பாக உங்கள் தரவில் பயிற்சி பெறாது.",
    },
    eulaNote: {
      en: "Chats pulled in for human review aren't deleted when you delete your activity — Google keeps them, along with your language, device type, and location info, for up to 3 years regardless.",
      ta: "மனித மதிப்பாய்வுக்கு எடுக்கப்பட்ட அரட்டைகள் உங்கள் செயல்பாட்டை நீக்கும்போது நீக்கப்படாது — Google அவற்றை, உங்கள் மொழி, சாதன வகை, இருப்பிடத் தகவலுடன், எதுவாக இருந்தாலும் 3 ஆண்டுகள் வரை வைத்திருக்கும்.",
    },
    pros: [
      { en: "Paid Gemini API and Vertex AI usage is explicitly excluded from training by Google's own terms", ta: "கட்டண Gemini API மற்றும் Vertex AI பயன்பாடு Google-இன் சொந்த விதிமுறைகளால் பயிற்சியிலிருந்து வெளிப்படையாக விலக்கப்பட்டுள்ளது" },
      { en: "Google Workspace's Gemini integration won't be reviewed by humans or used to train models without separate permission", ta: "Google Workspace-இன் Gemini ஒருங்கிணைப்பு தனி அனுமதி இல்லாமல் மனிதர்களால் மதிப்பாய்வு செய்யப்படாது அல்லது மாடல்களைப் பயிற்றுவிக்கப் பயன்படுத்தப்படாது" },
      { en: "Turning off \"Gemini Apps Activity\" stops future conversations from being sent for human review or training", ta: "\"Gemini Apps Activity\"-ஐ அணைப்பது எதிர்கால உரையாடல்கள் மனித மதிப்பாய்வு அல்லது பயிற்சிக்கு அனுப்பப்படுவதை நிறுத்துகிறது" },
    ],
    cons: [
      { severity: "medium", text: { en: "Even with Keep Activity off, some conversations can still be sent to human reviewers \"to protect Google, users, and the public\" — a broad, undefined exception similar in shape to Claude's safety-flag carve-out", ta: "Keep Activity அணைக்கப்பட்டிருந்தாலும், சில உரையாடல்கள் \"Google, பயனர்கள், பொதுமக்களைப் பாதுகாக்க\" மனித மதிப்பாய்வாளர்களுக்கு அனுப்பப்படலாம் — Claude-இன் பாதுகாப்பு-குறி விதிவிலக்கை ஒத்த ஒரு பரந்த, வரையறுக்கப்படாத விதிவிலக்கு" } },
      { severity: "medium", text: { en: "Data pulled in for human review is retained for up to 3 years and isn't deleted when you delete your activity history", ta: "மனித மதிப்பாய்வுக்கு எடுக்கப்பட்ட தரவு 3 ஆண்டுகள் வரை வைக்கப்படும், உங்கள் செயல்பாட்டு வரலாற்றை நீக்கும்போது நீக்கப்படாது" } },
      { severity: "low", text: { en: "The free tier trains on your data by default — you have to find and turn off Gemini Apps Activity yourself", ta: "இலவச தரம் இயல்பாகவே உங்கள் தரவில் பயிற்சி பெறுகிறது — Gemini Apps Activity-ஐ நீங்களே கண்டுபிடித்து அணைக்க வேண்டும்" } },
    ],
    verdict: {
      en: "The pattern across Google, OpenAI, and Anthropic's AI products is consistent enough to name plainly: every major AI assistant reserves a \"safety\" exception that can override your opt-out, and none of them fully explain what triggers it. Worth knowing before you paste something sensitive into any of them.",
      ta: "Google, OpenAI, Anthropic-இன் AI தயாரிப்புகளின் முறை, வெளிப்படையாகக் குறிப்பிட போதுமான அளவு நிலையானது: ஒவ்வொரு முக்கிய AI உதவியாளரும் உங்கள் ஆப்ட்-அவுட்டை மீறக்கூடிய ஒரு \"பாதுகாப்பு\" விதிவிலக்கை வைத்திருக்கிறது, எதுவும் அதை என்ன தூண்டுகிறது என்பதை முழுமையாக விளக்குவதில்லை. அவற்றில் ஏதேனும் ஒன்றில் முக்கியமான எதையாவது பேஸ்ட் செய்வதற்கு முன் தெரிந்துகொள்ளத் தகுந்தது.",
    },
  },
  {
    id: "oneplus",
    name: "OnePlus",
    category: "os-ecosystem",
    privacyUrl: "https://www.oneplus.com/global/legal/privacy-policy",
    termsUrl: "https://www.oneplus.com/global/legal/terms-and-conditions",
    lastReviewed: "2026-07-07",
    summary: {
      en: "OnePlus phones run OxygenOS, a customized Android layer. In 2017, a security researcher found OnePlus was collecting and transmitting identifying data — phone numbers, MAC addresses, IMEI, Wi-Fi network names — by default, with no opt-out, to a OnePlus-owned analytics server.",
      ta: "OnePlus மொபைல்கள் OxygenOS என்ற தனிப்பயனாக்கப்பட்ட Android அடுக்கில் இயங்குகின்றன. 2017-ல், OnePlus மொபைல் எண்கள், MAC முகவரிகள், IMEI, Wi-Fi நெட்வொர்க் பெயர்கள் போன்ற அடையாள தரவை இயல்பாகவே, ஆப்ட்-அவுட் இல்லாமல், OnePlus-உடைய அனலிட்டிக்ஸ் சர்வருக்கு அனுப்பியதை ஒரு பாதுகாப்பு ஆராய்ச்சியாளர் கண்டறிந்தார்.",
    },
    eulaNote: {
      en: "A separate 2017 finding showed the OnePlus clipboard/keyboard app shipped with a file of flagged keywords (job titles, \"shipping\", \"address\", \"email\") — OnePlus disputed that this specific code was actually active or collecting data.",
      ta: "2017-ல் தனியாக கண்டறியப்பட்ட ஒரு விஷயம், OnePlus கிளிப்போர்டு/கீபோர்டு ஆப் குறியிடப்பட்ட வார்த்தைகளின் (பணிப்பட்டங்கள், \"shipping\", \"address\", \"email\") ஒரு ஃபைலுடன் வந்தது என்பதைக் காட்டியது — இந்த குறிப்பிட்ட கோட் உண்மையில் இயங்கியதா அல்லது தரவு சேகரித்ததா என்பதை OnePlus மறுத்தது.",
    },
    pros: [
      { en: "After the backlash, OnePlus added an explicit opt-out for analytics collection during setup and stopped transmitting the most sensitive identifiers (phone number, MAC address, Wi-Fi network name)", ta: "எதிர்ப்புக்குப் பிறகு, OnePlus அமைப்பின் போது அனலிட்டிக்ஸ் சேகரிப்புக்கு ஒரு வெளிப்படையான ஆப்ட்-அவுட்டைச் சேர்த்தது, மிகவும் முக்கியமான அடையாளங்களை (மொபைல் எண், MAC முகவரி, Wi-Fi நெட்வொர்க் பெயர்) அனுப்புவதை நிறுத்தியது" },
      { en: "OxygenOS ships closer to stock Android than most other India-popular brands, with fewer bundled first-party apps than Xiaomi's MIUI", ta: "OxygenOS, Xiaomi-இன் MIUI-ஐ விட குறைவான மொகுப்பாக்கப்பட்ட முதல்-தரப்பு ஆப்களுடன், இந்தியாவில் பிரபலமான மற்ற பிராண்டுகளை விட stock Android-க்கு நெருக்கமாக வருகிறது" },
    ],
    cons: [
      { severity: "high", text: { en: "The 2017 finding showed OnePlus collected and transmitted device identifiers, phone numbers, and usage timestamps with no opt-out at the time — a security researcher had to publicly disclose it before OnePlus acted", ta: "2017 கண்டுபிடிப்பு, OnePlus சாதன அடையாளங்கள், மொபைல் எண்கள், பயன்பாட்டு நேர முத்திரைகளை அந்த நேரத்தில் ஆப்ட்-அவுட் இல்லாமல் சேகரித்து அனுப்பியதைக் காட்டியது — OnePlus நடவடிக்கை எடுப்பதற்கு முன் ஒரு பாதுகாப்பு ஆராய்ச்சியாளர் இதை பொதுவில் வெளிப்படுத்த வேண்டியிருந்தது" } },
      { severity: "medium", text: { en: "A clipboard app shipped with a list of flagged personal-data keywords, which OnePlus called \"inactive\" code rather than fully explaining why it existed", ta: "ஒரு கிளிப்போர்டு ஆப் குறியிடப்பட்ட தனிப்பட்ட-தரவு வார்த்தைகளின் பட்டியலுடன் வந்தது, ஏன் அது இருந்தது என்பதை முழுமையாக விளக்குவதற்குப் பதிலாக அதை \"செயலற்ற\" கோட் என்று OnePlus அழைத்தது" } },
    ],
    verdict: {
      en: "OnePlus responded faster and more completely to its 2017 controversy than most companies do after getting caught. But the fact that an outside researcher had to find it first, rather than OnePlus disclosing the collection upfront, is the actual pattern worth remembering.",
      ta: "பிடிபட்ட பிறகு பெரும்பாலான நிறுவனங்கள் செய்வதை விட, OnePlus தன் 2017 சர்ச்சைக்கு வேகமாகவும் முழுமையாகவும் பதிலளித்தது. ஆனால் OnePlus முன்கூட்டியே சேகரிப்பை வெளிப்படுத்துவதற்குப் பதிலாக, ஒரு வெளி ஆராய்ச்சியாளர் முதலில் அதைக் கண்டுபிடிக்க வேண்டியிருந்தது என்பதுதான் நினைவில் கொள்ளத் தகுந்த உண்மையான முறை.",
    },
  },
  {
    id: "vivo",
    name: "Vivo",
    category: "os-ecosystem",
    privacyUrl: "https://www.vivo.com/global/about-vivo/privacy-policy",
    termsUrl: "https://in-usrsys-pro.vivoglobal.com/pro/webreg/default/reg_web_en_US.html",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Vivo runs Funtouch OS/OriginOS, its own heavily customized Android layer bundled with Vivo's own app store, cloud, and account system. Like other Chinese-origin phone brands, it drew formal Indian government scrutiny in 2021 over what data it collects and where that data goes.",
      ta: "Vivo, தன் சொந்த ஆப் ஸ்டோர், க்ளவுட், கணக்கு அமைப்புடன் மொகுப்பாக்கப்பட்ட, கனமாக தனிப்பயனாக்கப்பட்ட Android அடுக்கான Funtouch OS/OriginOS-இல் இயங்குகிறது. மற்ற சீன-தோற்ற மொபைல் பிராண்டுகளைப் போலவே, அது என்ன தரவைச் சேகரிக்கிறது, அந்த தரவு எங்கு செல்கிறது என்பது குறித்து 2021-ல் இந்திய அரசாங்கத்தின் அதிகாரப்பூர்வ ஆய்வை ஈர்த்தது.",
    },
    eulaNote: {
      en: "In 2021, India's IT Ministry sent formal notices to Vivo, Oppo, Xiaomi, and OnePlus specifically asking for details on their data practices and hardware components — a rare instance of a government demanding this level of disclosure directly from phone makers.",
      ta: "2021-ல், இந்தியாவின் IT அமைச்சகம் Vivo, Oppo, Xiaomi, OnePlus-க்கு அவற்றின் தரவு நடைமுறைகள் மற்றும் ஹார்ட்வேர் கூறுகள் குறித்த விவரங்களைக் கேட்டு அதிகாரப்பூர்வ அறிவிப்புகளை அனுப்பியது — மொபைல் தயாரிப்பாளர்களிடமிருந்து நேரடியாக இந்த அளவு வெளிப்படுத்தலை அரசாங்கம் கோரும் அரிய நிகழ்வு.",
    },
    pros: [
      { en: "Vivo's privacy policy explicitly commits to complying with cross-border data transfer laws in the jurisdictions it operates in", ta: "Vivo இயங்கும் நீதித்துறைகளில் எல்லை தாண்டிய தரவு பரிமாற்ற சட்டங்களுக்கு இணங்குவதாக Vivo-இன் தனியுரிமைக் கொள்கை வெளிப்படையாக உறுதியளிக்கிறது" },
      { en: "A dedicated privacy-rights request channel exists for correcting or deleting personal data", ta: "தனிப்பட்ட தரவை சரிசெய்ய அல்லது நீக்க ஒரு தனி தனியுரிமை-உரிமைகள் கோரிக்கை சேனல் உள்ளது" },
    ],
    cons: [
      { severity: "high", text: { en: "India's Enforcement Directorate raided 44 Vivo-linked locations under money-laundering law — a financial/regulatory action, not a confirmed data-privacy breach, but part of the same broader distrust that led regulators to scrutinize what Vivo phones do with user data", ta: "இந்தியாவின் அமலாக்க இயக்குநரகம் பணமோசடி சட்டத்தின் கீழ் 44 Vivo-தொடர்பான இடங்களில் சோதனை நடத்தியது — ஒரு நிதி/ஒழுங்குமுறை நடவடிக்கை, உறுதிப்படுத்தப்பட்ட தரவு-தனியுரிமை மீறல் அல்ல, ஆனால் Vivo மொபைல்கள் பயனர் தரவைக் கொண்டு என்ன செய்கின்றன என்பதை ஒழுங்குமுறையாளர்கள் ஆராயவைத்த பரந்த அவநம்பிக்கையின் ஒரு பகுதி" } },
      { severity: "medium", text: { en: "India's IT Ministry separately investigated ₹6,500+ crore in alleged tax evasion across Vivo, Oppo, and Xiaomi in 2021 — again a financial matter, not a data-privacy finding, but relevant to how much regulatory scrutiny these brands have drawn overall", ta: "இந்தியாவின் IT அமைச்சகம் 2021-ல் Vivo, Oppo, Xiaomi முழுவதும் ₹6,500+ கோடி வரி ஏய்ப்பு குற்றச்சாட்டை தனியாக விசாரித்தது — மீண்டும் ஒரு நிதி விஷயம், தரவு-தனியுரிமை கண்டுபிடிப்பு அல்ல, ஆனால் இந்த பிராண்டுகள் மொத்தமாக எவ்வளவு ஒழுங்குமுறை ஆய்வை ஈர்த்துள்ளன என்பதற்கு பொருத்தமானது" } },
      { severity: "low", text: { en: "Vivo, like most heavily customized Android brands, bundles its own account, cloud, and app store by default, making it easy for usage to be linked across Vivo's own services", ta: "Vivo, பெரும்பாலான கனமாக தனிப்பயனாக்கப்பட்ட Android பிராண்டுகளைப் போலவே, தன் சொந்த கணக்கு, க்ளவுட், ஆப் ஸ்டோரை இயல்பாகவே மொகுப்பாக்குகிறது, இது Vivo-இன் சொந்த சேவைகள் முழுவதும் பயன்பாட்டை இணைப்பதை எளிதாக்குகிறது" } },
    ],
    verdict: {
      en: "Nothing here is a confirmed technical privacy breach the way Xiaomi's browser research was — it's financial and regulatory scrutiny. But when a government is formally demanding to know what your phone maker does with your data, that's worth knowing before you buy the phone, not after.",
      ta: "Xiaomi-இன் பிரௌசர் ஆராய்ச்சியைப் போல இங்கு எதுவும் உறுதிப்படுத்தப்பட்ட தொழில்நுட்ப தனியுரிமை மீறல் அல்ல — இது நிதி மற்றும் ஒழுங்குமுறை ஆய்வு. ஆனால் உங்கள் மொபைல் தயாரிப்பாளர் உங்கள் தரவைக் கொண்டு என்ன செய்கிறார் என்பதை அரசாங்கம் அதிகாரப்பூர்வமாகக் கேட்கும்போது, அது மொபைலை வாங்குவதற்குப் பிறகு அல்ல, முன்பே தெரிந்துகொள்ளத் தகுந்தது.",
    },
  },
  {
    id: "oppo",
    name: "OPPO",
    category: "os-ecosystem",
    privacyUrl: "https://www.oppo.com/in/privacy/",
    termsUrl: "https://www.oppo.com/in/terms/",
    lastReviewed: "2026-07-07",
    summary: {
      en: "OPPO — the same corporate family as Vivo and OnePlus under BBK Electronics — runs ColorOS, its own Android layer, and was one of the four Chinese-origin brands India's IT Ministry formally questioned about data practices in 2021.",
      ta: "OPPO — BBK Electronics-இன் கீழ் Vivo மற்றும் OnePlus-இன் அதே நிறுவனக் குடும்பம் — தன் சொந்த Android அடுக்கான ColorOS-இல் இயங்குகிறது, 2021-ல் இந்தியாவின் IT அமைச்சகம் தரவு நடைமுறைகள் குறித்து அதிகாரப்பூர்வமாக கேள்வி கேட்ட நான்கு சீன-தோற்ற பிராண்டுகளில் ஒன்றாக இருந்தது.",
    },
    eulaNote: {
      en: "OPPO, Vivo, and OnePlus share the same parent conglomerate (BBK Electronics) — reading one company's privacy record in isolation can make three \"different\" phone brands look more independent of each other than they actually are.",
      ta: "OPPO, Vivo, OnePlus ஒரே பெற்றோர் நிறுவனத்தைப் (BBK Electronics) பகிர்கின்றன — ஒரு நிறுவனத்தின் தனியுரிமை பதிவை தனிமையில் படிப்பது மூன்று \"வெவ்வேறு\" மொபைல் பிராண்டுகளை, அவை உண்மையில் இருப்பதை விட, ஒன்றுக்கொன்று சுயாதீனமாகத் தோன்றச் செய்யலாம்.",
    },
    pros: [
      { en: "OPPO publishes a dedicated India-specific privacy policy rather than only a generic global one", ta: "OPPO ஒரு பொதுவான உலகளாவிய கொள்கை மட்டுமல்லாமல், ஒரு தனி இந்திய-குறிப்பிட்ட தனியுரிமைக் கொள்கையை வெளியிடுகிறது" },
      { en: "Was part of a 2023 joint industry effort with Xiaomi, Vivo, and Honor to standardize how Android permission prompts explain themselves to users", ta: "Android அனுமதி கோரிக்கைகள் பயனர்களுக்கு எவ்வாறு தங்களை விளக்குகின்றன என்பதை தரப்படுத்த Xiaomi, Vivo, Honor-உடன் 2023 கூட்டு தொழில்துறை முயற்சியின் ஒரு பகுதியாக இருந்தது" },
    ],
    cons: [
      { severity: "medium", text: { en: "India's IT Ministry included OPPO in its 2021 formal information demand about data practices and hardware components, alongside Vivo, Xiaomi, and OnePlus", ta: "இந்தியாவின் IT அமைச்சகம் 2021 தரவு நடைமுறைகள் மற்றும் ஹார்ட்வேர் கூறுகள் குறித்த அதிகாரப்பூர்வ தகவல் கோரிக்கையில் Vivo, Xiaomi, OnePlus-உடன் OPPO-ஐயும் சேர்த்தது" } },
      { severity: "medium", text: { en: "OPPO was named in the same 2021 ₹6,500+ crore tax-evasion investigation covering Vivo and Xiaomi — a financial matter, not a confirmed data-privacy violation", ta: "Vivo, Xiaomi-ஐ உள்ளடக்கிய அதே 2021 ₹6,500+ கோடி வரி ஏய்ப்பு விசாரணையில் OPPO-வும் பெயரிடப்பட்டது — ஒரு நிதி விஷயம், உறுதிப்படுத்தப்பட்ட தரவு-தனியுரிமை மீறல் அல்ல" } },
      { severity: "low", text: { en: "ColorOS, like other heavily customized Android skins, bundles OPPO's own account and cloud services by default", ta: "ColorOS, மற்ற கனமாக தனிப்பயனாக்கப்பட்ட Android skin-களைப் போலவே, OPPO-இன் சொந்த கணக்கு மற்றும் க்ளவுட் சேவைகளை இயல்பாகவே மொகுப்பாக்குகிறது" } },
    ],
    verdict: {
      en: "OPPO doesn't have its own headline privacy scandal the way Xiaomi or OnePlus do — but it shares a parent company, manufacturing practices, and regulatory scrutiny with brands that do, so treat \"which BBK-family brand should I trust more\" as a smaller question than it looks.",
      ta: "Xiaomi அல்லது OnePlus-ஐப் போல OPPO-க்கு அதன் சொந்த தலைப்புச் செய்தி தனியுரிமை சர்ச்சை இல்லை — ஆனால் அது ஒரு பெற்றோர் நிறுவனம், உற்பத்தி நடைமுறைகள், அதைக் கொண்ட பிராண்டுகளுடன் ஒழுங்குமுறை ஆய்வைப் பகிர்கிறது, எனவே \"எந்த BBK-குடும்ப பிராண்டை அதிகம் நம்பலாம்\" என்பதை அது தோன்றுவதை விட சிறிய கேள்வியாகக் கருதுங்கள்.",
    },
  },
  {
    id: "dropbox",
    name: "Dropbox",
    category: "cloud-storage",
    privacyUrl: "https://www.dropbox.com/privacy",
    termsUrl: "https://www.dropbox.com/terms",
    lastReviewed: "2026-07-07",
    summary: {
      en: "Dropbox does not use end-to-end encryption by default — files are encrypted in transit and at rest, but Dropbox itself holds the keys and can access file contents. It also shares data with named third parties, including AI providers like OpenAI, to power features like Dropbox Dash.",
      ta: "Dropbox இயல்பாக end-to-end encryption பயன்படுத்துவதில்லை — ஃபைல்கள் போக்குவரத்திலும் ஓய்விலும் என்க்ரிப்ட் செய்யப்படுகின்றன, ஆனால் Dropbox-ஏ கீகளை வைத்திருக்கிறது, ஃபைல் உள்ளடக்கத்தை அணுக முடியும். Dropbox Dash போன்ற அம்சங்களை இயக்க OpenAI போன்ற AI வழங்குநர்கள் உட்பட பெயரிடப்பட்ட மூன்றாம் தரப்பினருடன் தரவைப் பகிர்கிறது.",
    },
    eulaNote: {
      en: "Because Dropbox — not you — holds the encryption keys, anyone who compels Dropbox via a valid legal order, or who compromises Dropbox's own systems, can potentially access your file contents — unlike a true end-to-end encrypted service.",
      ta: "Dropbox — நீங்கள் அல்ல — என்க்ரிப்ஷன் கீகளை வைத்திருப்பதால், சரியான சட்ட உத்தரவின் மூலம் Dropbox-ஐ கட்டாயப்படுத்தும் யாரும், அல்லது Dropbox-இன் சொந்த அமைப்புகளை சமரசம் செய்யும் யாரும், உங்கள் ஃபைல் உள்ளடக்கத்தை அணுக முடியும் — உண்மையான end-to-end encrypted சேவையைப் போலல்லாமல்.",
    },
    pros: [
      { en: "Two-factor authentication is available, including physical security keys (U2F), not just SMS or app-based codes", ta: "SMS அல்லது ஆப்-அடிப்படையிலான குறியீடுகள் மட்டுமல்லாமல், பிசிக்கல் செக்யூரிட்டி கீகள் (U2F) உட்பட இரு-காரணி அங்கீகாரம் கிடைக்கிறது" },
      { en: "Shared links can be password-protected and set to expire automatically", ta: "பகிரப்பட்ட லிங்க்குகளை பாஸ்வேர்டு-பாதுகாக்கலாம், தானாக காலாவதியாகும்படி அமைக்கலாம்" },
      { en: "Automated dark-web monitoring alerts you if your Dropbox credentials show up in a breach elsewhere", ta: "உங்கள் Dropbox நற்சான்றிதழ்கள் வேறு எங்காவது ஒரு மீறலில் தோன்றினால் தானியங்கி டார்க்-வெப் கண்காணிப்பு உங்களை எச்சரிக்கிறது" },
    ],
    cons: [
      { severity: "high", text: { en: "A 2012 breach exposed more than 68 million account emails and hashed passwords, only publicly disclosed in 2016 — traced to a Dropbox employee reusing a password stolen in the unrelated 2012 LinkedIn breach", ta: "2012 மீறல் 68 மில்லியனுக்கும் அதிகமான கணக்கு மின்னஞ்சல்கள், ஹாஷ் செய்யப்பட்ட பாஸ்வேர்டுகளை வெளிப்படுத்தியது, 2016-ல் மட்டுமே பொதுவில் வெளிப்படுத்தப்பட்டது — தொடர்பில்லாத 2012 LinkedIn மீறலில் திருடப்பட்ட பாஸ்வேர்டை மீண்டும் பயன்படுத்திய Dropbox ஊழியர் ஒருவரிடம் இது கண்டறியப்பட்டது" } },
      { severity: "medium", text: { en: "Dropbox does not offer end-to-end encryption by default, meaning Dropbox itself can technically access your file contents, unlike zero-knowledge alternatives such as Proton Drive or Filen", ta: "Dropbox இயல்பாக end-to-end encryption வழங்குவதில்லை, அதாவது Proton Drive அல்லது Filen போன்ற zero-knowledge மாற்றுகளைப் போலல்லாமல், Dropbox-ஏ தொழில்நுட்ப ரீதியாக உங்கள் ஃபைல் உள்ளடக்கத்தை அணுக முடியும்" } },
      { severity: "low", text: { en: "Dropbox shares data with named third parties, including OpenAI, to power AI search and assistant features — opt-out specifics vary by feature", ta: "AI தேடல் மற்றும் உதவியாளர் அம்சங்களை இயக்க OpenAI உட்பட பெயரிடப்பட்ட மூன்றாம் தரப்பினருடன் Dropbox தரவைப் பகிர்கிறது — ஆப்ட்-அவுட் விவரங்கள் அம்சத்தைப் பொறுத்து மாறுபடும்" } },
    ],
    verdict: {
      en: "Dropbox's account-security features are genuinely solid, but the underlying architecture means you're trusting Dropbox itself with your file contents, not just trusting them not to get hacked. For anything sensitive, a zero-knowledge alternative is a meaningfully different privacy posture, not just a marketing difference.",
      ta: "Dropbox-இன் கணக்கு-பாதுகாப்பு அம்சங்கள் உண்மையிலேயே உறுதியானவை, ஆனால் அடிப்படை கட்டமைப்பு என்னவென்றால், Dropbox ஹேக் செய்யப்படாது என்று மட்டும் நம்பவில்லை, உங்கள் ஃபைல் உள்ளடக்கத்தையே Dropbox-இடம் நம்புகிறீர்கள். முக்கியமான எதற்கும், ஒரு zero-knowledge மாற்று ஒரு மார்க்கெட்டிங் வேறுபாடு மட்டுமல்ல, அர்த்தமுள்ள வேறுபட்ட தனியுரிமை நிலைப்பாடு.",
    },
  },
  {
    id: "nothing",
    name: "Nothing",
    category: "os-ecosystem",
    privacyUrl: "https://intl.nothing.tech/pages/privacy-policy",
    termsUrl: "https://nothing.tech/pages/user-agreement",
    lastReviewed: "2026-07-08",
    summary: {
      en: "Nothing (the UK company behind Nothing Phone, founded by ex-OnePlus co-founder Carl Pei) collects contact details and device identifiers like IMEI and MAC address, similar to most Android phone makers. In December 2022, the company disclosed a vulnerability that exposed community members' email addresses.",
      ta: "Nothing (OnePlus-இன் முன்னாள் இணை-நிறுவனர் Carl Pei உருவாக்கிய, Nothing Phone-இன் பின்னணியில் உள்ள UK நிறுவனம்) IMEI, MAC முகவரி போன்ற தொடர்பு விவரங்களையும் சாதன அடையாளங்களையும் சேகரிக்கிறது, பெரும்பாலான Android மொபைல் தயாரிப்பாளர்களைப் போலவே. டிசம்பர் 2022-ல், சமூக உறுப்பினர்களின் மின்னஞ்சல் முகவரிகளை வெளிப்படுத்திய ஒரு பாதிப்பை நிறுவனம் வெளிப்படுத்தியது.",
    },
    eulaNote: {
      en: "Nothing publicly disclosed the December 2022 email-address vulnerability itself, rather than waiting to be caught by outside researchers — worth noting as a contrast to how some larger competitors have handled similar incidents.",
      ta: "வெளி ஆராய்ச்சியாளர்களால் பிடிபடும் வரை காத்திராமல், டிசம்பர் 2022 மின்னஞ்சல்-முகவரி பாதிப்பை Nothing தானே பொதுவில் வெளிப்படுத்தியது — சில பெரிய போட்டியாளர்கள் இதே போன்ற சம்பவங்களை எப்படி கையாண்டனர் என்பதற்கு மாறாக இது குறிப்பிடத்தக்கது.",
    },
    pros: [
      { en: "Disclosed the 2022 vulnerability proactively, stating no names, passwords, or payment data were affected", ta: "பெயர்கள், பாஸ்வேர்டுகள், அல்லது கட்டணத் தரவு பாதிக்கப்படவில்லை என்று கூறி, 2022 பாதிப்பை முன்கூட்டியே வெளிப்படுத்தியது" },
      { en: "Nothing OS ships close to stock Android with comparatively few bundled first-party apps, similar to OnePlus's positioning", ta: "OnePlus-இன் நிலைப்பாட்டைப் போலவே, குறைவான மொகுப்பாக்கப்பட்ட முதல்-தரப்பு ஆப்களுடன் Nothing OS stock Android-க்கு நெருக்கமாக வருகிறது" },
    ],
    cons: [
      { severity: "medium", text: { en: "Confirmed a vulnerability (Dec 2022) that exposed community members' email addresses — a real incident, even though contained", ta: "சமூக உறுப்பினர்களின் மின்னஞ்சல் முகவரிகளை வெளிப்படுத்திய ஒரு பாதிப்பை (டிசம்பர் 2022) உறுதிப்படுத்தியது — கட்டுப்படுத்தப்பட்டிருந்தாலும், ஒரு உண்மையான சம்பவம்" } },
      { severity: "low", text: { en: "As a smaller, newer company (founded 2020), Nothing's data practices have had far less independent security research scrutiny than Google, Apple, or Samsung — an absence of findings isn't the same as a clean record", ta: "ஒரு சிறிய, புதிய நிறுவனமாக (2020-ல் நிறுவப்பட்டது), Google, Apple, அல்லது Samsung-ஐ விட Nothing-இன் தரவு நடைமுறைகள் மிகக் குறைவான சுயாதீன பாதுகாப்பு ஆராய்ச்சி கவனத்தைப் பெற்றுள்ளன — கண்டுபிடிப்புகள் இல்லாதது ஒரு சுத்தமான பதிவைக் குறிக்காது" } },
    ],
    verdict: {
      en: "Nothing's public handling of its one confirmed incident was more transparent than most. But it's also a young company that hasn't been through the years of adversarial security research that older brands have — that's not a strike against it, just a reason to treat \"no major scandal found\" as provisional, not a guarantee.",
      ta: "Nothing தன் ஒரே உறுதிப்படுத்தப்பட்ட சம்பவத்தை பெரும்பாலோரை விட வெளிப்படையாக கையாண்டது. ஆனால் இது பழைய பிராண்டுகள் கடந்து வந்த பல ஆண்டுகால எதிர்மறை பாதுகாப்பு ஆராய்ச்சியைக் கடக்காத ஒரு இளம் நிறுவனமும் கூட — இது அதற்கு எதிரான ஒரு குறை அல்ல, \"பெரிய சர்ச்சை எதுவும் கிடைக்கவில்லை\" என்பதை உத்தரவாதமாக அல்ல, தற்காலிகமாகக் கருத வேண்டிய ஒரு காரணம் மட்டுமே.",
    },
  },
  {
    id: "motorola",
    name: "Motorola (Lenovo)",
    category: "os-ecosystem",
    privacyUrl: "https://motorola.com/device-privacy",
    termsUrl: "https://www.motorola.com/us/en/legal/terms-of-use",
    lastReviewed: "2026-07-08",
    summary: {
      en: "Motorola (owned by Lenovo since 2014) collects device serial/IMEI, IP address, and usage information, and — only with explicit consent — coarse location data accurate to roughly 5x5 km. Motorola and Lenovo share collected data with wireless carriers and their affiliates.",
      ta: "Motorola (2014 முதல் Lenovo-வுக்குச் சொந்தமானது) சாதன சீரியல்/IMEI, IP முகவரி, பயன்பாட்டுத் தகவலைச் சேகரிக்கிறது, மேலும் — வெளிப்படையான ஒப்புதலுடன் மட்டும் — சுமார் 5x5 கிமீ துல்லியமான தோராயமான இருப்பிடத் தரவை. Motorola மற்றும் Lenovo சேகரிக்கப்பட்ட தரவை மொபைல் நிறுவனங்கள் மற்றும் அவற்றின் துணை நிறுவனங்களுடன் பகிர்கின்றன.",
    },
    eulaNote: {
      en: "Motorola's policy specifically states location data is collected \"only when the user provides explicit consent\" and is deliberately coarsened to roughly 5x5 km rather than precise GPS — a more conservative default than many competitors disclose.",
      ta: "இருப்பிடத் தரவு \"பயனர் வெளிப்படையான ஒப்புதல் அளிக்கும்போது மட்டுமே\" சேகரிக்கப்படுகிறது என்றும், துல்லியமான GPS-க்குப் பதிலாக வேண்டுமென்றே சுமார் 5x5 கிமீ-க்கு தோராயமாக்கப்படுகிறது என்றும் Motorola-இன் கொள்கை குறிப்பாகக் கூறுகிறது — பல போட்டியாளர்கள் வெளிப்படுத்துவதை விட கண்டிப்பான இயல்பு.",
    },
    pros: [
      { en: "Location collection requires explicit opt-in and is deliberately coarsened rather than precise by default", ta: "இருப்பிடச் சேகரிப்புக்கு வெளிப்படையான ஆப்ட்-இன் தேவை, இயல்பாகவே துல்லியமானதற்குப் பதிலாக வேண்டுமென்றே தோராயமாக்கப்பட்டுள்ளது" },
      { en: "Near-stock Android on most Motorola models, with less bundled first-party software than heavily skinned competitors", ta: "பெரும்பாலான Motorola மாடல்களில் stock Android-க்கு நெருக்கமானது, கனமாக skin செய்யப்பட்ட போட்டியாளர்களை விட குறைவான மொகுப்பாக்கப்பட்ட மென்பொருள்" },
    ],
    cons: [
      { severity: "medium", text: { en: "Data is shared with wireless carriers and their affiliates/service providers, expanding who has access beyond Motorola/Lenovo itself", ta: "தரவு மொபைல் நிறுவனங்கள் மற்றும் அவற்றின் துணை நிறுவனங்கள்/சேவை வழங்குநர்களுடன் பகிரப்படுகிறது, Motorola/Lenovo-வுக்கு அப்பால் யாருக்கு அணுகல் உள்ளது என்பதை விரிவுபடுத்துகிறது" } },
      { severity: "low", text: { en: "As a Lenovo subsidiary, Motorola's data can flow into the broader Lenovo corporate ecosystem, whose privacy statement covers a much wider range of PC/hardware products, making it harder to see exactly what stays within just the phone business", ta: "Lenovo-இன் துணை நிறுவனமாக, Motorola-இன் தரவு பரந்த Lenovo கார்ப்பரேட் இயற்சூழலுக்குள் பாயலாம், அதன் தனியுரிமை அறிக்கை மிகவும் பரந்த அளவிலான PC/ஹார்ட்வேர் தயாரிப்புகளை உள்ளடக்கியது, மொபைல் வணிகத்திற்குள் மட்டும் என்ன இருக்கிறது என்பதைத் துல்லியமாகப் பார்ப்பதை கடினமாக்குகிறது" } },
    ],
    verdict: {
      en: "Motorola's coarse-by-default, consent-gated location approach is genuinely more conservative than the industry norm. The carrier-sharing clause is standard for the industry, not unique to Motorola — but \"standard\" doesn't mean \"no one else knows.\"",
      ta: "Motorola-இன் இயல்பாக-தோராயமான, ஒப்புதல்-கட்டுப்படுத்தப்பட்ட இருப்பிட அணுகுமுறை தொழில்துறை விதிமுறையை விட உண்மையிலேயே கண்டிப்பானது. மொபைல் நிறுவன-பகிர்வு விதி தொழில்துறைக்கு நிலையானது, Motorola-க்கு தனித்துவமானது அல்ல — ஆனால் \"நிலையானது\" என்பது \"வேறு யாருக்கும் தெரியாது\" என்று அர்த்தமல்ல.",
    },
  },
  {
    id: "realme",
    name: "Realme",
    category: "os-ecosystem",
    privacyUrl: "https://www.realme.com/in/legal/privacy-policy",
    termsUrl: "https://www.realme.com/in/legal/terms-sales",
    lastReviewed: "2026-07-08",
    summary: {
      en: "Realme — a fourth BBK Electronics-family brand alongside OPPO, Vivo, and OnePlus — runs its own Android skin (realme UI, built on ColorOS) and stores personal data across data centers in China, France, Singapore, and India.",
      ta: "Realme — OPPO, Vivo, OnePlus-உடன் நான்காவது BBK Electronics-குடும்ப பிராண்டு — தன் சொந்த Android skin-இல் (ColorOS-இல் கட்டமைக்கப்பட்ட realme UI) இயங்குகிறது, சீனா, பிரான்ஸ், சிங்கப்பூர், இந்தியாவில் உள்ள டேட்டா சென்டர்கள் முழுவதும் தனிப்பட்ட தரவை சேமிக்கிறது.",
    },
    eulaNote: {
      en: "Realme is the fourth BBK-family phone brand on this page (with OPPO, Vivo, and OnePlus) — all four ultimately answer to the same parent conglomerate, even though they're marketed as separate, competing brands.",
      ta: "இந்தப் பக்கத்தில் Realme நான்காவது BBK-குடும்ப மொபைல் பிராண்டு (OPPO, Vivo, OnePlus-உடன்) — நான்கும் தனித் தனி, போட்டியிடும் பிராண்டுகளாக மார்க்கெட் செய்யப்பட்டாலும், இறுதியில் அதே பெற்றோர் நிறுவனத்திற்குப் பொறுப்புக் கூறுகின்றன.",
    },
    pros: [
      { en: "Publishes an India-specific version of its privacy policy rather than only a generic global one", ta: "ஒரு பொதுவான உலகளாவிய கொள்கை மட்டுமல்லாமல், ஒரு இந்திய-குறிப்பிட்ட தனியுரிமைக் கொள்கைப் பதிப்பை வெளியிடுகிறது" },
      { en: "India remains one of Realme's explicit primary markets, with dedicated local support infrastructure", ta: "இந்தியா Realme-இன் வெளிப்படையான முதன்மை சந்தைகளில் ஒன்றாகவே உள்ளது, தனி உள்ளூர் ஆதரவு உள்கட்டமைப்புடன்" },
    ],
    cons: [
      { severity: "medium", text: { en: "Personal data is stored across data centers in four countries, including China — meaning Indian users' data can be processed outside India's borders", ta: "தனிப்பட்ட தரவு சீனா உட்பட நான்கு நாடுகளில் உள்ள டேட்டா சென்டர்கள் முழுவதும் சேமிக்கப்படுகிறது — அதாவது இந்திய பயனர்களின் தரவு இந்திய எல்லைக்கு வெளியே செயலாக்கப்படலாம்" } },
      { severity: "medium", text: { en: "As with Vivo and OPPO, Realme was swept into India's 2021 IT Ministry data-practice scrutiny and the broader tax-evasion investigation covering BBK-family brands", ta: "Vivo, OPPO-வைப் போலவே, 2021 இந்திய IT அமைச்சக தரவு-நடைமுறை ஆய்வு மற்றும் BBK-குடும்ப பிராண்டுகளை உள்ளடக்கிய பரந்த வரி-ஏய்ப்பு விசாரணையில் Realme-ம் சேர்க்கப்பட்டது" } },
      { severity: "low", text: { en: "Being the fourth BBK-family brand on this page means the same \"which brand do I actually trust more\" question applies here too", ta: "இந்தப் பக்கத்தில் நான்காவது BBK-குடும்ப பிராண்டாக இருப்பது, \"எந்த பிராண்டை உண்மையில் அதிகம் நம்பலாம்\" என்ற அதே கேள்வி இங்கும் பொருந்தும் என்று அர்த்தம்" } },
    ],
    verdict: {
      en: "If you already read the OnePlus/Vivo/OPPO entries above, you've essentially read Realme's too — same parent company, same regulatory scrutiny, same cross-border data storage pattern. Treat all four as one company wearing four faces, not four independent choices.",
      ta: "மேலே உள்ள OnePlus/Vivo/OPPO பதிவுகளை ஏற்கனவே படித்திருந்தால், Realme-இன் பதிவையும் அடிப்படையில் படித்துவிட்டீர்கள் — அதே பெற்றோர் நிறுவனம், அதே ஒழுங்குமுறை ஆய்வு, அதே எல்லை-தாண்டிய தரவு சேமிப்பு முறை. நான்கையும் நான்கு சுயாதீன தேர்வுகளாக அல்ல, நான்கு முகங்களை அணிந்த ஒரு நிறுவனமாகக் கருதுங்கள்.",
    },
  },
  {
    id: "transsion",
    name: "Transsion (Tecno / Infinix / itel)",
    category: "os-ecosystem",
    privacyUrl: "https://infinixmobiles.in/pages/privacy-policy",
    termsUrl: "https://wap.infinixmobility.com/termsuse",
    lastReviewed: "2026-07-08",
    summary: {
      en: "Transsion — the Chinese conglomerate behind Tecno, Infinix, and itel, the dominant phone brands across Africa and increasingly South Asia — ships every device with first-party telemetry frameworks called Athena and oneID, wired at the system level with full device privileges.",
      ta: "Transsion — ஆப்பிரிக்காவிலும் தென் ஆசியாவிலும் ஆதிக்கம் செலுத்தும் Tecno, Infinix, itel பிராண்டுகளின் பின்னணியில் உள்ள சீன நிறுவனத் தொகுப்பு — ஒவ்வொரு சாதனத்திலும் Athena, oneID என்ற முதல்-தரப்பு டெலிமெட்ரி அமைப்புகளுடன் வருகிறது, முழு சாதன அதிகாரங்களுடன் சிஸ்டம் மட்டத்தில் இணைக்கப்பட்டுள்ளது.",
    },
    eulaNote: {
      en: "Security researchers who decrypted this telemetry traffic (published July 2026) found it collects GPS location, cell-tower signal data, which app is in the foreground, per-app network usage, and which apps have opened the camera — reported through roughly 14 persistent, non-resettable device identifiers, regardless of any individual app's own privacy settings.",
      ta: "இந்த டெலிமெட்ரி ட்ராஃபிக்கை டிக்ரிப்ட் செய்த பாதுகாப்பு ஆராய்ச்சியாளர்கள் (ஜூலை 2026 வெளியிடப்பட்டது), இது GPS இருப்பிடம், செல்-டவர் சிக்னல் தரவு, எந்த ஆப் முன்னணியில் உள்ளது, ஆப் வாரியான நெட்வொர்க் பயன்பாடு, எந்த ஆப்கள் கேமராவைத் திறந்தன என்பதைச் சேகரிக்கிறது என்று கண்டறிந்தனர் — தனிப்பட்ட ஆப்பின் சொந்த தனியுரிமை அமைப்புகள் இருந்தாலும், சுமார் 14 நிலையான, மீட்டமைக்க முடியாத சாதன அடையாளங்கள் மூலம் தெரிவிக்கப்படுகிறது.",
    },
    pros: [
      { en: "Transsion phones are typically the most affordable smartphones available in their markets, extending phone access to people who couldn't otherwise afford one", ta: "Transsion மொபைல்கள் பொதுவாக அவற்றின் சந்தைகளில் கிடைக்கும் மிகவும் மலிவான ஸ்மார்ட்போன்கள், இல்லையெனில் ஒன்றை வாங்க முடியாதவர்களுக்கு மொபைல் அணுகலை விரிவுபடுத்துகின்றன" },
      { en: "Following past incidents, Transsion has previously issued security patches when malware/adware was found pre-installed on some models", ta: "கடந்த சம்பவங்களைத் தொடர்ந்து, சில மாடல்களில் மால்வேர்/ஆட்வேர் முன்பே நிறுவப்பட்டிருப்பது கண்டறியப்பட்டபோது Transsion முன்பு பாதுகாப்பு பேட்ச்களை வெளியிட்டுள்ளது" },
    ],
    cons: [
      { severity: "high", text: { en: "July 2026 security research decrypted Transsion's Athena/oneID telemetry system and found it monitors 60+ apps per device — including financial apps like M-Pesa — sending data to shalltry.com servers regardless of individual app consent settings", ta: "ஜூலை 2026 பாதுகாப்பு ஆராய்ச்சி Transsion-இன் Athena/oneID டெலிமெட்ரி அமைப்பை டிக்ரிப்ட் செய்தது, ஒரு சாதனத்தில் 60+ ஆப்களை — M-Pesa போன்ற நிதி ஆப்கள் உட்பட — கண்காணிக்கிறது என்று கண்டறிந்தது, தனிப்பட்ட ஆப் ஒப்புதல் அமைப்புகள் இருந்தாலும் shalltry.com சர்வர்களுக்கு தரவை அனுப்புகிறது" } },
      { severity: "high", text: { en: "A 2020 investigation by anti-fraud firm Upstream found pre-installed malware/adware on tens of thousands of Tecno phones sold across Ethiopia, Cameroon, Ghana, Egypt, and South Africa", ta: "எதியோப்பியா, கேமரூன், கானா, எகிப்து, தென்னாப்பிரிக்கா முழுவதும் விற்கப்பட்ட பத்தாயிரக்கணக்கான Tecno மொபைல்களில் முன்பே நிறுவப்பட்ட மால்வேர்/ஆட்வேரை மோசடி-எதிர்ப்பு நிறுவனமான Upstream-இன் 2020 விசாரணை கண்டறிந்தது" } },
      { severity: "medium", text: { en: "The system-level telemetry component is reportedly very difficult for an ordinary user to remove or disable", ta: "சிஸ்டம்-மட்ட டெலிமெட்ரி கூறு ஒரு சாதாரண பயனர் நீக்குவது அல்லது முடக்குவது மிகவும் கடினம் என்று தெரிவிக்கப்படுகிறது" } },
    ],
    verdict: {
      en: "This is the most serious set of findings on this entire page. Transsion devices dominate the market specifically in the price range and regions with the least regulatory protection and the fewest realistic alternatives — which is exactly why the scale here (roughly 1 in 2 phones sold in Africa) matters more than the technical details of any single framework.",
      ta: "இது இந்த முழுப் பக்கத்திலும் உள்ள மிகக் கடுமையான கண்டுபிடிப்புகளின் தொகுப்பு. மிகக் குறைந்த ஒழுங்குமுறை பாதுகாப்பும் மிகக் குறைந்த யதார்த்தமான மாற்றுகளும் உள்ள விலை வரம்பிலும் பகுதிகளிலும் குறிப்பாக Transsion சாதனங்கள் சந்தையில் ஆதிக்கம் செலுத்துகின்றன — இதனால்தான் இங்குள்ள அளவு (ஆப்பிரிக்காவில் விற்கப்படும் ஒவ்வொரு 2 மொபைல்களில் 1) எந்த ஒரு தனி அமைப்பின் தொழில்நுட்ப விவரங்களை விட முக்கியமானது.",
    },
  },
  {
    id: "lava",
    name: "Lava",
    category: "os-ecosystem",
    privacyUrl: "https://www.lavamobiles.com/privacy-policy",
    termsUrl: "https://www.lavamobiles.com/terms-and-conditions",
    lastReviewed: "2026-07-08",
    summary: {
      en: "Lava is one of the few major Indian-owned phone manufacturers, with its own manufacturing and R&D facilities in Noida built under the Make in India initiative — a structurally different position from every other phone brand on this page, all of which are headquartered outside India.",
      ta: "Lava சில முக்கிய இந்திய-உடைமையிலான மொபைல் தயாரிப்பாளர்களில் ஒன்று, Make in India முயற்சியின் கீழ் நொய்டாவில் தன் சொந்த உற்பத்தி மற்றும் R&D வசதிகளுடன் — இந்தப் பக்கத்தில் உள்ள மற்ற ஒவ்வொரு மொபைல் பிராண்டிலிருந்தும் கட்டமைப்பு ரீதியாக வேறுபட்ட நிலை, அவை அனைத்தும் இந்தியாவுக்கு வெளியே தலைமையகம் கொண்டவை.",
    },
    eulaNote: {
      en: "No major documented data-privacy breach or research finding turned up in this review — worth stating honestly rather than assuming a clean record, since Lava has also had far less independent security research attention than Samsung, Xiaomi, or the BBK-family brands.",
      ta: "இந்த மதிப்பாய்வில் எந்த பெரிய ஆவணப்படுத்தப்பட்ட தரவு-தனியுரிமை மீறலும் ஆராய்ச்சி கண்டுபிடிப்பும் கிடைக்கவில்லை — ஒரு சுத்தமான பதிவு என்று கருதுவதற்குப் பதிலாக நேர்மையாகக் கூறத் தகுந்தது, ஏனெனில் Samsung, Xiaomi, அல்லது BBK-குடும்ப பிராண்டுகளை விட Lava-வும் மிகக் குறைவான சுயாதீன பாதுகாப்பு ஆராய்ச்சி கவனத்தைப் பெற்றுள்ளது.",
    },
    pros: [
      { en: "Indian-owned and Indian-manufactured, which structurally means less of your data's journey depends on trusting a foreign government's data-access laws", ta: "இந்திய-உடைமை, இந்திய-உற்பத்தி, இது கட்டமைப்பு ரீதியாக உங்கள் தரவின் பயணம் ஒரு வெளிநாட்டு அரசாங்கத்தின் தரவு-அணுகல் சட்டங்களை நம்புவதைச் சார்ந்திருப்பது குறைவு என்று அர்த்தம்" },
      { en: "Has a dedicated privacy officer contact and a stated process for escalating complaints to India's Data Protection Board", ta: "ஒரு தனி தனியுரிமை அதிகாரி தொடர்பு மற்றும் இந்தியாவின் தரவு பாதுகாப்பு வாரியத்திற்கு புகார்களை அனுப்பும் ஒரு குறிப்பிட்ட செயல்முறை உள்ளது" },
    ],
    cons: [
      { severity: "low", text: { en: "A smaller company means less independent security research scrutiny — \"no major incident found\" reflects a smaller research surface, not a proven clean record", ta: "ஒரு சிறிய நிறுவனம் என்பது குறைவான சுயாதீன பாதுகாப்பு ஆராய்ச்சி ஆய்வைக் குறிக்கிறது — \"பெரிய சம்பவம் எதுவும் கிடைக்கவில்லை\" என்பது ஒரு சிறிய ஆராய்ச்சி பரப்பைப் பிரதிபலிக்கிறது, நிரூபிக்கப்பட்ட சுத்தமான பதிவை அல்ல" } },
      { severity: "low", text: { en: "Lava's software ecosystem is less mature and less transparently documented than larger competitors', making it harder to independently verify specific claims", ta: "Lava-இன் மென்பொருள் இயற்சூழல் பெரிய போட்டியாளர்களை விட குறைவான முதிர்ச்சியடைந்தது, குறைவான வெளிப்படையாக ஆவணப்படுத்தப்பட்டது, குறிப்பிட்ட உரிமைகோரல்களை சுயாதீனமாக சரிபார்ப்பதை கடினமாக்குகிறது" } },
    ],
    verdict: {
      en: "If where your phone's parent company is headquartered — and which country's courts and laws actually apply to it — matters to your specific threat model, Lava is structurally the most straightforward option on this page. That's a genuinely different value proposition from \"we found no evidence of wrongdoing\" for the bigger brands above.",
      ta: "உங்கள் மொபைலின் பெற்றோர் நிறுவனம் எங்கு தலைமையகம் கொண்டுள்ளது — எந்த நாட்டின் நீதிமன்றங்களும் சட்டங்களும் அதற்கு உண்மையில் பொருந்தும் — என்பது உங்கள் குறிப்பிட்ட அச்சுறுத்தல் மாடலுக்கு முக்கியமானால், இந்தப் பக்கத்தில் கட்டமைப்பு ரீதியாக மிகவும் நேரடியான விருப்பம் Lava-தான். மேலே உள்ள பெரிய பிராண்டுகளுக்கான \"தவறு எதுவும் கிடைக்கவில்லை\" என்பதிலிருந்து இது உண்மையிலேயே வேறுபட்ட மதிப்பு முன்மொழிவு.",
    },
  },
];

export function getPolicyReviewsByCategory(category: PolicyCategory): PolicyReview[] {
  return policyReviews.filter((p) => p.category === category);
}

/** Policies change; a review older than this is flagged so the honesty
 * claim on this page ("policies go stale") is backed by something visible,
 * not just stated. Computed at build time, same as the footer's copyright
 * year — refreshes on each redeploy. */
export const REVIEW_STALE_AFTER_DAYS = 182;

export function daysSinceReview(lastReviewed: string, now: Date = new Date()): number {
  const reviewed = new Date(lastReviewed);
  return Math.floor((now.getTime() - reviewed.getTime()) / (1000 * 60 * 60 * 24));
}

export function isReviewStale(lastReviewed: string, now: Date = new Date()): boolean {
  return daysSinceReview(lastReviewed, now) > REVIEW_STALE_AFTER_DAYS;
}
