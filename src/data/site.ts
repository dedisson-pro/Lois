// Shared data for the whole site: languages, URLs, contact details, menu labels.
// Every text exists in French and English side by side: { fr: '…', en: '…' }.

export type Lang = 'fr' | 'en';
export type T = { fr: string; en: string };
export type SvcKey = 'voix-off' | 'contenu' | 'traduction' | 'formation' | 'mc';
export type PageKey = 'home' | SvcKey;

export const LANGS: Lang[] = ['fr', 'en'];
export const SVC_KEYS: SvcKey[] = ['voix-off', 'contenu', 'traduction', 'formation', 'mc'];

/** Pick the text for a language. */
export const t = (x: T, lang: Lang) => x[lang];
/** Same text in both languages. */
export const same = (s: string): T => ({ fr: s, en: s });

export const SITE = {
  name: 'LOÏS',
  fullName: 'Kouakou Adeba Loïs',
  email: 'Loisgracekouakou@gmail.com',
  tiktok: 'https://www.tiktok.com/@miss_loiis',
  tiktokHandle: '@miss_loiis',
  facebook: 'https://www.facebook.com/profile.php?id=61555933148608',
  reel: 'https://www.facebook.com/reel/978168085053913',
  cv: '/cv-kouakou-adeba-lois.pdf',
  city: 'Abidjan',
  country: "Côte d'Ivoire",
};

/** Page URLs, French at the root, English under /en/. */
export const PATHS: Record<PageKey, Record<Lang, string>> = {
  home: { fr: '/', en: '/en/' },
  'voix-off': { fr: '/voix-off/', en: '/en/voice-over/' },
  contenu: { fr: '/creation-de-contenu/', en: '/en/content-creation/' },
  traduction: { fr: '/traduction/', en: '/en/translation/' },
  formation: { fr: '/anglais-et-art-oratoire/', en: '/en/english-and-public-speaking/' },
  mc: { fr: '/maitresse-de-ceremonie/', en: '/en/master-of-ceremonies/' },
};

/** Section anchors of the home page. */
export const ANCHORS = {
  services: { fr: 'services', en: 'services' },
  work: { fr: 'realisations', en: 'work' },
  about: { fr: 'a-propos', en: 'about' },
  contact: { fr: 'contact', en: 'contact' },
} satisfies Record<string, Record<Lang, string>>;
export type AnchorKey = keyof typeof ANCHORS;

/** Link to a section of the home page, e.g. home('fr', 'contact') = "/#contact". */
export const home = (lang: Lang, a?: AnchorKey) => PATHS.home[lang] + (a ? '#' + ANCHORS[a][lang] : '');

/** Link to the contact form; from a service page the form opens with that service selected. */
export const contactHref = (lang: Lang, svc?: SvcKey) =>
  PATHS.home[lang] + (svc ? '?service=' + svc : '') + '#' + ANCHORS.contact[lang];

export const SERVICE_NAMES: Record<SvcKey, T> = {
  'voix-off': { fr: 'Voix-off', en: 'Voice-over' },
  contenu: { fr: 'Création de contenu', en: 'Content creation' },
  traduction: { fr: 'Traduction', en: 'Translation' },
  formation: { fr: 'Anglais & art oratoire', en: 'English & speaking' },
  mc: { fr: 'Maîtresse de cérémonie', en: 'Master of ceremonies' },
};

export const UI = {
  home: { fr: 'Accueil', en: 'Home' },
  services: same('Services'),
  servicesMenu: same('Services ▾'),
  work: { fr: 'Réalisations', en: 'Work' },
  about: { fr: 'À propos', en: 'About' },
  contact: same('Contact'),
  book: { fr: 'Réserver', en: 'Book' },
  bookLois: { fr: 'Réserver Loïs', en: 'Book Loïs' },
  langGroup: { fr: 'Langue', en: 'Language' },
  menu: same('Menu'),
  skip: { fr: 'Aller au contenu', en: 'Skip to content' },
  logoLabel: { fr: 'LOÏS, accueil', en: 'LOÏS, home' },
  footerLogoLabel: { fr: "LOÏS, retour à l'accueil", en: 'LOÏS, back to home' },
  toTop: { fr: 'Retour en haut ↑', en: 'Back to top ↑' },
  footerWrite: { fr: 'Écrire à Loïs', en: 'Get in touch' },
  footerBilingual: { fr: 'Site bilingue · français et anglais', en: 'Bilingual site · French and English' },
  nextService: { fr: 'Service suivant', en: 'Next service' },
  examples: { fr: 'Exemples', en: 'Examples' },
  offersEyebrow: { fr: 'Prestations', en: 'Services' },
  process: { fr: 'Déroulé', en: 'Process' },
  howIt: { fr: 'Comment ça', en: 'How it' },
  works: { fr: 'se passe.', en: 'works.' },
  watch: { fr: 'Voir', en: 'Watch' },
  playWatch: { fr: '▶ Voir', en: '▶ Watch' },
  listen: { fr: 'Écouter', en: 'Listen' },
  explore: { fr: 'Découvrir', en: 'Explore' },
  play: { fr: 'Lecture', en: 'Play' },
};

/** Titles shown on the page-transition curtain, keyed by URL (path + optional #anchor). */
export function curtainTitles(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const lang of LANGS) {
    out[PATHS.home[lang]] = t(UI.home, lang);
    out[home(lang, 'services')] = t(UI.services, lang);
    out[home(lang, 'work')] = t(UI.work, lang);
    out[home(lang, 'about')] = t(UI.about, lang);
    out[home(lang, 'contact')] = t(UI.contact, lang);
    for (const k of SVC_KEYS) out[PATHS[k][lang]] = t(SERVICE_NAMES[k], lang);
  }
  return out;
}
