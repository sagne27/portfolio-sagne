// Contenu du portfolio en français. La version anglaise (content-en.ts) suit exactement la même forme.

export const SITE_URL = "https://dylansagne.vercel.app";

export type Locale = "fr" | "en";

const contacts = {
  email: "anicetdylan.ad@gmail.com",
  github: "https://github.com/sagne27",
  linkedin: "https://www.linkedin.com/in/anicet-dylan-sagne-a327a7240/",
};

export const fr = {
  locale: "fr" as Locale,
  path: "/",
  ogLocale: "fr_FR",
  person: {
    fullName: "N'Dri Anicet Dylan SAGNE",
    shortName: "Dylan SAGNE",
    givenName: "N'Dri Anicet Dylan",
    familyName: "SAGNE",
    initials: "DS",
    role: "Chef de projet informatique",
    subRole: "Développeur Java · Spring Boot",
    location: "Yopougon, Abidjan · Côte d'Ivoire",
    ...contacts,
    description:
      "Chef de projet informatique et développeur Java / Spring Boot à Abidjan. Plateformes fintech, applications bancaires, architecture hexagonale.",
    shareDescription:
      "Du besoin client à la mise en production : coordination d'équipe, Java / Spring Boot, architecture hexagonale.",
    ogAlt: "Dylan SAGNE, chef de projet informatique et développeur Java / Spring Boot à Abidjan",
    ldDescription:
      "Chef de projet informatique et développeur Java / Spring Boot : plateformes fintech et applications bancaires en architecture hexagonale.",
  },

  ui: {
    skip: "Aller au contenu",
    home: "Retour en haut",
    navLabel: "Navigation principale",
    theme: "Passer en thème clair ou sombre",
    themeTitle: "Thème clair ou sombre (T)",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    switchHref: "/en",
    switchLabel: "EN",
    switchAria: "EN, English version",
    statsLabel: "Quelques repères",
    role: "Rôle",
    languages: "Langues",
    hobbies: "Loisirs",
    copy: "Copier l'adresse",
    copied: "Adresse copiée :",
    top: "Haut de page ↑",
    toProfile: "Aller au profil",
  },

  hero: {
    available: "Disponible pour échanger",
    titleA: "Du besoin client à la ",
    titleEm: "mise en production",
    titleB: ", sans perdre le fil.",
    lead: "Plus de cinq ans chez IT Centrex : stagiaire, développeur Java / Spring Boot, puis chef de projet depuis mars 2025. Je coordonne l'équipe, je traduis les besoins en solutions techniques et je veille aux délais et au budget, sur des plateformes fintech et des applications bancaires.",
    ctaProjects: "Voir mes projets",
    ctaCv: "Télécharger mon CV",
    ctaContact: "Me contacter",
    cvHref: "/cv.pdf",
  },

  nav: [
    { href: "#profil", label: "Profil" },
    { href: "#competences", label: "Compétences" },
    { href: "#parcours", label: "Parcours" },
    { href: "#projets", label: "Projets" },
    { href: "#outils", label: "Outils" },
    { href: "#contact", label: "Contact" },
  ],

  roadmapSteps: ["Recueil du besoin", "Spécifications", "Développement", "Recette", "Mise en production"],

  stats: [
    { value: "5", count: 5, label: ["ans chez IT Centrex", "(stage compris)"] },
    { value: "15", count: 15, label: ["projets et services", "développés"] },
    { value: "2025", label: ["chef de projet", "informatique"] },
    { value: "Fintech", label: ["écosystème", "GIM-UEMOA"] },
  ] as { value: string; count?: number; label: string[] }[],

  profile: {
    kicker: "Profil",
    title: "Le lien entre le client, l'équipe et les délais.",
    p1: "Chef de projet informatique chez IT Centrex depuis mars 2025, après près de trois ans comme développeur Java / Spring Boot. Chef de projet sur la suite TimeFlow et sur des plateformes GIMpay, je conçois des plateformes fintech, des applications bancaires et des outils d'intégration en architecture hexagonale.",
    p2: "Avoir écrit le code m'aide à le piloter : je sais estimer une tâche, repérer un risque technique tôt et parler le même langage que les développeurs comme celui du client.",
    diagramLabel: "Schéma : le chef de projet relie le client et l'équipe technique",
    diagram: {
      top: "spécifier · planifier · suivre",
      client: ["Client", "besoins"],
      team: ["Équipe", "technique"],
      pm: ["Chef de projet", "coordination"],
      out: ["Livraison", "délais · budget · qualité"],
    },
  },

  values: [
    { title: "Organisé", text: "Un planning clair, des jalons suivis, des aléas anticipés." },
    { title: "Rigoureux", text: "Des spécifications précises avant la première ligne de code." },
    { title: "À l'écoute", text: "Le besoin réel du client guide chaque décision." },
  ],

  skillsHead: {
    kicker: "Compétences",
    title: "Piloter le projet, maîtriser la technique.",
    lead: "Deux casquettes qui se renforcent : la gestion de projet au quotidien et une base technique solide en Java.",
    craftKicker: "Ma façon de construire",
    craftTitle: "Le métier au cœur, la technique autour.",
    craftText:
      "Sur GIMpay et les applications bancaires, les règles métier vivent dans un domaine en Java pur. Écrans, API, base de données et envois de SMS sont des adaptateurs interchangeables : on fait évoluer une brique sans fragiliser les autres.",
    hexLabel: "Domaine",
    hexSub: "règles métier",
    hexSms: "SMS · e-mail",
    pmLoop: "suivi : délais · budget · risques",
    arch: {
      hexTitle: "Architecture hexagonale",
      mvcTitle: "MVC",
      ring: "Adaptateurs",
      ringSub: "Spring Boot · JPA · JSF",
      domain: "Domaine",
      domainSub: "Java pur",
      portIn: "port in",
      portOut: "port out",
      left: [{ t: "Utilisateur", s: "navigateur" }, { t: "Système", s: "appel REST" }],
      right: [{ t: "Base", s: "SQL" }, { t: "Partenaire", s: "SMS · API" }],
      hexLabel: "Architecture hexagonale : le domaine au centre, entouré de ports et d'adaptateurs",
      mvc: {
        user: { t: "Utilisateur", s: "navigateur" },
        ctrl: { t: "Contrôleur", s: "managed bean" },
        view: { t: "Vue", s: "page .xhtml" },
        model: { t: "Modèle", s: "entités · services" },
        click: "clic",
        action: "action",
        update: "met à jour",
        data: "données",
      },
      mvcLabel: "MVC : la vue transmet l'action au contrôleur, qui met à jour le modèle, dont les données reviennent à la vue",
    },
  },

  // Cycle d'un projet, détaillé dans la carte « Gestion de projet ».
  pmFlow: [
    { t: "Recueil du besoin", s: "ateliers avec le client" },
    { t: "Spécifications", s: "cahier des charges · maquettes" },
    { t: "Développement", s: "jalons · revue de code" },
    { t: "Recette", s: "tests · validation client" },
    { t: "Mise en production", s: "livraison · support" },
  ],

  skills: [
    {
      title: "Gestion de projet",
      schema: undefined,
      items: [
        "Planification et suivi des jalons",
        "Analyse et recueil des besoins",
        "Coordination d'équipe",
        "Suivi des délais et du budget",
        "Amélioration continue",
      ],
    },
    {
      title: "Back-end",
      items: ["Java", "Spring Boot", "Spring Security", "API REST"],
      schema: [{ t: "API REST", s: "contrôleurs" }, { t: "Spring Boot", s: "services" }, { t: "Domaine", s: "règles métier" }],
    },
    {
      title: "Front-end",
      items: ["JSF / PrimeFaces", "JoinFaces", "HTML5", "CSS3", "JavaScript"],
      schema: [{ t: "Écran", s: "PrimeFaces" }, { t: "Bean", s: "état de la vue" }, { t: "Façade", s: "cas d'usage" }],
    },
    {
      title: "Architecture",
      items: ["Hexagonale (Ports & Adapters)", "MVC"],
      kind: "arch",
    },
    {
      title: "Sécurité",
      items: ["OAuth2", "Keycloak", "JWT", "OWASP"],
      schema: [{ t: "Utilisateur", s: "connexion" }, { t: "Keycloak", s: "OAuth2 · JWT" }, { t: "Application", s: "rôles vérifiés" }],
    },
    {
      title: "Données & livraison",
      items: ["MySQL", "PostgreSQL", "Oracle", "GitHub Actions"],
      schema: [{ t: "Dépôt", s: "GitHub" }, { t: "Pipeline", s: "build · tests" }, { t: "Serveur", s: "base SQL" }],
    },
    {
      title: "Conception",
      items: ["UML", "Merise", "PowerAMC", "Figma"],
      schema: [{ t: "Besoin", s: "recueil" }, { t: "Modèle", s: "UML · Merise" }, { t: "Maquette", s: "Figma" }],
    },
  ] as { title: string; items: string[]; schema?: { t: string; s: string }[]; kind?: "arch" }[],

  timelineHead: { kicker: "Parcours", title: "De stagiaire à chef de projet, dans la même maison." },

  experiences: [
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
  ] as { period: string; badge?: string; title: string; org: string; current?: boolean; points: string[] }[],

  projectsHead: {
    kicker: "Projets",
    title: "Des applications pour la finance, la banque et les équipes.",
    lead: "Réalisés chez IT Centrex depuis 2022. Les projets sont présentés sans aucune donnée client ni détail interne.",
  },

  projects: [
    {
      name: "GIMpay",
      role: "Conception et développement de services ; chef de projet sur certaines plateformes",
      schema: [{ t: "Usager", s: "mobile · web" }, { t: "GIMpay", s: "35 plateformes" }, { t: "Banques", s: "règlement" }],
      tag: "Fintech",
      meta: "GIM-UEMOA",
      featured: true,
      text: "Programme fintech de l'écosystème GIM-UEMOA : 35 plateformes en architecture hexagonale avec Spring Boot. J'en ai développé plusieurs services : référentiel des contributeurs (GIMregistrar), SDK Java, archivage, back-office unifié, registre des émetteurs et coffre de jetons (Token Vault).",
      stack: ["Java", "Spring Boot", "Architecture hexagonale", "Keycloak"],
    },
    {
      name: "SMS Banking",
      role: "Conception et réalisation du module",
      schema: [{ t: "Client", s: "requête SMS" }, { t: "SMS Banking", s: "module" }, { t: "BDT Online", s: "réponse" }],
      tag: "Banque en ligne",
      meta: "BDT Online",
      text: "Module SMS Banking de la plateforme de banque en ligne BDT Online.",
      stack: ["Spring Boot", "SMS"],
    },
    {
      name: "BDT Finance",
      role: "Conception et réalisation",
      schema: [{ t: "Investisseur", s: "souscription" }, { t: "BDT Finance", s: "titres publics" }, { t: "Trésor", s: "émission" }],
      tag: "Banque",
      meta: "Trésor public",
      featured: true,
      text: "Gestion et vente des bons et obligations du Trésor public.",
      stack: ["Spring Boot", "Titres publics"],
    },
    {
      name: "SynotaV3",
      role: "Développement",
      schema: [{ t: "Entreprise", s: "dossier" }, { t: "Notation", s: "scoring" }, { t: "Décision", s: "prêt bancaire" }],
      tag: "Crédit",
      meta: "Scoring",
      text: "Système de notation des entreprises pour l'attribution de prêts bancaires.",
      stack: ["Spring Boot", "JSF / PrimeFaces", "JasperReports"],
    },
    {
      name: "Suite TimeFlow",
      role: "Chef de projet, conception et développement",
      schema: [{ t: "Keycloak", s: "identité" }, { t: "TimeFlow", s: "activité" }, { t: "Licentia", s: "licences" }],
      tag: "Outils internes",
      meta: "IT Centrex",
      featured: true,
      text: "TimeFlow (suivi d'activité, validations, congés, planning Gantt), Licentia (clients et licences signées) et un Keycloak commun comme fournisseur d'identité.",
      stack: ["Spring Boot 3", "JSF / PrimeFaces", "Keycloak", "Docker"],
    },
    {
      name: "Unic Digital Proxy",
      role: "Développement",
      schema: [{ t: "Canaux", s: "web · mobile" }, { t: "Proxy", s: "services" }, { t: "Banque", s: "cœur bancaire" }],
      tag: "Banque digitale",
      meta: "Services",
      text: "Services de banque numérique : abonnements, agences, autorisations de retrait et ayants droit.",
      stack: ["Java", "Spring Boot", "Architecture hexagonale"],
    },
    {
      name: "Enotify",
      role: "Développement",
      schema: [{ t: "Métier", s: "événements" }, { t: "Enotify", s: "file d'envoi" }, { t: "Envoi", s: "SMS · e-mail" }],
      tag: "Communication",
      meta: "SMS · e-mail",
      text: "Plateforme de gestion et d'envoi de SMS et d'e-mails.",
      stack: ["SMS", "E-mail"],
    },
    {
      name: "Gproj",
      role: "Développement",
      schema: [{ t: "Projets", s: "tâches" }, { t: "Gproj", s: "suivi" }, { t: "Évaluation", s: "indicateurs" }],
      tag: "Pilotage",
      meta: "Interne",
      text: "Gestion des projets et suivi d'évaluation.",
      stack: ["Spring Boot", "JSF / PrimeFaces", "Spring Security"],
    },
    {
      name: "PowerProject",
      role: "Développement",
      schema: [{ t: "Équipes", s: "saisie" }, { t: "PowerProject", s: "gestion" }, { t: "Exports", s: "Excel" }],
      tag: "Pilotage",
      meta: "Gestion",
      text: "Application de gestion, de suivi d'évaluation et de projet, avec exports Excel.",
      stack: ["Spring Boot", "JSF / PrimeFaces", "Apache POI"],
    },
  ] as {
    name: string;
    role: string;
    schema: { t: string; s: string }[];
    tag: string;
    meta: string;
    featured?: boolean;
    text: string;
    stack: string[];
  }[],

  toolsHead: {
    kicker: "Outils",
    title: "Des outils créés pour les équipes et les plateformes.",
    lead: "Des briques réutilisables que j'ai conçues pour intégrer plus vite et fiabiliser les échanges de données.",
  },

  // Outils créés : description fonctionnelle, sans configuration ni donnée interne.
  tools: [
    {
      name: "ApiExecutor",
      tag: "Intégration",
      meta: "GIMpay",
      role: "Conception et développement",
      text: "Moteur générique d'appel d'API : une plateforme lui transmet une configuration et il exécute l'appel vers l'API d'un partenaire, en gérant lui-même l'authentification. Un nouveau partenaire s'intègre par configuration, sans nouveau code.",
      features: [
        "Requête décrite par configuration : URL, verbe HTTP, en-têtes, paramètres, corps",
        "Authentification Basic, Bearer, clé d'API ou OAuth2 (client credentials, code d'autorisation, jeton de rafraîchissement)",
        "Cache des jetons d'accès pour éviter les authentifications inutiles",
        "API REST documentée avec OpenAPI (Swagger)",
      ],
      stack: ["Java", "Spring Boot", "REST", "OAuth2", "OpenAPI"],
      schema: {
        top: { t: "Plateforme métier", s: "appel REST + configuration" },
        core: "ApiExecutor",
        steps: [
          { t: "Configuration", s: "URL · verbe · en-têtes · corps" },
          { t: "Authentification", s: "Basic · Bearer · clé d'API · OAuth2" },
          { t: "Exécution", s: "requête HTTP · cache des jetons" },
        ],
        bottom: { t: "API partenaire", s: "banque · service tiers" },
        back: "réponse",
      },
    },
    {
      name: "DataSync",
      tag: "Données",
      meta: "Réplication",
      role: "Conception et développement",
      text: "Outil de synchronisation de données entre bases hétérogènes. Des jobs relient une base source à une base destination ; des tâches planifiées répliquent chaque table et n'appliquent que les lignes modifiées.",
      features: [
        "Bases Oracle, MySQL, MariaDB, PostgreSQL et SQL Server",
        "Tâches planifiées par table, avec leur propre intervalle, exécutées en parallèle",
        "Détection des différences par clé : insertion, mise à jour ou suppression ciblée",
        "Interface d'administration (jobs, tâches, paramètres) et journal des exécutions",
      ],
      stack: ["Java", "Spring Boot", "JDBC", "JSF / PrimeFaces", "Architecture hexagonale"],
      schema: {
        top: { t: "Base source", s: "Oracle · MySQL · PostgreSQL…" },
        core: "DataSync",
        steps: [
          { t: "Job", s: "connexions source → destination" },
          { t: "Tâches planifiées", s: "une par table · intervalle propre" },
          { t: "Comparaison", s: "par clé · lignes modifiées" },
        ],
        bottom: { t: "Base destination", s: "insertion · mise à jour · suppression" },
        back: "journal d'exécution",
      },
    },
  ],

  educationHead: { kicker: "Formation", title: "Parcours académique." },

  education: [
    { period: "À partir d'octobre 2026", title: "Master Génie Logiciel", school: "AGITEL Formation · Abidjan" },
    { period: "2017 · 2020", title: "Licence Génie Logiciel", school: "Groupe Cefiat · Abidjan" },
    { period: "2017", title: "Baccalauréat série D", school: "Lycée Moderne Yopougon Andokoi · Abidjan" },
  ],

  extras: {
    languages: "Français courant, anglais intermédiaire",
    hobbies: "Football, lecture, natation",
  },

  contact: {
    kicker: "Contact",
    titleA: "Un projet à cadrer, une équipe à coordonner ? ",
    titleEm: "Parlons-en.",
  },

  notFound: {
    title: "Page introuvable",
    text: "Cette page n'existe pas ou a été déplacée.",
    back: "Retour à l'accueil",
  },
};

export type Content = typeof fr;
