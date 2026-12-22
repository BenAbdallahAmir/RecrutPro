function daysAgo(days) {
  var date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().substring(0, 10);
}

function daysAhead(days) {
  var date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().substring(0, 10);
}

function buildUsers() {
  return [
    /* --- Entreprises --- */
    newUser({
      id: "usr-company-demo",
      role: ROLE_COMPANY,
      email: "entreprise@demo.tn",
      password: "demo1234",
      companyName: "Medina Labs",
      sector: "Informatique",
      size: "120 employes",
      website: "https://medinalabs.example",
      address: "Lac 2, Tunis",
      description:
        "Medina Labs concoit des logiciels et des produits de donnees pour les entreprises d'Afrique du Nord. Equipe de 120 personnes, repartie entre Tunis et Sousse.",
      createdAt: daysAgo(180)
    }),
    newUser({
      id: "usr-company-sahel",
      role: ROLE_COMPANY,
      email: "contact@sahelstudio.tn",
      password: "demo1234",
      companyName: "Sahel Studio",
      sector: "Design",
      size: "25 employes",
      website: "https://sahelstudio.example",
      address: "Centre-ville, Sousse",
      description:
        "Studio de design produit et de marque. Nous accompagnons des startups et des groupes etablis sur leurs interfaces.",
      createdAt: daysAgo(150)
    }),
    newUser({
      id: "usr-company-djerba",
      role: ROLE_COMPANY,
      email: "jobs@djerbadigital.tn",
      password: "demo1234",
      companyName: "Djerba Digital",
      sector: "Informatique",
      size: "40 employes",
      website: "https://djerbadigital.example",
      address: "Teletravail, Tunisie",
      description:
        "Editeur de logiciels en mode SaaS, organise en equipes entierement a distance.",
      createdAt: daysAgo(120)
    }),
    newUser({
      id: "usr-company-carthage",
      role: ROLE_COMPANY,
      email: "rh@carthagecapital.tn",
      password: "demo1234",
      companyName: "Carthage Capital",
      sector: "Finance",
      size: "300 employes",
      website: "https://carthagecapital.example",
      address: "Les Berges du Lac, Tunis",
      description:
        "Societe de gestion d'actifs et de conseil financier presente dans la region depuis 1998.",
      createdAt: daysAgo(200)
    }),

    /* --- Candidats --- */
    newUser({
      id: "usr-candidate-demo",
      role: ROLE_CANDIDATE,
      email: "candidat@demo.tn",
      password: "demo1234",
      firstName: "Yasmine",
      lastName: "Trabelsi",
      title: "Developpeuse front-end",
      phone: "+216 20 123 456",
      city: "Tunis",
      experienceYears: 5,
      availability: "Disponible immediatement",
      portfolio: "https://yasmine.example",
      skills: ["JavaScript", "React", "CSS", "Accessibilite"],
      bio:
        "Developpeuse front-end depuis cinq ans, j'aime les interfaces simples et rapides. Je travaille surtout sur des applications de donnees.",
      createdAt: daysAgo(90)
    }),
    newUser({
      id: "usr-candidate-karim",
      role: ROLE_CANDIDATE,
      email: "karim.haddad@exemple.tn",
      password: "demo1234",
      firstName: "Karim",
      lastName: "Haddad",
      title: "Designer UX",
      phone: "+216 22 456 789",
      city: "Sousse",
      experienceYears: 3,
      availability: "Ouvert aux propositions",
      skills: ["Figma", "Recherche utilisateur", "Prototypage"],
      bio: "Designer UX, je travaille surtout sur des parcours d'inscription et de paiement.",
      createdAt: daysAgo(75)
    }),
    newUser({
      id: "usr-candidate-ines",
      role: ROLE_CANDIDATE,
      email: "ines.gharbi@exemple.tn",
      password: "demo1234",
      firstName: "Ines",
      lastName: "Gharbi",
      title: "Ingenieure back-end",
      phone: "+216 24 789 123",
      city: "Teletravail",
      experienceYears: 6,
      availability: "Disponible dans 1 mois",
      skills: ["Node.js", "PostgreSQL", "Docker", "API REST"],
      bio: "Six ans d'experience sur des API et des bases de donnees a fort volume.",
      createdAt: daysAgo(60)
    }),
    newUser({
      id: "usr-candidate-mehdi",
      role: ROLE_CANDIDATE,
      email: "mehdi.zouari@exemple.tn",
      password: "demo1234",
      firstName: "Mehdi",
      lastName: "Zouari",
      title: "Analyste de donnees",
      phone: "+216 26 321 654",
      city: "Tunis",
      experienceYears: 2,
      availability: "Disponible immediatement",
      skills: ["SQL", "Python", "Power BI"],
      bio: "Analyste de donnees, je construis des tableaux de bord pour les equipes commerciales.",
      createdAt: daysAgo(40)
    })
  ];
}

function buildJobs() {
  return [
    newJob({
      id: "job-frontend-senior",
      companyId: "usr-company-demo",
      companyName: "Medina Labs",
      title: "Developpeur Front-end Senior",
      category: "Informatique",
      city: "Tunis",
      contractType: "Temps plein",
      workMode: "Hybride",
      experienceLevel: "Senior",
      salaryMin: 4000,
      salaryMax: 5200,
      featured: true,
      deadline: daysAhead(25),
      description:
        "Nous cherchons un developpeur front-end senior pour construire les interfaces de nos produits de donnees. Vous prenez en charge des fonctionnalites de bout en bout, de la conception a la mise en production.",
      missions: [
        "Construire des interfaces responsives et accessibles.",
        "Traduire les maquettes en composants reutilisables.",
        "Relire le code de l'equipe et elever le niveau de qualite.",
        "Travailler avec les developpeurs back-end sur la conception des API."
      ],
      requirements: [
        "Au moins cinq ans d'experience sur des applications web.",
        "Tres bonne maitrise de JavaScript, HTML et CSS moderne.",
        "Experience approfondie de React.",
        "Bonne comprehension de l'accessibilite."
      ],
      skills: ["JavaScript", "React", "CSS", "Accessibilite"],
      benefits: [
        "Salaire revu chaque annee",
        "Deux jours de teletravail par semaine",
        "Budget de formation",
        "Bureaux au centre de Tunis"
      ],
      createdAt: daysAgo(2)
    }),
    newJob({
      id: "job-designer-produit",
      companyId: "usr-company-sahel",
      companyName: "Sahel Studio",
      title: "Designer Produit UI/UX",
      category: "Design",
      city: "Sousse",
      contractType: "Temps plein",
      workMode: "Sur site",
      experienceLevel: "Confirme",
      salaryMin: 2800,
      salaryMax: 3600,
      deadline: daysAhead(30),
      description:
        "Vous rejoignez une equipe de six designers pour concevoir les produits de nos clients, de la recherche utilisateur jusqu'a la livraison des maquettes.",
      missions: [
        "Mener des entretiens utilisateurs et en tirer des enseignements.",
        "Concevoir des parcours et des maquettes dans Figma.",
        "Faire vivre le systeme de design du studio."
      ],
      requirements: [
        "Trois ans d'experience en design produit.",
        "Portfolio montrant des projets livres.",
        "Maitrise de Figma."
      ],
      skills: ["Figma", "Systeme de design", "Prototypage"],
      benefits: ["Horaires souples", "Materiel au choix", "Studio a Sousse"],
      createdAt: daysAgo(1)
    }),
    newJob({
      id: "job-backend",
      companyId: "usr-company-djerba",
      companyName: "Djerba Digital",
      title: "Ingenieur Back-end Node.js",
      category: "Informatique",
      city: "Teletravail",
      contractType: "Temps plein",
      workMode: "Teletravail",
      experienceLevel: "Confirme",
      salaryMin: 3600,
      salaryMax: 4600,
      deadline: daysAhead(20),
      description:
        "Vous concevez et maintenez les services qui alimentent notre plateforme, utilisee par plus de deux cents entreprises.",
      missions: [
        "Concevoir des API REST claires et documentees.",
        "Optimiser les requetes sur PostgreSQL.",
        "Participer aux astreintes a tour de role."
      ],
      requirements: [
        "Trois ans d'experience sur Node.js.",
        "Bonne connaissance des bases relationnelles.",
        "Experience de Docker appreciee."
      ],
      skills: ["Node.js", "PostgreSQL", "Docker", "API REST"],
      benefits: ["Entierement a distance", "Horaires souples", "Budget materiel"],
      createdAt: daysAgo(3)
    }),
    newJob({
      id: "job-analyste",
      companyId: "usr-company-carthage",
      companyName: "Carthage Capital",
      title: "Analyste de Donnees",
      category: "Finance",
      city: "Tunis",
      contractType: "Temps plein",
      workMode: "Hybride",
      experienceLevel: "Junior",
      salaryMin: 3000,
      salaryMax: 3800,
      deadline: daysAhead(35),
      description:
        "Au sein de l'equipe decisionnelle, vous produisez les analyses qui guident les decisions d'investissement.",
      missions: [
        "Construire et maintenir des tableaux de bord.",
        "Preparer les rapports mensuels pour la direction.",
        "Automatiser les extractions recurrentes."
      ],
      requirements: [
        "Deux ans d'experience en analyse de donnees.",
        "Maitrise de SQL.",
        "Connaissance de Power BI ou d'un outil equivalent."
      ],
      skills: ["SQL", "Power BI", "Python"],
      benefits: ["Prime annuelle", "Restaurant d'entreprise", "Formation continue"],
      createdAt: daysAgo(5)
    }),
    newJob({
      id: "job-marketing",
      companyId: "usr-company-demo",
      companyName: "Medina Labs",
      title: "Charge de Marketing Digital",
      category: "Marketing",
      city: "Tunis",
      contractType: "Freelance",
      workMode: "Hybride",
      experienceLevel: "Junior",
      salaryMin: 1900,
      salaryMax: 2400,
      deadline: daysAhead(15),
      description:
        "Mission de six mois pour accompagner le lancement de notre nouvelle offre sur le marche tunisien.",
      missions: [
        "Piloter les campagnes payantes.",
        "Rediger les contenus du site et des reseaux.",
        "Suivre les indicateurs et ajuster les campagnes."
      ],
      requirements: [
        "Un an d'experience en marketing digital.",
        "Bonne plume en francais et en anglais.",
        "Connaissance des outils d'analyse d'audience."
      ],
      skills: ["SEO", "Publicite en ligne", "Redaction"],
      benefits: ["Mission de six mois", "Possibilite de prolongation"],
      createdAt: daysAgo(6)
    }),
    newJob({
      id: "job-mobile",
      companyId: "usr-company-djerba",
      companyName: "Djerba Digital",
      title: "Developpeur Mobile Flutter",
      category: "Informatique",
      city: "Teletravail",
      contractType: "Temps plein",
      workMode: "Teletravail",
      experienceLevel: "Confirme",
      salaryMin: 3200,
      salaryMax: 4200,
      deadline: daysAhead(28),
      description:
        "Vous developpez notre application mobile, utilisee quotidiennement par les equipes terrain de nos clients.",
      missions: [
        "Developper de nouveaux ecrans dans l'application.",
        "Ameliorer les performances et la stabilite.",
        "Publier les versions sur les deux magasins d'applications."
      ],
      requirements: [
        "Trois ans d'experience en developpement mobile.",
        "Maitrise de Flutter et de Dart.",
        "Experience de la publication d'applications."
      ],
      skills: ["Flutter", "Dart", "Firebase"],
      benefits: ["Entierement a distance", "Materiel fourni"],
      createdAt: daysAgo(8)
    }),
    newJob({
      id: "job-rh",
      companyId: "usr-company-carthage",
      companyName: "Carthage Capital",
      title: "Charge de Recrutement",
      category: "Ressources humaines",
      city: "Tunis",
      contractType: "Temps plein",
      workMode: "Sur site",
      experienceLevel: "Confirme",
      salaryMin: 2600,
      salaryMax: 3200,
      deadline: daysAhead(40),
      description:
        "Vous pilotez le recrutement de nos equipes financieres et techniques, de la definition du besoin a l'integration.",
      missions: [
        "Rediger et diffuser les offres.",
        "Mener les entretiens de pre-selection.",
        "Accompagner l'integration des nouveaux arrivants."
      ],
      requirements: [
        "Trois ans d'experience en recrutement.",
        "Aisance relationnelle.",
        "Connaissance d'un logiciel de suivi des candidatures."
      ],
      skills: ["Recrutement", "Entretien", "Integration"],
      benefits: ["Prime sur objectifs", "Bureaux au Lac"],
      createdAt: daysAgo(10)
    }),
    newJob({
      id: "job-stage-front",
      companyId: "usr-company-sahel",
      companyName: "Sahel Studio",
      title: "Stage Developpement Front-end",
      category: "Informatique",
      city: "Sousse",
      contractType: "Stage",
      workMode: "Sur site",
      experienceLevel: "Debutant",
      salaryMin: 800,
      salaryMax: 0,
      deadline: daysAhead(45),
      description:
        "Stage de fin d'etudes de six mois, encadre par un developpeur senior du studio.",
      missions: [
        "Integrer des maquettes en HTML et CSS.",
        "Participer aux revues de code.",
        "Contribuer a la bibliotheque de composants."
      ],
      requirements: [
        "Etudiant en derniere annee d'informatique.",
        "Bases solides en HTML, CSS et JavaScript.",
        "Curiosite et envie d'apprendre."
      ],
      skills: ["HTML", "CSS", "JavaScript"],
      benefits: ["Encadrement par un senior", "Possibilite d'embauche"],
      createdAt: daysAgo(14)
    })
  ];
}

function buildApplications() {
  var now = new Date();

  return [
    newApplication({
      id: "app-demo-1",
      jobId: "job-frontend-senior",
      candidateId: "usr-candidate-demo",
      companyId: "usr-company-demo",
      firstName: "Yasmine",
      lastName: "Trabelsi",
      email: "candidat@demo.tn",
      phone: "+216 20 123 456",
      city: "Tunis",
      portfolio: "https://yasmine.example",
      coverLetter:
        "Votre offre correspond exactement a ce que je recherche. J'ai passe les cinq dernieres annees sur des interfaces de donnees et j'aimerais mettre cette experience au service de vos produits.",
      cvFileName: "cv-yasmine-trabelsi.pdf",
      status: "interview",
      history: [
        { status: "pending", date: daysAgo(10) },
        { status: "reviewed", date: daysAgo(7) },
        { status: "interview", date: daysAgo(3) }
      ],
      createdAt: daysAgo(10)
    }),
    newApplication({
      id: "app-demo-2",
      jobId: "job-backend",
      candidateId: "usr-candidate-demo",
      companyId: "usr-company-djerba",
      firstName: "Yasmine",
      lastName: "Trabelsi",
      email: "candidat@demo.tn",
      phone: "+216 20 123 456",
      city: "Tunis",
      coverLetter: "Je souhaite elargir mes competences vers le back-end.",
      cvFileName: "cv-yasmine-trabelsi.pdf",
      status: "pending",
      history: [{ status: "pending", date: daysAgo(4) }],
      createdAt: daysAgo(4)
    }),
    newApplication({
      id: "app-demo-3",
      jobId: "job-marketing",
      candidateId: "usr-candidate-demo",
      companyId: "usr-company-demo",
      firstName: "Yasmine",
      lastName: "Trabelsi",
      email: "candidat@demo.tn",
      phone: "+216 20 123 456",
      city: "Tunis",
      coverLetter: "Mission courte qui m'interesse pour decouvrir un autre metier.",
      cvFileName: "cv-yasmine-trabelsi.pdf",
      status: "rejected",
      history: [
        { status: "pending", date: daysAgo(20) },
        { status: "rejected", date: daysAgo(16) }
      ],
      createdAt: daysAgo(20)
    }),
    newApplication({
      id: "app-demo-4",
      jobId: "job-frontend-senior",
      candidateId: "usr-candidate-ines",
      companyId: "usr-company-demo",
      firstName: "Ines",
      lastName: "Gharbi",
      email: "ines.gharbi@exemple.tn",
      phone: "+216 24 789 123",
      city: "Teletravail",
      coverLetter:
        "Je viens du back-end et je travaille depuis deux ans sur des interfaces React. Je cherche un poste ou les deux se rejoignent.",
      cvFileName: "cv-ines-gharbi.pdf",
      status: "reviewed",
      history: [
        { status: "pending", date: daysAgo(6) },
        { status: "reviewed", date: daysAgo(2) }
      ],
      createdAt: daysAgo(6)
    }),
    newApplication({
      id: "app-demo-5",
      jobId: "job-frontend-senior",
      candidateId: "usr-candidate-mehdi",
      companyId: "usr-company-demo",
      firstName: "Mehdi",
      lastName: "Zouari",
      email: "mehdi.zouari@exemple.tn",
      phone: "+216 26 321 654",
      city: "Tunis",
      coverLetter: "Je suis analyste mais je developpe des interfaces depuis deux ans.",
      cvFileName: "cv-mehdi-zouari.pdf",
      status: "pending",
      history: [{ status: "pending", date: daysAgo(1) }],
      createdAt: daysAgo(1)
    }),
    newApplication({
      id: "app-demo-6",
      jobId: "job-marketing",
      candidateId: "usr-candidate-karim",
      companyId: "usr-company-demo",
      firstName: "Karim",
      lastName: "Haddad",
      email: "karim.haddad@exemple.tn",
      phone: "+216 22 456 789",
      city: "Sousse",
      coverLetter: "Je cherche une mission freelance en complement de mon activite.",
      cvFileName: "cv-karim-haddad.pdf",
      status: "accepted",
      history: [
        { status: "pending", date: daysAgo(18) },
        { status: "reviewed", date: daysAgo(14) },
        { status: "interview", date: daysAgo(9) },
        { status: "accepted", date: daysAgo(5) }
      ],
      createdAt: daysAgo(18)
    })
  ];
}

function buildInterviews() {
  return [
    newInterview({
      id: "itw-demo-1",
      applicationId: "app-demo-1",
      jobId: "job-frontend-senior",
      candidateId: "usr-candidate-demo",
      companyId: "usr-company-demo",
      date: daysAhead(3),
      time: "10:00",
      mode: "Visioconference",
      location: "Lien envoye par email",
      notes: "Entretien technique d'une heure avec l'equipe front-end."
    }),
    newInterview({
      id: "itw-demo-2",
      applicationId: "app-demo-6",
      jobId: "job-marketing",
      candidateId: "usr-candidate-karim",
      companyId: "usr-company-demo",
      date: daysAhead(6),
      time: "14:30",
      mode: "Sur site",
      location: "Lac 2, Tunis",
      notes: "Rencontre avec la responsable marketing."
    })
  ];
}

function buildCvs() {
  return [
    newCv({
      candidateId: "usr-candidate-demo",
      fullName: "Yasmine Trabelsi",
      title: "Developpeuse front-end",
      email: "candidat@demo.tn",
      phone: "+216 20 123 456",
      city: "Tunis",
      summary:
        "Developpeuse front-end avec cinq ans d'experience sur des applications de donnees. Je m'interesse particulierement a la performance et a l'accessibilite.",
      experiences: [
        {
          title: "Developpeuse front-end",
          organization: "Atlas Software",
          startDate: "2023-01",
          endDate: "",
          current: true,
          description:
            "Developpement de l'interface du produit principal. Mise en place de la bibliotheque de composants."
        },
        {
          title: "Developpeuse web",
          organization: "Agence Nour",
          startDate: "2021-03",
          endDate: "2022-12",
          current: false,
          description: "Integration de sites vitrines et de boutiques en ligne."
        }
      ],
      educations: [
        {
          title: "Licence en genie logiciel",
          organization: "Universite de Tunis",
          startDate: "2018-09",
          endDate: "2021-06",
          current: false,
          description: "Specialite developpement web."
        }
      ],
      skills: ["JavaScript", "React", "CSS", "Accessibilite", "Git"],
      languages: ["Arabe (langue maternelle)", "Francais (courant)", "Anglais (professionnel)"]
    })
  ];
}


function seedRun() {
  if (storageRead(KEY_SEEDED, false) === true) {
    return false;
  }

  storageWrite(KEY_USERS, buildUsers());
  storageWrite(KEY_JOBS, buildJobs());
  storageWrite(KEY_APPLICATIONS, buildApplications());
  storageWrite(KEY_INTERVIEWS, buildInterviews());
  storageWrite(KEY_CVS, buildCvs());
  storageWrite(KEY_SEEDED, true);
  return true;
}


function seedReset() {
  storageClearAll();
  seedRun();
}

