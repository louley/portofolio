import React, { useState, useEffect, useRef } from 'react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react';
import {
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Copy,
  Database,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Languages,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Network,
  PenTool,
  Server,
  Shield,
  Smartphone,
  Terminal,
  Workflow,
  X,
} from 'lucide-react';
import heroImageUrl from './assets/images/idenitephoto.jpeg';
import universityScreenshot from './assets/images/projet-universite.jpg';
import nawodiScreenshot from './assets/images/projet-nawodi.jpg';
import bankScreenshot from './assets/images/projet-banque.jpg';

type Language = 'fr' | 'en';
type Localized = Record<Language, string>;
type SkillCategory = 'all' | 'dev' | 'systems' | 'tools';
type Accent = 'orange' | 'ochre' | 'green';

const GITHUB_USER = 'louley';
const GITHUB_URL = `https://github.com/${GITHUB_USER}`;
const EMAIL = 'halidoua783@gmail.com';
const WHATSAPP_NUMBER = '22791424755';
const WHATSAPP_DISPLAY = '+227 91 42 47 55';
const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/* ------------------------------------------------------------------ */
/* Compétences                                                         */
/* ------------------------------------------------------------------ */

interface SkillItem {
  name: Localized;
  category: Exclude<SkillCategory, 'all'>;
  detail: Localized;
  accent: Accent;
  icon: React.ComponentType<{ className?: string }>;
}

const same = (text: string): Localized => ({ fr: text, en: text });

const SKILLS: SkillItem[] = [
  { name: same('PHP'), category: 'dev', detail: { fr: 'Backend web', en: 'Web backend' }, accent: 'orange', icon: Code2 },
  {
    name: same('JavaScript · TypeScript'),
    category: 'dev',
    detail: { fr: 'Frontend & web', en: 'Frontend & web' },
    accent: 'ochre',
    icon: Globe,
  },
  {
    name: same('React · Next.js'),
    category: 'dev',
    detail: { fr: 'Interfaces web', en: 'Web interfaces' },
    accent: 'green',
    icon: Layers,
  },
  {
    name: same('HTML · CSS'),
    category: 'dev',
    detail: { fr: 'Structure & mise en forme', en: 'Structure & styling' },
    accent: 'orange',
    icon: Braces,
  },
  {
    name: same('C · C++'),
    category: 'dev',
    detail: { fr: 'Algorithmique & POO', en: 'Algorithms & OOP' },
    accent: 'ochre',
    icon: Terminal,
  },
  { name: same('Python'), category: 'dev', detail: { fr: 'Scripts & données', en: 'Scripting & data' }, accent: 'green', icon: Code2 },
  {
    name: same('SQL · PL/SQL · MySQL'),
    category: 'dev',
    detail: { fr: 'Bases de données', en: 'Databases' },
    accent: 'orange',
    icon: Database,
  },
  {
    name: { fr: 'Développement mobile', en: 'Mobile development' },
    category: 'dev',
    detail: { fr: 'Applications mobiles', en: 'Mobile apps' },
    accent: 'ochre',
    icon: Smartphone,
  },
  {
    name: { fr: 'Administration Linux', en: 'Linux administration' },
    category: 'systems',
    detail: { fr: 'Systèmes & services', en: 'Systems & services' },
    accent: 'green',
    icon: Server,
  },
  {
    name: same('Windows Server'),
    category: 'systems',
    detail: { fr: 'Infrastructure & sécurité', en: 'Infrastructure & security' },
    accent: 'orange',
    icon: Shield,
  },
  {
    name: { fr: 'Réseaux', en: 'Networking' },
    category: 'systems',
    detail: { fr: 'Routage & commutation', en: 'Routing & switching' },
    accent: 'ochre',
    icon: Network,
  },
  {
    name: same('Merise · UML'),
    category: 'tools',
    detail: { fr: 'Analyse & conception', en: 'Analysis & design' },
    accent: 'green',
    icon: Workflow,
  },
  {
    name: { fr: 'Gestion de projet', en: 'Project management' },
    category: 'tools',
    detail: { fr: 'Projets informatiques', en: 'IT projects' },
    accent: 'orange',
    icon: FileText,
  },
  {
    name: same('Canva · Infographie'),
    category: 'tools',
    detail: { fr: 'Design visuel', en: 'Visual design' },
    accent: 'ochre',
    icon: PenTool,
  },
  { name: same('Word'), category: 'tools', detail: { fr: 'Bureautique', en: 'Office suite' }, accent: 'green', icon: FileText },
];

const SKILL_FILTERS: SkillCategory[] = ['all', 'dev', 'systems', 'tools'];

const countSkills = (category: SkillCategory) =>
  category === 'all' ? SKILLS.length : SKILLS.filter((s) => s.category === category).length;

/* ------------------------------------------------------------------ */
/* Parcours                                                            */
/* ------------------------------------------------------------------ */

interface EducationItem {
  period: string;
  degree: Localized;
  school?: Localized;
  status: Localized;
  topics?: Localized;
  current?: boolean;
}

const EDUCATION: EducationItem[] = [
  {
    period: '2025 – 2026',
    degree: { fr: 'Licence 3 — Informatique de Gestion', en: 'Bachelor, 3rd year — Business Computing' },
    school: {
      fr: 'Institut Africain de Technologie (IAT), Niamey',
      en: 'African Institute of Technology (IAT), Niamey',
    },
    status: {
      fr: 'Semestres 5 et 6 validés · stage et soutenance de rapport',
      en: 'Semesters 5 and 6 completed · internship and report defense',
    },
    topics: {
      fr: 'Réseaux (routage, commutation) · Administration Linux · Windows Server et sécurité · Développement web et mobile · Programmation avancée en C · SQL / PL-SQL · Merise et UML · Gestion de projets',
      en: 'Networking (routing, switching) · Linux administration · Windows Server and security · Web and mobile development · Advanced C programming · SQL / PL-SQL · Merise and UML · Project management',
    },
    current: true,
  },
  {
    period: '2023 – 2025',
    degree: { fr: 'Licence 1 et 2 — Informatique', en: 'Bachelor, 1st and 2nd year — Computer Science' },
    school: {
      fr: 'Faculté des Sciences et Techniques, Université Islamique au Niger',
      en: 'Faculty of Science and Technology, Islamic University in Niger',
    },
    status: { fr: 'Deux années validées', en: 'Both years completed' },
    topics: {
      fr: 'Algorithmique et programmation · Structures de données en C · Programmation orientée objet · Bases de données · Programmation web PHP · Architecture des ordinateurs · Analyse et conception des SI',
      en: 'Algorithms and programming · Data structures in C · Object-oriented programming · Databases · PHP web programming · Computer architecture · Information systems analysis and design',
    },
  },
  {
    period: '2023',
    degree: {
      fr: 'Baccalauréat professionnel et BEP — Informatique de Gestion',
      en: 'Vocational Baccalaureate and BEP — Business Computing',
    },
    school: { fr: 'Niamey', en: 'Niamey' },
    status: {
      fr: 'Deux diplômes obtenus en juin 2023 · le début de ma spécialisation en informatique de gestion',
      en: 'Both diplomas earned in June 2023 · the start of my specialization in business computing',
    },
  },
  {
    period: '2020',
    degree: { fr: 'BEPC', en: 'BEPC (lower secondary certificate)' },
    status: { fr: 'Diplôme obtenu', en: 'Diploma earned' },
  },
];

/* ------------------------------------------------------------------ */
/* Projets GitHub                                                      */
/* ------------------------------------------------------------------ */

interface RepoProject {
  repo: string;
  title: Localized;
  kind: Localized;
  desc: Localized;
  tags: string[];
  accent: Accent;
  /** Capture d'écran du projet (facultative). */
  image?: string;
  /** Adresse de la démo en ligne (facultative). */
  demoUrl?: string;
}

const REPO_PROJECTS: RepoProject[] = [
  {
    repo: 'nawodi',
    title: same('NAWODI'),
    kind: { fr: 'Site vitrine e-commerce', en: 'E-commerce landing site' },
    desc: {
      fr: "Site d'une marque de mode inspirée du patrimoine nigérien : collection, meilleures ventes, fiches produits, panier et conseils d'entretien.",
      en: 'Website for a fashion brand inspired by Nigerien heritage: collection, best sellers, product cards, shopping cart and care guide.',
    },
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    accent: 'orange',
    image: nawodiScreenshot,
    demoUrl: 'https://www.nawodi.com/',
  },
  {
    repo: 'site-web-university',
    title: { fr: 'Université de technologie', en: 'University of Technology' },
    kind: { fr: 'Site web multipage', en: 'Multi-page website' },
    desc: {
      fr: "Site de présentation d'une université : accueil, à propos, formations, admissions et contact.",
      en: 'Presentation website for a university: home, about, programs, admissions and contact pages.',
    },
    tags: ['HTML', 'CSS', 'JavaScript'],
    accent: 'green',
    image: universityScreenshot,
  },
  {
    repo: 'banque',
    title: { fr: 'Gestion bancaire', en: 'Bank management' },
    kind: { fr: "Application console · chef d'une équipe de 5", en: 'Console application · lead of a team of 5' },
    desc: {
      fr: "Gestion de comptes bancaires : création, modification, versements, retraits, virements, corbeille avec restauration et sauvegarde dans des fichiers. En tant que chef d'équipe, j'ai développé une partie des fonctionnalités et rassemblé le code de tous les membres pour livrer l'application complète.",
      en: 'Bank account management: create and edit accounts, deposits, withdrawals, transfers, a restorable recycle bin and file-based storage. As team lead, I built part of the features and integrated every member’s code to deliver the complete application.',
    },
    tags: ['C++', 'POO'],
    accent: 'ochre',
    image: bankScreenshot,
  },
];

/* ------------------------------------------------------------------ */
/* Textes                                                              */
/* ------------------------------------------------------------------ */

const TRANSLATIONS = {
  fr: {
    pageTitle: 'Amadou Sekou Halidou — Portfolio',
    metaDescription:
      "Portfolio d'Amadou Sekou Halidou, étudiant en Licence 3 Informatique de Gestion à Niamey : développement web, systèmes et réseaux.",
    navLabel: 'Navigation principale',
    mobileNavLabel: 'Navigation mobile',
    langToggleLabel: 'Changer de langue',
    nav: {
      bio: 'À propos',
      education: 'Parcours',
      projects: 'Projets',
      skills: 'Compétences',
      contact: 'Contact',
      cta: 'Me contacter',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      role: 'Étudiant en informatique',
      location: 'Niamey, Niger',
      buildPrefix: 'Je crée des',
      words: ['sites internet', 'applications de gestion', 'boutiques en ligne', 'outils sur mesure'],
      badge: 'Disponible',
      intro:
        'Salut ! Je suis Halidou, étudiant en informatique passionné par le code et la création de solutions utiles, du site web à l’application de gestion.',
      ctaProjects: 'Voir mes projets',
      imageAlt: "Portrait d'Amadou Sekou Halidou en chemise, cravate et gilet bleu",
    },
    bio: {
      kicker: '01. À propos',
      title: 'Qui je suis',
      presentationTitle: 'Présentation',
      presentationBody:
        "Je crée des sites internet et des applications qui simplifient le travail au quotidien : un site pour présenter une entreprise, une boutique en ligne, ou un outil qui aide une administration à suivre ses dossiers. Ma façon de travailler est simple : bien comprendre votre besoin, puis construire une solution claire, fiable et facile à utiliser.",
      presentationMeta: 'Amadou Sekou Halidou · Niamey, Niger',
      learningTitle: 'Ce qui me motive',
      learningBody1:
        "Derrière chaque dossier qui traîne, il y a quelqu'un qui attend une réponse. C'est ce qui me pousse à coder : transformer des démarches lentes et compliquées en outils simples, que tout le monde peut utiliser sans formation.",
      learningBody2:
        "Mon ambition : que les entreprises et les administrations du Niger disposent d'outils numériques à la hauteur de leurs projets. Et y contribuer, une application à la fois.",
      learningMeta: 'Simplifier · Moderniser · Être utile',
    },
    education: {
      kicker: '02. Parcours',
      title: 'Formation',
      current: 'En cours',
      topicsLabel: 'Matières principales',
    },
    projects: {
      kicker: '03. Quelques réalisations',
      title: 'Projets',
      subtitle: 'Application professionnelle et projets publiés sur GitHub',
      p1Org: "Ministère de l'Économie et des Finances",
      p1Type: 'Application de gestion',
      p1Title: "Gestion du processus d'approbation et suivi des marchés publics",
      p1Desc:
        "Application de gestion du processus d'approbation et de suivi des marchés publics conçue pour le Ministère de l'Économie et des Finances.",
      p1Button: 'Voir les détails',
      p1ModalStatus: 'Projet réalisé',
      p1ModalTitle: "Application de gestion du processus d'approbation et suivi des marchés publics",
      p1ModalDesc:
        "Application dédiée à la gestion du processus d'approbation et au suivi des marchés publics pour le Ministère de l'Économie et des Finances.",
      closeModal: 'Fermer la fenêtre',
      close: 'Fermer',
      viewCode: 'Voir le code',
      viewDemo: 'Voir le site',
      screenshotAlt: "Capture d'écran du projet",
      allRepos: 'Tous mes dépôts sur GitHub',
    },
    skills: {
      kicker: '04. Savoir-faire',
      title: 'Compétences',
      filterLabel: 'Filtrer les compétences',
      all: 'Toutes',
      dev: 'Développement',
      systems: 'Systèmes & réseaux',
      tools: 'Méthodes & outils',
    },
    contact: {
      kicker: '05. Échanger',
      title: 'Me contacter',
      subtitle: 'Écrivez-moi sur WhatsApp ou par e-mail, et retrouvez mon travail sur GitHub.',
      whatsappCta: 'Écrire sur WhatsApp',
      whatsappMessage: "Bonjour Halidou, j'ai vu votre portfolio et j'aimerais échanger avec vous.",
      emailLabel: 'E-mail',
      sendEmail: 'Envoyer un e-mail',
      copy: 'Copier',
      copied: 'Copié',
      visitProfile: 'Visiter le profil',
    },
  },
  en: {
    pageTitle: 'Amadou Sekou Halidou — Portfolio',
    metaDescription:
      'Portfolio of Amadou Sekou Halidou, a third-year Business Computing student in Niamey: web development, systems and networking.',
    navLabel: 'Primary navigation',
    mobileNavLabel: 'Mobile navigation',
    langToggleLabel: 'Switch language',
    nav: {
      bio: 'About',
      education: 'Education',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
      cta: 'Contact me',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      role: 'Computer science student',
      location: 'Niamey, Niger',
      buildPrefix: 'I build',
      words: ['websites', 'management apps', 'online shops', 'custom tools'],
      badge: 'Available',
      intro:
        "Hi! I'm Halidou, a computer science student passionate about code and building useful solutions, from websites to management applications.",
      ctaProjects: 'View my projects',
      imageAlt: 'Portrait of Amadou Sekou Halidou wearing a shirt, tie and blue vest',
    },
    bio: {
      kicker: '01. About',
      title: 'Who I am',
      presentationTitle: 'Introduction',
      presentationBody:
        'I build websites and applications that make everyday work easier: a site to showcase a business, an online shop, or a tool that helps an administration keep track of its files. My approach is simple: understand exactly what you need, then build a solution that is clear, reliable and easy to use.',
      presentationMeta: 'Amadou Sekou Halidou · Niamey, Niger',
      learningTitle: 'What drives me',
      learningBody1:
        "Behind every file stuck on a desk, there is someone waiting for an answer. That is what makes me code: turning slow, complicated procedures into simple tools that anyone can use without training.",
      learningBody2:
        'My ambition: that businesses and administrations in Niger have digital tools that match their ambitions. And to help make it happen, one application at a time.',
      learningMeta: 'Simplify · Modernize · Be useful',
    },
    education: {
      kicker: '02. Education',
      title: 'Education',
      current: 'In progress',
      topicsLabel: 'Main subjects',
    },
    projects: {
      kicker: '03. Selected work',
      title: 'Projects',
      subtitle: 'A professional application and projects published on GitHub',
      p1Org: 'Ministry of Economy and Finance',
      p1Type: 'Management application',
      p1Title: 'Public procurement approval workflow and tracking system',
      p1Desc:
        'Application for managing the approval process and tracking public procurement contracts, built for the Ministry of Economy and Finance.',
      p1Button: 'View details',
      p1ModalStatus: 'Completed project',
      p1ModalTitle: 'Public procurement approval workflow and tracking application',
      p1ModalDesc:
        'Application dedicated to managing the approval process and tracking public procurement contracts for the Ministry of Economy and Finance.',
      closeModal: 'Close dialog',
      close: 'Close',
      viewCode: 'View code',
      viewDemo: 'View site',
      screenshotAlt: 'Project screenshot',
      allRepos: 'All my repositories on GitHub',
    },
    skills: {
      kicker: '04. Expertise',
      title: 'Skills',
      filterLabel: 'Filter skills',
      all: 'All',
      dev: 'Development',
      systems: 'Systems & networking',
      tools: 'Methods & tools',
    },
    contact: {
      kicker: '05. Connect',
      title: 'Get in touch',
      subtitle: 'Message me on WhatsApp or by email, and check out my work on GitHub.',
      whatsappCta: 'Message on WhatsApp',
      whatsappMessage: "Hello Halidou, I saw your portfolio and would like to get in touch.",
      emailLabel: 'Email',
      sendEmail: 'Send an email',
      copy: 'Copy',
      copied: 'Copied',
      visitProfile: 'Visit profile',
    },
  },
} as const;

const LANG_STORAGE_KEY = 'portfolio-lang';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // localStorage indisponible (navigation privée, etc.)
  }
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'fr';
}

const ACCENT_CLASSES: Record<Accent, string> = {
  orange: 'bg-[#FCEAE0] text-[#C84B16] border-[#F4C8AE]',
  ochre: 'bg-[#FDF1D6] text-[#A8650B] border-[#F0D39A]',
  green: 'bg-[#E6F3EC] text-[#1F6A43] border-[#BBDCC9]',
};

const NAV_ITEMS = [
  { id: 'biographie', key: 'bio' },
  { id: 'parcours', key: 'education' },
  { id: 'projets', key: 'projects' },
  { id: 'competences', key: 'skills' },
  { id: 'contact', key: 'contact' },
] as const;

/* ------------------------------------------------------------------ */
/* Animations                                                          */
/* ------------------------------------------------------------------ */

const EASE = [0.16, 1, 0.3, 1] as const;

const heroContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const nameWord: Variants = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.9, ease: EASE } },
};

/** Barre de progression de lecture en haut de la page. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 origin-left z-[60] bg-gradient-to-r from-[#C84B16] via-[#D4891A] to-[#1F6A43]"
    />
  );
}

/** Mot qui change en boucle, avec un effet de glissement vertical. */
function RotatingWords({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
    return () => window.clearInterval(id);
  }, [words]);

  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true" className="relative inline-grid align-bottom overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={words[index]}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="col-start-1 row-start-1 whitespace-nowrap bg-gradient-to-r from-[#C84B16] to-[#D4891A] bg-clip-text text-transparent"
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

/** Carte qui s'incline en 3D en suivant la souris. */
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(-py * 10);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Apparition au défilement, avec un délai pour enchaîner les éléments. */
const revealUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: EASE },
});

function SahelProjectIllustration() {
  return (
    <div className="relative w-full h-full min-h-[240px] bg-gradient-to-br from-[#F7E3C6] via-[#F2C999] to-[#E29A5C] flex items-center justify-center p-6 overflow-hidden">
      <svg
        viewBox="0 0 360 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-full h-full max-w-[320px] drop-shadow-sm"
      >
        <circle cx="288" cy="58" r="34" fill="#FDF3DF" fillOpacity="0.85" />
        <circle cx="288" cy="58" r="22" fill="#D4891A" fillOpacity="0.35" />
        <rect x="34" y="88" width="292" height="156" rx="28" fill="#FFFDF9" fillOpacity="0.92" />
        <path d="M66 244V146C66 123.909 83.9086 106 106 106C128.091 106 146 123.909 146 146V244H66Z" fill="#F5DEC0" />
        <path
          d="M164 244V132C164 109.909 181.909 92 204 92C226.091 92 244 109.909 244 132V244H164Z"
          fill="#C84B16"
          fillOpacity="0.18"
        />
        <path
          d="M262 244V156C262 138.327 276.327 124 294 124C311.673 124 326 138.327 326 156V244H262Z"
          fill="#1F6A43"
          fillOpacity="0.18"
        />
        <rect x="86" y="138" width="188" height="72" rx="18" fill="#FFFDF9" stroke="#E5CEB0" strokeWidth="2" />
        <circle cx="116" cy="162" r="10" fill="#1F6A43" />
        <path
          d="M111.5 162L114.8 165.3L121 159"
          stroke="#FFFDF9"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="136" y="156" width="112" height="8" rx="4" fill="#C84B16" fillOpacity="0.85" />
        <rect x="136" y="172" width="84" height="6" rx="3" fill="#D4891A" fillOpacity="0.45" />
        <rect x="106" y="188" width="142" height="6" rx="3" fill="#E8D5BC" />
        <path d="M0 242C72 222 142 252 218 236C274 224 322 230 360 242V280H0V242Z" fill="#1F6A43" fillOpacity="0.88" />
        <path d="M0 256C95 244 175 266 268 250C312 242 340 248 360 256V280H0V256Z" fill="#C84B16" fillOpacity="0.85" />
      </svg>
    </div>
  );
}

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B16]';

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const modalTriggerRef = useRef<HTMLButtonElement>(null);
  const copyTimeoutRef = useRef<number | undefined>(undefined);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 600], [0, reduceMotion ? 0 : 70]);

  const t = TRANSLATIONS[lang];

  const filteredSkills = SKILLS.filter((skill) => (skillFilter === 'all' ? true : skill.category === skillFilter));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', TRANSLATIONS[lang].metaDescription);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignoré : la langue ne sera simplement pas mémorisée
    }
  }, [lang]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProjectModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Fenêtre modale : focus à l'ouverture, Tab piégé dedans, page bloquée,
  // puis retour du focus sur le bouton d'origine à la fermeture.
  useEffect(() => {
    if (!projectModalOpen) return;
    const modal = modalRef.current;
    const trigger = modalTriggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const getFocusable = () =>
      Array.from(
        modal?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
    getFocusable()[0]?.focus();

    const trapTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const items = getFocusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', trapTab);

    return () => {
      document.removeEventListener('keydown', trapTab);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [projectModalOpen]);

  useEffect(() => () => window.clearTimeout(copyTimeoutRef.current), []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedEmail(true);
      window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const closeMobileAndNavigate = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const sectionRevealProps = {
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.6, ease: EASE },
  };

  const sectionClass = 'max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 border-b border-[#E8D5BC]';
  const h2Class = 'font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#2B1D14]';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FBF5EB] text-[#2B1D14] overflow-x-clip">
        <ScrollProgress />
        <header className="sticky top-0 z-40 bg-[#FBF5EB]/95 backdrop-blur-sm border-b border-[#E8D5BC]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
            <a
              href="#accueil"
              className={`font-display text-lg font-bold tracking-tight text-[#2B1D14] whitespace-nowrap shrink-0 rounded-full px-1 ${focusRing}`}
            >
              Portfolio<span className="text-[#C84B16]">.</span>
            </a>

            <nav aria-label={t.navLabel} className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5C4738]">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`hover:text-[#C84B16] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 rounded-full px-1 ${focusRing}`}
                >
                  {t.nav[item.key]}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#contact"
                className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-white bg-[#C84B16] hover:bg-[#A93B0E] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 ${focusRing} focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF5EB]`}
              >
                {t.nav.cta}
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
                className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E2CCB0] bg-[#FFFDF9] text-[#2B1D14] hover:bg-[#F5E9D6] transition-colors duration-150 ${focusRing}`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-[#E8D5BC] bg-[#FFFDF9] px-4 py-4 rounded-b-3xl shadow-md">
              <nav aria-label={t.mobileNavLabel} className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => closeMobileAndNavigate(item.id)}
                    className="w-full text-left px-4 py-3 text-base font-medium text-[#4A372B] hover:text-[#2B1D14] hover:bg-[#FBF2E3] rounded-2xl transition-colors min-h-[44px]"
                  >
                    {t.nav[item.key]}
                  </button>
                ))}
              </nav>
            </div>
          )}
        </header>

        <main className="flex-1">
          {/* Accueil */}
          <section
            id="accueil"
            className="relative isolate max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-[#E8D5BC]"
          >
            {/* Halos de couleur qui dérivent lentement en arrière-plan */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <motion.div
                className="absolute -top-24 right-0 w-[28rem] h-[28rem] rounded-full bg-[#F2C999]/45 blur-3xl"
                animate={{ x: [0, 50, -30, 0], y: [0, 40, -20, 0], scale: [1, 1.12, 0.95, 1] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-[#BBDCC9]/45 blur-3xl"
                animate={{ x: [0, -30, 40, 0], y: [0, -40, 20, 0], scale: [1, 0.92, 1.1, 1] }}
                transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <motion.div
              variants={heroItem}
              initial="hidden"
              animate="show"
              className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
                <p className="text-[#1F6A43]">{t.hero.role}</p>
                <p className="inline-flex items-center gap-1 text-[#785E4C] font-medium">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.hero.location}
                </p>
              </div>

              <div
                role="group"
                aria-label={t.langToggleLabel}
                className="inline-flex items-center gap-1 p-1 bg-[#F3E6D3] border border-[#E5CEB0] rounded-full shrink-0"
              >
                <span aria-hidden="true" className="pl-2.5 pr-1 text-[#785E4C] flex items-center">
                  <Languages className="w-3.5 h-3.5" />
                </span>
                {(['fr', 'en'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap min-h-[34px] ${focusRing} ${
                      lang === code ? 'bg-[#C84B16] text-white shadow-xs' : 'text-[#5C4738] hover:text-[#2B1D14]'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <motion.div
                variants={heroContainer}
                initial="hidden"
                animate="show"
                className="lg:col-span-7 flex flex-col justify-center"
              >
                {/* Le nom apparaît mot par mot, en glissant depuis le bas */}
                <h1
                  className="font-display font-bold tracking-tight text-[#2B1D14] leading-[1.08] mb-4 max-w-2xl"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
                >
                  <motion.span variants={heroContainer} className="flex flex-wrap gap-x-[0.28em]">
                    {['Amadou', 'Sekou', 'Halidou'].map((word, i) => (
                      <span key={word} className="inline-block overflow-hidden pb-[0.08em]">
                        <motion.span
                          variants={nameWord}
                          className={`inline-block ${i === 2 ? 'text-[#C84B16]' : ''}`}
                        >
                          {word}
                        </motion.span>
                      </span>
                    ))}
                  </motion.span>
                </h1>

                <motion.p
                  variants={heroItem}
                  className="font-display text-xl sm:text-2xl font-semibold text-[#2B1D14] mb-5"
                >
                  {t.hero.buildPrefix} <RotatingWords words={t.hero.words} />
                </motion.p>

                <motion.p variants={heroItem} className="text-base sm:text-lg text-[#5C4738] leading-relaxed max-w-xl mb-8">
                  {t.hero.intro}
                </motion.p>

                <motion.div variants={heroItem} className="flex flex-wrap items-center gap-4">
                  <motion.a
                    href="#projets"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className={`group relative overflow-hidden inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#C84B16] hover:bg-[#A93B0E] rounded-full shadow-lg shadow-[#C84B16]/25 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] ${focusRing} focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF5EB]`}
                  >
                    {/* Reflet lumineux qui traverse le bouton au survol */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-white/25 translate-x-[-100%] group-hover:translate-x-[350%] transition-transform duration-700"
                    />
                    {t.hero.ctaProjects}
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.a>
                  <motion.a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#1F6A43] bg-[#FFFDF9] border border-[#C9DEC9] hover:bg-[#EAF4EE] hover:border-[#1F6A43]/40 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6A43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF5EB]"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </motion.a>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: EASE }}
                className="lg:col-span-5 flex relative"
              >
                {/* Badge flottant */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: [0, -8, 0] }}
                  transition={{
                    opacity: { delay: 1.1, duration: 0.5 },
                    y: { delay: 1.1, duration: 4, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="absolute -bottom-4 left-4 sm:-left-6 z-10 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#FFFDF9] border border-[#E8D5BC] shadow-lg text-sm font-semibold text-[#2B1D14]"
                >
                  {/* Point vert qui pulse, comme un statut « en ligne » */}
                  <span className="relative flex w-3 h-3 shrink-0" aria-hidden="true">
                    <motion.span
                      className="absolute inset-0 rounded-full bg-[#2E9D5B]"
                      animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                    />
                    <span className="relative w-3 h-3 rounded-full bg-[#2E9D5B]" />
                  </span>
                  {t.hero.badge}
                </motion.div>

                <div className="w-full rounded-[2rem] overflow-hidden border-2 border-[#E8D5BC] bg-[#F4E6D2] aspect-[4/3] lg:aspect-auto lg:min-h-[340px] shadow-xl shadow-[#2B1D14]/10">
                  {!heroImgError ? (
                    <motion.img
                      src={heroImageUrl}
                      alt={t.hero.imageAlt}
                      onError={() => setHeroImgError(true)}
                      style={{ y: photoY, scale: 1.12 }}
                      className="w-full h-full object-cover object-[center_75%]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7E3C6] to-[#EBC89D]">
                      <div className="w-16 h-16 rounded-full bg-[#FFFDF9] flex items-center justify-center mb-3 text-[#C84B16]">
                        <Code2 className="w-8 h-8" />
                      </div>
                      <p className="font-display font-semibold text-[#2B1D14]">Amadou Sekou Halidou</p>
                      <p className="text-sm text-[#5C4738] mt-1">{t.hero.role}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </section>

          {/* À propos */}
          <motion.section id="biographie" {...sectionRevealProps} className={sectionClass}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="text-sm font-semibold text-[#B97311] mb-2">{t.bio.kicker}</p>
                <h2 className={h2Class}>{t.bio.title}</h2>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.article
                  {...revealUp(0.05)}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  className="bg-[#FFFDF9] border border-[#E8D5BC] rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between hover:shadow-xl hover:shadow-[#C84B16]/10 transition-shadow duration-300"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#C84B16] mb-3">{t.bio.presentationTitle}</h3>
                    <p className="text-[#5C4738] leading-relaxed whitespace-pre-line">{t.bio.presentationBody}</p>
                  </div>
                  <p className="text-xs text-[#785E4C] mt-6 pt-4 border-t border-[#F1E4D1]">{t.bio.presentationMeta}</p>
                </motion.article>

                <motion.article
                  {...revealUp(0.2)}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  className="bg-[#F3F8F4] border border-[#CBE0D1] rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between hover:shadow-xl hover:shadow-[#1F6A43]/10 transition-shadow duration-300"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#1F6A43] mb-3">{t.bio.learningTitle}</h3>
                    <div className="space-y-3 text-[#46574C] leading-relaxed">
                      <p>{t.bio.learningBody1}</p>
                      <p>{t.bio.learningBody2}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#3C694F] mt-6 pt-4 border-t border-[#D6E7DB]">{t.bio.learningMeta}</p>
                </motion.article>
              </div>
            </div>
          </motion.section>

          {/* Parcours */}
          <motion.section id="parcours" {...sectionRevealProps} className={sectionClass}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="text-sm font-semibold text-[#1F6A43] mb-2">{t.education.kicker}</p>
                <h2 className={h2Class}>{t.education.title}</h2>
              </div>

              <ol className="lg:col-span-8 relative border-l-2 border-[#E8D5BC] ml-3 space-y-8">
                {/* La ligne du parcours se dessine au défilement */}
                <motion.span
                  aria-hidden="true"
                  className="absolute -left-[2px] top-0 bottom-0 w-0.5 origin-top bg-gradient-to-b from-[#C84B16] via-[#D4891A] to-[#1F6A43]"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 1.4, ease: EASE }}
                />
                {EDUCATION.map((item, i) => (
                  <motion.li
                    key={item.period}
                    className="relative pl-8"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.15, ease: EASE }}
                  >
                    {item.current && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-[#C84B16]/40"
                        animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                        item.current
                          ? 'bg-[#C84B16] border-[#C84B16] text-white'
                          : 'bg-[#FFFDF9] border-[#E8D5BC] text-[#A8650B]'
                      }`}
                    >
                      <GraduationCap className="w-4 h-4" />
                    </span>
                    <article className="bg-[#FFFDF9] border border-[#E8D5BC] rounded-[2rem] p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <p className="text-sm font-semibold text-[#A8650B]">{item.period}</p>
                        {item.current && (
                          <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-[#E6F3EC] text-[#1F6A43] border border-[#BBDCC9]">
                            {t.education.current}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#2B1D14] leading-snug">
                        {item.degree[lang]}
                      </h3>
                      {item.school && <p className="text-[#5C4738] mt-1">{item.school[lang]}</p>}
                      <p className="text-sm text-[#1F6A43] font-medium mt-3">{item.status[lang]}</p>
                      {item.topics && (
                        <div className="mt-4 pt-4 border-t border-[#F1E4D1]">
                          <p className="text-xs font-semibold text-[#785E4C] mb-1.5">{t.education.topicsLabel}</p>
                          <p className="text-sm text-[#5C4738] leading-relaxed">{item.topics[lang]}</p>
                        </div>
                      )}
                    </article>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.section>

          {/* Projets */}
          <motion.section id="projets" {...sectionRevealProps} className={sectionClass}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-sm font-semibold text-[#C84B16] mb-2">{t.projects.kicker}</p>
                <h2 className={h2Class}>{t.projects.title}</h2>
              </div>
              <p className="text-sm text-[#785E4C]">{t.projects.subtitle}</p>
            </div>

            {/* Projet phare : Ministère */}
            <motion.article
              {...revealUp(0)}
              className="group bg-[#FFFDF9] border border-[#E8D5BC] rounded-[2rem] overflow-hidden flex flex-col sm:flex-row mb-6 hover:shadow-2xl hover:shadow-[#C84B16]/10 transition-shadow duration-500"
            >
              <div className="sm:w-2/5 shrink-0 overflow-hidden">
                <div className="h-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <SahelProjectIllustration />
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#785E4C] mb-3">
                    <span>{t.projects.p1Org}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.projects.p1Type}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2B1D14] leading-snug mb-3">
                    {t.projects.p1Title}
                  </h3>
                  <p className="text-[#5C4738] text-sm sm:text-base leading-relaxed">{t.projects.p1Desc}</p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#F1E4D1]">
                  <button
                    ref={modalTriggerRef}
                    type="button"
                    onClick={() => setProjectModalOpen(true)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#C84B16] bg-[#FCEAE0] hover:bg-[#F8D8C6] rounded-full transition-colors duration-150 min-h-[40px] ${focusRing}`}
                  >
                    {t.projects.p1Button}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>

            {/* Projets GitHub */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REPO_PROJECTS.map((project, i) => {
                const title = project.title[lang];
                return (
                  <motion.div key={project.repo} {...revealUp(i * 0.12)} className="h-full">
                  <TiltCard className="h-full">
                  <article className="group h-full overflow-hidden bg-[#FFFDF9] border border-[#E8D5BC] rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between hover:border-[#D7B98E] hover:shadow-2xl hover:shadow-[#2B1D14]/10 transition-[border-color,box-shadow] duration-300">
                    <div>
                      {project.image && (
                        <div className="-mx-6 -mt-6 sm:-mx-7 sm:-mt-7 mb-5 aspect-[16/10] overflow-hidden border-b border-[#E8D5BC] bg-[#F4E6D2]">
                          <img
                            src={project.image}
                            alt={`${t.projects.screenshotAlt} : ${title}`}
                            loading="lazy"
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div
                        className={`w-11 h-11 rounded-full border flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12 ${ACCENT_CLASSES[project.accent]}`}
                      >
                        <Github className="w-5 h-5" />
                      </div>
                      <p className="text-xs text-[#785E4C] mb-1">{project.kind[lang]}</p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#2B1D14] mb-2">{title}</h3>
                      <p className="text-sm text-[#5C4738] leading-relaxed">{project.desc[lang]}</p>
                      <ul className="flex flex-wrap gap-1.5 mt-4">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="px-2.5 py-1 text-xs font-medium rounded-full bg-[#F5E9D6] text-[#4A372B]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 pt-5 border-t border-[#F1E4D1] flex flex-wrap items-center gap-x-5 gap-y-2">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 text-sm font-semibold text-[#C84B16] hover:text-[#A93B0E] hover:underline underline-offset-4 rounded-full ${focusRing}`}
                        >
                          <Globe className="w-4 h-4" />
                          {t.projects.viewDemo}
                        </a>
                      )}
                      <a
                        href={`${GITHUB_URL}/${project.repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6A43] hover:text-[#175233] hover:underline underline-offset-4 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6A43]"
                      >
                        {t.projects.viewCode}
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </article>
                  </TiltCard>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-8 flex justify-center">
              <a
                href={`${GITHUB_URL}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1F6A43] bg-[#FFFDF9] border border-[#C9DEC9] hover:bg-[#EAF4EE] rounded-full transition-colors duration-150 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6A43]"
              >
                <Github className="w-4 h-4" />
                {t.projects.allRepos}
              </a>
            </div>
          </motion.section>

          {/* Compétences */}
          <motion.section id="competences" {...sectionRevealProps} className={sectionClass}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-sm font-semibold text-[#1F6A43] mb-2">{t.skills.kicker}</p>
                <h2 className={h2Class}>{t.skills.title}</h2>
              </div>

              <div
                role="group"
                aria-label={t.skills.filterLabel}
                className="inline-flex items-center gap-1.5 p-1.5 bg-[#F3E6D3] border border-[#E5CEB0] rounded-full self-start md:self-auto overflow-x-auto max-w-full"
              >
                {SKILL_FILTERS.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSkillFilter(filter)}
                    aria-pressed={skillFilter === filter}
                    className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] ${focusRing} ${
                      skillFilter === filter ? 'bg-[#C84B16] text-white shadow-xs' : 'text-[#5C4738] hover:text-[#2B1D14]'
                    }`}
                  >
                    {t.skills[filter]} ({countSkills(filter)})
                  </button>
                ))}
              </div>
            </div>

            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, i) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name.fr}
                    layout
                    initial={{ opacity: 0, scale: 0.85, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.4, delay: i * 0.03, ease: EASE }}
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                    className="group bg-[#FFFDF9] border border-[#E8D5BC] rounded-3xl p-5 flex items-center gap-4 hover:border-[#D7B98E] hover:shadow-lg hover:shadow-[#2B1D14]/5 transition-[border-color,box-shadow] duration-200"
                  >
                    <div
                      className={`w-12 h-12 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12 ${ACCENT_CLASSES[skill.accent]}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-[#2B1D14] text-base">{skill.name[lang]}</h3>
                      <p className="text-xs text-[#785E4C] mt-0.5">{skill.detail[lang]}</p>
                    </div>
                  </motion.div>
                );
              })}
              </AnimatePresence>
            </motion.div>
          </motion.section>

          {/* Contact */}
          <motion.section
            id="contact"
            {...sectionRevealProps}
            className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-[#B97311] mb-2">{t.contact.kicker}</p>
                <h2 className={`${h2Class} mb-3`}>{t.contact.title}</h2>
                <p className="text-[#5C4738] leading-relaxed">{t.contact.subtitle}</p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* WhatsApp : carte pleine largeur, le moyen de contact le plus direct */}
                <motion.div
                  {...revealUp(0)}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  className="sm:col-span-2 bg-[#EEF8F1] border border-[#BBDCC9] rounded-[2rem] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:shadow-xl hover:shadow-[#1F8A4C]/15 transition-shadow duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-full bg-[#1F8A4C] text-white flex items-center justify-center">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#3C694F] mb-0.5">WhatsApp</p>
                      <p className="font-display text-lg font-semibold text-[#2B1D14] whitespace-nowrap">{WHATSAPP_DISPLAY}</p>
                    </div>
                  </div>
                  <motion.a
                    href={whatsappLink(t.contact.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1F8A4C] hover:bg-[#18703D] rounded-full shadow-lg shadow-[#1F8A4C]/25 transition-colors duration-150 whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F8A4C] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t.contact.whatsappCta}
                  </motion.a>
                </motion.div>

                <motion.div
                  {...revealUp(0.05)}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  className="bg-[#FFFDF9] border border-[#E8D5BC] rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between hover:shadow-xl hover:shadow-[#C84B16]/10 transition-shadow duration-300"
                >
                  <div>
                    <div className="w-12 h-12 rounded-full bg-[#FCEAE0] text-[#C84B16] border border-[#F4C8AE] flex items-center justify-center mb-4">
                      <Mail className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-medium text-[#785E4C] mb-1">{t.contact.emailLabel}</p>
                    <p className="font-display font-semibold text-[#2B1D14] break-all mb-5">{EMAIL}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${EMAIL}`}
                      className={`inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-[#C84B16] hover:bg-[#A93B0E] rounded-full transition-colors duration-150 whitespace-nowrap min-h-[40px] ${focusRing} focus-visible:ring-offset-2`}
                    >
                      {t.contact.sendEmail}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#4A372B] bg-[#F5E9D6] hover:bg-[#ECD8BA] rounded-full transition-colors duration-150 whitespace-nowrap min-h-[40px] ${focusRing}`}
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1F6A43]" />
                          {t.contact.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          {t.contact.copy}
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  {...revealUp(0.18)}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  className="bg-[#FFFDF9] border border-[#CBE0D1] rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between hover:shadow-xl hover:shadow-[#1F6A43]/10 transition-shadow duration-300"
                >
                  <div>
                    <div className="w-12 h-12 rounded-full bg-[#E6F3EC] text-[#1F6A43] border border-[#BBDCC9] flex items-center justify-center mb-4">
                      <Github className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-medium text-[#785E4C] mb-1">GitHub</p>
                    <p className="font-display font-semibold text-[#2B1D14] break-all mb-5">github.com/{GITHUB_USER}</p>
                  </div>

                  <div>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-[#1F6A43] hover:bg-[#175233] rounded-full transition-colors duration-150 whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6A43] focus-visible:ring-offset-2"
                    >
                      {t.contact.visitProfile}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>
        </main>

        <footer className="border-t border-[#E8D5BC] bg-[#FFFDF9]">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#785E4C]">
            <p>© {new Date().getFullYear()} Amadou Sekou Halidou</p>
            <div className="flex flex-wrap items-center gap-6">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#1F6A43] transition-colors">
                GitHub
              </a>
              <a
                href={whatsappLink(t.contact.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1F8A4C] transition-colors"
              >
                WhatsApp
              </a>
              <a href={`mailto:${EMAIL}`} className="hover:text-[#C84B16] transition-colors">
                {EMAIL}
              </a>
            </div>
          </div>
        </footer>

        {/* Détail du projet Ministère */}
        <AnimatePresence>
        {projectModalOpen && (
          <motion.div
            key="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1D14]/60 backdrop-blur-xs"
            onClick={() => setProjectModalOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              ref={modalRef}
              className="bg-[#FFFDF9] border border-[#E8D5BC] rounded-[2rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <SahelProjectIllustration />
                <button
                  type="button"
                  onClick={() => setProjectModalOpen(false)}
                  aria-label={t.projects.closeModal}
                  className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FFFDF9]/95 text-[#2B1D14] border border-[#E8D5BC] flex items-center justify-center hover:bg-white transition-colors ${focusRing}`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs text-[#785E4C] mb-2">
                  <span>{t.projects.p1Org}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.projects.p1ModalStatus}</span>
                </div>
                <h3 id="project-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#2B1D14] mb-3">
                  {t.projects.p1ModalTitle}
                </h3>
                <p className="text-[#5C4738] leading-relaxed mb-6">{t.projects.p1ModalDesc}</p>
                <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#F1E4D1]">
                  <button
                    type="button"
                    onClick={() => setProjectModalOpen(false)}
                    className={`px-5 py-2.5 text-sm font-semibold text-[#4A372B] bg-[#F5E9D6] hover:bg-[#ECD8BA] rounded-full transition-colors min-h-[40px] ${focusRing}`}
                  >
                    {t.projects.close}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
