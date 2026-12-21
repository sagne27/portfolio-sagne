// English version of the portfolio. Same shape as the French content (content.ts).
import { fr, type Content, type Locale } from "@/lib/content";

export const en: Content = {
  locale: "en" as Locale,
  path: "/en",
  ogLocale: "en_US",
  person: {
    ...fr.person,
    role: "IT Project Manager",
    subRole: "Java · Spring Boot Developer",
    location: "Yopougon, Abidjan · Côte d'Ivoire",
    description:
      "IT project manager and Java / Spring Boot developer in Abidjan. Fintech platforms, banking applications, hexagonal architecture.",
    shareDescription:
      "From client needs to production: team coordination, Java / Spring Boot, hexagonal architecture.",
    ogAlt: "Dylan SAGNE, IT project manager and Java / Spring Boot developer in Abidjan",
    ldDescription:
      "IT project manager and Java / Spring Boot developer: fintech platforms and banking applications built on a hexagonal architecture.",
  },

  ui: {
    skip: "Skip to content",
    home: "Back to top",
    navLabel: "Main navigation",
    theme: "Switch between light and dark theme",
    themeTitle: "Light or dark theme (T)",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    switchHref: "/",
    switchLabel: "FR",
    switchAria: "FR, version française",
    statsLabel: "Key figures",
    role: "Role",
    languages: "Languages",
    hobbies: "Hobbies",
    copy: "Copy address",
    copied: "Address copied:",
    top: "Back to top ↑",
    toProfile: "Go to profile",
  },

  hero: {
    available: "Open to opportunities",
    titleA: "From client needs to ",
    titleEm: "production",
    titleB: ", without losing the thread.",
    lead: "Over five years at IT Centrex: intern, Java / Spring Boot developer, then project manager since March 2025. I coordinate the team, turn requirements into technical solutions and keep deadlines and budgets on track, on fintech platforms and banking applications.",
    ctaProjects: "See my projects",
    ctaCv: "Download my CV (French)",
    ctaContact: "Contact me",
    cvHref: "/cv.pdf",
  },

  nav: [
    { href: "#profil", label: "Profile" },
    { href: "#competences", label: "Skills" },
    { href: "#parcours", label: "Experience" },
    { href: "#projets", label: "Projects" },
    { href: "#outils", label: "Tools" },
    { href: "#contact", label: "Contact" },
  ],

  roadmapSteps: ["Requirements", "Specifications", "Development", "Acceptance testing", "Go-live"],

  stats: [
    { value: "5", count: 5, label: ["years at IT Centrex", "(internship included)"] },
    { value: "15", count: 15, label: ["projects and services", "built"] },
    { value: "2025", label: ["IT project", "manager"] },
    { value: "Fintech", label: ["GIM-UEMOA", "ecosystem"] },
  ],

  profile: {
    kicker: "Profile",
    title: "The link between the client, the team and the deadlines.",
    p1: "IT project manager at IT Centrex since March 2025, after nearly three years as a Java / Spring Boot developer. As project manager on the TimeFlow suite and on GIMpay platforms, I design fintech platforms, banking applications and integration tools built on a hexagonal architecture.",
    p2: "Having written the code helps me lead it: I can estimate a task, spot a technical risk early, and speak the language of developers as well as the client's.",
    diagramLabel: "Diagram: the project manager connects the client and the technical team",
    diagram: {
      top: "specify · plan · track",
      client: ["Client", "needs"],
      team: ["Technical", "team"],
      pm: ["Project manager", "coordination"],
      out: ["Delivery", "time · budget · quality"],
    },
  },

  values: [
    { title: "Organised", text: "A clear plan, tracked milestones, risks anticipated." },
    { title: "Rigorous", text: "Precise specifications before the first line of code." },
    { title: "Attentive", text: "The client's real need drives every decision." },
  ],

  skillsHead: {
    kicker: "Skills",
    title: "Leading the project, mastering the technology.",
    lead: "Two roles that strengthen each other: day-to-day project management and a solid technical foundation in Java.",
    craftKicker: "How I build",
    craftTitle: "Business at the core, technology around it.",
    craftText:
      "On GIMpay and the banking applications, business rules live in a pure Java domain. Screens, APIs, databases and SMS delivery are interchangeable adapters: one building block can evolve without weakening the others.",
    hexLabel: "Domain",
    hexSub: "business rules",
    hexSms: "SMS · e-mail",
    pmLoop: "tracking: time · budget · risks",
    arch: {
      hexTitle: "Hexagonal architecture",
      mvcTitle: "MVC",
      ring: "Adapters",
      ringSub: "Spring Boot · JPA · JSF",
      domain: "Domain",
      domainSub: "pure Java",
      portIn: "port in",
      portOut: "port out",
      left: [{ t: "User", s: "browser" }, { t: "System", s: "REST call" }],
      right: [{ t: "Database", s: "SQL" }, { t: "Partner", s: "SMS · API" }],
      hexLabel: "Hexagonal architecture: the domain at the centre, surrounded by ports and adapters",
      mvc: {
        user: { t: "User", s: "browser" },
        ctrl: { t: "Controller", s: "managed bean" },
        view: { t: "View", s: ".xhtml page" },
        model: { t: "Model", s: "entities · logic" },
        click: "click",
        action: "action",
        update: "updates",
        data: "data",
      },
      mvcLabel: "MVC: the view sends the action to the controller, which updates the model, whose data flows back to the view",
    },
  },

  pmFlow: [
    { t: "Requirements", s: "client workshops" },
    { t: "Specifications", s: "specs · mock-ups" },
    { t: "Development", s: "milestones · code review" },
    { t: "Acceptance testing", s: "tests · client sign-off" },
    { t: "Go-live", s: "delivery · support" },
  ],

  skills: [
    {
      title: "Project management",
      items: [
        "Planning and milestone tracking",
        "Requirements gathering and analysis",
        "Team coordination",
        "Time and budget control",
        "Continuous improvement",
      ],
    },
    {
      title: "Back-end",
      items: ["Java", "Spring Boot", "Spring Security", "REST APIs"],
      schema: [{ t: "REST API", s: "controllers" }, { t: "Spring Boot", s: "services" }, { t: "Domain", s: "business rules" }],
    },
    {
      title: "Front-end",
      items: ["JSF / PrimeFaces", "JoinFaces", "HTML5", "CSS3", "JavaScript"],
      schema: [{ t: "Screen", s: "PrimeFaces" }, { t: "Bean", s: "view state" }, { t: "Facade", s: "use cases" }],
    },
    {
      title: "Architecture",
      items: ["Hexagonal (Ports & Adapters)", "MVC"],
      kind: "arch",
    },
    {
      title: "Security",
      items: ["OAuth2", "Keycloak", "JWT", "OWASP"],
      schema: [{ t: "User", s: "sign-in" }, { t: "Keycloak", s: "OAuth2 · JWT" }, { t: "Application", s: "roles checked" }],
    },
    {
      title: "Data & delivery",
      items: ["MySQL", "PostgreSQL", "Oracle", "GitHub Actions"],
      schema: [{ t: "Repository", s: "GitHub" }, { t: "Pipeline", s: "build · tests" }, { t: "Server", s: "SQL database" }],
    },
    {
      title: "Design",
      items: ["UML", "Merise", "PowerAMC", "Figma"],
      schema: [{ t: "Need", s: "gathering" }, { t: "Model", s: "UML · Merise" }, { t: "Mock-up", s: "Figma" }],
    },
  ],

  timelineHead: { kicker: "Experience", title: "From intern to project manager, in the same company." },

  experiences: [
    {
      period: "03/2025 · present",
      badge: "Permanent",
      title: "IT Project Manager",
      org: "IT Centrex · Abidjan",
      current: true,
      points: [
        "Coordinating the development team: planning, milestone tracking and adjusting the schedule when issues arise.",
        "Gathering and analysing client requirements, turned into specifications and technical solutions.",
        "Tracking deadlines and budget; continuous improvement of the team's internal processes.",
      ],
    },
    {
      period: "08/2022 · 03/2025",
      badge: "Permanent",
      title: "Java / Spring Boot Application Developer",
      org: "IT Centrex · Abidjan",
      points: [
        "Designing and developing web applications that meet the specifications.",
        "Evolving existing applications: code optimisation and interface upgrades.",
        "Technical support for users: diagnosing defects and resolving incidents.",
      ],
    },
    {
      period: "08/2021 · 08/2022",
      badge: "Internship",
      title: "Developer Intern",
      org: "IT Centrex · Abidjan",
      points: [
        "Operational support to teams on client projects, under a developer's supervision.",
        "Updating and maintaining data in internal software.",
      ],
    },
    {
      period: "01/2020 · 01/2021",
      title: "Data Entry Operator",
      org: "MTN · Abidjan",
      points: ["Data entry, compliance checks and data correction in internal systems."],
    },
  ],

  projectsHead: {
    kicker: "Projects",
    title: "Applications for finance, banking and teams.",
    lead: "Built at IT Centrex since 2022. Projects are presented without any client data or internal details.",
  },

  projects: [
    {
      name: "GIMpay",
      role: "Design and development of services; project manager on some platforms",
      schema: [{ t: "User", s: "mobile · web" }, { t: "GIMpay", s: "35 platforms" }, { t: "Banks", s: "settlement" }],
      tag: "Fintech",
      meta: "GIM-UEMOA",
      featured: true,
      text: "Fintech programme of the GIM-UEMOA ecosystem: 35 platforms built with Spring Boot on a hexagonal architecture. I developed several of its services: contributor registry (GIMregistrar), Java SDK, archiving, unified back office, issuer registry and token vault (Token Vault).",
      stack: ["Java", "Spring Boot", "Hexagonal architecture", "Keycloak"],
    },
    {
      name: "SMS Banking",
      role: "Design and delivery of the module",
      schema: [{ t: "Customer", s: "SMS request" }, { t: "SMS Banking", s: "module" }, { t: "BDT Online", s: "response" }],
      tag: "Online banking",
      meta: "BDT Online",
      text: "SMS Banking module of the BDT Online banking platform.",
      stack: ["Spring Boot", "SMS"],
    },
    {
      name: "BDT Finance",
      role: "Design and delivery",
      schema: [{ t: "Investor", s: "subscription" }, { t: "BDT Finance", s: "government bonds" }, { t: "Treasury", s: "issuance" }],
      tag: "Banking",
      meta: "Public Treasury",
      featured: true,
      text: "Management and sale of Treasury bills and bonds.",
      stack: ["Spring Boot", "Government securities"],
    },
    {
      name: "SynotaV3",
      role: "Development",
      schema: [{ t: "Company", s: "application" }, { t: "Rating", s: "scoring" }, { t: "Decision", s: "bank loan" }],
      tag: "Credit",
      meta: "Scoring",
      text: "Company rating system used to grant bank loans.",
      stack: ["Spring Boot", "JSF / PrimeFaces", "JasperReports"],
    },
    {
      name: "TimeFlow suite",
      role: "Project manager, design and development",
      schema: [{ t: "Keycloak", s: "identity" }, { t: "TimeFlow", s: "activity" }, { t: "Licentia", s: "licences" }],
      tag: "Internal tools",
      meta: "IT Centrex",
      featured: true,
      text: "TimeFlow (activity tracking, approvals, leave, Gantt planning), Licentia (clients and signed licences) and a shared Keycloak as identity provider.",
      stack: ["Spring Boot 3", "JSF / PrimeFaces", "Keycloak", "Docker"],
    },
    {
      name: "Unic Digital Proxy",
      role: "Development",
      schema: [{ t: "Channels", s: "web · mobile" }, { t: "Proxy", s: "services" }, { t: "Bank", s: "core banking" }],
      tag: "Digital banking",
      meta: "Services",
      text: "Digital banking services: subscriptions, branches, withdrawal authorisations and beneficiaries.",
      stack: ["Java", "Spring Boot", "Hexagonal architecture"],
    },
    {
      name: "Enotify",
      role: "Development",
      schema: [{ t: "Business", s: "events" }, { t: "Enotify", s: "send queue" }, { t: "Delivery", s: "SMS · e-mail" }],
      tag: "Messaging",
      meta: "SMS · e-mail",
      text: "Platform for managing and sending SMS and e-mails.",
      stack: ["SMS", "E-mail"],
    },
    {
      name: "Gproj",
      role: "Development",
      schema: [{ t: "Projects", s: "tasks" }, { t: "Gproj", s: "tracking" }, { t: "Assessment", s: "indicators" }],
      tag: "Steering",
      meta: "Internal",
      text: "Project management and assessment tracking.",
      stack: ["Spring Boot", "JSF / PrimeFaces", "Spring Security"],
    },
    {
      name: "PowerProject",
      role: "Development",
      schema: [{ t: "Teams", s: "input" }, { t: "PowerProject", s: "management" }, { t: "Exports", s: "Excel" }],
      tag: "Steering",
      meta: "Management",
      text: "Management, assessment and project tracking application, with Excel exports.",
      stack: ["Spring Boot", "JSF / PrimeFaces", "Apache POI"],
    },
  ],

  toolsHead: {
    kicker: "Tools",
    title: "Tools built for teams and platforms.",
    lead: "Reusable building blocks I designed to integrate faster and make data exchanges more reliable.",
  },

  tools: [
    {
      name: "ApiExecutor",
      tag: "Integration",
      meta: "GIMpay",
      role: "Design and development",
      text: "Generic API call engine: a platform sends it a configuration and it performs the call to a partner's API, handling authentication itself. A new partner is integrated through configuration, without new code.",
      features: [
        "Request described by configuration: URL, HTTP verb, headers, parameters, body",
        "Basic, Bearer, API key or OAuth2 authentication (client credentials, authorization code, refresh token)",
        "Access token cache to avoid unnecessary authentications",
        "REST API documented with OpenAPI (Swagger)",
      ],
      stack: ["Java", "Spring Boot", "REST", "OAuth2", "OpenAPI"],
      schema: {
        top: { t: "Business platform", s: "REST call + configuration" },
        core: "ApiExecutor",
        steps: [
          { t: "Configuration", s: "URL · verb · headers · body" },
          { t: "Authentication", s: "Basic · Bearer · API key · OAuth2" },
          { t: "Execution", s: "HTTP request · token cache" },
        ],
        bottom: { t: "Partner API", s: "bank · third-party service" },
        back: "response",
      },
    },
    {
      name: "DataSync",
      tag: "Data",
      meta: "Replication",
      role: "Design and development",
      text: "Data synchronisation tool between heterogeneous databases. Jobs link a source database to a target database; scheduled tasks replicate each table and apply only the rows that changed.",
      features: [
        "Oracle, MySQL, MariaDB, PostgreSQL and SQL Server databases",
        "Scheduled tasks per table, each with its own interval, run in parallel",
        "Key-based change detection: targeted insert, update or delete",
        "Administration interface (jobs, tasks, settings) and execution log",
      ],
      stack: ["Java", "Spring Boot", "JDBC", "JSF / PrimeFaces", "Hexagonal architecture"],
      schema: {
        top: { t: "Source database", s: "Oracle · MySQL · PostgreSQL…" },
        core: "DataSync",
        steps: [
          { t: "Job", s: "source → target connections" },
          { t: "Scheduled tasks", s: "one per table · own interval" },
          { t: "Comparison", s: "by key · changed rows" },
        ],
        bottom: { t: "Target database", s: "insert · update · delete" },
        back: "execution log",
      },
    },
  ],

  educationHead: { kicker: "Education", title: "Academic background." },

  education: [
    { period: "From October 2026", title: "Master's in Software Engineering", school: "AGITEL Formation · Abidjan" },
    { period: "2017 · 2020", title: "Bachelor's in Software Engineering", school: "Groupe Cefiat · Abidjan" },
    { period: "2017", title: "Baccalaureate (science)", school: "Lycée Moderne Yopougon Andokoi · Abidjan" },
  ],

  extras: {
    languages: "French (fluent), English (intermediate)",
    hobbies: "Football, reading, swimming",
  },

  contact: {
    kicker: "Contact",
    titleA: "A project to scope, a team to coordinate? ",
    titleEm: "Let's talk.",
  },

  notFound: {
    title: "Page not found",
    text: "This page doesn't exist or has been moved.",
    back: "Back to home",
  },
};

export const contents = { fr, en };
