import type { Localized } from "./escape-levels";
import type { ChangelogEntry } from "@/lib/guides";

export const myPhone = {
  device: "Google Pixel",
  os: "GrapheneOS",
  note: {
    en: "De-Googled from day one. Google Play services run sandboxed, per-app, only for the two apps that genuinely need them (banking + one delivery app) — never with system-level access.",
    ta: "முதல் நாளிலிருந்தே டி-கூகுளாக்கப்பட்டது. Google Play சேவைகள் sandbox-இல், ஆப் வாரியாக, உண்மையில் தேவைப்படும் இரண்டு ஆப்களுக்கு மட்டும் (வங்கி + ஒரு டெலிவரி ஆப்) இயங்குகின்றன — சிஸ்டம்-மட்ட அணுகல் இல்லாமல்.",
  } satisfies Localized,
};

export type SetupApp = { name: string; role: Localized };

export const myApps: SetupApp[] = [
  { name: "Firefox", role: { en: "Daily browsing", ta: "அன்றாட உலாவல்" } },
  { name: "DuckDuckGo", role: { en: "Default search", ta: "இயல்பான தேடல்" } },
  { name: "Proton Mail", role: { en: "Primary email, with aliases for every signup", ta: "முதன்மை மின்னஞ்சல், ஒவ்வொரு பதிவுக்கும் alias-உடன்" } },
  { name: "Signal", role: { en: "Default messaging; WhatsApp kept only for contacts who haven't moved yet", ta: "இயல்பான மெசேஜிங்; இன்னும் மாறாத தொடர்புகளுக்கு மட்டும் WhatsApp" } },
  { name: "Proton Pass", role: { en: "Passwords, synced across devices", ta: "பாஸ்வேர்டுகள், சாதனங்கள் முழுவதும் சிங்க் செய்யப்படுகிறது" } },
  { name: "Proton Authenticator", role: { en: "2FA codes", ta: "2FA குறியீடுகள்" } },
  { name: "Proton VPN", role: { en: "Public Wi-Fi and mobile data", ta: "பொது Wi-Fi மற்றும் மொபைல் டேட்டா" } },
];

export type HomelabService = { name: string; role: Localized };

export const homelabServices: HomelabService[] = [
  { name: "Nextcloud", role: { en: "Self-hosted files and calendar, on a home server", ta: "வீட்டு சர்வரில் சொந்தமாக நடத்தப்படும் ஃபைல்கள் மற்றும் காலெண்டர்" } },
  { name: "Immich", role: { en: "Primary photo backup — self-hosted, no cloud provider involved", ta: "முதன்மை புகைப்பட பேக்அப் — சொந்தமாக நடத்தப்படுவது, எந்த க்ளவுட் வழங்குநரும் இல்லாமல்" } },
  { name: "Pi-hole", role: { en: "Network-wide ad and tracker blocking for every device at home", ta: "வீட்டில் உள்ள ஒவ்வொரு சாதனத்திற்கும் நெட்வொர்க் அளவிலான விளம்பர மற்றும் டிராக்கர் தடுப்பு" } },
];

export const mySetupChangelog: ChangelogEntry[] = [
  { date: "2026-07-14", note: "Switched from Bitwarden to Proton Pass + Proton Authenticator, consolidating passwords and 2FA into the Proton ecosystem already in use for email and VPN." },
  { date: "2026-07-14", note: "Dropped Ente Photos from daily apps; Immich is now the primary photo backup, not just a second one." },
  { date: "2026-07-06", note: "Initial publish of this page." },
];
