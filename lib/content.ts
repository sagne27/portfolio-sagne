// Contenu du portfolio : un seul endroit à modifier pour mettre le site à jour.

export const SITE_URL = "https://dylansagne.vercel.app";

export const person = {
  fullName: "N'Dri Anicet Dylan SAGNE",
  shortName: "Dylan SAGNE",
  givenName: "N'Dri Anicet Dylan",
  familyName: "SAGNE",
  initials: "DS",
  role: "Chef de projet informatique",
  subRole: "Développeur Java · Spring Boot",
  email: "anicetdylan.ad@gmail.com",
  location: "Yopougon, Abidjan · Côte d'Ivoire",
  github: "https://github.com/sagne27",
  description:
    "Chef de projet informatique et développeur Java / Spring Boot à Abidjan. Plateformes fintech, applications bancaires, architecture hexagonale.",
  shareDescription:
    "Du besoin client à la mise en production : coordination d'équipe, Java / Spring Boot, architecture hexagonale.",
};

export const nav = [
  { href: "#profil", label: "Profil" },
  { href: "#competences", label: "Compétences" },
  { href: "#parcours", label: "Parcours" },
  { href: "#projets", label: "Projets" },
  { href: "#contact", label: "Contact" },
];

export const roadmapSteps = [
  "Recueil du besoin",
  "Spécifications",
  "Développement",
  "Recette",
  "Mise en production",
];

export type Stat = { value: string; count?: number; label: string[] };
export const stats: Stat[] = [
  { value: "5", count: 5, label: ["ans chez IT Centrex", "(stage compris)"] },
  { value: "15", count: 15, label: ["projets et services", "développés"] },
  { value: "2025", label: ["chef de projet", "informatique"] },
  { value: "Fintech", label: ["écosystème", "GIM-UEMOA"] },
];

export const values = [
  { title: "Organisé", text: "Un planning clair, des jalons suivis, des aléas anticipés." },
  { title: "Rigoureux", text: "Des spécifications précises avant la première ligne de code." },
  { title: "À l'écoute", text: "Le besoin réel du client guide chaque décision." },
];

export const skills = [
  {
    title: "Gestion de projet",
    items: [
      "Planification et suivi des jalons",
      "Analyse et recueil des besoins",
      "Coordination d'équipe",
      "Suivi des délais et du budget",
      "Amélioration continue",
    ],
  },
  { title: "Back-end", items: ["Java", "Spring Boot", "Spring Security", "API REST"] },
  { title: "Front-end", items: ["JSF / PrimeFaces", "JoinFaces", "HTML5", "CSS3", "JavaScript"] },
  { title: "Architecture", items: ["Hexagonale (Ports & Adapters)", "MVC"] },
  { title: "Sécurité", items: ["OAuth2", "Keycloak", "JWT", "OWASP"] },
  { title: "Données & livraison", items: ["MySQL", "PostgreSQL", "Oracle", "GitHub Actions"] },
  { title: "Conception", items: ["UML", "Merise", "PowerAMC", "Figma"] },
];

export const experiences = [
  {
    period: "03/2025 · aujourd'hui",
    badge: "CDI",
    title: "Chef de projet informatique",
    org: "IT Centrex · Abidjan",
    current: true,
    points: [
      "Coordination de l'équipe de développement : planification, suivi des jalons et ajustement du planning selon les aléas.",
      "Recueil et analyse des besoins clients, traduits en spécifications et solutions techniques.",
      "Suivi des délais et du budget ; amélioration continue des processus internes de l'équipe.",
      "Revue de fin de programme GIMpay : 35 plateformes, près de 1 000 tests, dossiers de livraison, cahiers de recette et guides utilisateurs.",
    ],
  },
  {
    period: "08/2022 · 03/2025",
    badge: "CDI",
    title: "Développeur d'applications Java / Spring Boot",
    org: "IT Centrex · Abidjan",
    points: [
      "Conception et développement d'applications web conformes au cahier des charges.",
      "Évolution d'applications existantes : optimisation du code, mise à niveau des interfaces.",
      "Support technique aux utilisateurs : diagnostic des anomalies et résolution des incidents.",
    ],
  },
  {
    period: "08/2021 · 08/2022",
    badge: "Stage",
    title: "Stagiaire développeur",
    org: "IT Centrex · Abidjan",
    points: [
      "Appui opérationnel aux équipes sur des projets clients, sous la supervision d'un développeur.",
      "Mise à jour et suivi des données dans les logiciels internes.",
    ],
  },
  {
    period: "01/2020 · 01/2021",
    title: "Opérateur de saisie",
    org: "MTN · Abidjan",
    points: ["Saisie, contrôle de conformité et correction de données dans les systèmes internes."],
  },
];

export const projects = [
  {
    name: "GIMpay",
    schema: [{ t: "Usager", s: "mobile · web" }, { t: "GIMpay", s: "35 plateformes" }, { t: "Banques", s: "règlement" }],
    tag: "Fintech",
    meta: "GIM-UEMOA",
    featured: true,
    text: "Programme fintech de l'écosystème GIM-UEMOA : 35 plateformes en architecture hexagonale avec Spring Boot. J'ai développé plusieurs de ses services et mené la revue de fin de programme.",
    stack: ["Java", "Spring Boot", "Architecture hexagonale", "Keycloak"],
    link: { href: "#gimpay", label: "Voir l'étude de cas" },
  },
  {
    name: "SMS Banking",
    schema: [{ t: "Client", s: "requête SMS" }, { t: "SMS Banking", s: "module" }, { t: "BDT Online", s: "réponse" }],
    tag: "Banque en ligne",
    meta: "BDT Online",
    text: "Module SMS Banking de la plateforme de banque en ligne BDT Online.",
    stack: ["Spring Boot", "SMS"],
  },
  {
    name: "BDT Finance",
    schema: [{ t: "Investisseur", s: "souscription" }, { t: "BDT Finance", s: "titres publics" }, { t: "Trésor", s: "émission" }],
    tag: "Banque",
    meta: "Trésor public",
    featured: true,
    text: "Gestion et vente des bons et obligations du Trésor public.",
    stack: ["Spring Boot", "Titres publics"],
  },
  {
    name: "SynotaV3",
    schema: [{ t: "Entreprise", s: "dossier" }, { t: "Notation", s: "scoring" }, { t: "Décision", s: "prêt bancaire" }],
    tag: "Crédit",
    meta: "Scoring",
    text: "Système de notation des entreprises pour l'attribution de prêts bancaires.",
    stack: ["Spring Boot", "JSF / PrimeFaces", "JasperReports"],
  },
  {
    name: "Suite TimeFlow",
    schema: [{ t: "Keycloak", s: "identité" }, { t: "TimeFlow", s: "activité" }, { t: "Licentia", s: "licences" }],
    tag: "Outils internes",
    meta: "IT Centrex",
    featured: true,
    text: "TimeFlow (suivi d'activité, validations, congés, planning Gantt), Licentia (clients et licences signées) et un Keycloak commun comme fournisseur d'identité.",
    stack: ["Spring Boot 3", "JSF / PrimeFaces", "Keycloak", "Docker"],
  },
  {
    name: "Unic Digital Proxy",
    schema: [{ t: "Canaux", s: "web · mobile" }, { t: "Proxy", s: "services" }, { t: "Banque", s: "cœur bancaire" }],
    tag: "Banque digitale",
    meta: "Services",
    text: "Services de banque numérique : abonnements, agences, autorisations de retrait et ayants droit.",
    stack: ["Java", "Spring Boot", "Architecture hexagonale"],
  },
  {
    name: "Enotify",
    schema: [{ t: "Métier", s: "événements" }, { t: "Enotify", s: "file d'envoi" }, { t: "Envoi", s: "SMS · e-mail" }],
    tag: "Communication",
    meta: "SMS · e-mail",
    text: "Plateforme de gestion et d'envoi de SMS et d'e-mails.",
    stack: ["SMS", "E-mail"],
  },
  {
    name: "Gproj",
    schema: [{ t: "Projets", s: "tâches" }, { t: "Gproj", s: "suivi" }, { t: "Évaluation", s: "indicateurs" }],
    tag: "Pilotage",
    meta: "Interne",
    text: "Gestion des projets et suivi d'évaluation.",
    stack: ["Spring Boot", "JSF / PrimeFaces", "Spring Security"],
  },
  {
    name: "PowerProject",
    schema: [{ t: "Équipes", s: "saisie" }, { t: "PowerProject", s: "gestion" }, { t: "Exports", s: "Excel" }],
    tag: "Pilotage",
    meta: "Gestion",
    text: "Application de gestion, de suivi d'évaluation et de projet, avec exports Excel.",
    stack: ["Spring Boot", "JSF / PrimeFaces", "Apache POI"],
  },
];

export const education = [
  { period: "À partir d'octobre 2026", title: "Master Génie Logiciel", school: "AGITEL Formation · Abidjan" },
  { period: "2017 · 2020", title: "Licence Génie Logiciel", school: "Groupe Cefiat · Abidjan" },
  { period: "2017", title: "Baccalauréat série D", school: "Lycée Moderne Yopougon Andokoi · Abidjan" },
];

export const extras = {
  languages: "Français courant, anglais intermédiaire",
  hobbies: "Football, lecture, natation",
};

// Étude de cas GIMpay : uniquement des éléments publiables (aucun résultat de revue, aucune donnée client).
export const caseStudy = {
  title: "GIMpay : la revue de fin de programme",
  intro:
    "GIMpay réunit les plateformes fintech de l'écosystème GIM-UEMOA. En fin de programme, j'ai mené la revue de l'ensemble des livrables pour la direction du programme : vérifier ce qui est livré, le prouver par des tests et organiser la suite.",
  figures: [
    { value: "35", count: 35, label: "plateformes revues" },
    { value: "~1 000", label: "tests écrits ou repris" },
    { value: "17", count: 17, label: "cahiers de recette" },
    { value: "18", count: 18, label: "guides utilisateurs" },
  ],
  steps: [
    {
      title: "Revue de code et tests",
      text: "Une revue de code par plateforme. Chaque anomalie est démontrée par un test automatisé qui échoue tant qu'elle n'est pas corrigée.",
    },
    {
      title: "Dossiers de livraison",
      text: "Pour chaque plateforme : fiche de synthèse, spécifications avec diagrammes UML, registres de tests unitaires, d'intégration et de charge (JMeter).",
    },
    {
      title: "Suivi et vérification",
      text: "Registre consolidé, rapprochement avec le journal de recette, réexécution des tests sur les dernières versions du code à chaque étape.",
    },
    {
      title: "Recette et documentation",
      text: "Cahiers de recette par application, guides utilisateurs au format client (PDF et Word) produits à partir d'une source unique.",
    },
    {
      title: "Plan de remédiation",
      text: "Synthèse transverse pour la direction du programme : thèmes communs, priorités et plan d'action pour les équipes projet.",
    },
  ],
  services: [
    { name: "GIMregistrar", text: "Référentiel des contributeurs : services, devises, tarifs et frais par pays." },
    { name: "GIMpay Java SDK", text: "SDK Java 17 pour intégrer les services de paiement GIMpay." },
    { name: "GIMarchivage", text: "Archivage de fichiers et de répertoires." },
    { name: "Back-office unifié", text: "Back-office commun aux plateformes GIMpay." },
    { name: "DSC Registre émetteurs", text: "Registre des émetteurs du service de découverte." },
    { name: "Token Vault", text: "Coffre de jetons d'identité et gestion de leur expiration." },
  ],
  domains: [
    "Paiement et portefeuilles",
    "KYC et identité numérique",
    "Tokenisation",
    "Émission de cartes et cartes virtuelles",
    "Back-office financier",
    "Fidélité",
    "Consentement",
    "Notifications SMS et e-mail",
    "Archivage de documents",
    "Gestion des terminaux",
    "Facturation",
    "Sécurité et habilitations",
  ],
  tools: ["Spring Boot", "JUnit", "Tests d'intégration", "JMeter", "Keycloak", "Maven", "Git", "UML"],
};
