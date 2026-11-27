// The five service pages. They all follow the same order:
// hero, Examples, Services (offers), Process (4 steps), closing band with the next service.
import type { SvcKey, T } from './site';
import { same } from './site';

export type Demo = { src: string; title: T; pill: T; time: string };
export type Video = { name: string; title: T; tag: string };
export type Figure = { img: string; alt: T; cap: T };
export type Offer = { title: T; text: T; for?: T };
export type Step = { title: T; text: T };

export type Service = {
  key: SvcKey;
  meta: { title: T };
  h1a: T;
  h1b: T;
  lede: T;
  cta: T;
  photo: { img: string; alt: T; pos?: string };
  examples: {
    h2a: T;
    h2b: T;
    intro: T;
    demos?: Demo[];
    videos?: Video[];
    pairs?: { fr: string; en: string }[];
    gallery?: Figure[];
    refs?: { yr: string; title: T; role: T }[];
  };
  offers: { h2a: T; h2b: T; intro: T; cols: 2 | 3; items: Offer[] };
  steps: Step[];
  band: { h2a: T; h2b: T };
  next: SvcKey;
};

const quote = { fr: 'Demander un devis', en: 'Ask for a quote' };

export const SERVICES: Service[] = [
  {
    key: 'voix-off',
    meta: { title: { fr: 'Voix-off en français et en anglais · LOÏS', en: 'French and English voice-over · LOÏS' } },
    h1a: { fr: 'Une voix qui', en: 'A voice that' },
    h1b: { fr: 'porte.', en: 'carries.' },
    lede: {
      fr: "Chaleureuse, claire et précise, en français comme en anglais. Pour la publicité, le doublage, les cérémonies, les films institutionnels et l'e-learning.",
      en: 'Warm, clear and precise, in French and in English. For ads, dubbing, ceremonies, corporate films and e-learning.',
    },
    cta: quote,
    photo: { img: 'speak.jpg', alt: { fr: 'Loïs prend la parole devant un groupe', en: 'Loïs speaking in front of a group' }, pos: '35% 30%' },
    examples: {
      h2a: { fr: 'Écoutez ses', en: 'Listen to her' },
      h2b: { fr: 'démos.', en: 'demos.' },
      intro: { fr: "Cliquez sur l'onde pour vous déplacer dans une démo.", en: 'Click the waveform to jump inside a demo.' },
      demos: [
        { src: 'vo-doublage', title: { fr: 'Scène de film', en: 'Film scene' }, pill: { fr: 'Doublage', en: 'Dubbing' }, time: '0:25' },
        { src: 'vo-ceremonie', title: { fr: 'Cérémonie de distinction', en: 'Award ceremony' }, pill: { fr: 'Institutionnel', en: 'Corporate' }, time: '0:36' },
        { src: 'vo-pub-auto', title: { fr: 'Publicité automobile', en: 'Car commercial' }, pill: { fr: 'Pub', en: 'Ad' }, time: '2:22' },
      ],
    },
    offers: {
      h2a: { fr: "Ce qu'elle", en: 'What she' },
      h2b: { fr: 'enregistre.', en: 'voices.' },
      intro: { fr: 'Six usages courants, en français ou en anglais.', en: 'Six common uses, in French or English.' },
      cols: 3,
      items: [
        { title: { fr: 'Publicité', en: 'Ads' }, text: { fr: 'Spots radio, TV et réseaux qui demandent énergie et rythme.', en: 'Radio, TV and social spots that need energy and rhythm.' } },
        { title: { fr: 'Doublage', en: 'Dubbing' }, text: { fr: "Répliques calées sur l'image pour films et séries.", en: 'Lip-synced lines for film and series.' } },
        { title: { fr: 'Institutionnel', en: 'Corporate' }, text: { fr: "Films d'entreprise, cérémonies et ouvertures d'événements.", en: 'Company films, ceremonies and event openers.' } },
        { title: same('E-learning'), text: { fr: 'Narration de cours claire et facile à suivre.', en: 'Clear course narration that is easy to follow.' } },
        { title: { fr: 'Contenu réseaux', en: 'Social content' }, text: { fr: 'Voix pour TikTok, Reels et YouTube Shorts.', en: 'Voices for TikTok, Reels and YouTube Shorts.' } },
        { title: { fr: 'Annonces', en: 'Announcements' }, text: { fr: 'Accueil téléphonique, annonces en magasin et en événement.', en: 'Phone menus, in-store and event announcements.' } },
      ],
    },
    steps: [
      { title: same('Brief'), text: { fr: 'Vous envoyez le texte, le ton et le délai.', en: 'You send the script, tone and deadline.' } },
      { title: { fr: 'Devis', en: 'Quote' }, text: { fr: 'Elle confirme le tarif et la date de livraison.', en: 'She confirms price and delivery date.' } },
      { title: { fr: 'Enregistrement', en: 'Recording' }, text: { fr: 'Enregistrement et nettoyage des prises.', en: 'Recording and clean-up of the takes.' } },
      { title: { fr: 'Livraison', en: 'Delivery' }, text: { fr: 'Fichiers livrés, une série de retouches incluse.', en: 'Files delivered, one round of changes included.' } },
    ],
    band: { h2a: { fr: 'Un texte prêt ?', en: 'A script ready?' }, h2b: { fr: "On l'enregistre.", en: "Let's record it." } },
    next: 'contenu',
  },

  {
    key: 'contenu',
    meta: { title: { fr: 'Création de contenu vidéo à Abidjan · LOÏS', en: 'Video content creation in Abidjan · LOÏS' } },
    h1a: { fr: 'Des contenus qui', en: 'Content that' },
    h1b: { fr: 'font parler.', en: 'gets people talking.' },
    lede: {
      fr: 'Vidéos face caméra, micro-trottoirs et ligne éditoriale, en français et en anglais. Elle écrit, tourne, présente et tient le calendrier.',
      en: 'Face-to-camera videos, street interviews and editorial planning, in French and English. She writes, films, presents and keeps the calendar.',
    },
    cta: { fr: 'Parler de votre projet', en: 'Talk about your project' },
    photo: {
      img: 'walk.jpg',
      alt: { fr: 'Loïs debout en veste bleu canard et jupe fleurie dans un restaurant', en: 'Loïs standing in a teal jacket and floral skirt in a restaurant' },
      pos: '50% 30%',
    },
    examples: {
      h2a: { fr: 'Regardez-la', en: 'Watch her' },
      h2b: { fr: "à l'œuvre.", en: 'at work.' },
      intro: { fr: "Responsable éditoriale chez Speak Up Côte d'Ivoire depuis janvier 2026.", en: "Editorial lead at Speak Up Côte d'Ivoire since January 2026." },
      videos: [
        { name: 'edulog', title: { fr: "Edulog · études à l'étranger", en: 'Edulog · study abroad' }, tag: 'Edulog' },
        { name: 'speakup', title: { fr: 'Micro-trottoir', en: 'Street interview' }, tag: 'Speak Up CI' },
        { name: 'meetgreet', title: { fr: "Promo d'événement", en: 'Event promo' }, tag: 'Speak Up CI' },
      ],
    },
    offers: {
      h2a: { fr: "Ce qu'elle", en: 'What she' },
      h2b: { fr: 'produit.', en: 'makes.' },
      intro: { fr: 'Six formats, du script à la publication.', en: 'Six formats, from script to posting.' },
      cols: 3,
      items: [
        { title: { fr: 'Vidéos face caméra', en: 'Face-to-camera videos' }, text: { fr: 'Formats verticaux courts pour TikTok, Reels et Shorts.', en: 'Short vertical formats for TikTok, Reels and Shorts.' } },
        { title: { fr: 'Micro-trottoirs', en: 'Street interviews' }, text: { fr: 'Elle pose les questions et obtient de vraies réponses.', en: 'She asks the questions and gets real answers.' } },
        { title: { fr: 'Ligne éditoriale', en: 'Editorial line' }, text: { fr: 'Sujets, calendrier de publication et ton de vos comptes.', en: 'Topics, publishing calendar and tone for your accounts.' } },
        { title: { fr: "Couverture d'événements", en: 'Event coverage' }, text: { fr: 'Teaser avant, stories pendant, récap après.', en: 'Teaser before, stories during, recap after.' } },
        { title: { fr: 'Scripts bilingues', en: 'Bilingual scripts' }, text: { fr: 'Légendes et scripts écrits dans les deux langues.', en: 'Captions and scripts written in both languages.' } },
        { title: { fr: 'Visage de marque', en: 'Brand presenter' }, text: { fr: 'Elle présente votre produit ou service face caméra.', en: 'She presents your product or service on camera.' } },
      ],
    },
    steps: [
      { title: same('Brief'), text: { fr: 'Vos objectifs, votre audience, vos plateformes.', en: 'Your goals, audience and platforms.' } },
      { title: { fr: 'Ligne éditoriale', en: 'Plan' }, text: { fr: 'Sujets et calendrier à valider.', en: 'Topics and calendar to approve.' } },
      { title: { fr: 'Tournage', en: 'Filming' }, text: { fr: 'Tournage, présentation et montage.', en: 'Filming, presenting and editing.' } },
      { title: { fr: 'Publication', en: 'Posting' }, text: { fr: 'Mise en ligne et bilan.', en: 'Posting and review.' } },
    ],
    band: { h2a: { fr: 'Une histoire à raconter ?', en: 'A story to tell?' }, h2b: { fr: 'On la tourne.', en: "Let's film it." } },
    next: 'traduction',
  },

  {
    key: 'traduction',
    meta: { title: { fr: 'Traduction et interprétation français-anglais · LOÏS', en: 'French-English translation and interpreting · LOÏS' } },
    h1a: { fr: 'Deux langues,', en: 'Two languages,' },
    h1b: { fr: 'aucun sens perdu.', en: 'no meaning lost.' },
    lede: {
      fr: 'Interprétation français-anglais en réunion et sur les panels, et traduction écrite de vos documents et contenus.',
      en: 'French-English interpreting in meetings and on panels, and written translation of your documents and content.',
    },
    cta: quote,
    photo: { img: 'hotel.jpg', alt: { fr: 'Loïs en tenue blanche', en: 'Loïs dressed in white' } },
    examples: {
      h2a: { fr: 'Touchez une phrase pour', en: 'Tap a sentence to' },
      h2b: { fr: 'changer de langue.', en: 'switch language.' },
      intro: { fr: "Des phrases qu'elle traduit au quotidien, en réunion comme sur scène.", en: 'Phrases she translates every day, in meetings and on stage.' },
      pairs: [
        { fr: '« Nous souhaitons établir un partenariat durable avec votre entreprise. »', en: '“We would like to build a lasting partnership with your company.”' },
        { fr: '« Je laisse la parole à notre prochain panéliste. »', en: '“I now hand over to our next panellist.”' },
        { fr: '« Les inscriptions ferment vendredi à minuit. »', en: '“Registration closes on Friday at midnight.”' },
      ],
      gallery: [
        { img: 'salon.jpg', alt: { fr: 'Salon des études en Malaisie', en: 'Malaysia Study Fair' }, cap: { fr: 'Salon des études en Malaisie', en: 'Malaysia Study Fair' } },
        { img: 'stand.jpg', alt: { fr: "Stand d'information", en: 'Information stand' }, cap: { fr: "Stand d'information", en: 'Information stand' } },
        { img: 'seated.jpg', alt: { fr: 'Avant une réunion', en: 'Before a meeting' }, cap: { fr: 'Avant une réunion', en: 'Before a meeting' } },
      ],
    },
    offers: {
      h2a: { fr: "Ce qu'elle", en: 'What she' },
      h2b: { fr: 'propose.', en: 'offers.' },
      intro: { fr: "Quatre prestations, à l'oral comme à l'écrit.", en: 'Four services, spoken and written.' },
      cols: 2,
      items: [
        {
          title: { fr: 'Interprétation de liaison', en: 'Liaison interpreting' },
          text: { fr: "Entre les deux parties d'une réunion B2B, chacun parle sa langue.", en: 'Between both sides of a B2B meeting, so each speaks their own language.' },
          for: { fr: 'Réunions, négociations, visites', en: 'Meetings, negotiations, visits' },
        },
        {
          title: { fr: 'Assistance bilingue', en: 'Bilingual support' },
          text: { fr: 'Accompagnement des intervenants et du public lors de panels internationaux.', en: 'Support for speakers and audiences on international panels.' },
          for: { fr: 'Conférences, salons, délégations', en: 'Conferences, fairs, delegations' },
        },
        {
          title: { fr: 'Traduction écrite', en: 'Written translation' },
          text: { fr: 'Documents, présentations, sites web et publications, FR⇄EN.', en: 'Documents, presentations, websites and posts, FR⇄EN.' },
          for: { fr: 'Entreprises, écoles, ONG', en: 'Companies, schools, NGOs' },
        },
        {
          title: { fr: 'Sous-titres & relecture', en: 'Subtitles & proofreading' },
          text: { fr: 'Sous-titrage de vos vidéos et relecture de textes traduits.', en: 'Subtitles for your videos and proofreading of translations.' },
          for: { fr: 'Créateurs, marques, formateurs', en: 'Creators, brands, trainers' },
        },
      ],
    },
    steps: [
      { title: { fr: 'Demande', en: 'Request' }, text: { fr: 'Le document ou la date et le lieu de la réunion.', en: 'The document, or the meeting date and place.' } },
      { title: { fr: 'Devis', en: 'Quote' }, text: { fr: 'Tarif et délai confirmés.', en: 'Price and timing confirmed.' } },
      { title: { fr: 'Préparation', en: 'Preparation' }, text: { fr: 'Lecture du contexte et du vocabulaire métier.', en: 'Reading up on context and industry terms.' } },
      { title: { fr: 'Livraison', en: 'Delivery' }, text: { fr: 'Texte livré ou réunion assurée.', en: 'Text delivered or meeting covered.' } },
    ],
    band: { h2a: { fr: 'Une réunion en anglais ?', en: 'A meeting in English?' }, h2b: { fr: 'Elle sera là.', en: "She'll be there." } },
    next: 'formation',
  },

  {
    key: 'formation',
    meta: { title: { fr: "Cours d'anglais et art oratoire à Abidjan · LOÏS", en: 'English and public-speaking coaching in Abidjan · LOÏS' } },
    h1a: { fr: 'Parler anglais.', en: 'Speak English.' },
    h1b: { fr: 'Prendre la parole.', en: 'Speak up.' },
    lede: {
      fr: 'Coaching et ateliers pour étudiants, professionnels et équipes qui veulent parler anglais, et parler en public, avec assurance.',
      en: 'Coaching and workshops for students, professionals and teams who want to speak English, and speak in public, with confidence.',
    },
    cta: { fr: 'Réserver une séance', en: 'Book a session' },
    photo: { img: 'board.jpg', alt: { fr: 'Loïs au tableau pendant un atelier', en: 'Loïs at the board during a workshop' }, pos: '74% 30%' },
    examples: {
      h2a: { fr: 'Ses ateliers', en: 'Her workshops' },
      h2b: { fr: 'en images.', en: 'in pictures.' },
      intro: { fr: "English & Opportunities, Speak Pink et remises d'attestations chez Speak Up CI.", en: 'English & Opportunities, Speak Pink and certificate days at Speak Up CI.' },
      gallery: [
        { img: 'workshop2.jpg', alt: same('English & Opportunities'), cap: same('English & Opportunities') },
        { img: 'room.jpg', alt: { fr: 'Salle comble', en: 'A full room' }, cap: { fr: 'Salle comble', en: 'A full room' } },
        { img: 'pink.jpg', alt: { fr: 'Speak Pink · Octobre rose', en: 'Speak Pink · Pink October' }, cap: { fr: 'Speak Pink · Octobre rose', en: 'Speak Pink · Pink October' } },
        { img: 'workshop3.jpg', alt: { fr: "Pratique de l'oral", en: 'Speaking practice' }, cap: { fr: "Pratique de l'oral", en: 'Speaking practice' } },
        { img: 'kids.jpg', alt: { fr: 'Attestations des plus jeunes', en: 'Certificates for the youngest' }, cap: { fr: 'Attestations des plus jeunes', en: 'Certificates for the youngest' } },
        { img: 'audience.jpg', alt: same('Participants'), cap: same('Participants') },
      ],
    },
    offers: {
      h2a: { fr: 'Quatre façons de', en: 'Four ways to' },
      h2b: { fr: 'progresser.', en: 'improve.' },
      intro: { fr: 'Tarifs sur demande, selon la formule.', en: 'Rates on request, depending on the format.' },
      cols: 2,
      items: [
        {
          title: { fr: 'Coaching individuel', en: 'One-to-one coaching' },
          text: { fr: "Conversation, aisance à l'oral, préparation d'examens et d'entretiens.", en: 'Conversation, fluency, exam and interview prep.' },
          for: { fr: 'Étudiants, professionnels', en: 'Students, professionals' },
        },
        {
          title: { fr: 'Ateliers en groupe', en: 'Group workshops' },
          text: { fr: 'Des séances vivantes où tout le monde parle.', en: 'Lively sessions where everyone speaks.' },
          for: { fr: 'Associations, écoles, communautés', en: 'Associations, schools, communities' },
        },
        {
          title: { fr: 'Art oratoire', en: 'Public speaking' },
          text: { fr: 'Structurer une intervention, gérer le trac, tenir une salle.', en: 'Structure a talk, manage nerves, hold a room.' },
          for: { fr: 'Entrepreneurs, étudiants, cadres', en: 'Entrepreneurs, students, managers' },
        },
        {
          title: { fr: 'Formation en entreprise', en: 'Company training' },
          text: { fr: 'Anglais professionnel et prise de parole pour vos équipes.', en: 'Business English and presentation skills for your teams.' },
          for: { fr: 'Entreprises, ONG', en: 'Companies, NGOs' },
        },
      ],
    },
    steps: [
      { title: { fr: 'Test de niveau', en: 'Level check' }, text: { fr: 'Une courte conversation pour situer votre niveau.', en: 'A short conversation to see where you are.' } },
      { title: same('Programme'), text: { fr: 'Un plan autour de votre objectif.', en: 'A plan built around your goal.' } },
      { title: { fr: 'Séances', en: 'Sessions' }, text: { fr: 'En présentiel à Abidjan ou en ligne.', en: 'In person in Abidjan or online.' } },
      { title: { fr: 'Bilan', en: 'Review' }, text: { fr: 'Vos acquis et la suite.', en: 'What you gained and what comes next.' } },
    ],
    band: { h2a: { fr: 'Prêt à parler ?', en: 'Ready to speak?' }, h2b: { fr: 'Réservez une séance.', en: 'Book a session.' } },
    next: 'mc',
  },

  {
    key: 'mc',
    meta: { title: { fr: 'Maîtresse de cérémonie bilingue à Abidjan · LOÏS', en: 'Bilingual master of ceremonies in Abidjan · LOÏS' } },
    h1a: { fr: 'Elle tient la scène,', en: 'She holds the stage,' },
    h1b: { fr: "vous profitez de l'événement.", en: 'you enjoy the event.' },
    lede: {
      fr: 'Conférences, galas, remises de diplômes et lancements, animés en français, en anglais ou dans les deux langues.',
      en: 'Conferences, galas, graduations and launches, hosted in French, English or both.',
    },
    cta: { fr: 'Vérifier sa disponibilité', en: 'Check availability' },
    photo: { img: 'mc.jpg', alt: { fr: 'Loïs au micro en robe rouge', en: 'Loïs on the mic in a red dress' }, pos: '20% 30%' },
    examples: {
      h2a: { fr: 'Sur', en: 'On' },
      h2b: { fr: 'scène.', en: 'stage.' },
      intro: { fr: 'Oly Life CI, Speak Up CI et Graduation 2026.', en: 'Oly Life CI, Speak Up CI and Graduation 2026.' },
      gallery: [
        { img: 'stage.jpg', alt: { fr: 'Soirée de gala', en: 'Gala evening' }, cap: { fr: 'Soirée de gala', en: 'Gala evening' } },
        { img: 'red2.jpg', alt: { fr: 'Accueil des invités', en: 'Welcoming guests' }, cap: { fr: 'Accueil des invités', en: 'Welcoming guests' } },
        { img: 'grad.jpg', alt: same('Graduation 2026'), cap: same('Graduation 2026') },
        { img: 'suits.jpg', alt: { fr: "Équipe d'organisation", en: 'Organising team' }, cap: { fr: "Équipe d'organisation", en: 'Organising team' } },
        { img: 'red.jpg', alt: { fr: 'Avant le lever de rideau', en: 'Before showtime' }, cap: { fr: 'Avant le lever de rideau', en: 'Before showtime' } },
        { img: 'speak.jpg', alt: { fr: 'Au micro', en: 'On the mic' }, cap: { fr: 'Au micro', en: 'On the mic' } },
      ],
      refs: [
        { yr: 'Oly Life CI', title: { fr: 'Conférence sur la santé', en: 'Health conference' }, role: { fr: 'Présentation et animation', en: 'Host and presenter' } },
        { yr: 'Speak Up CI', title: { fr: 'Quatre événements de la communauté', en: 'Four community events' }, role: { fr: 'Maîtresse de cérémonie', en: 'Master of ceremonies' } },
        { yr: '2026', title: { fr: 'Cérémonie de remise de diplômes', en: 'Graduation ceremony' }, role: { fr: 'Animation bilingue', en: 'Bilingual hosting' } },
      ],
    },
    offers: {
      h2a: { fr: 'Les événements', en: 'Events' },
      h2b: { fr: "qu'elle anime.", en: 'she hosts.' },
      intro: { fr: 'En français, en anglais ou en bilingue.', en: 'In French, English or bilingual.' },
      cols: 2,
      items: [
        { title: { fr: 'Conférences & panels', en: 'Conferences & panels' }, text: { fr: 'Elle présente les intervenants et tient le timing.', en: 'She introduces speakers and keeps time.' } },
        { title: { fr: 'Galas & soirées', en: 'Galas & evenings' }, text: { fr: 'Elle donne le rythme et garde la salle avec elle.', en: 'She sets the pace and keeps the room with her.' } },
        { title: { fr: 'Remises de diplômes & prix', en: 'Graduations & awards' }, text: { fr: 'Appel des lauréats, discours, moments forts.', en: 'Calling up winners, speeches, highlights.' } },
        { title: { fr: 'Lancements & événements privés', en: 'Launches & private events' }, text: { fr: 'Lancements de produit, mariages, anniversaires.', en: 'Product launches, weddings, birthdays.' } },
      ],
    },
    steps: [
      { title: { fr: 'Rencontre', en: 'Meeting' }, text: { fr: 'Votre événement, votre public, le ton souhaité.', en: 'Your event, audience and tone.' } },
      { title: { fr: 'Conducteur', en: 'Run sheet' }, text: { fr: 'Le déroulé et ses textes, écrits avec vous.', en: 'Running order and her lines, written with you.' } },
      { title: { fr: 'Répétition', en: 'Rehearsal' }, text: { fr: 'Un passage sur place.', en: 'A walk-through at the venue.' } },
      { title: { fr: 'Jour J', en: 'The day' }, text: { fr: 'Timing tenu, intervenants enchaînés.', en: 'Time kept, speakers linked.' } },
    ],
    band: { h2a: { fr: 'Un événement en vue ?', en: 'An event coming up?' }, h2b: { fr: 'Vérifiez sa date.', en: 'Check her date.' } },
    next: 'voix-off',
  },
];

export const serviceByKey = (k: SvcKey) => SERVICES.find((s) => s.key === k)!;
