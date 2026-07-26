import type { ToolCategory } from "./tools";

export type Localized = { en: string; ta: string };

export type ChecklistTask = {
  id: string;
  text: Localized;
  /** True only for tasks this site's own honesty copy explicitly frames as
   * needing repeating (not a one-time fix) — drives the "worth rechecking"
   * staleness badge on /escape/[levelId]. Don't set this from a hunch; the
   * badge should never claim more recurrence than the content itself says. */
  recurring?: boolean;
};

export type EscapeLevel = {
  id: "level-1" | "level-2" | "level-3" | "level-4";
  number: 1 | 2 | 3 | 4;
  accent: "success" | "brand" | "amber" | "destructive";
  name: Localized;
  shortDesc: Localized;
  intro: Localized;
  whyMatters: Localized;
  checklist: ChecklistTask[];
  honesty: { en: string[]; ta: string[] };
  guideSlugs: string[];
  toolCategories: ToolCategory[];
};

export const escapeLevels: EscapeLevel[] = [
  {
    id: "level-1",
    number: 1,
    accent: "success",
    name: { en: "Stop the bleeding", ta: "இரத்தப்போக்கை நிறுத்துங்கள்" },
    shortDesc: {
      en: "Browser, search, permissions, 2FA + password manager",
      ta: "பிரௌசர், தேடல், அனுமதிகள், 2FA + பாஸ்வேர்டு மேலாளர்",
    },
    intro: {
      en: "Level 1 is triage, not transformation. These are the five leaks that cost you the least effort to close and the most exposure if you leave them open — a reused password, a browser that fingerprints you on every page, an app that's had your location for two years for no reason.",
      ta: "நிலை 1 என்பது முழுமையான மாற்றம் அல்ல, உடனடி முதலுதவி. மிகக் குறைந்த முயற்சியில் மூடக்கூடிய, ஆனால் திறந்தே வைத்திருந்தால் அதிக அம்பலத்தை ஏற்படுத்தும் ஐந்து கசிவுகள் இவை — மீண்டும் பயன்படுத்தும் பாஸ்வேர்டு, ஒவ்வொரு பக்கத்திலும் உங்களை அடையாளம் காணும் பிரௌசர், காரணமே இல்லாமல் இரண்டு ஆண்டுகளாக உங்கள் இருப்பிடத்தை வைத்திருக்கும் ஆப்.",
    },
    whyMatters: {
      en: "Most account takeovers don't start with a genius hacker — they start with a password you used on three other sites, one of which got breached two years ago. Most of the tracking that builds a profile of you doesn't need to break in anywhere; your default browser and search engine hand it over for free, every single search. None of this requires you to be a target. It just requires you to be reachable, and you already are.",
      ta: "பெரும்பாலான கணக்கு கடத்தல்கள் ஒரு புத்திசாலி ஹேக்கரிடமிருந்து தொடங்குவதில்லை — நீங்கள் வேறு மூன்று தளங்களில் பயன்படுத்திய ஒரு பாஸ்வேர்டிலிருந்து தொடங்குகிறது, அவற்றில் ஒன்று இரண்டு ஆண்டுகளுக்கு முன்பு ஹேக் செய்யப்பட்டிருக்கலாம். உங்களைப் பற்றிய சுயவிவரத்தை உருவாக்கும் கண்காணிப்பில் பெரும்பாலானவை எங்கும் உடைந்து நுழைய வேண்டியதில்லை — உங்கள் இயல்பான பிரௌசரும் தேடல் இயந்திரமும் ஒவ்வொரு தேடலிலும் அதை இலவசமாகக் கொடுக்கின்றன. இதற்கு நீங்கள் ஒரு இலக்காக இருக்க வேண்டியதில்லை. அடையக்கூடியவராக இருந்தால் போதும், நீங்கள் ஏற்கனவே அப்படித்தான் இருக்கிறீர்கள்.",
    },
    checklist: [
      { id: "browser", text: { en: "Install a privacy-respecting browser (Brave or Firefox) and make it your default", ta: "தனியுரிமையை மதிக்கும் பிரௌசரை (Brave அல்லது Firefox) நிறுவி, அதை உங்கள் இயல்பானதாக அமைக்கவும்" } },
      { id: "ublock", text: { en: "Add uBlock Origin so trackers don't load in the first place", ta: "டிராக்கர்கள் ஏற்றப்படாமல் இருக்க uBlock Origin-ஐச் சேர்க்கவும்" } },
      { id: "search", text: { en: "Switch your default search engine away from Google (DuckDuckGo or Startpage)", ta: "உங்கள் இயல்பான தேடல் இயந்திரத்தை Google-இலிருந்து மாற்றவும் (DuckDuckGo அல்லது Startpage)" } },
      { id: "password-manager", text: { en: "Set up a password manager and stop reusing passwords", ta: "பாஸ்வேர்டு மேலாளரை அமைத்து, பாஸ்வேர்டுகளை மீண்டும் பயன்படுத்துவதை நிறுத்தவும்" } },
      { id: "2fa", text: { en: "Turn on 2FA on your email, banking, and social accounts", ta: "உங்கள் மின்னஞ்சல், வங்கி, மற்றும் சமூக ஊடக கணக்குகளில் 2FA-ஐ இயக்கவும்" } },
      { id: "permissions-audit", text: { en: "Do one permissions audit pass on your phone — revoke mic, camera, and location access apps don't need", ta: "உங்கள் மொபைலில் ஒரு அனுமதிகள் தணிக்கை செய்யவும் — தேவையற்ற மைக், கேமரா, இருப்பிட அனுமதிகளை நீக்கவும்" } },
    ],
    honesty: {
      en: [
        "This level does not make you anonymous — your telecom, UPI app, and government ID systems still know exactly who you are.",
        "It does not stop a determined, targeted attacker — it closes the easy, lazy, automated leaks almost everyone leaves open.",
        "A password manager and 2FA don't help if you approve a phishing prompt without reading it. The tool isn't the whole defense — attention still matters.",
      ],
      ta: [
        "இந்த நிலை உங்களை அநாமதேயமாக்குவதில்லை — உங்கள் டெலிகாம், UPI ஆப், மற்றும் அரசு அடையாள அமைப்புகளுக்கு நீங்கள் யார் என்பது இன்னும் தெளிவாகத் தெரியும்.",
        "குறிவைக்கப்பட்ட, உறுதியான தாக்குதலாளியை இது நிறுத்தாது — பெரும்பாலோர் திறந்தே வைத்திருக்கும் எளிய, தானியங்கி கசிவுகளை மட்டும் இது மூடுகிறது.",
        "பாஸ்வேர்டு மேலாளரும் 2FA-வும் நீங்கள் படிக்காமல் ஒரு ஃபிஷிங் கோரிக்கையை அனுமதித்தால் உதவாது. கருவி மட்டும் முழு பாதுகாப்பு அல்ல — கவனம் இன்னும் முக்கியம்.",
      ],
    },
    guideSlugs: [
      "switch-browser-ublock",
      "ditch-google-search",
      "password-manager-2fa-30-minutes",
      "app-permissions-audit-android",
    ],
    toolCategories: ["browser", "search", "password-manager", "2fa"],
  },
  {
    id: "level-2",
    number: 2,
    accent: "brand",
    name: { en: "Take your data back", ta: "உங்கள் தரவை மீண்டும் பெறுங்கள்" },
    shortDesc: {
      en: "Email, messaging, photos, cloud drive",
      ta: "மின்னஞ்சல், மெசேஜிங், புகைப்படங்கள், க்ளவுட் டிரைவ்",
    },
    intro: {
      en: "Level 2 is about the accounts that hold your actual life — the inbox everything password-resets to, the chat app your family lives in, the photo library that already knows every face you've ever photographed. This level takes longer than Level 1 and it's more disruptive. That's honest, not a sales pitch.",
      ta: "நிலை 2 என்பது உங்கள் உண்மையான வாழ்க்கையை வைத்திருக்கும் கணக்குகளைப் பற்றியது — எல்லா பாஸ்வேர்டு மீட்டமைப்புகளும் செல்லும் இன்பாக்ஸ், உங்கள் குடும்பம் வாழும் சாட் ஆப், நீங்கள் புகைப்படம் எடுத்த ஒவ்வொரு முகத்தையும் ஏற்கனவே அறியும் புகைப்பட நூலகம். இந்த நிலை நிலை 1-ஐ விட நேரம் எடுக்கும், இன்னும் அதிக இடையூறு தரும். இது ஒரு விற்பனை பேச்சு அல்ல, நேர்மையான எச்சரிக்கை.",
    },
    whyMatters: {
      en: "Gmail doesn't just deliver mail — it reads it to build an advertising profile, and it's been doing that for as long as you've had the account. WhatsApp's messages are end-to-end encrypted, but Meta still sees who you talk to, when, and how often, which is often enough to draw the picture. Google Photos doesn't just store your pictures — it runs face recognition on them by default. None of these companies are uniquely evil; this is just the business model. Moving your data out doesn't erase what they already have, but it stops the meter from running.",
      ta: "Gmail வெறும் மெயிலை மட்டும் அனுப்புவதில்லை — விளம்பர சுயவிவரத்தை உருவாக்க அதைப் படிக்கிறது, உங்களுக்கு அந்தக் கணக்கு இருந்த நாள் முதலே இது நடக்கிறது. WhatsApp செய்திகள் end-to-end encrypted என்றாலும், நீங்கள் யாருடன், எப்போது, எத்தனை முறை பேசுகிறீர்கள் என்பதை Meta இன்னும் பார்க்கிறது — படத்தை வரைய அதே போதும். Google Photos உங்கள் புகைப்படங்களை சேமிப்பது மட்டும் இல்லை — இயல்பாகவே அவற்றில் முக அடையாளத்தை இயக்குகிறது. இந்த நிறுவனங்கள் எதுவும் தனித்துவமாக கெட்டவை அல்ல; இது வெறும் வணிக மாதிரி. உங்கள் தரவை வெளியே நகர்த்துவது ஏற்கனவே அவர்களிடம் இருப்பதை அழிக்காது, ஆனால் மீட்டரை நிறுத்தும்.",
    },
    checklist: [
      { id: "proton", text: { en: "Move your primary email to Proton Mail (or similar) and use aliases for new signups", ta: "உங்கள் முதன்மை மின்னஞ்சலை Proton Mail (அல்லது இதுபோன்றது) க்கு மாற்றி, புதிய பதிவுகளுக்கு alias-களைப் பயன்படுத்தவும்" } },
      { id: "signal", text: { en: "Move sensitive 1:1 and group chats to Signal — keep WhatsApp for contacts you genuinely can't move yet", ta: "முக்கியமான தனிப்பட்ட மற்றும் குழு உரையாடல்களை Signal-க்கு நகர்த்தவும் — இன்னும் மாற்ற முடியாத தொடர்புகளுக்கு WhatsApp-ஐ வைத்திருக்கவும்" } },
      { id: "photos", text: { en: "Turn off Google Photos face grouping and auto-upload, or move to an end-to-end encrypted alternative", ta: "Google Photos முக குழுவாக்கல் மற்றும் தானியங்கி பதிவேற்றத்தை நிறுத்தவும், அல்லது end-to-end encrypted மாற்றுக்கு செல்லவும்" } },
      { id: "cloud", text: { en: "Pick one end-to-end encrypted drive for anything sensitive — contracts, IDs, medical records", ta: "ஒப்பந்தங்கள், அடையாள ஆவணங்கள், மருத்துவ பதிவுகள் போன்ற முக்கியமானவற்றுக்கு ஒரு end-to-end encrypted டிரைவைத் தேர்ந்தெடுக்கவும்" } },
      { id: "aliasing-habit", text: { en: "Make email aliasing your default habit for every new signup going forward", ta: "இனிமேல் ஒவ்வொரு புதிய பதிவுக்கும் மின்னஞ்சல் alias பயன்படுத்துவதை உங்கள் இயல்பான பழக்கமாக்கிக் கொள்ளுங்கள்" } },
    ],
    honesty: {
      en: [
        "This level does not get your existing WhatsApp contacts to switch with you. That's a social problem — everyone else's phone — not a technical one this checklist can solve alone.",
        "It does not retroactively delete what Google, Meta, or anyone else already has on you. It stops feeding the pile; it doesn't shrink it.",
        "Signal protects the content of your messages, not the fact that you and someone else are talking at all if your threat model includes metadata analysis at scale.",
      ],
      ta: [
        "உங்கள் தற்போதைய WhatsApp தொடர்புகளை உங்களுடன் மாற இந்த நிலை வைக்காது. இது ஒரு சமூகச் சிக்கல் — மற்றவர்களின் மொபைல் — இந்த செக்லிஸ்ட் தனியாகத் தீர்க்கக்கூடிய தொழில்நுட்பச் சிக்கல் அல்ல.",
        "Google, Meta அல்லது வேறு யாரிடமும் ஏற்கனவே இருக்கும் உங்கள் தரவை இது பின்தேதியிட்டு நீக்காது. குவியலுக்கு இனி சேர்ப்பதை மட்டும் நிறுத்துகிறது; உள்ளதைக் குறைக்காது.",
        "உங்கள் அச்சுறுத்தல் மாடலில் பெருமளவு மெட்டாடேட்டா பகுப்பாய்வு இருந்தால், Signal உங்கள் செய்திகளின் உள்ளடக்கத்தை மட்டும் பாதுகாக்கும் — நீங்களும் இன்னொருவரும் பேசுகிறீர்கள் என்ற உண்மையை அல்ல.",
      ],
    },
    guideSlugs: [
      "gmail-to-proton-aliases",
      "signal-for-sensitive-chats-whatsapp-reality",
    ],
    toolCategories: ["email", "messaging", "photos", "cloud"],
  },
  {
    id: "level-3",
    number: 3,
    accent: "amber",
    name: { en: "Disappear from tracking", ta: "கண்காணிப்பிலிருந்து மறையுங்கள்" },
    shortDesc: {
      en: "VPN with honest limits, GrapheneOS/de-Googled Android, data broker opt-outs",
      ta: "VPN, டி-கூகுளாக்கப்பட்ட ஆண்ட்ராய்டு, டேட்டா ப்ரோக்கர் ஆப்ட்-அவுட்கள்",
    },
    intro: {
      en: "Level 3 moves from account hygiene to reducing how much you're tracked by default, at the network and operating-system level. It costs more time and, for the phone step, real money and inconvenience. Read the honesty box before you start — this level is easy to oversell.",
      ta: "நிலை 3 கணக்கு பராமரிப்பிலிருந்து, நெட்வொர்க் மற்றும் ஆபரேட்டிங் சிஸ்டம் மட்டத்தில் நீங்கள் இயல்பாகக் கண்காணிக்கப்படுவதைக் குறைப்பதற்கு நகர்கிறது. இது அதிக நேரமும், மொபைல் படிக்கு உண்மையான பணமும், சிரமமும் தேவைப்படும். தொடங்குவதற்கு முன் நேர்மைப் பெட்டியைப் படியுங்கள் — இந்த நிலையை அளவுக்கு மேல் விற்பது எளிது.",
    },
    whyMatters: {
      en: "Public Wi-Fi and your mobile carrier can see which domains you connect to, even if not the content. Android, out of the box, is built by a company whose business model is knowing things about you — every app you install adds to that. Data brokers and apps like Truecaller build a profile of your phone number and identity that you never opted into and can partially remove. None of this is dramatic; it's ambient, and it accumulates.",
      ta: "பொது Wi-Fi மற்றும் உங்கள் மொபைல் நிறுவனம் நீங்கள் இணைக்கும் டொமைன்களை பார்க்க முடியும், உள்ளடக்கத்தை இல்லாவிட்டாலும். Android, இயல்பாகவே, உங்களைப் பற்றி அறிவதே வணிக மாதிரியாக இருக்கும் ஒரு நிறுவனத்தால் கட்டப்பட்டது — நீங்கள் நிறுவும் ஒவ்வொரு ஆப்பும் அதைச் சேர்க்கிறது. Truecaller போன்ற டேட்டா ப்ரோக்கர்களும் ஆப்களும் நீங்கள் ஒப்புக்கொள்ளாத ஒரு சுயவிவரத்தை உருவாக்குகின்றன, அதை ஓரளவு அகற்றலாம். இதில் எதுவும் நாடகீயமானது அல்ல; இது சுற்றுச்சூழலில் இருக்கும், படிப்படியாக குவிகிறது.",
    },
    checklist: [
      { id: "vpn", text: { en: "Choose one audited, no-logs VPN and use it on public and mobile networks", ta: "ஒரு ஆடிட் செய்யப்பட்ட, no-logs VPN-ஐத் தேர்ந்தெடுத்து, பொது மற்றும் மொபைல் நெட்வொர்க்குகளில் பயன்படுத்தவும்" } },
      { id: "vpn-limits", text: { en: "Read and actually understand what your VPN does not protect against before trusting it blindly", ta: "உங்கள் VPN எதை பாதுகாக்காது என்பதை கண்மூடித்தனமாக நம்புவதற்கு முன் படித்து புரிந்துகொள்ளவும்" } },
      { id: "grapheneos", text: { en: "Consider GrapheneOS on a supported Pixel if you're ready for a de-Googled phone", ta: "டி-கூகுளாக்கப்பட்ட மொபைலுக்குத் தயாராக இருந்தால், ஒரு ஆதரிக்கப்படும் Pixel-இல் GrapheneOS-ஐக் கருதிப்பாருங்கள்" } },
      { id: "broker-opt-out", text: { en: "Run one data broker and Truecaller listing removal pass", ta: "ஒரு டேட்டா ப்ரோக்கர் மற்றும் Truecaller பட்டியல் அகற்றும் பாஸை இயக்கவும்" }, recurring: true },
      { id: "ad-id", text: { en: "Turn off your phone's ad ID / personalized advertising at the OS level", ta: "உங்கள் மொபைலின் விளம்பர ஐடி / தனிப்பயனாக்கப்பட்ட விளம்பரத்தை OS மட்டத்தில் அணைக்கவும்" } },
    ],
    honesty: {
      en: [
        "A VPN does not make you anonymous. It moves who has to trust you from your ISP to the VPN provider — pick that provider as carefully as you'd pick a bank.",
        "GrapheneOS does not stop you from being tracked if you still log into Google or Meta apps on it. The OS is de-Googled; your habits still aren't, unless you change them too.",
        "Data broker opt-outs are not permanent or complete — brokers re-acquire data and new ones appear. Treat this as a recurring pass, not a one-time fix.",
      ],
      ta: [
        "VPN உங்களை அநாமதேயமாக்குவதில்லை. உங்கள் ISP-யிடமிருந்து VPN வழங்குநருக்கு நம்பிக்கையை நகர்த்துகிறது — ஒரு வங்கியைத் தேர்ந்தெடுப்பதைப் போல கவனமாக இந்த வழங்குநரைத் தேர்ந்தெடுங்கள்.",
        "நீங்கள் இன்னும் Google அல்லது Meta ஆப்களில் லாகின் செய்தால், GrapheneOS நீங்கள் கண்காணிக்கப்படுவதை நிறுத்தாது. OS டி-கூகுளாக்கப்பட்டது; உங்கள் பழக்கங்களை நீங்களும் மாற்றாவிட்டால் அவை இன்னும் அப்படியே இருக்கும்.",
        "டேட்டா ப்ரோக்கர் ஆப்ட்-அவுட்கள் நிரந்தரமானவை அல்ல, முழுமையானவை அல்ல — ப்ரோக்கர்கள் மீண்டும் தரவைப் பெறுகின்றன, புதியவை தோன்றுகின்றன. இதை ஒரு முறை செய்யும் தீர்வாக அல்ல, மீண்டும் மீண்டும் செய்யும் பணியாகக் கருதுங்கள்.",
      ],
    },
    guideSlugs: [],
    toolCategories: ["vpn", "phone-os"],
  },
  {
    id: "level-4",
    number: 4,
    accent: "destructive",
    name: { en: "True anonymity", ta: "முழு அநாமதேயம்" },
    shortDesc: {
      en: "Tor, compartmentalization — most people don't need this",
      ta: "Tor, பிரிவினை — பெரும்பாலோருக்கு இது தேவையில்லை",
    },
    intro: {
      en: "Most people don't need this level. If you got here because you're curious, that's fine — read on. If you got here because you're a journalist, activist, abuse survivor, or whistleblower with a real, specific threat, please also talk to people who specialize in exactly your situation. This page is a map, not a substitute for expert help.",
      ta: "பெரும்பாலோருக்கு இந்த நிலை தேவையில்லை. ஆர்வத்தினால் இங்கு வந்திருந்தால், அது நல்லது — தொடர்ந்து படியுங்கள். ஒரு பத்திரிகையாளர், செயற்பாட்டாளர், துன்புறுத்தலில் இருந்து தப்பியவர், அல்லது ஒரு உண்மையான, குறிப்பிட்ட அச்சுறுத்தலை எதிர்கொள்ளும் தகவல் வெளிப்படுத்துபவராக இருந்தால், உங்கள் சூழலில் நிபுணத்துவம் பெற்றவர்களிடமும் பேசுங்கள். இந்தப் பக்கம் ஒரு வழிபடம், நிபுணர் உதவிக்கு மாற்றல்ல.",
    },
    whyMatters: {
      en: "Everything below Level 4 assumes you can be identified and are just reducing how much is known about you. True anonymity assumes the opposite — that being identified at all is the danger. That's a fundamentally different, much harder problem, and it changes your daily habits, not just your settings.",
      ta: "நிலை 4-க்கு கீழே உள்ள எல்லாமே நீங்கள் அடையாளம் காணப்படலாம் என்று கருதி, உங்களைப் பற்றி அறியப்படுவதைக் குறைப்பதை மட்டும் நோக்கமாகக் கொண்டவை. முழு அநாமதேயம் அதற்கு நேர்மாறாகக் கருதுகிறது — அடையாளம் காணப்படுவதே ஆபத்து. இது அடிப்படையில் வேறுபட்ட, மிகவும் கடினமான சிக்கல், இது உங்கள் செட்டிங்கை மட்டும் அல்ல, தினசரி பழக்கங்களையும் மாற்றுகிறது.",
    },
    checklist: [
      { id: "threat-model", text: { en: "Write down exactly who you're hiding from and why, before changing anything technical", ta: "தொழில்நுட்ப மாற்றங்களைச் செய்வதற்கு முன், யாரிடமிருந்து, ஏன் மறைக்கிறீர்கள் என்பதை துல்லியமாக எழுதிக்கொள்ளுங்கள்" } },
      { id: "tor", text: { en: "Use Tor Browser for anything that must not be linkable to your identity", ta: "உங்கள் அடையாளத்துடன் இணைக்கப்படக்கூடாத எதற்கும் Tor Browser-ஐப் பயன்படுத்தவும்" } },
      { id: "compartmentalize", text: { en: "Fully separate identities — different devices, different payment methods, never cross-contaminate", ta: "அடையாளங்களை முழுமையாகப் பிரிக்கவும் — வேறு சாதனங்கள், வேறு பணம் செலுத்தும் முறைகள், ஒன்றுடன் ஒன்று கலக்காமல்" } },
      { id: "expert-help", text: { en: "Talk to an organization that specializes in your exact situation before relying on DIY anonymity for real safety", ta: "உங்கள் உண்மையான பாதுகாப்புக்கு DIY அநாமதேயத்தை நம்புவதற்கு முன், உங்கள் சூழலில் நிபுணத்துவம் பெற்ற ஒரு அமைப்பிடம் பேசுங்கள்" } },
    ],
    honesty: {
      en: [
        "Tor does not protect you if you log into a personal account through it — that link alone can identify you.",
        "Compartmentalization does not survive a single mistake. One reused device, one slip of habit, breaks the separation permanently. That's the nature of the tradeoff, not a flaw in the advice.",
        "If your physical safety depends on getting this right, get trained, specific expert help. This page is deliberately not enough on its own.",
      ],
      ta: [
        "ஒரு தனிப்பட்ட கணக்கில் Tor மூலம் லாகின் செய்தால், அந்த இணைப்பே உங்களை அடையாளம் காட்டிவிடும்.",
        "பிரிவினை ஒரு தவறையும் தாங்காது. ஒரு மீண்டும் பயன்படுத்தப்பட்ட சாதனம், ஒரு பழக்கச் சறுக்கல் — பிரிவினையை நிரந்தரமாக உடைத்துவிடும். இது ஆலோசனையில் உள்ள குறை அல்ல, இந்த தேர்வின் இயல்பே.",
        "இதை சரியாகச் செய்வதில் உங்கள் உடல் பாதுகாப்பு தங்கியிருந்தால், பயிற்சி பெற்ற, குறிப்பிட்ட நிபுணர் உதவியைப் பெறுங்கள். இந்தப் பக்கம் தானாகவே போதுமானதாக இருக்காது என்பது வேண்டுமென்றே சொல்லப்படுகிறது.",
      ],
    },
    guideSlugs: [],
    toolCategories: [],
  },
];

export function getEscapeLevel(id: string) {
  return escapeLevels.find((l) => l.id === id);
}

export function getEscapeLevelByNumber(n: number) {
  return escapeLevels.find((l) => l.number === n);
}
