// Home page texts (French and English side by side).
import type { SvcKey, T } from './site';
import { same } from './site';

export const HOME = {
  meta: {
    title: {
      fr: 'LOÏS · Voix-off, création de contenu, traduction, anglais et MC à Abidjan',
      en: 'LOÏS · Voice-over, content creation, translation, English and MC in Abidjan',
    },
    description: {
      fr: "Kouakou Adeba Loïs porte vos messages en français et en anglais : voix-off, création de contenu, traduction, formation en anglais et art oratoire, maîtresse de cérémonie. Basée à Abidjan.",
      en: 'Kouakou Adeba Loïs delivers your message in French and English: voice-over, content creation, translation, English and public-speaking training, master of ceremonies. Based in Abidjan.',
    },
  },

  hero: {
    is: { fr: 'est', en: 'is' },
    roles: {
      fr: ['créatrice de contenu', 'comédienne voix-off', 'traductrice', 'formatrice en anglais', 'maîtresse de cérémonie'],
      en: ['a content creator', 'a voice-over artist', 'a translator', 'an English trainer', 'a master of ceremonies'],
    },
    lede: {
      fr: "Elle porte vos messages en français et en anglais : à l'écran, au micro, en formation et sur scène. Basée à Abidjan.",
      en: 'She delivers your message in French and English: on screen, at the mic, in the classroom and on stage. Based in Abidjan.',
    },
    cta: { fr: 'Réserver Loïs', en: 'Book Loïs' },
    listen: { fr: 'Écouter sa voix ▸', en: 'Hear her voice ▸' },
    cutoutAlt: {
      fr: 'Portrait de Loïs, chemisier bleu ciel, bras croisés',
      en: 'Portrait of Loïs in a light blue blouse, arms crossed',
    },
  },

  services: {
    h2a: { fr: 'Cinq casquettes,', en: 'Five hats,' },
    h2b: { fr: 'une seule voix.', en: 'one voice.' },
    intro: {
      fr: 'Cinq métiers, une seule matière : la parole, en français et en anglais. Chacun a sa page.',
      en: 'Five crafts with one material: the spoken word, in French and English. Each one has its own page.',
    },
  },

  hats: [
    {
      svc: 'voix-off',
      img: 'speak.jpg',
      text: { fr: 'Publicité, doublage, cérémonies et films institutionnels.', en: 'Ads, dubbing, ceremonies and corporate films.' },
      go: { fr: 'Écouter les démos →', en: 'Hear the demos →' },
    },
    {
      svc: 'contenu',
      img: 'walk.jpg',
      text: { fr: 'Vidéos verticales, micro-trottoirs et ligne éditoriale.', en: 'Vertical videos, street interviews and editorial planning.' },
      go: { fr: 'Voir la page →', en: 'See the page →' },
    },
    {
      svc: 'traduction',
      img: 'hotel.jpg',
      text: { fr: 'Interprétation et traduction écrite français-anglais.', en: 'French-English interpreting and written translation.' },
      go: { fr: 'Voir la page →', en: 'See the page →' },
    },
    {
      svc: 'formation',
      img: 'board.jpg',
      pos: '74% 30%',
      text: { fr: 'Coaching et ateliers pour parler avec assurance.', en: 'Coaching and workshops to speak with confidence.' },
      go: { fr: 'Voir la page →', en: 'See the page →' },
    },
    {
      svc: 'mc',
      img: 'mc.jpg',
      pos: '20% 30%',
      text: { fr: 'Conférences, galas et remises de prix.', en: 'Conferences, galas and award ceremonies.' },
      go: { fr: 'Voir la page →', en: 'See the page →' },
    },
  ] as { svc: SvcKey; img: string; pos?: string; text: T; go: T }[],

  work: {
    h2a: { fr: 'Vu et', en: 'Seen and' },
    h2b: { fr: 'entendu.', en: 'heard.' },
    prev: { fr: 'Précédent', en: 'Previous' },
    next: { fr: 'Suivant', en: 'Next' },
    reel: {
      img: 'portrait2.jpg',
      play: { fr: '▶ Voir sur Facebook ↗', en: '▶ Watch on Facebook ↗' },
      cursor: { fr: 'Voir ↗', en: 'Watch ↗' },
      title: same('Reel · Facebook'),
      tag: { fr: 'Contenu', en: 'Content' },
    },
  },

  /** cards of the "Réalisations" rail, after the Facebook reel */
  rail: [
    { video: 'edulog', title: { fr: "Edulog · études à l'étranger", en: 'Edulog · study abroad' }, tag: { fr: 'Contenu', en: 'Content' } },
    { video: 'speakup', title: { fr: 'Speak Up CI · micro-trottoir', en: 'Speak Up CI · street interview' }, tag: { fr: 'Contenu', en: 'Content' } },
    { img: 'workshop.jpg', alt: { fr: "Atelier d'anglais Speak Up", en: 'Speak Up English workshop' }, title: same('English & Opportunities'), tag: { fr: 'Formation', en: 'Training' } },
    { img: 'stage.jpg', alt: { fr: 'Loïs sur scène en robe rouge', en: 'Loïs on stage in a red dress' }, title: { fr: 'Soirée de gala', en: 'Gala evening' }, tag: same('MC') },
    { img: 'pink.jpg', alt: { fr: 'Speak Pink, Octobre rose', en: 'Speak Pink, Pink October' }, title: { fr: 'Speak Pink · Octobre rose', en: 'Speak Pink · Pink October' }, tag: { fr: 'Événement', en: 'Event' } },
    { img: 'grad.jpg', alt: same('Graduation 2026'), title: same('Graduation 2026'), tag: same('MC') },
  ] as { video?: string; img?: string; alt?: T; title: T; tag: T }[],

  about: {
    imgAlt: { fr: 'Loïs en tailleur noir avec un ordinateur', en: 'Loïs in a black suit with a laptop' },
    h2a: { fr: 'Transmettre,', en: 'Teaching is' },
    h2b: { fr: "c'est son fil.", en: 'her thread.' },
    text: {
      fr: "Diplômée d'une licence d'anglais et en Master de didactique anglaise, Loïs intervient dans la communication digitale, l'événementiel et la formation linguistique. Créative, organisée et polyvalente, elle tient avant tout à la transmission et à la gestion de projets.",
      en: "With a Bachelor's degree in English and now in a Master's in English teaching, Loïs works across digital communication, events and language training. Creative, organised and versatile, she cares most about passing things on and running projects well.",
    },
    facts: [
      { value: '2', label: { fr: 'langues de travail', en: 'working languages' } },
      { value: 'C1', label: { fr: "niveau d'anglais", en: 'English level' } },
      { value: '5', sup: '+', label: { fr: 'événements animés', en: 'events hosted' } },
    ] as { value: string; sup?: string; label: T }[],
    timeline: [
      {
        title: { fr: "Responsable éditoriale, contenu & coach d'anglais · Speak Up CI", en: 'Editorial lead, content & English coach · Speak Up CI' },
        when: { fr: 'Depuis janvier 2026', en: 'Since January 2026' },
      },
      { title: { fr: 'Master de didactique anglaise', en: "Master's in English teaching" }, when: { fr: '2026–27 · en cours', en: '2026–27 · in progress' } },
      { title: { fr: "Licence d'anglais", en: "Bachelor's in English" }, when: same('2025') },
    ],
    cv: { fr: 'Télécharger le CV ↓', en: 'Download the CV ↓' },
    trusted: { fr: 'Ils lui ont fait confiance', en: 'They trusted her' },
    partners: [
      { name: 'Speak Up CI' },
      { name: 'Oly Life CI' },
      { name: 'Edulog' },
      { name: 'Benson English', url: 'https://bensonenglish.com/' },
      { name: 'Institut Prospecteur Prophétique Monde' },
    ] as { name: string; url?: string }[],
    fair: { fr: 'Salon des études en Malaisie', en: 'Malaysia Study Fair' },
  },

  quote: {
    imgAlt: { fr: 'Loïs au micro en robe rouge', en: 'Loïs on the mic in a red dress' },
    text: {
      fr: "Loïs met une salle à l'aise en trente secondes, puis la garde avec elle jusqu'à la fin.",
      en: 'Loïs puts a room at ease in thirty seconds, then keeps it with her until the end.',
    },
  },

  contact: {
    h2a: { fr: 'Travaillons', en: "Let's" },
    h2b: { fr: 'ensemble.', en: 'work together.' },
    intro: {
      fr: 'Un enregistrement, un événement, une formation ou une traduction : parlez-lui de votre projet, elle vous répond par email.',
      en: 'A recording, an event, a training session or a translation: tell her about your project and she will reply by email.',
    },
    copy: { fr: 'Copier', en: 'Copy' },
    copied: { fr: 'Copié', en: 'Copied' },
    need: { fr: "J'ai besoin de", en: 'I need' },
    /** radio ids kept from the mockup (s1…s5), in display order */
    chips: [
      { id: 's1', svc: 'voix-off', label: { fr: 'Voix-off', en: 'Voice-over' } },
      { id: 's5', svc: 'contenu', label: { fr: 'Contenu', en: 'Content' } },
      { id: 's3', svc: 'traduction', label: { fr: 'Traduction', en: 'Translation' } },
      { id: 's4', svc: 'formation', label: { fr: 'Formation anglais', en: 'English training' } },
      { id: 's2', svc: 'mc', label: { fr: 'Animation / MC', en: 'Host / MC' } },
    ] as { id: string; svc: SvcKey; label: T }[],
    name: { fr: 'Votre nom', en: 'Your name' },
    email: { fr: 'Votre email', en: 'Your email' },
    date: { fr: 'Date (si connue)', en: 'Date (if known)' },
    project: { fr: 'Votre projet', en: 'Your project' },
    send: { fr: 'Envoyer la demande', en: 'Send the request' },
  },
};
