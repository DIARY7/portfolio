export const profile = {
  nickname: "Diary",
  firstName: "Tsiory",
  fullName: "RAJOSOA Tsiory Diary Luc",
  lastName: "RAJOSOA",
  role: "Full-Stack & IA Developer",
  location: "Madagascar",
  email: "rajosoatsiorydiary@gmail.com",
  phone: "+261 34 80 868 47",
  github: "https://github.com/DIARY7",
  pitch:
    "Développeur Full-Stack passionné par la conception de solutions numériques à fort impact métier. Je transforme chaque besoin en valeur grâce au numérique, je m'investis pleinement dans chaque projet et j'apprécie le travail en équipe autant que l'autonomie.",
};

export const stats = [
  { value: "2", label: "Expériences pro" },
  { value: "10+", label: "Projets pro livrés" },
  { value: "M2", label: "IA en cours" },
];

export const skills = [
  {
    group: "Backend",
    code: "SYS.01",
    items: ["Java / Spring Boot","Python" ,"NodeJS", "PHP / Prestashop"],
  },
  {
    group: "Frontend",
    code: "SYS.02",
    items: ["React JS", "Next JS", "Angular","Javascript / TypeScript", "Tailwind CSS","Bootstrap"],
  },
  {
    group: "Données",
    code: "SYS.03",
    items: ["MySQL", "PostgreSQL", "Oracle", "NoSQL"],
  },
  {
    group: "IA & Data",
    code: "SYS.04",
    items: ["Pandas", "Scikit-learn", "YOLO", "NLP / Chatbots"],
  },
  {
    group: "ERP & CMS",
    code: "SYS.05",
    items: ["Odoo (CRM, ventes, stocks)", "Prestashop"],
  },
];

export const experiences = [
  {
    company: "Hivangaimmo",
    role: "Développeur Fullstack",
    period: "Fév 2026 — Nov 2026",
    points: [
      "Conception et développement de A à Z de la plateforme digitale d'agence immobilière hivangaimmo.com, pensée pour les défis du marché local.",
      "Optimisation de la relation bailleur-locataire grâce au numérique.",
      "Maintenance et évolution du site sur Prestashop.",
    ],
    link: "https://hivangaimmo.com/",
  },
  {
    company: "SPAT — Port de Toamasina",
    role: "Stage développeur",
    period: "Juil 2025 — Jan 2026",
    points: [
      "Application web de gestion et de suivi des réservations de salles pour l'Académie PACT — Spring Boot (backend) et Next.js (frontend).",
      "Chatbot intelligent interrogeant en langage naturel une base de données de stock de matériels, pour faciliter la prise de décision — Java Servlet.",
    ],
  },
  {
    company: "eTech Consulting",
    role: "Stage consultant ERP Odoo",
    period: "Mai 2025 — Juil 2025",
    points: [
      "Prise en main et configuration d'Odoo en gestion commerciale (ventes, achats, stocks).",
      "Optimisation des processus internes d'un client via les modules CRM et ventes.",
    ],
  },
];

export const education = [
  {
    title: "Master en Intelligence Artificielle (eBIHAR)",
    school: "IT University, Andoharanofotsy · ESTIA",
    period: "2025 — en cours",
  },
  {
    title: "Licence en Informatique",
    school: "IT University, Andoharanofotsy",
    period: "2022 — 2025",
  },
  {
    title: "Base de gestion",
    school: "Infocentre de la Salle, Soavimbahoaka",
    period: "2021 — 2022",
  },
  {
    title: "Baccalauréat série C — Mention Bien",
    school: "Lycée catholique Stella Maris, Toamasina",
    period: "2021",
  },
];

export const proProjects = [
  {
    name: "Hivangaimmo",
    url: "https://hivangaimmo.com/",
    tagline: "Plateforme digitale d'agence immobilière",
    description:
      "Conçue et développée de A à Z : recherche de biens, mise en relation bailleur-locataire, gestion des annonces et back-office. Une réponse concrète aux défis du marché immobilier local.",
    stack: ["Full-Stack", "Prestashop", "PHP", "MySQL"],
    year: "2026",
  },
  {
    name: "PACT Rooms",
    tagline: "Réservation de salles — Académie PACT (SPAT)",
    description:
      "Application web de gestion et de suivi des réservations de salles avec planning, validation et historique.",
    stack: ["Spring Boot", "Next.js", "PostgreSQL"],
    year: "2025",
  },
];

export const personalProjects = [
  {
    name: "RAGIDRO",
    url: "https://github.com/DIARY7/ragidro",
    description:
      "Assistant documentaire 100 % local : indexe des PDF, TXT et Markdown dans une base vectorielle, puis répond aux questions en recherche sémantique pure ou en RAG complet avec un LLM local, sources à l'appui.",
    stack: ["Python", "LangChain", "ChromaDB", "Ollama", "Streamlit"],
    status: "Terminé",
  },
  {
    name: "Look Mario",
    url: "https://github.com/DIARY7/Look-Mario",
    description:
      "Computer vision : un modèle YOLOv8 entraîné sur un dataset annoté à la main pour détecter Mario dans des vidéos de gameplay de Super Smash Bros Ultimate.",
    stack: ["Python", "YOLO", "OpenCV", "Jupyter"],
    status: "Terminé",
  },
  {
    name: "Police-Voleur",
    url: "https://github.com/DIARY7/police-voleur",
    description:
      "Jeu de stratégie au tour par tour : le joueur incarne un voleur traqué par trois policiers pilotés par une IA Minimax. Interface Swing, sans aucune bibliothèque externe.",
    stack: ["Java", "Swing", "Minimax"],
    status: "Terminé",
  },
  {
    name: "Serveur HTTP & fichiers",
    url: "https://github.com/DIARY7/Serveur-Http-Ftp",
    description:
      "Serveur HTTP et serveur de transfert de fichiers écrits directement sur les sockets, avec exécution PHP, panneau de contrôle façon XAMPP et client d'envoi graphique.",
    stack: ["Java", "Sockets", "Swing", "PHP"],
    status: "Terminé",
  },
  {
    name: "Framework Java MVC",
    url: "https://github.com/DIARY7/Framework-Java",
    description:
      "Framework web MVC inspiré de Spring MVC, écrit à la main sur l'API Servlet : routage par annotations, liaison et validation de formulaires, réponses JSON, upload et sessions.",
    stack: ["Java", "Java Servlet", "JSP"],
    status: "Prototype",
  },
];

export const languages = [
  { name: "Malagasy", level: "Natif", value: 100 },
  { name: "Français", level: "Excellent", value: 90 },
  { name: "English", level: "Intermédiaire", value: 60 },
];

export const interests = [
  { name: "Musique — Piano", icon: "♪" },
  { name: "Jeux vidéo", icon: "◆" },
  { name: "Culture geek", icon: "⌁" },
];

export const nav = [
  { id: "about", label: "Profil" },
  { id: "skills", label: "Stack" },
  { id: "experience", label: "Parcours" },
  { id: "education", label: "Études" },
  { id: "pro", label: "Pro" },
  { id: "projects", label: "Projets" },
  { id: "contact", label: "Contact" },
];

/** What the robot says when a section scrolls into view. */
export const robotLines: Record<string, string> = {
  hero: "Bonjour ! Je suis NOVA. Je fais la visite.",
  about: "Voici Diary, développeur full-stack.",
  skills: "Analyse de sa stack… résultats excellents.",
  experience: "Son parcours professionnel, en temps réel.",
  education: "Données de formation chargées.",
  pro: "Projet phare détecté : Hivangaimmo !",
  projects: "Ses projets perso. Survole-les !",
  extras: "Piano, jeux vidéo… un vrai geek.",
  contact: "Envoie-lui un message, je transmets !",
};
