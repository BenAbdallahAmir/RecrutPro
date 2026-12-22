# RecrutPro

Plateforme de recrutement reliant les entreprises et les candidats.
Projet academique construit uniquement en **HTML5, CSS3, Bootstrap 5 et JavaScript natif (DOM)**.
Aucun framework, aucun outil de build, aucun serveur : les donnees sont conservees dans le `localStorage` du navigateur.

---

## Deux fichiers a remplacer

Le projet suit les maquettes Figma. Deux ressources graphiques sont pour l'instant des **versions temporaires**, dessinees d'apres les maquettes. Remplacez-les par vos exports Figma, en **gardant exactement les memes noms de fichiers** : aucune ligne de code n'est a modifier.

| Fichier | Contenu attendu |
|---------|-----------------|
| `assets/images/logo-mark.svg` | L'icone du logo seule, en orange, au format carre. Le mot « RecrutPro » reste du texte HTML, pour pouvoir passer du sombre au blanc selon le fond. |
| `assets/images/hero-illustration.svg` | L'illustration de la page d'accueil. Le conteneur s'adapte a n'importe quel rapport largeur/hauteur. |

---

## Lancer le projet

**Option 1, la plus simple.** Ouvrez `index.html` par un double-clic. Tout fonctionne, y compris en `file://` : les scripts sont charges par des balises `<script>` classiques et les donnees de demonstration sont ecrites en JavaScript, pas dans un fichier `.json` qu'un `fetch` ne pourrait pas lire localement.

**Option 2, recommandee pendant le developpement.**

```bash
cd RecrutPro
python -m http.server 8000      # ou : npx serve .
```

Puis ouvrez `http://localhost:8000`. Dans VS Code, l'extension **Live Server** fait la meme chose avec rechargement automatique.

Une connexion internet est necessaire au premier chargement : Bootstrap, Bootstrap Icons et les polices Google viennent de leur CDN.

---

## Comptes de demonstration

| Role | Adresse email | Mot de passe |
|------|---------------|--------------|
| Candidat | `candidat@demo.tn` | `demo1234` |
| Entreprise | `entreprise@demo.tn` | `demo1234` |

Trois autres entreprises et trois autres candidats existent dans les donnees de demonstration, tous avec le meme mot de passe.

Pour remettre les donnees de demonstration a leur etat initial, ouvrez la console du navigateur et tapez `seedReset()`. Les maquettes ne prevoient pas de bouton pour cela dans l'interface.

---

## Arborescence

```
RecrutPro/
├── index.html                  Accueil
├── 404.html                    Page d'erreur
├── README.md
│
├── assets/
│   ├── icons/favicon.svg
│   └── images/
│       ├── logo-mark.svg       Icone du logo (a remplacer)
│       ├── hero-illustration.svg  Illustration d'accueil (a remplacer)
│       └── placeholders/       Avatar et logo d'entreprise par defaut
│
├── css/
│   ├── main.css                Chargee par TOUTES les pages
│   ├── dashboards.css          Chargee par les 12 pages des deux espaces
│   └── pages/                  Un fichier par page (ou par paire de pages)
│       ├── home.css            index.html
│       ├── jobs.css            jobs.html
│       ├── job-details.css     job-details.html
│       ├── application-success.css
│       ├── auth.css            login.html + register.html
│       ├── profile.css         profil candidat + profil entreprise
│       ├── cv.css              cv.html, y compris l'impression PDF
│       ├── job-editor.css      job-editor.html
│       ├── application-detail.css
│       ├── interviews.css      interviews.html
│       └── candidates.css      candidates.html
│
├── js/
│   ├── core/                   Plomberie de l'application
│   │   ├── constants.js        Cles de stockage, roles, statuts, listes
│   │   ├── storage.js          Seul fichier qui parle au localStorage
│   │   ├── navigation.js       Adresses des pages et chemin de base
│   │   ├── session.js          Utilisateur connecte
│   │   └── guard.js            Protection des pages par role
│   │
│   ├── utils/
│   │   ├── formatter.js        Dates, salaires, initiales, echappement HTML
│   │   └── validator.js        Validation des formulaires
│   │
│   ├── models/                 Forme et valeurs par defaut des objets
│   │   ├── user.model.js
│   │   ├── job.model.js
│   │   ├── application.model.js
│   │   ├── interview.model.js
│   │   └── cv.model.js
│   │
│   ├── services/               Logique metier, une entite par fichier
│   │   ├── auth.service.js
│   │   ├── job.service.js
│   │   ├── application.service.js
│   │   ├── interview.service.js
│   │   ├── candidate.service.js
│   │   ├── company.service.js
│   │   └── cv.service.js
│   │
│   ├── data/seed.js            Donnees de demonstration
│   │
│   ├── ui/
│   │   ├── navbar.js           Navbar et coquille des espaces connectes
│   │   ├── templates.js        Gabarits HTML partages (cartes, lignes)
│   │   └── toast.js            Messages de confirmation et d'erreur
│   │
│   ├── main.js                 Point d'entree commun
│   └── pages/                  Un fichier par page
│       ├── home.page.js
│       ├── jobs.page.js
│       ├── job-details.page.js
│       ├── application-success.page.js
│       ├── auth/{login,register}.page.js
│       ├── candidate/{dashboard,applications,profile,cv}.page.js
│       └── company/{dashboard,jobs,job-editor,applications,
│                    application-detail,interviews,candidates,profile}.page.js
│
└── pages/
    ├── jobs/        jobs.html, job-details.html, application-success.html
    ├── auth/        login.html, register.html
    ├── candidate/   dashboard, applications, profile, cv
    └── company/     dashboard, jobs, job-editor, applications,
                     application-detail, interviews, candidates, profile
```

---

## Conformite aux maquettes

Les six ecrans maquettes sont repris a l'identique dans leur structure : accueil, offres, detail d'une offre, confirmation de candidature, connexion et inscription.

Les douze pages des deux tableaux de bord n'existent pas dans les maquettes. Elles gardent la mise en page concue pour elles, avec le meme logo, les memes couleurs et les memes composants que le reste du site.

---

## Fonctionnalites

### Partie publique
- Accueil avec offres recentes et chiffres calcules depuis les donnees.
- Liste des offres : recherche par mot-cle, filtres combinables (contrat, mode de travail, experience, secteur, salaire), tri, etat vide.
- Detail d'une offre, offres similaires, formulaire de candidature.
- Page de confirmation apres l'envoi d'une candidature.
- Inscription avec choix du role, connexion, deconnexion.

### Espace candidat
- Tableau de bord : chiffres cles, dernieres candidatures, entretiens a venir.
- Suivi des candidatures avec filtre par statut et historique deroulant.
- Profil : informations personnelles et professionnelles.
- CV : editeur avec apercu en direct, experiences, formations, et export PDF.

### Espace entreprise
- Tableau de bord : chiffres, dernieres candidatures, entretiens, offres actives.
- Gestion des offres : creation, modification, ouverture, fermeture, suppression.
- Candidatures : filtre par statut et par offre.
- Detail d'une candidature : dossier complet, changement de statut, planification d'un entretien.
- Entretiens : liste, marquage comme termine, annulation.
- Recherche de profils par competence, ville et experience.
- Profil de l'entreprise.

---

## Choix techniques

**Pas de modules ES.** Les scripts sont charges par des balises `<script defer>` dans un ordre fixe, du plus general au plus specifique :

```
Bootstrap → core → utils → models → services → data → ui → main.js → script de la page
```

Chaque fichier declare simplement ses fonctions, qui sont disponibles dans tous les fichiers charges ensuite. La syntaxe reste volontairement basique (`var`, `function`, `if`, boucles `for`), et le projet fonctionne en `file://`, ce que les modules ES interdisent.

**Trois couches de CSS.** `main.css` pour tout le site, `dashboards.css` pour les deux espaces connectes, `css/pages/*.css` pour ce qui n'existe que sur une page. La regle a suivre : un style utilise par deux pages remonte d'un niveau.

**Protection des pages.** Chaque page d'espace connecte appelle `guardRequire(role)`. Le contenu porte la classe `.guarded`, qui le rend invisible au chargement ; le garde la retire seulement si l'acces est accorde. Un visiteur non autorise ne voit donc jamais clignoter une page qui ne lui est pas destinee.

**Chemins relatifs.** Toutes les pages sont soit a la racine, soit dans `pages/<section>/`. `pageUrl()` calcule le prefixe une fois et construit toutes les adresses, ce qui evite de disseminer des `../../` dans le code.

**Securite de l'affichage.** Toute valeur saisie par un utilisateur passe par `escapeHtml()` avant d'etre inseree dans le DOM.

**Export PDF sans bibliotheque.** `printCv()` appelle `window.print()`. Le bloc `@media print` de `cv.css` masque toute l'interface et ne laisse que la feuille d'apercu ; le navigateur propose alors « Enregistrer au format PDF ».

---

## Responsive

Teste de 320 px a 1440 px, sans debordement horizontal.

| Largeur | Comportement |
|---------|--------------|
| 1200 px et plus | Mise en page complete, barre laterale fixe, apercu du CV colle |
| 992 à 1199 px | Deux colonnes, barre laterale toujours visible |
| 768 à 991 px | Navbar repliee, barre laterale en volet, filtres en volet |
| 576 à 767 px | Grilles sur une colonne, tableaux defilants |
| Moins de 576 px | Boutons pleine largeur, colonnes secondaires masquees |

L'approche est mobile-first : les regles de base visent le petit ecran, les media queries ajoutent ce qui change au-dessus.

---

## Accessibilite

- HTML semantique : `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
- Anneau de focus visible sur tous les elements interactifs.
- Zones cliquables d'au moins 44 px.
- Contrastes conformes au niveau AA : l'orange vif `#F45B25` ne porte jamais de petit texte, les boutons et le petit texte orange utilisent `#C9420F`.
- `prefers-reduced-motion` desactive toutes les animations.

Les attributs `aria-*` et `role` ont ete retires de tout le projet pour garder
un HTML court, lisible et facile a expliquer. Le site reste utilisable au
clavier, mais il n'est plus correctement annonce par un lecteur d'ecran. C'est
un choix pedagogique, pas un modele a suivre en production.

---

## Limites assumees

Ce projet n'a pas de serveur. Par consequent :

- Les mots de passe sont compares en clair. En production, seul un condense (hash) serait stocke.
- Les CV televerses ne sont pas conserves : seul le nom du fichier est enregistre.
- Les donnees vivent dans le navigateur. Les vider efface le compte, et rien n'est partage entre deux machines.

Ces points sont signales en commentaire dans le code, aux endroits concernes.

---

## Donnees de demonstration a remplacer

Tout le contenu fictif se trouve dans `js/data/seed.js` : quatre entreprises, quatre candidats, huit offres, six candidatures, deux entretiens et un CV. Les noms d'entreprises sont inventes.
