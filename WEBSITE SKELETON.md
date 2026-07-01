# PARTAGE LA VIE — SKELETTE COMPLET DU SITE
Site source (analysé pour cette refonte) : https://partagelavie.cambodiawebmaster.com/
CMS du site source : WordPress + Elementor 4.1.4 (plugin additionnel : "Better Post Filter Widgets for Elementor")
**Refonte : PAS de WordPress — build en dur via VS Code + Claude Code / GPT, gestion des images en fichiers statiques (voir section 8).**
Langue : Français
Copyright footer : ©2025 Partage la Vie

**Direction de refonte adoptée : site orienté PHOTO, avec une mise en page inspirée de charitywater.org.**
Architecture, textes et compteurs statistiques (section 6) restent inchangés ; les blocs icône
générique + les héros plats sont remplacés par de vraies photos (section 5bis) ET par une mise en
page plus épurée, directe et confiante façon charity:water (section 7) : gros titres courts, chiffres
d'impact sans icônes, un seul CTA fort par page, footer structuré en colonnes.

---

## 1. ARCHITECTURE / SITEMAP

```
/ (Accueil)
├── /projets/wash-project/                    (WASH Project — page parent)
│   ├── /projets/wash-project/water/           (Eau potable)
│   ├── /projets/wash-project/assainissement/  (Assainissement)
│   ├── /projets/wash-project/hygiene/         (Hygiène)
│   └── /projets/wash-project/agriculture/     (Agriculture)
├── /projets/education/                        (Éducation — page parent)
│   └── /projets/education/roubroum-center/    (Roubroum Center)
├── /projets/entrepreunariat/                  (Entrepreunariat)
├── /blog/                                     (Notre blogue — index)
│   ├── /de-nouvelles-perspectives/            (article, cat. Opinions)
│   ├── ~~/fun-cambodge-les-opinions/~~         (✔ SUPPRIMÉ — série inachevée, retirée)
│   ├── ~~/news-c/~~ → "Fun Cambodge – la ponctualité" (✔ SUPPRIMÉ — série inachevée, retirée)
│   └── ~~/news-b/~~ → "Conduire au Cambodge … pas de panique !" (✔ SUPPRIMÉ)
├── /category/humour/                          (page de catégorie — vide après suppression des 2 seuls articles Humour, à surveiller/republier, voir 6.2)
├── /category/opinions/                        (page de catégorie — liée depuis les articles)
├── /a-propos/                                 (À propos)
├── /comment-aider/                             (Comment aider)
└── /faire-un-don/                              (Faire un don — formulaire)
```

NOTE BUG SITE ORIGINAL : sur la page WASH Project, le lien "En savoir plus" de la section
Assainissement pointe vers `/projets/wash-project/sanitation/` (anglais) au lieu de
`/projets/wash-project/assainissement/` (lien cassé / incohérence à corriger dans la refonte).

---

## 2. STRUCTURE COMMUNE À TOUTES LES PAGES

### 2.1 HEADER (identique sur toutes les pages)
- Logo / lien vers accueil : texte "https://partagelavie.cambodiawebmaster.com" (probablement un logo image en prod)
- Menu principal (nav) :
  - Accueil → /
  - Nos Projets (dropdown, flèche "Caret Down")
    - WASH Project → /projets/wash-project/ (sous-dropdown)
      - Eau potable → /projets/wash-project/water/
      - Assainissement → /projets/wash-project/assainissement/
      - Hygiène → /projets/wash-project/hygiene/
      - Agriculture → /projets/wash-project/agriculture/
    - Éducation → /projets/education/ (sous-dropdown)
      - Roubroum Center → /projets/education/roubroum-center/
    - Entrepreunariat → /projets/entrepreunariat/
  - Blog → /blog/
  - À propos → /a-propos/
  - Comment aider → /comment-aider/
- Bouton CTA header (droite) : "Faire un don" → /faire-un-don/
- Lien "Skip to content" (accessibilité)

### 2.2 FOOTER (identique sur toutes les pages)
- Colonne 1 :
  - "Association Partage la Vie"
  - "CH – 1009 Pully"
- Colonne 2 — "Quick Links" : (répétition exacte du menu principal, voir 2.1)
- Colonne 3 — Contact :
  - Icône téléphone : +855 (0)12.250570 / +855 (0)12.250514
  - Icône email : info@partagelavie.org
- Copyright : "©2025 Partage la Vie"
- Lien Telegram : https://t.me/+855000000000 (placeholder, à remplacer)
- Icônes réseaux sociaux : Facebook-f / Twitter / Instagram (bas de footer) — et une 2e rangée Facebook-f / Twitter / Youtube (widget "Restez connecté" en fin de page, visible sur accueil)

### 2.3 MODALE / WIDGET "FORMULAIRE DE CONTACT" (répété dans footer de chaque page — probablement une popup ou section masquée)
Champs :
- Nom complet * (obligatoire)
- Adresse e-mail * (obligatoire)
- Numéro de téléphone
- "Comment souhaitez-vous nous soutenir ?" (cases à cocher, plusieurs choix possibles) :
  - Faire un don financier
  - Devenir bénévole
  - Organiser une collecte ou un événement
  - Autre
- "Si vous avez coché Autre, précisez :" (champ texte)
- "Montant que vous souhaitez donner € (facultatif)" (champ nombre)
- "Souhaitez-vous être recontacté ?" (choix) :
  - Oui, par e-mail
  - Oui, par téléphone
  - Non
- "Message ou commentaire supplémentaire" (textarea)

### 2.4 WIDGET "RECHERCHE" (répété en bas de chaque page, avant le footer final)
- Titre : "À la recherche d'une information précise ?"
- Champ de recherche
- Menu de navigation répété une 3e fois (identique à 2.1) sous le champ de recherche
- Icônes sociales (Facebook-f / Twitter / Youtube)

### 2.5 SECTION "VOTRE DON FAIT LA DIFFÉRENCE" (widget donation avec compteur, présent sur Accueil + WASH Project)
- Titre : "Votre don fait la différence"
- Texte : "Nous utilisons 100 % de votre don pour financer l'accès à l'eau potable dans le monde entier."
- Compteur animé : $100
- Bouton : "Faire un don" → /faire-un-don/ **(✔ corrigé — pointait vers /comment-aider/ dans l'original sur ces 2 pages, ce qui n'a pas de sens pour un bouton "Faire un don")**

### 2.6 BANDEAU CTA "FAITES UNE DIFFÉRENCE" (fin de page, présent sur Éducation / Entrepreunariat / À propos / Comment aider)
- Icône "charity-icon"
- Titre : "Faites Une différence." (ou "Faites Une différence" sans point selon page)
- Texte : "Pour aussi peu que 1$ par jour!"
- Bouton : "Faire un don" → /faire-un-don/

---

## 3. PAGE PAR PAGE — CONTENU DÉTAILLÉ

### 3.1 ACCUEIL — `/`
**Title tag :** Partage la vie – Reconnue d'utilité publique depuis 2006

**Hero section :**
- H1 : "Partage la vie"
- Texte : "Comment ne pas être comblé par un travail aussi gratifiant que celui d'être au service des plus démunis. Nous sommes tellement heureux et motivés de constater de réels et durables changements dans la vie de tous ces enfants, jeunes et personnes soutenus par nos programmes."
- 2 boutons CTA : "Faites une différence" et "Impliquez-vous" → tous deux vers /comment-aider/

**Section "Nos Projets" (H2) :**
- Intro : "Vous découvrirez plus de détails sur nos projets, tel que le centre d'accueil de Sisophon, ou le centre d'accueil pour veuves et femmes rejetées, en surfant sur ce site. Nous vous souhaitons une excellente visite et vous attendons, ici au Cambodge, lors de votre prochain voyage."
- 3 cartes (image placeholder + texte + lien "En savoir plus") :
  1. "Accès durable à l'eau potable et à la santé." → /projets/wash-project/
  2. "Éducation et espoir pour des enfants défavorisés." → /projets/education/
  3. "Formations et soutien pour l'autonomie des jeunes." → /projets/entrepreunariat/

**Section donation (H2) :** "Faites une différence" / sous-titre "Pour aussi peu que 1$ par jour !"
→ suivie du widget "Votre don fait la différence" (voir 2.5)

**Section Blog (H2) : "Partage la Vie Blog, News & Articles"**
- Sous-titre : "Lisez les dernières nouvelles de Partage la vie."
- 3 cartes articles (image + catégorie + titre + extrait + date) dans la source — **devient 1 seule carte après suppression de la série "Fun Cambodge" et de "Conduire au Cambodge" (voir 3.13/3.15/3.16/3.17). De nouveaux articles seront nécessaires pour retrouver une grille de 3 :**
  1. Opinions — "De nouvelles perspectives …" — extrait: "Comme beaucoup d'entre vous le savent déjà, une famille suisse a rejoint le centre PLV situé à Siem Reap (environ 314 km au nord-nord-ouest..." — Aug 7, 2025
  2. ~~Humour — "Fun Cambodge – les opinions"~~ **(✔ SUPPRIMÉ)**
  3. ~~Humour — "Fun Cambodge – la ponctualité"~~ **(✔ SUPPRIMÉ)**
- Bouton : "Lisez plus d'articles" → /blog/

**Section "Restez connecté !" (H2)**
- Icônes : Facebook-f / Twitter / Youtube
- Image de fond : Background-Image-2 (1200x800.webp)

Puis Footer standard (voir 2.2), formulaire (2.3), recherche (2.4).

---

### 3.2 WASH PROJECT — `/projets/wash-project/`
**Title tag :** WASH Project – Partage la vie
**Meta description :** Accès durable à l'eau potable et à la santé.

**Hero :** H1 "WASH Project" + sous-titre "Accès durable à l'eau potable et à la santé."

**Section "Objectifs 2025-2026" (H2) — 4 compteurs animés (icône + chiffre + label) :**
1. Icône bucket — "Puits creusés par an" — **1 000 + (✔ valeur réelle fournie)**
2. Icône tap-alt — "Bénéficiaires ayant accès à l'hygiène" — **10 000 + (✔ valeur réelle fournie)**
3. Icône toilet-paper — "Toilettes construites" — **100 + (✔ valeur réelle fournie)**
4. Icône drop — "Points d'eau potable" — **20 + (placeholder — à confirmer/ajuster plus tard, comme demandé)**

**Section "Pourquoi l'eau est si importante" (H2)**
- H3 : "L'eau potable est essentielle à la survie de chacun"
- Para 1 (gras en partie) : "Les maladies causées par l'eau non potable tuent chaque année plus de personnes que toutes les formes de violence, y compris la guerre." + "Toutes les 60 secondes, un enfant meurt de maladies d'origine hydrique évitables. 43% de ces décès sont des enfants de moins de cinq ans. Nous abordons la crise de l'eau et de l'assainissement au Cambodge avec les bénéficiaires. Nous recherchons les meilleures solutions durables afin d'éliminer les maladies hydriques dues aux eaux insalubres et au manque d'hygiène. L'accès à l'eau potable et à des installations sanitaires de base peut sauver environ 16 000 vies chaque semaine dans le monde."
- Para 2 (gras en partie) : "Le retour sur investissement de chaque franc investi dans l'eau potable est de 4 à 12 en rendement économique pour les bénéficiaires." + "L'accès à l'eau potable est l'outil le plus puissant pour stimuler la croissance économique que l'humanité ait jamais connue. Baisse des dépenses de santé, implication accrue au travail, développement durable dans l'agriculture familiale, etc. Ce ne sont là que quelques exemples et la liste des avantages est longue."
- Source citée (lien) : "*Source : Organisation Mondiale de la Santé" → who.int

**Système d'onglets (tabs) : Eau potable | Assainissement | Hygiène | Agriculture**
(Chaque onglet affiche un résumé + lien "En savoir plus" vers la sous-page dédiée)

- **Eau potable** : "Bien qu'elle ne soit pas le seul besoin des familles rurales pour sortir de l'extrême pauvreté, l'accès à l'eau potable est la priorité du projet WASH. Les sources proches sont souvent contaminées, provoquant maladies et parfois décès, la diarrhée étant le symptôme le plus fréquent." → lien /projets/wash-project/water/

- **Assainissement** : "Selon l'UNICEF, le manque d'eau et d'assainissement reste un problème majeur pour la santé au Cambodge, surtout en zones rurales. Beaucoup n'ont pas accès à des latrines ni à la possibilité de se laver les mains au savon, entraînant diarrhée, maladies de la peau, infections respiratoires comme la pneumonie, troubles intestinaux et autres maladies liées à l'eau et aux excréments." — Source liée : UNICEF PDF → lien /projets/wash-project/assainissement/ **(✔ corrigé — pointait vers /sanitation/ dans l'original)**

- **Hygiène** : "Selon une étude dans les hôpitaux publics du Cambodge, le manque de pratique d'une bonne hygiène provient surtout d'un déficit de connaissances. Notre programme d'hygiène et d'assainissement fournit aux bénéficiaires les outils pour corriger ces habitudes, car se laver les mains au savon après les WC ou avant de manger réduit fortement la propagation de germes transmis par le contact direct ou via des surfaces contaminées." → lien /projets/wash-project/hygiene/

- **Agriculture** : "Nous collaborons avec les organisations locales en privilégiant le conseil plutôt que l'imposition, car nous croyons à l'apprentissage mutuel. Nous formons nos partenaires et partageons nos compétences, en plaçant toujours l'humain au centre de nos actions, et nous nous efforçons d'offrir la meilleure qualité de service possible, guidés par nos valeurs de solidarité, intégrité, dignité et compassion." → lien /projets/wash-project/agriculture/

**Section "Soutenez un Spot WASH" (H2)**
- "Faites un don de 1'500 $ pour parrainer un "Spot WASH" et transformez la vie de 5 familles !"
- "Votre contribution inclut :" (liste à puces) :
  - 1 puits avec pompe manuelle et électrique,
  - 5 filtres à eau,
  - 5 toilettes avec douche sécurisée,
  - Sensibilisation à l'hygiène et kits pour chaque famille,
  - Suivi personnalisé par notre équipe locale.
- "100 % de votre don ira directement au projet, doublé par nos partenaires ! Le cycle de projet dure un an : travaux débutent en 6-9 mois, finition et formation en 12 mois, suivi et rapport final en 12-15 mois. Faites la différence dès aujourd'hui !"

**Widget donation** (voir 2.5)

**Section "Notre approche" (H2)**
- "Notre projet WASH, urgence eau potable s'intègre totalement dans la vision du gouvernement cambodgien, afin d'atteindre les objectifs de l'ODD no 6 pour 2030. Les villages éloignés et ruraux où nous travaillons ne sont pas déservis par le service public en eau potable."
- 6 icônes/logos ODD (Developpement-Durable-Icon + Goals-Icons 1 à 5)

**Section "Nos Réalisations" (H2) — 3 blocs icône+titre+texte :**
1. "Forage manuel jusqu'a 30 mètres" — "Idéal pour une famille, lorsque de l'eau est disponible près de la surface."
2. "Forage hydraulique jusqu'a 150 mètres" — "Pour 5 familles en moyenne. Lorsque l'eau se trouve plus loin sous la surface."
3. "Récupération de l'eau de pluie" — "De grands réservoirs collectent et stockent l'eau de pluie qui coule des toits. Il s'agit d'une solution courante."

Footer standard, formulaire, recherche.

---

### 3.3 EAU POTABLE — `/projets/wash-project/water/`
**Title tag :** Eau potable – Partage la vie

**Hero :** H1 "Eau potable" + sous-titre "– Un avenir meilleur se construit ensemble."

**Section "La situation" (H2)**
- "Avoir accès à de l'eau potable est vital. Bien qu'elle ne soit pas la seule chose nécessaire pour sortir de l'extrême pauvreté, c'est la première étape – et l'objectif principal de notre projet WASH – Urgence Eau Potable. Mais au Cambodge, dans les zones rurales où nous intervenons, la crise est bien réelle. Les villages ne sont pas connectés au réseau public, et les sources d'eau disponibles (étangs, rivières…) sont souvent contaminées et dangereuses."

**4 compteurs statistiques (icône + texte + chiffre animé) :**
1. Icône marine-pollution — "Un enfant meurt de maladies évitables liées à l'eau insalubre." — **60 s (✔ valeur déduite du texte de la page WASH Project : "Toutes les 60 secondes, un enfant meurt de maladies d'origine hydrique évitables.")**
2. Icône poison — "On estime qu'environ 2,6 millions de personnes meurent chaque année de maladies liées à l'eau insalubre." — **2.6 M (✔ valeur déjà présente dans le texte de la carte elle-même)**
3. Icône vial-virus — "De ces décès concernent des enfants de moins de 5 ans." — **43 % (✔ valeur déduite du texte de la page WASH Project : "43% de ces décès sont des enfants de moins de cinq ans")**
4. Icône tap-alt — "L'accès à l'eau potable et à des installations sanitaires de base pourrait sauver environ 16 000 vies chaque semaine dans le monde." — **16 000 (✔ valeur déjà présente dans le texte de la carte elle-même)**

**Section "Nos Réalisations" (H2) — 4 blocs icône+titre+texte :**
1. Icône clinic — "Santé publique" — "L'eau potable réduit drastiquement les infections, la déshydratation et la malnutrition, notamment chez les enfants."
2. Icône positive-dynamic — "Croissance économique" — "Chaque franc investi dans l'eau potable génère un retour de 4 à 12 fois pour les bénéficiaires : moins de dépenses de santé, plus de productivité, et développement agricole local."
3. Icône female — "Autonomisation des femmes" — "Moins de temps passé à chercher de l'eau = plus de temps pour l'école, un travail ou une activité génératrice de revenus."
4. Icône charity — "Sécurité et dignité" — "Moins d'exposition aux dangers (agressions, trafic humain…) pour les femmes et jeunes filles qui devaient marcher des heures pour accéder à une source d'eau."

(image de fond Background-Image-2 entre les sections)

**Section "Nos actions" (H2)**
- "Notre programme WASH – Urgence Eau Potable est pleinement aligné avec la vision du gouvernement cambodgien et les objectifs de développement durable (ODD n°6) à horizon 2030."
- "Nous intervenons dans les villages reculés et non desservis, où les besoins sont les plus urgents. Nos équipes sur le terrain, en collaboration avec les communautés locales, identifient les meilleures solutions pour installer, entretenir et pérenniser des systèmes d'accès à l'eau potable."
- "Chaque projet lancé est un pas vers un avenir plus sain, plus digne et plus autonome pour des centaines de familles."

Footer standard, formulaire, recherche. (Pas de CTA don en bas de cette page.)

---

### 3.4 ASSAINISSEMENT — `/projets/wash-project/assainissement/`
**Title tag :** Assainissement – Partage la vie

**Hero :** H1 "Assainissement" + sous-titre "– Un avenir meilleur se construit ensemble."

**Section "La situation" (H2)**
- "Selon l'UNICEF, le manque d'eau et d'assainissement est l'un des plus grands problèmes de santé au Cambodge, particulièrement en zones rurales. 65 % de la population rurale n'a toujours pas accès à des installations sanitaires améliorées. Cette situation prive de nombreuses personnes de la dignité d'utiliser des latrines ou simplement de se laver les mains avec du savon. Les conséquences sanitaires sont graves : diarrhée, maladies de peau, infections respiratoires (pneumonie), maladies intestinales et autres affections liées à l'eau contaminée et aux excréments."
(gras : "plus grands problèmes de santé", "65 % de la population rurale", "diarrhée, maladies de peau, infections respiratoires (pneumonie), maladies intestinales")

**Section "La Solution" (H2)** — image de fond (Background-Image-1) + 4 blocs icône+titre+texte :
1. Icône toilet-paper — "Latrines sécurisées" — "Construction de latrines avec espace douche sécurisé, particulièrement apprécié par les femmes et adolescentes pour leur intimité et sécurité."
2. Icône elderly-person — "Accessibilité handicap" — "Aménagement spécifique des latrines et puits pour les personnes en situation de handicap physique, afin d'assurer l'inclusion."
3. Icône balance — "Équité homme-femme" — "Participation égale des femmes et des hommes dans le processus décisionnel et la mise en œuvre du projet, respectant les spécificités culturelles locales."
4. Icône hand — "Dignité et estime de soi" — "Offrir un lieu protégé pour faire ses besoins et se laver permet aux bénéficiaires de retrouver dignité et estime personnelle, évitant les risques liés aux pratiques en pleine nature."

**Section "Nos actions" (H2)**
**(✔ texte nettoyé — la version originale du site fusionnait deux phrases par erreur ; reconstitution logique ci-dessous à partir des fragments présents dans le HTML source. Cette version doit être validée/reformulée par l'association avant publication, il s'agit d'une reconstruction éditoriale et non du texte définitif d'origine.)**
- "Depuis 2006, Partage la Vie construit des puits dans des villages reculés et défavorisés du Cambodge, notamment dans la province d'Oddar Meanchey. L'accès à une eau propre change tout : il permet d'améliorer la santé, de prévenir les maladies et de restaurer la dignité."
- "Notre projet d'assainissement s'inscrit dans une démarche complète et respectueuse des populations rurales cambodgiennes. Nous travaillons en étroite collaboration avec les bénéficiaires pour garantir des solutions adaptées à leurs besoins et durables."
- "Les ressources et responsabilités sont réparties équitablement entre femmes et hommes, renforçant ainsi la cohésion sociale et l'autonomie locale."
- "Chaque installation construite améliore immédiatement les conditions de vie et contribue à réduire la transmission des maladies liées à l'insalubrité."
- "Sans puits, les familles dépendent d'eaux stagnantes et contaminées, souvent dangereuses à consommer. En saison sèche, l'eau potable se fait rare."
- "Notre programme va plus loin que les puits : il peut inclure des filtres, des moustiquaires, une formation à l'hygiène, et si possible, la construction de latrines — indispensables pour la sécurité et la santé, notamment des femmes et des enfants."

Footer standard, formulaire, recherche.

---

### 3.5 HYGIÈNE — `/projets/wash-project/hygiene/`
**Title tag :** Hygiène – Partage la vie

**Hero :** H1 "Hygiène" + sous-titre "– Un avenir meilleur se construit ensemble."

**Section "La situation" (H2)**
- "Au Cambodge, en particulier en zone rurale, un manque de connaissances est à l'origine des mauvaises pratiques d'hygiène. Selon une étude menée dans les hôpitaux publics du pays, ce manque d'éducation à l'hygiène est l'un des freins majeurs à la prévention des maladies."

**3 compteurs statistiques :**
1. Icône vial-virus — "La diarrhée et les maladies infectieuses liées à de mauvaises pratiques d'hygiène tuent près de 10 000 personnes chaque année." — **10 000 (✔ valeur déjà présente dans le texte de la carte elle-même)**
2. Icône tax — "L'impact économique est estimé à 450 millions de dollars par an" — **450 M (✔ valeur déjà présente dans le texte de la carte elle-même)**
3. Icône positive-dynamic — "Un montant équivalant à 7,2 % du PIB cambodgien." — **7.2 % (✔ valeur déjà présente dans le texte de la carte elle-même)**

**Section "La Solution" (H2) — 4 blocs icône+titre+texte :**
1. Icône wash-your-hands — "Lavage des mains" — "Apprentissage systématique du lavage des mains avec du savon : après les toilettes, avant les repas, avant de cuisiner, etc."
2. Icône meal — "Hygiène alimentaire" — "Sensibilisation à la sécurité alimentaire et aux bonnes pratiques de manipulation des aliments, adaptées au contexte rural."
3. Icône female — "Hygiène corporelle & féminine" — "Enseignement des gestes de propreté corporelle et d'hygiène intime, essentiels à la santé et au bien-être."
4. Icône plastic — "Recyclage et hygiène domestique" — "Pratiques simples pour maintenir la maison propre, gérer les déchets et prévenir les contaminations."

(photo : kamen-atanassov-...unsplash)

**Section "Nos actions" (H2)**
- Intro : "Nous suivons chaque famille dans son propre foyer pour ancrer des habitudes durables. Ces changements souvent simples sauvent des vies et redonnent confiance."
- 4 sous-points (titre gras + texte) :
  - **Formation communautaire** — "Sessions d'éducation à l'hygiène pour les familles et les petites communautés rurales."
  - **Stockage de l'eau** — "Éducation sur la propreté des contenants : une eau propre peut devenir contaminée dans un seau sale."
  - **Environnement sain** — "Réduction des déchets, gestion des excréments et entretien de l'environnement proche pour limiter les germes."
  - **Séchage au soleil & entretien des latrines** — "Bonnes pratiques pour la vaisselle (séchée au soleil, loin des animaux) et nettoyage rigoureux des latrines après chaque usage."

Footer standard, formulaire, recherche.

---

### 3.6 AGRICULTURE — `/projets/wash-project/agriculture/`
**Title tag :** Agriculture – Partage la vie

**Hero :** H1 "Agriculture" + sous-titre "– Un avenir meilleur se construit ensemble."

**Section "La situation" (H2)**
- "Au Cambodge, une grande partie de la population rurale dépend de l'agriculture de subsistance pour survivre. Cependant, les rendements restent très faibles. Ce manque de développement freine l'autonomie alimentaire et renforce la pauvreté rurale, en particulier chez les familles les plus vulnérables."
- 4 icônes/labels sans description longue (probablement liste à puces avec icônes) :
  - Icône shovel — "Techniques agricoles dépassées"
  - Icône cloud — "Manque d'accès à l'eau en saison sèche"
  - Icône spinach — "Faible diversification des cultures"
  - Icône service — "Absence de formation sur les bonnes pratiques agricoles"

**Section "La Solution" (H2) — 4 blocs icône+titre+texte :**
1. Icône tree-planting — "Agriculture durable" — "Introduction de méthodes simples, efficaces et reproductibles, qui respectent les ressources naturelles."
2. Icône hand-dug-well — "Gestion de l'eau" — "Installation de systèmes d'irrigation de base, collecte d'eau de pluie, et amélioration des pratiques d'arrosage."
3. Icône soil — "Diversification des cultures" — "Encouragement à cultiver des légumes variés, résistants et nutritifs, pour améliorer la sécurité alimentaire."
4. Icône tools — "Autonomie & formation" — "Transmission de savoir-faire pratiques et valorisation du rôle des femmes dans la production agricole."

(photo : portrait-asian-farmer-woman...)

**Section "Nos actions" (H2)** — 4 sous-points (titre gras + texte) :
- **Jardins potagers familiaux** — "Accompagnement dans la mise en place de petits jardins à proximité des maisons, avec légumes essentiels pour l'alimentation."
- **Élevage de base** — "Formation à l'élevage de poules, canards ou cochons pour diversifier les sources de revenus et de protéines."
- **Formations pratiques** — "Sessions de terrain pour apprendre à préparer le sol, planter, entretenir et récolter selon les saisons locales."
- **Coopération locale** — "Création de petits groupes d'entraide pour partager outils, semences, et expériences."

Footer standard, formulaire, recherche.

---

### 3.7 ÉDUCATION — `/projets/education/`
**Title tag :** Éducation – Partage la vie
**Meta description :** Éducation et espoir pour des enfants défavorisés.

**Hero :** H1 "Éducation" + sous-titre "Éducation et espoir pour des enfants défavorisés."

**Section "Enfants en Quête d'Avenir" (H2)**
- "Le centre Roubroum, est situé dans le village de Salagonseng, à Siem Reap, nord du Cambodge. Ouvert en 2007 et restructuré début 2014, nous y accueillons actuellement une cinquantaine d'enfants de 5 à 15 ans, mais tous ne sont pas encore parrainés. Les enfants proviennent de familles défavorisées. Des corvées dangereuses peuvent attendre certains des enfants des familles les plus pauvres. Certaines de ces familles n'ont pas d'autre choix que d'envoyer leurs enfants ramasser les déchets dans la rue pour rapporter quelques dollars à la famille."

**3 blocs icône+titre+texte :**
1. Icône meal — "Repas équilibrés et nourrissants" — "Nous offrons des repas équilibrés aux élèves chaque jour, garantissant qu'ils aient l'énergie nécessaire pour apprendre. Ces repas, préparés avec des ingrédients locaux, soutiennent également l'économie locale tout en améliorant la santé et la concentration des enfants."
2. Icône knowledge-sharing — "Classes axées sur les compétences" — "Nos programmes incluent des cours pratiques sur des compétences comme la couture, la menuiserie et l'informatique, préparant les jeunes à des opportunités professionnelles. Ces classes sont adaptées aux besoins du marché local pour favoriser l'employabilité."
3. Icône learning — "Développement Personnel" — "Nous proposons des sessions interactives pour renforcer la confiance en soi et les compétences sociales des élèves. Ces ateliers, animés par des mentors locaux, aident les jeunes à surmonter les obstacles personnels et à devenir des leaders dans leurs communautés."

**Section "Une solution holistique" (H2)**
- "L'équipe du Centre est constituée principalement de collaboratrices cambodgiennes, encadrées, formées et aidées par des volontaires de différentes nationalités."
- "Le Centre dispense des cours de cambodgien (lecture et écriture), de mathématique, des cours de langue, notamment d'anglais, de rattrapage scolaire, d'aide aux devoirs et de sport. Des ateliers périodiques sont aussi organisés en fonction des ressources à disposition, tels que l'initiation au dessin et à la peinture, ou atelier photo."
- "Nous désirons étoffer nos cours et ateliers, en proposant de nouvelles classes d'informatique, de science, de musique et de chant, d'histoire et de géographie, etc … selon les ressources à disposition."

**Système d'onglets : "Center Roubroum" | "Centre Sensok"** — **(✔ DÉCISION : supprimé en refonte — voir remplacement ci-dessous)**

**⚠ CHANGEMENT DE STRUCTURE DÉCIDÉ :** Le système d'onglets à 2 entrées est retiré. Le contenu de Centre Roubroum reste la section principale de la page Éducation (avec bouton "En savoir plus" vers sa page dédiée /projets/education/roubroum-center/, inchangé). Le contenu texte de Centre Sensok est conservé mais fusionné directement dans le corps de la page Éducation, sous forme d'un paragraphe/section simple (pas d'onglet séparé, pas de page dédiée, pas de bouton "En savoir plus" pointant à tort vers Roubroum). Voir ci-dessous :

**Section "Centre scolaire & parascolaire Roubroum" (H2, ex-onglet, devient section fixe)**
- Image : himesh-kumar-behera-...unsplash
- "Notre priorité est de donner de la stabilité à tous ces enfants, d'intégrer des valeurs saines, tel que le respect des autres, et de développer leur confiance en eux et en leur avenir. Nous désirons en faire des acteurs à part entière de leur développement, et leur permettre un avenir durable sans assistanat."
- Bouton "En savoir plus" → /projets/education/roubroum-center/

**Section "Centre Sensok" (H2, ex-onglet, devient section fixe — sans bouton "En savoir plus" ni page dédiée)**
- Photo différente à prévoir (ne plus réutiliser l'image de Roubroum — voir 5bis.2)
- "Situé à Siem Reap, au nord du Cambodge, le Centre Sensok est un havre d'espoir dédié à l'accompagnement des enfants et des familles vulnérables. Fondé dans un esprit de solidarité, ce centre s'engage à offrir un soutien éducatif, social et humanitaire aux communautés locales, souvent marquées par des défis économiques et sociaux. Bien que les détails historiques restent limités, le Centre Sensok incarne une mission d'inclusion et de développement durable, travaillant en étroite collaboration avec les habitants pour bâtir un avenir meilleur. Ce lieu d'accueil et de transformation continue d'inspirer par son dévouement envers les plus démunis."
- Pas de bouton "En savoir plus" (pas de page dédiée pour l'instant — à reconsidérer plus tard si le contenu de cette section s'étoffe)

**Bandeau CTA final** (voir 2.6) — "Faites Une différence." / "Pour aussi peu que 1$ par jour!" → /faire-un-don/

Footer standard, formulaire, recherche.

---

### 3.8 ROUBROUM CENTER — `/projets/education/roubroum-center/`
**Title tag :** Roubroum Center – Partage la vie

**Hero :** H1 "Roubroum Center" + sous-titre "– Un avenir meilleur se construit ensemble."

**Section "Le centre en chiffres" (H2) — 4 compteurs :**
1. Icône book-alt — "Nombre d'élèves" — **50 + (✔ valeur déduite du texte de la page Éducation : "nous y accueillons actuellement une cinquantaine d'enfants")**
2. Icône classroom — "Nombre moyen d'élèves par classe" — **15 + (placeholder — à confirmer/ajuster plus tard, comme demandé)**
3. Icône we — "Enfants vivant avec un seul parent" — **30 % (placeholder — à confirmer/ajuster plus tard, comme demandé)**
4. Icône certificate — "Nombre d'enseignants et encadrants" — **8 + (placeholder — à confirmer/ajuster plus tard, comme demandé)**

**Section "Notre Programme" (H2)**
- "Situé dans le village de Salagonseng, à Siem Reap, ce centre est un lieu de vie et d'apprentissage pour des enfants issus de familles défavorisées. Fondé en 2007 et restructuré en 2014, il offre un soutien éducatif, social et sanitaire à une cinquantaine d'enfants. Le centre vise à intégrer des valeurs fondamentales, telles que le respect, la stabilité et la confiance en soi, tout en accompagnant les enfants jusqu'à la fin de leur scolarité."

**4 blocs programme (H2 chacun, sans icône visible dans l'extraction, probablement avec icônes en prod) :**
1. "Cours d'anglais" — "Apprentissage dès le plus jeune âge, avec un accent sur l'expression orale, la lecture et la compréhension. L'anglais est enseigné par une équipe cambodgienne formée, soutenue par des volontaires internationaux."
2. "Art & créativité" — "Les enfants découvrent la peinture, le dessin, la photographie, et parfois même des ateliers de théâtre ou musique selon les ressources disponibles. Ces activités développent l'expression personnelle et la confiance."
3. "Khmer & mathématiques" — "Des cours fondamentaux pour renforcer ou rattraper le niveau scolaire. Les élèves apprennent à lire, écrire et compter avec des méthodes adaptées à leur rythme."
4. "École du dimanche" — "Un temps d'éveil aux valeurs humaines, au vivre-ensemble, avec des jeux, des contes, et parfois un repas partagé. Un moment très apprécié des enfants."

**Section vidéo (H2) : "Découvrez Roubroum en vidéo"** **(✔ typo corrigée — "Rounbroum" dans la source)**
- Lien : "Suivez-nous sur YouTube" → https://www.youtube.com/@swissalpscyberlionsclub518

Footer standard, formulaire, recherche.

---

### 3.9 ENTREPRENARIAT — `/projets/entrepreunariat/`
**Title tag :** Entrepreunariat – Partage la vie
**Meta description :** Formations et soutien pour l'autonomie des jeunes.

**Hero :** H1 "Entrepreunariat" + sous-titre "Formations et soutien pour l'autonomie des jeunes."

**Section "Développement entrepreneurial — La situation" (H2)**
- "L'esprit d'entreprise est un moteur essentiel pour améliorer durablement les conditions de vie. Partage la Vie accompagne la création de projets entrepreneuriaux porteurs de sens, qui placent l'humain et la responsabilité sociétale au cœur de leur stratégie."

**3 sous-sections (H3 + texte) :**
1. **Accompagnement à la création et à la rentabilité** — "Nous accompagnons les futurs entrepreneurs depuis l'élaboration du modèle économique jusqu'à l'atteinte du seuil de rentabilité. Nous aidons à définir une stratégie claire, à rechercher des financements et à structurer les domaines clés : marketing, vente, finances, communication."
2. **Mise en place de la gouvernance** — "Nous collaborons avec les responsables pour construire une gouvernance saine et participative, avec des processus opérationnels efficaces et durables. L'objectif : positionner chaque entreprise dans une optique à long terme."
3. **Renforcement des porteurs de projet** — "Grâce à des formations et un accompagnement terrain, les responsables d'entreprise acquièrent les compétences nécessaires pour gérer leur activité de manière autonome et responsable, dans une logique de développement durable."

**Section "Le social business" (H2)**
- H3 : "C'est quoi exactement..."
- Liste numérotée (titre gras + texte) :
  1. **Création d'entreprises à finalité sociale** — "Nous développons des projets qui replacent l'humain au centre de l'économie. Le social business permet à des femmes et des hommes de retrouver leur dignité par le travail, en visant un équilibre entre rentabilité et mission sociale."
  2. **Appui à la formation et à l'emploi durable** — "Ces entreprises sociales intègrent dans leur fonctionnement une démarche de formation professionnelle continue : stages, apprentissages, perfectionnement. Un levier d'intégration pour les plus vulnérables, en particulier les jeunes femmes."
  3. **Autonomisation par l'impact économique** — "Le social business permet de créer de la richesse locale, de former des leaders, de responsabiliser les acteurs économiques vis-à-vis de l'environnement, des clients, des fournisseurs et des pouvoirs publics. C'est une transformation personnelle, économique et sociale."

**Section "Entreprise familiale" (H2)**
- "Les petites entreprises familiales sont souvent la première opportunité d'autonomie économique dans les zones rurales. Elles sont un maillon essentiel pour lutter contre la pauvreté et l'exclusion."
- 3 sous-sections (H3 + texte) :
  1. **Soutien aux activités génératrices de revenus** — "Les formations proposées tiennent compte des réalités familiales : faible niveau de scolarité, nécessité de contribuer rapidement au revenu. Elles sont courtes, pratiques et directement applicables."
  2. **Formation adaptée au contexte familial** — "Contrairement aux formations classiques, nos sessions tiennent compte des contraintes du quotidien familial : disponibilité limitée, priorité donnée aux tâches immédiates, faible marge financière. Elles sont donc courtes, concrètes, et directement applicables au sein du foyer." **(✔ texte réécrit — la version originale du site dupliquait mot pour mot le point 2 de la section "Le social business" ; ce paragraphe est une proposition de contenu distinct à valider par l'association)**
  3. **Intégration des femmes dans l'économie locale** — "Nous encourageons fortement la participation des femmes dans les projets familiaux, en les soutenant dans leur rôle économique à travers des formations spécifiques et l'accès à des marchés."

**Section "Projets & initiatives" (H2)** — liste numérotée (titre gras + texte) :
1. **Vue d'ensemble du secteur** — "Nous recensons les structures existantes, rencontrons les responsables et identifions les manques en matière de formation. L'objectif est de créer des synergies et d'orienter les futurs projets selon les besoins réels."
2. **Études de faisabilité d'entreprises sociales** — "Plusieurs pistes sont à l'étude pour lancer des social businesses innovants, adaptés aux réalités culturelles et économiques locales. Ce travail prend en compte les défis spécifiques liés à la gouvernance et au management des équipes locales."
3. **Ateliers sur la gouvernance** — "Des espaces de dialogue et de formation sont mis en place pour transmettre les principes du social business et encourager les initiatives locales, en formant une nouvelle génération de responsables engagés."

**Section "Témoignages" (H2) — 3 témoignages (photo + nom/âge/lieu + citation) :**
1. Photo (lanh-bondol-...unsplash) — **Sokha, 32 ans – Phnom Srok** — "Avant de rejoindre l'atelier de soie, je travaillais uniquement dans les rizières, selon les saisons. Je n'avais aucun revenu pendant plusieurs mois de l'année. Grâce à la formation au tissage, j'ai appris un métier. Aujourd'hui, je peux vendre mes tissus et scolariser mes deux filles. Je suis fière de montrer qu'une femme peut aussi soutenir sa famille."
2. Photo (young-woman-...harvesting-lettuce...unsplash) — **Chenda, 19 ans – Serei Saophoan** — "J'ai dû quitter l'école à 14 ans pour aider ma mère au marché. Je pensais que je ne trouverais jamais de travail stable. Partage la Vie m'a permis de suivre une formation en restauration. Maintenant je travaille dans un petit hôtel local et j'économise pour ouvrir mon propre stand de street food. Je me sens capable, utile, et respectée."
3. Photo (pisit-heng-...unsplash) — **Chantou, 41 ans – Preah Vihear** — "Avec l'aide de PLV, j'ai pu structurer mon petit élevage de poules en vraie entreprise familiale. On m'a montré comment gérer mes dépenses, calculer mes marges, et même vendre mes produits au marché de la ville. Ma femme s'occupe des commandes, et mes enfants n'ont plus besoin de travailler. Ils vont à l'école tous les jours."

**Bandeau CTA final** (voir 2.6)

Footer standard, formulaire, recherche.

---

### 3.10 À PROPOS — `/a-propos/`
**Title tag :** À propos – Partage la vie

**Hero :** H1 "À propos" + sous-titre "– Un avenir meilleur se construit ensemble."

**Section "À notre sujet" (H2)**
- "Partage la Vie est une organisation humanitaire à but non lucratif. Fondée en 2006 et reconnue d'utilité publique en Suisse. Régie par ses statuts et les articles 60ss du Code civil suisse, elle agit avec transparence et rigueur : ses comptes sont déposés chaque année auprès de l'administration cantonale des impôts. Nos activités s'articulent autour d'un seul objectif : mettre l'humain au centre, en créant des ponts entre générosité et besoin, savoir et apprentissage, confort et vulnérabilité."

**Section "Mission & Vision" (H2)**
- "Notre mission est de contribuer au développement de communautés défavorisées en Asie, en particulier au Cambodge, par des projets éducatifs, économiques et sociaux. Nous croyons à un développement durable, inclusif et équitable, où chaque bénéficiaire devient acteur de son avenir."
- 4 blocs (H3 + texte) :
  1. **Développement durable** — "Nous accompagnons les communautés dans des projets à long terme, durables et respectueux de leur contexte."
  2. **Autonomie des bénéficiaires** — "Nos actions visent à rendre chaque personne actrice de son avenir, et non dépendante d'une aide extérieure."
  3. **Éducation et formation** — "Nous croyons que la scolarisation et l'apprentissage sont les fondations d'un changement réel et profond."
  4. **Dignité pour tous** — "Chaque individu a droit à une vie digne, à des opportunités justes et à une place dans la société."

**Section "Nos valeurs" (H2)**
- "À Partage la Vie, nous plaçons l'humain au cœur de chaque action, quelle que soit son origine, sa religion, son sexe ou sa culture. Nous croyons en la richesse de l'échange : chacun a quelque chose à donner et à recevoir. La pauvreté matérielle n'efface ni la générosité de cœur, ni la volonté d'apprendre, ni la force de résilience de ceux que nous accompagnons."
- 4 blocs (H3 + texte) :
  1. **Humanité d'abord** — "L'humain est toujours au centre, sans distinction de race, religion, sexe ou origine."
  2. **Partage équitable** — "Partage de savoirs, de ressources, d'opportunités : chacun a quelque chose à donner et à recevoir."
  3. **Respect mutuel** — "Nous valorisons les traditions et les croyances locales, dans une logique de dialogue et de collaboration."
  4. **Espérance active** — "Notre engagement est inspiré d'une foi vivante et d'un désir concret d'agir avec amour et justice."

**Section "Notre histoire" (H2)**
[Récit narratif complet, à conserver quasi mot pour mot pour l'authenticité]
- "Tout commence en 1997, quand Sarah Venditti Maye, jeune valaisanne, part vivre 18 mois au Cambodge. Là-bas, elle travaille dans un orphelinat de l'ASPECA, dans la région de Takeo. Elle partage le quotidien d'enfants qui vivent sans électricité, sans eau courante, sans perspective. Elle enseigne le français, vit les contrastes extrêmes entre la richesse de son monde et la précarité du leur. Le pays est en pleine crise politique, les chars envahissent Phnom Penh, les rafales de Kalachnikov résonnent dans la nuit."
- "Cette expérience la bouleverse. À son retour, elle se fait une promesse :"
- Citation mise en avant : "Un jour je reviendrai pour aider ces enfants."
- "En 2002, elle retourne au Cambodge avec son mari David Venditti, et tous deux s'engagent corps et âme dans des projets humanitaires. L'association est officiellement fondée en 2006."
- "Peu à peu, une équipe suisse se constitue :"
  - Laurent Lavigne (trésorier)
  - Béatrice Hirt (secrétaire générale)
  - Damaris Waroux et Annette Hirtzel (vente équitable)
  - Vérène Friderici (coordination)
  - "et de nombreux bénévoles en Suisse et au Cambodge rejoignent l'aventure."
- "En 2013, la famille Venditti quitte définitivement la Suisse avec leur fils de 11 ans pour s'installer au Cambodge. David quitte son poste de directeur d'agence pour se consacrer à temps plein au développement des projets de Partage la Vie."

**Section "Rencontrez l'équipe PLV" (H2)** **(✔ typo corrigée — "Recontrez" dans la source)**
- 4 profils (photo placeholder identique + nom + bio) — **✔ bios placeholder courtes rédigées ci-dessous (rôle + une phrase), à partir des informations déjà connues via la section "Notre histoire". À remplacer par de vraies bios complètes dès qu'elles seront disponibles :**
  1. **Sarah Venditti** — Fondatrice. Partie vivre au Cambodge dès 1997, elle fonde Partage la Vie en 2006 avec son mari David et s'installe définitivement dans le pays en 2013 pour se consacrer aux projets de l'association.
  2. **Béatrice Hirt** — Secrétaire générale. Membre de l'équipe suisse historique de l'association, elle assure la coordination administrative et le suivi des dossiers de Partage la Vie.
  3. **Laurent Lavigne** — Trésorier. Responsable de la gestion financière et de la transparence des comptes de l'association depuis sa création.
  4. **Damaris Waroux** — Vente équitable. Aux côtés d'Annette Hirtzel, elle anime les activités de vente équitable qui contribuent à l'autofinancement des frais administratifs de l'association.

**Section "Impact & résultats" (H2) — 4 blocs icône+titre+texte :**
1. Icône female — "Insertion des femmes" — "Nos projets ont permis à de nombreuses femmes rurales d'acquérir un revenu stable et de valoriser leur savoir-faire."
2. Icône graduation-scroll — "Accès à la formation" — "Nous avons ouvert des portes vers des formations professionnelles pour des jeunes sans diplômes."
3. Icône positive-dynamic — "Développement économique local" — "Des familles entières ont pu structurer de petites entreprises durables, avec un véritable impact communautaire."
4. Icône earth-care — "Mobilisation internationale" — "Des volontaires venus de plusieurs pays s'engagent chaque année, apportant soutien, compétences et échanges humains riches."

**Section "Un mot de nos partenaires et donateurs" (H2) — 3 témoignages (photo + nom/rôle + citation) :**
1. **Céline D. – Donatrice mensuelle depuis 2017** — "Je ne peux pas changer le monde seule, mais en soutenant Partage la Vie, j'ai l'impression d'y contribuer à ma manière. J'aime leur proximité, leur sincérité et leur capacité à créer du lien entre les mondes. Mon don devient action, et c'est tout ce qui compte."
2. **Maria – Représentante d'une congrégation en mission** — "Nous avons trouvé en Partage la Vie un partenaire de cœur et de confiance. Leur engagement sur le terrain, leur respect des valeurs locales et leur sérieux font toute la différence. Ensemble, nous portons l'espérance là où elle semble absente."
3. **Jean-Luc R. – Responsable RSE, entreprise éthique suisse** — "Soutenir Partage la Vie, c'est bien plus qu'un partenariat : c'est faire partie d'une aventure humaine authentique. Nous savons exactement où va notre soutien, et surtout, nous voyons des vies changer concrètement. C'est inspirant pour toute notre équipe."

**Bandeau CTA final** (voir 2.6) — "Faites Une différence" (sans point ici)

Footer standard, formulaire, recherche.

---

### 3.11 COMMENT AIDER — `/comment-aider/`
**Title tag :** Comment Aider – Partage la vie

**Hero :** H1 "Comment Aider" + sous-titre "– Un avenir meilleur se construit ensemble."

**Section intro (H2) : "Chaque geste compte. Chaque aide est précieuse."**
- "Soutenir l'association Partage la Vie, c'est bien plus qu'un geste solidaire. C'est s'impliquer dans des projets concrets, durables et humains, au service des plus vulnérables au Cambodge. Grâce à la générosité de nos donateurs et à l'engagement de nos bénévoles, nous avons pu transformer des vies, année après année."

**Section "Comment aider ?" (H2)**
- Texte remerciement : "MERCI – c'est grâce à la générosité de nos donateurs et à la disponibilité de nos bénévoles que nous avons pu réaliser nos projets et que nous pouvons aider les populations défavorisées du Cambodge. MERCI pour votre soutien et votre engagement"

**4 cartes numérotées (image + numéro + titre + texte + bouton) :**
1. **Faire un don** — "Les dons peuvent être libres ou affectés à un projet spécifique. 100 % des dons sont directement reversés aux actions sur le terrain, grâce à l'autofinancement de nos frais administratifs via la vente d'articles équitables. Tous les dons sont déductibles des impôts." — Bouton "Faire un don" → **/faire-un-don/ (✔ décidé — page de don Twint)**
2. **Devenir bénévole** — "Vous avez du temps, des compétences ou simplement l'envie de vous engager ? Rejoignez notre réseau de bénévoles ! Que ce soit pour des missions ponctuelles, du soutien logistique ou administratif, ou encore pour l'organisation de notre repas annuel : Vous avez une place à nos côtés." — Bouton "Appliquer" → **ouvre le formulaire de contact partagé (voir 2.3), avec la case "Devenir bénévole" pré-cochée (✔ décidé)**
3. **Organiser une collecte ou un événement** — "Vous pouvez nous aider à lever des fonds ou à faire connaître notre mission en organisant : une vente de pâtisseries ou d'artisanat, un événement sportif ou culturel, une cagnotte en ligne pour un projet spécifique. Chaque initiative, aussi modeste soit-elle, contribue à faire grandir notre impact." — Bouton "Organiser" → **ouvre le formulaire de contact partagé (voir 2.3), avec la case "Organiser une collecte ou un événement" pré-cochée (✔ décidé)**
4. **Partager notre mission** — "Le soutien ne passe pas que par l'argent ! Parlez de nous autour de vous, relayez nos actions sur les réseaux sociaux, abonnez-vous à notre newsletter. Ensemble, faisons circuler l'espoir." — Bouton "Media Sociaux" → **liens vers les profils réseaux sociaux de l'association. (✔ décidé : placeholders pour l'instant — pas de comptes actifs confirmés — liens réels à intégrer plus tard, même traitement que le lien Telegram du footer, voir 6.2)**

**Section "Devenir partenaire" (H2)**
- "Nous vous accompagnons dans la mise en place d'un partenariat sur-mesure, porteur de sens et valorisant pour votre image institutionnelle."
- **✔ Section logos partenaires SUPPRIMÉE en refonte** (les logos hôteliers Fairmont / Conrad / Le Méridien / Marriott / Hyatt de la source n'étaient pas de vrais partenaires confirmés — src cassées dans l'original. À réintroduire plus tard uniquement avec de vrais logos de partenaires confirmés.)
- Bouton "Devenir partenaire" → lien mailto: info@partagelavie.org avec sujet et corps de mail pré-remplis ("Demande de partenariat" / "Bonjour, Je souhaite devenir partenaire de votre organisation. Merci de me fournir plus d'informations sur les modalités et les étapes à suivre. Cordialement, [Votre Nom]")

**Section "Témoignages" (H2) — 3 témoignages (photo + nom/lieu + citation) :**
1. **Sokny (Siem Reap, Cambodge)** — "En tant que bénévole locale, j'aide à la distribution des produits d'hygiène. Voir que des gens si loin de chez nous se mobilisent, ça me touche. Merci de ne pas nous oublier."
2. **Maxime (Bordeaux, France)** — "Ce que j'apprécie chez PLV, c'est l'humanité du projet. Pas de bla-bla, du concret. J'ai participé à une mission de rénovation d'un centre pour enfants : j'ai reçu dix fois plus que ce que j'ai donné."
3. **Anouk (Fribourg, Suisse)** — "Je suis partie une première fois au Cambodge avec Partage la Vie en 2019. L'accueil, les sourires, les échanges… J'en suis revenue transformée. Aujourd'hui, je continue à m'engager depuis la Suisse, et c'est une vraie richesse dans ma vie."

**Section FAQ (H2) : "Questions fréquemment posées"** — 4 questions/réponses (accordéon probable) :
1. **Les dons sont-ils déductibles des impôts ?** — "Oui, tous les dons faits à Partage la Vie sont fiscalement déductibles en Suisse."
2. **Puis-je choisir le projet que je soutiens ?** — "Oui, il vous suffit de l'indiquer dans le motif du paiement."
3. **Le parrainage est-il contraignant ?** — "Non. Il peut être interrompu à tout moment, sans justification."
4. **Est-ce que je peux aider même à distance ?** — "Absolument ! Nous avons besoin de relais en Suisse et en France pour les événements, la communication ou le soutien logistique."

**Bandeau CTA final** (voir 2.6)

Footer standard, formulaire, recherche.

---

### 3.12 FAIRE UN DON — `/faire-un-don/`
**Title tag :** Faire un Don – Partage la vie

**Hero :** H1 "Faire un Don" (pas de sous-titre "avenir meilleur" ici, différent des autres pages)
- Texte remerciement : "MERCI – c'est grâce à la générosité de nos donateurs et à la disponibilité de nos bénévoles que nous avons pu réaliser nos projets et que nous pouvons aider les populations défavorisées du Cambodge. MERCI pour votre soutien et votre engagement !"

**Formulaire principal de la page** (identique structure au formulaire répété en footer partout ailleurs — voir 2.3) :
- Nom complet *
- Adresse e-mail *
- Numéro de téléphone
- Comment souhaitez-vous nous soutenir ? (checkboxes : Faire un don financier / Devenir bénévole / Organiser une collecte ou un événement / Autre)
- Si "Autre", précisez : (texte)
- Montant que vous souhaitez donner € (facultatif)
- Souhaitez-vous être recontacté ? (Oui par e-mail / Oui par téléphone / Non)
- Message ou commentaire supplémentaire

**NOTE :** Cette page ne contient AUCUN moyen de paiement en ligne (pas de Stripe/PayPal/virement visible dans le contenu extrait) — uniquement un formulaire de contact/intention de don.

**✔ DÉCISION PAIEMENT : Twint** (paiement mobile suisse) sera intégré comme moyen de don en ligne sur cette page. En pratique, cela signifie ajouter, en complément (ou à la place, selon préférence finale) du formulaire de contact actuel :
- Un bouton/QR code Twint visible sur la page, permettant un don direct depuis l'app Twint
- Généralement fourni via un lien Twint marchand ou un QR code statique/dynamique généré par la banque de l'association (à obtenir auprès de leur établissement bancaire suisse, ou via un prestataire tiers gérant les paiements Twint pour associations)
- Le formulaire existant (nom, email, montant, etc.) peut être conservé en parallèle pour les dons non-Twint (virement, engagement bénévole, etc.) ou pour capter les coordonnées du donateur en complément du paiement Twint

À valider : montant(s) suggéré(s) pré-remplis, et si un reçu/confirmation automatique par email est souhaité après un don Twint (nécessite alors une intégration technique côté banque/prestataire, pas juste un simple bouton statique).

Footer standard, formulaire répété (doublon avec le formulaire principal), recherche.

---

### 3.13 BLOG (INDEX) — `/blog/`
**Title tag :** Blog – Partage la vie

**Hero :** H1 "Notre blogue" + sous-titre "Lisez les dernières nouvelles de Partage la vie."

**Section articles à la une (3 cartes dans la source — devient 1 seule carte après suppression des 3 articles Fun Cambodge + Conduire au Cambodge) :**
1. Opinions — "De nouvelles perspectives …" (Aug 7, 2025)
2. ~~Humour — "Fun Cambodge – les opinions"~~ **(✔ SUPPRIMÉ)**
3. ~~Humour — "Fun Cambodge – la ponctualité"~~ **(✔ SUPPRIMÉ)**
→ Il ne reste plus qu'un seul article publié ("De nouvelles perspectives …") après ces suppressions. Le blog aura besoin de nouveaux articles pour retrouver une grille de 3 en page d'accueil / blog (voir note éditoriale en 6.2).

**Section "Articles récents" (H2)**
- ~~Carte : "Fun Cambodge – les opinions"~~ **(✔ SUPPRIMÉ)** — section vide pour l'instant, à alimenter par de futurs articles

**Section "Archives" (H2)**
- ~~Carte : "Fun Cambodge – la ponctualité"~~ **(✔ SUPPRIMÉ)**
- ~~Carte : "Conduire au Cambodge … pas de panique !"~~ **(✔ SUPPRIMÉ)** → section vide pour l'instant

**Section "Cherchez par catégorie" (H2)**
- Carte catégorie : "Humour" → /category/humour/ **(⚠ catégorie vide après suppression des 2 seuls articles Humour — à surveiller, voir 6.2)**
- Carte catégorie : "Opinions" → /category/opinions/ **(✔ ajoutée — absente du widget dans la source malgré l'existence de la catégorie et de l'article "De nouvelles perspectives" qui l'utilise ; reste le seul article publié après nettoyage)**

Footer standard, formulaire, recherche.

---

### 3.14 ARTICLE — "De nouvelles perspectives …" — `/de-nouvelles-perspectives/`
Catégorie : Opinions — Date : Aug 7, 2025

**Corps de l'article (texte intégral) :**
"Comme beaucoup d'entre vous le savent déjà, une famille suisse a rejoint le centre PLV situé à Siem Reap (environ 314 km au nord-nord-ouest de la capitale Phnom Penh), renforçant ainsi notre équipe active sur place.

David, Sarah et Jérémie (10 ans) Venditti ont pour objectif de développer les activités de PLV au Cambodge, tout en supervisant le centre et les projets en cours. Nous vous en parlerons un peu plus longuement dans les prochains articles de ce blog …

DEPART POUR LE CAMBODGE – récit de voyage …

Après quelques années de réflexion et quelques mois de préparation, notre dernier jour en Suisse arrive … Enfin pour Sarah et déjà pour David … Jérémie lui se réjouit de bientôt habiter au Cambodge et vivre de nouvelles aventures … Tout est réglé "tip top en ordre", nos meubles ainsi que nos affaires sont soit donnés, soit placés dans des 'familles d'accueil', soit entreposés en Valais.

Le dimanche 4 août nous nous envolons enfin vers le Cambodge. Un voyage de presque 30 heures. Un peu éprouvant pour tout le monde. Los Angeles – Tokyo – Singapour – Siem Reap. Le vol s'est déroulé parfaitement et la rentrée au Cambodge sans histoire.

La saison des pluies a commencé au Cambodge. Il ne pleut pas tout le temps, mais lorsque qu'une averse arrive, cela fait l'effet d'une bonne douche forte et intense. La mousson durera jusqu'à fin octobre. C'est une belle saison, la végétation est dense et les couleurs incroyables. Pour les routes, l'électricité et Internet, c'est une autre histoire … les routes sont souvent inondées et l'électricité coupée.

Léger choc culturel : bien que nous soyons des habitués – nous avons déjà quelques voyages dans cette région à notre actif – le choc culturel est tout de même là ! Cette fois, nous ne sommes pas de passage pour retrouver nos habitudes d'ici un mois, mais bien pour rester un bon moment sur place … la poussière, les ordures le long des routes, les odeurs d'égouts à ciel ouvert, le trafic anarchique, la pauvreté …

Après une bonne nuit et le décalage horaire digéré, nous retrouvons l'équipe de PLV, ainsi que les enfants du centre, notre moral est à nouveau au beau fixe !

Notre premier objectif personnel, trouver un logement pas trop loin de l'école de Jérémie. Nous visitons des dizaines de maisons, toutes les grandeurs, tous les prix. Les loyers sont décidés à la tête du client et selon les besoins du propriétaire … Les garanties varient elles de 2 à 6 mois de loyer et pas toujours auprès d'une banque, et le versement des loyers de 1 à 6 mois d'avance.

Sarah et Jérémie craquent pour une maison en bois typiquement khmer. Le rez est composé d'une grande pièce ouverte, d'un coin cuisine, d'un petit local de rangement et de WC. Les murs sont en moustiquaire, le vent peut ainsi passer et aérer la pièce. A l'étage, 2 chambres et un bureau. Un simple plancher en bois sépare les deux étages, avec des interstices plus ou moins importants… Nous devrions emménager d'ici mi-septembre normalement.

à suivre …"

---

### 3.15 ARTICLE — "Fun Cambodge – les opinions" — `/fun-cambodge-les-opinions/` — **✔ DÉCIDÉ : ARTICLE SUPPRIMÉ EN REFONTE (série inachevée, retirée à la demande de l'association)**
Catégorie : Humour — Date : Aug 7, 2025

**Corps de l'article (texte intégral) :**
"Le Cambodge et les cambodgiens … les opinions

Lors de votre prochain voyage au pays du sourire, vous serez toutes et tous confrontés à des incompréhensions lorsque vous communiquerez avec les cambodgiens. Dans le but de rendre vos échanges plus "simples" et plus "performants", de comprendre la culture et les priorités des cambodgiens, nous vous proposons quelques pistes de réflexion …

Les opinions :

L' occidental va droit au but.
Le cambodgien tourne autour du pot, surtout s'il y a divergence de point de vue."

*(Article probablement destiné à être complété — semble être le premier d'une série comparative culturelle "Occidental vs Cambodgien" sur différents thèmes.)*

---

### 3.16 ARTICLE — "Fun Cambodge – la ponctualité" — `/news-c/` — **✔ DÉCIDÉ : ARTICLE SUPPRIMÉ EN REFONTE (série inachevée, retirée à la demande de l'association)**
Catégorie : Humour — Date : Jul 25, 2025

**Corps de l'article (texte intégral) :**
"Le Cambodge et les cambodgiens… la ponctualité

Lors de votre prochain voyage au pays du sourire, vous serez toutes et tous confrontés à des incompréhensions lorsque vous communiquerez avec les cambodgiens. Dans le but de rendre vos échanges plus "simples" et plus "performants", de comprendre la culture et les priorités des cambodgiens, nous vous proposons quelques pistes de réflexion…

La ponctualité :
- L' occidental est (en général) à l'heure.
- Le cambodgien arrive dans l'heure."

*(Même série que l'article "les opinions" — format comparatif court, probablement plusieurs autres volets à venir : ponctualité, opinions, etc. Slug technique "news-c" suggère une nomenclature "news-a, news-b, news-c…" utilisée en interne par l'agence.)*

---

### 3.17 ARTICLE — "Conduire au Cambodge … pas de panique !" — `/news-b/` — **✔ DÉCIDÉ : ARTICLE SUPPRIMÉ EN REFONTE**
Catégorie : (non affichée dans le contenu extrait — sans catégorie assignée)

**Corps de l'article (texte intégral) :**
"Comme dans la plupart des pays européens, on roule à droite. Sauf quand c'est plus simple de rouler à gauche, et ici c'est souvent le cas. Mais en général, plus de 70% du trafic se déplace dans le bon sens. Pour tourner à gauche ou à droite, on se déporte simplement dans la direction désirée, pour se retrouver nez à nez avec la circulation venant en sens inverse. Ensuite, on se faufile à contresens entre les véhicules, jusqu'au bord de la route. Et toujours à contre-sens, on remonte la route et on tourne le moment venu. En général, tout se passe bien et personne ne s'énerve. N'essayez pas d'utiliser vos clignotants ou de vous arrêter au milieu de la route à l'endroit où vous désirez tourner. Le trafic est généralement très dense et personne ne s'arrêtera pour vous céder le passage. Vous serez alors bloqué et générerez le « bon écoulement» du trafic.

Les clignotants ne sont que trop rarement utilisés. Les conducteurs se préoccupent de ce qui se passe devant eux et non derrière eux. Il en va de même pour les rétroviseurs.

Des feux de signalisation sont installés dans les villes principales; de plus en plus de conducteurs en connaissent la signification. Mais pas tous encore, hélas ! Toutefois, si vous tournez à droite, vous ne serez pas concerné par ces feux. Il faut simplement faire attention à ne pas couper la route à un véhicule plus gros que le votre.

La priorité à droite n'existe pas ici. C'est la taille du véhicule qui importe, ainsi que le niveau sonore du klaxon. Les gros bus et les camions sont donc généralement prioritaires, suivent les minibus et les voiture, les tuktuk*, les motos, les scooters, les vélos, et pour finir les piétons.

L'une des situations les plus cocasses est de se retrouver à un carrefour dans le but de tourner à droite. Pas de panique, prenez une longue inspiration, vérifiez la sangle de votre casque, et même si vous êtes en situation de stress, ne fermez pas les yeux. Évitez le vieux pickup venant de gauche, tout rouillé et dont les essieux frôlent le sol tellement il est chargé, le bus de droite qui tourne sur sa gauche, le flot des voitures, motos, scooters et des vélos venant en sens inverse. Gardez aussi un œil sur le vieux camion qui vous colle le train depuis bientôt 5 minutes, toutes sirènes hurlantes et qui s'engage, lui aussi, dans le carrefour. Il ne désire visiblement ni s'arrêter, ni accorder la priorité à qui que ce soit. Personne ne semble se soucier des autres, mais « en général » ça se passe bien. Notre vision occidentale du partage des voies publiques diverge passablement avec celle des Cambodgiens. Le plus étonnant dans cette situation, c'est que certains arrivent encore à téléphoner ou à manger un bol de riz avec des baguettes (non là j'exagère, mais pas beaucoup).

En fin de journée le trafic est toujours aussi dense avec des pics lors de la sortie des écoles ou du travail. Le soleil tombe, peu d'éclairage public, et très peu de phares allumés. Encore un peu plus stressant que dans la journée ! Éviter de rouler le vendredi et le samedi soir. Les jeunes (et les moins jeunes) roulent vite et beaucoup ne respectent pas le 0.5 … Il est préférable de louer les services d'un tuktuk équipé de phares à l'avant ET à l'arrière, qui n'est pas encore exténué par une rude journée de travail sous un soleil de plomb, et qui porte un casque. Le mieux, c'est d'en choisir qui n'a pas encore trop bu ou pris une quelconque substance aux effets indésirables sur le long terme et sur le système nerveux."

---

## 4. INVENTAIRE DES IMAGES (noms de fichiers repérés)

### Icônes (petites, style ligne, uploads WordPress `/wp-content/uploads/`) :
bucket-icon.png · tap-alt-icon.png · toilet-paper-icon.png · drop-icon.png · marine-pollution-icon.png · oison-icon.png [sic, probablement "poison-icon"] · vial-virus-icon.png · clinic-icon.png · positive-dynamic-icon.png · female-icon.png · charity-icon.png · elderly-person-icon.png · balance-icon.png · hand-icon.png · wash-your-hands-icon.png · meal-icon.png · plastic-icon.png · tax-icon.png · shovel-icon.png · cloud-icon.png · spinach-icon.png · service-icon.png · tree-planting-icon.png · hand-dug-well-icon.png · soil-icon.png · tools-icon.png · knowledge-sharing-icon.png · learning-icon.png · book-alt-icon.png · classroom-icon.png · we-icon.png · certificate-icon.png · graduation-scroll-icon.png · earth-care-icon.png · drilled-well-icon.png · rainwater-catchment-icon.png · Developpement-Durable-Icon.avif · Goals-Icons.avif (+ Goals-Icons-2 à 5.avif)

### Photos (Unsplash + uploads) :
- Background-Image-2-1200x800.webp (image de fond récurrente : footer newsletter, accueil, eau potable)
- Background-Image-1-1619x1080.webp (fond section Assainissement)
- kamen-atanassov-z3HHgwCgPls-unsplash...webp (Hygiène)
- portrait-asian-farmer-woman-holding-wooden-box...webp (Agriculture)
- himesh-kumar-behera-3z7OnuKOahM-unsplash-1200x800.webp (Éducation — Roubroum + Sensok, même image dupliquée)
- lanh-bondol-bIi4rKVQu6c-unsplash-800x600.webp (témoignage Sokha)
- young-woman-who-is-harvesting-green-lettuce-nursery...webp (témoignage Chenda + témoignage Sokny sur page Comment Aider — image réutilisée)
- pisit-heng-CD8Vh2aAx04-unsplash-800x600.webp (témoignage Chantou)
- marina-nazina-pLrrL4QkU4M-unsplash-800x600.webp (témoignage Maria + Anouk — image réutilisée)
- sigmund-a19OVaa2rzA-unsplash-800x600.webp (témoignage Jean-Luc R.)
- brooke-cagle-Nm70URdtf3c-unsplash-800x600.webp (témoignage Maxime)
- User-Profile-Picture.png (placeholder photo équipe, répété x4 sur /a-propos/)
- Logos partenaires hôteliers (Fairmont, Conrad, Le Méridien, Marriott, Hyatt) — src vide `<>` dans l'extraction = probablement chargés en JS/lazy-load ou cassés

### Placeholders génériques (plugin Better Post Filter Widgets) :
BPFWE-Placeholder-Image-3-2.png (image par défaut articles blog / cartes projets)
BPFWE-Placeholder-Image-191-1.png (image par défaut catégories)

---

## 5. ÉLÉMENTS RÉCURRENTS / PATTERNS DE DESIGN À NOTER

1. **Sous-titre type** utilisé sur presque toutes les pages internes (sauf accueil et faire-un-don) : *"– Un avenir meilleur se construit ensemble."* — à traiter comme un sous-titre H1 générique réutilisable en template.
2. **Compteurs animés ("0 +", "0 %", "0 M", "0 s")** : valeurs affichées à "0" dans l'extraction car ce sont des compteurs JS qui s'animent au scroll (typiquement plugin Elementor "Counter"). Il faudra définir les VRAIES valeurs cibles avant refonte (actuellement non renseignées dans le CMS ou non extraites en HTML statique). **→ CONSERVÉS TELS QUELS dans la refonte** (voir section 5bis — ce pattern n'est PAS converti en overlay photo, il reste un bloc de statistiques chiffrées indépendant).
3. **Système d'onglets (tabs)** utilisé 2 fois : WASH Project (Eau/Assainissement/Hygiène/Agriculture) et Éducation (Center Roubroum/Centre Sensok).
4. **Bandeau CTA final "Faites une différence / 1$ par jour"** répété sur : Accueil (variante), Éducation, Entrepreunariat, À propos, Comment Aider.
5. ~~**Blocs "icône + titre + texte" en grille 3 ou 4 colonnes"**~~ — **REMPLACÉ EN REFONTE** par des blocs "photo + titre + texte" (voir section 5bis). Pattern très répété dans l'original (Nos Réalisations, La Solution, Impact & résultats, etc.) — devient le principal chantier de la réorientation "photo".
6. **Témoignages (photo + nom + rôle/lieu + citation)** répétés sur 2 pages (Entrepreunariat, À propos, Comment Aider) avec parfois les mêmes photos Unsplash réutilisées sur des personnes différentes. **→ AGRANDIS en refonte** (voir 5bis).
7. **Formulaire de don/contact identique** dupliqué à 3 endroits : footer de CHAQUE page, page /faire-un-don/, potentiellement en popup modale.
8. **Aucune intégration de paiement en ligne détectée** (pas de Stripe/PayPal/Twint visible) — uniquement formulaire d'intention.

---

## 5bis. DIRECTION DE REFONTE : SITE ORIENTÉ PHOTO

Objectif : garder toute l'architecture, tous les textes et **tous les compteurs statistiques inchangés**, mais faire porter le poids visuel du site par de vraies photos plutôt que par des icônes de ligne génériques. Ci-dessous, les changements concrets par composant et par page.

### 5bis.1 — Nouveaux composants / composants transformés

**A. Bloc "icône+titre+texte" → Bloc "photo+titre+texte"**
Partout où l'original utilise un icône de ligne générique (bucket, drop, hand, tools, etc.) dans une grille de 3 ou 4 colonnes, remplacer par une vraie photo (carrée ou 4:3) illustrant concrètement le sujet, avec titre + texte en dessous ou en overlay bas avec dégradé. Concerne :
- WASH Project : "Nos Réalisations" (3 blocs — forage manuel / forage hydraulique / récupération eau de pluie)
- Eau potable : "Nos Réalisations" (4 blocs — santé publique / croissance économique / autonomisation femmes / sécurité-dignité)
- Assainissement : "La Solution" (4 blocs — latrines / accessibilité handicap / équité / dignité)
- Hygiène : "La Solution" (4 blocs — lavage mains / hygiène alimentaire / hygiène corporelle / recyclage)
- Agriculture : "La Solution" (4 blocs — agriculture durable / gestion eau / diversification / autonomie)
- Éducation : 3 blocs (repas / classes compétences / développement personnel)
- Roubroum Center : 4 blocs programme (anglais / art / khmer-maths / école du dimanche)
- À propos : "Impact & résultats" (4 blocs)
- Entrepreunariat : les blocs H3 sous "Développement entrepreneurial", "Le social business", "Entreprise familiale", "Projets & initiatives" restent en texte structuré (trop nombreux et abstraits pour une photo dédiée par item), MAIS la section entière est encadrée par de vraies photos d'ateliers/marchés (voir 5bis.3).

Les **icônes ne disparaissent pas entièrement** : elles peuvent rester en petit badge superposé sur le coin de la photo (ex. mini-pictogramme "goutte d'eau" en overlay coin supérieur gauche) pour garder un repère visuel rapide, mais la photo devient l'élément dominant.

**B. Héros pleine largeur avec photo de fond (au lieu de bandeau texte sur fond uni)**
Chaque page interne (WASH Project + 4 sous-pages, Éducation, Roubroum Center, Entrepreunariat, À propos, Comment Aider) passe d'un hero "H1 + sous-titre sur fond plat" à un **hero large (ou plein écran ~60vh) avec photo de fond réelle du terrain**, titre + sous-titre en overlay (texte blanc, léger scrim/dégradé sombre en bas pour la lisibilité). La page d'accueil garde son hero actuel mais avec une vraie photo de fond plutôt qu'un fond uni/dégradé.

**C. Galeries photo "Sur le terrain" — NOUVELLE SECTION à ajouter**
Actuellement absente du site. À ajouter sur : WASH Project, Éducation, Roubroum Center, Entrepreunariat. Format : grille en mosaïque (masonry) ou carrousel horizontal de 8-12 photos réelles (puits, enfants en classe, ateliers artisanaux, formations agricoles). Placée juste avant le bandeau CTA final de chaque page concernée.

**D. Témoignages : passage en grand format photo**
Le pattern actuel (petite photo ronde/carrée + nom + citation, 3 en grille) devient une **mise en page alternée plein cadre** : photo portrait large (moitié de section) à gauche, citation + nom en grand à droite — puis inversé pour le témoignage suivant, etc. Concerne les témoignages sur : Entrepreunariat, À propos, Comment Aider.

**E. Équipe (À propos) : vrais portraits au lieu de placeholders génériques**
Les 4 profils actuellement en `User-Profile-Picture.png` identique + Lorem Ipsum passent à de vrais portraits photo (format portrait 3:4 ou carré), avec les bios réécrites (déjà noté en TODO section 6).

**F. Stat counters — INCHANGÉS mais repositionnés**
Comme demandé, les compteurs animés restent des blocs de chiffres (0 → valeur cible), sans conversion en overlay photo. Simple ajustement : quand un bloc counters suit directement un hero photo, prévoir un fond légèrement contrasté (carte blanche/claire) pour qu'il se détache bien de la photo au-dessus, plutôt que de le laisser flotter sur fond uni comme actuellement.

### 5bis.2 — Nouveaux besoins en photos (à fournir / shooter)

Pour remplir les composants ci-dessus avec de VRAIES photos (et non plus des stocks Unsplash génériques ni des icônes), prévoir à minima :
- WASH : puits en construction, pompe manuelle en action, famille remplissant des bidons, latrine terminée, session de lavage des mains, jardin potager familial, élevage de poules/canards
- Éducation / Roubroum Center : salle de classe, cours d'anglais, atelier peinture/dessin, repas partagé, école du dimanche, extérieur du centre, enfants en récréation
- Entrepreunariat : atelier de tissage/soie, marché local, petit commerce familial, formation/atelier de gouvernance
- À propos : portraits de l'équipe (Sarah, David, Béatrice, Laurent, Damaris...), photo d'archive si possible du début de l'aventure (1997-2006)
- Génériques "hero" : vue large d'un village, paysage rural cambodgien, scène de vie quotidienne — pour les héros de pages qui n'ont pas de photo d'action spécifique

### 5bis.3 — Récapitulatif par page

| Page | Hero photo pleine largeur | Blocs icône→photo | Galerie "Sur le terrain" | Témoignages agrandis |
|---|---|---|---|---|
| Accueil | ✔ (déjà présent, à renforcer) | — | — | — |
| WASH Project | ✔ nouveau | ✔ (3 blocs Réalisations) | ✔ nouveau | — |
| Eau potable | ✔ nouveau | ✔ (4 blocs Réalisations) | — | — |
| Assainissement | ✔ nouveau | ✔ (4 blocs Solution) | — | — |
| Hygiène | ✔ nouveau | ✔ (4 blocs Solution) | — | — |
| Agriculture | ✔ nouveau | ✔ (4 blocs Solution) | — | — |
| Éducation | ✔ nouveau | ✔ (3 blocs) | ✔ nouveau | — |
| Roubroum Center | ✔ nouveau | ✔ (4 blocs programme) | ✔ nouveau | — |
| Entrepreunariat | ✔ nouveau | (texte conservé, encadré de photos) | ✔ nouveau | ✔ (3 témoignages) |
| À propos | ✔ nouveau | ✔ (4 blocs Impact) + portraits équipe | — | ✔ (3 témoignages) |
| Comment Aider | ✔ nouveau | — | — | ✔ (3 témoignages) |
| Faire un don | (pas de hero photo — page formulaire, reste sobre) | — | — | — |
| Blog / articles | inchangé (déjà basé sur cartes avec image) | — | — | — |

---

## 6. INCOHÉRENCES / TODO POUR LA REFONTE

### 6.1 — RÉSOLU (toutes les incohérences originales ont été traitées)
- [x] Lien cassé : "En savoir plus" Assainissement pointait vers `/sanitation/` → corrigé en `/assainissement/`
- [x] Texte fusionné/dupliqué dans "Nos actions" (page Assainissement) → nettoyé et reconstitué logiquement (reste à valider par l'association, voir note dans la section 3.4)
- [x] Texte identique dupliqué entre "Le social business" pt. 2 et "Entreprise familiale" pt. 2 (Entrepreunariat) → réécrit avec un contenu distinct (à valider, voir section 3.9)
- [x] Coquilles corrigées : "Recontrez" → "Rencontrez" ; "Rounbroum" → "Roubroum"
- [x] Catégorie "Opinions" ajoutée au widget "Cherchez par catégorie" du blog
- [x] Bouton "Faire un don" du widget "Votre don fait la différence" (Accueil + WASH Project) → corrigé vers /faire-un-don/ au lieu de /comment-aider/
- [x] Centre Sensok → décision prise : plus d'onglet séparé ni de page dédiée, contenu fusionné dans la page Éducation (voir section 3.7)
- [x] Bios de l'équipe sur /a-propos/ → placeholders courts rédigés (rôle + 1 phrase), voir section 3.10 ; vraies bios complètes à fournir plus tard
- [x] Logos partenaires (Fairmont, Conrad, etc.) → décidé : section supprimée entièrement pour l'instant, non confirmés comme vrais partenaires (voir section 3.10)
- [x] Lien Telegram placeholder + liens réseaux sociaux (Facebook/Instagram/Twitter/YouTube) → décidé : restent en placeholders pour l'instant (pas de comptes actifs confirmés), à remplacer par les vrais liens dès qu'ils seront disponibles
- [x] Boutons "Faire un don / Appliquer / Organiser / Media Sociaux" sur /comment-aider/ → destinations décidées (voir section 3.11) : Faire un don → /faire-un-don/, Appliquer → formulaire avec case bénévole pré-cochée, Organiser → formulaire avec case collecte/événement pré-cochée, Media Sociaux → profils réseaux sociaux (placeholders pour l'instant)
- [x] Aucun module de paiement en ligne réel → décision prise : intégration Twint (voir section 3.12 pour le détail)
- [x] Valeurs des compteurs statistiques → toutes renseignées. Valeurs réelles fournies : WASH Project "Puits creusés par an" = 1 000+, "Bénéficiaires ayant accès à l'hygiène" = 10 000+, "Toilettes construites" = 100+. Valeurs déduites du texte déjà présent : Eau potable (60s/2,6M/43%/16 000), Hygiène (10 000/450M/7,2%), Roubroum "Nombre d'élèves" ≈50+. Valeurs placeholder posées pour le reste (à ajuster plus tard) : WASH "Points d'eau potable" = 20+, Roubroum "Nombre moyen d'élèves par classe" = 15+, "Enfants vivant avec un seul parent" = 30%, "Nombre d'enseignants et encadrants" = 8+
- [x] Articles "Fun Cambodge – les opinions" et "Fun Cambodge – la ponctualité" → supprimés (série inachevée retirée à la demande de l'association) ; page blog et accueil ajustées en conséquence (voir 3.1, 3.13, 3.15, 3.16)
- [x] Article "Conduire au Cambodge … pas de panique !" (/news-b/) sans catégorie → décidé : article supprimé entièrement (voir 3.17)

### 6.2 — NOTES RESTANTES (mineures, non bloquantes)
- [ ] Catégorie "Humour" se retrouve vide après suppression de ses 2 seuls articles — soit republier un nouvel article Humour, soit retirer la carte catégorie "Humour" du widget "Cherchez par catégorie" tant qu'elle est vide
- [ ] Le blog n'a plus qu'un seul article publié ("De nouvelles perspectives …") après le nettoyage — prévoir 2-3 nouveaux articles pour redonner du contenu aux sections "Articles récents" / "Archives" / grille "à la une" (actuellement en grille de 1)
- [ ] Confirmer/ajuster les 4 valeurs placeholder posées pour les compteurs (voir ci-dessus)
- [ ] Détails techniques Twint à finaliser : obtenir le QR code/lien marchand auprès de la banque, décider si un reçu automatique par email est nécessaire (voir section 3.12)

### 6.3 — Rappels refonte photo (déjà notés en 5bis, non liés aux incohérences ci-dessus)
- [ ] Réunir/shooter les photos listées en 5bis.2 avant de démarrer l'intégration
- [ ] Décider si les icônes actuelles sont totalement supprimées ou conservées en mini-badge overlay sur les photos (voir 5bis.1.A)
- [ ] Vérifier les droits d'usage de toute nouvelle photo (droit à l'image, notamment pour les enfants du centre Roubroum — consentement/floutage éventuel à prévoir)

---

---

## 7. DIRECTION VISUELLE — INSPIRATION CHARITY: WATER

Objectif : appliquer le langage visuel de charitywater.org (mise en page, typographie, couleurs, ton des CTA, traitement des chiffres d'impact, structure du footer) au contenu déjà défini dans ce document. Le contenu texte, l'architecture et les décisions des sections 1-6 restent inchangés — cette section ne touche qu'au *comment c'est présenté visuellement*, pas au *quoi*.

### 7.1 — Ce qui caractérise le layout charity: water (à reproduire)

1. **Header minimaliste et transparent sur le hero** — logo à gauche, navigation réduite à quelques items ("Take Action", "Get Involved", "Get to know us", "Connect" en méga-menu), UN SEUL bouton CTA très visible à droite ("GIVE TODAY" / "GIVE"), pas de surcharge de liens dans la barre principale.
2. **Hero plein écran, très direct** — une phrase-mission courte et ambitieuse en très grand titre (ex: "Bring clean and safe water to every person on the planet"), photo ou vidéo de fond immersive, un seul bouton CTA proéminent, pas de sous-titre bavard.
3. **Bandeau d'annonce/urgence tout en haut** (au-dessus du header) — une ligne fine, fond de couleur, texte court + lien ("Football takes water. Every clean water project funded through July 19 will be doubled. Join us"). Optionnel, réutilisable pour des campagnes ponctuelles.
4. **Chiffres d'impact en très grand format, sobres, sans fioriture** — pas d'icônes autour, juste un très gros chiffre (typographie display, souvent en couleur d'accent) + un petit label en majuscules dessous (ex: "209,200 / WATER PROJECTS FUNDED"). Contraste fort avec le style "icône + texte" de l'original PLV.
5. **Bandeau "100% de votre don" mis en avant seul, en gros, presque comme un slogan** — pas noyé dans un paragraphe, isolé visuellement dans sa propre section courte.
6. **Grille de cartes "façons d'agir" très visuelle** — chaque carte = petite icône ou illustration ronde en haut, titre court, une phrase, bouton texte simple (pas de gros bouton plein à chaque fois, plutôt un lien stylé). Cartes nombreuses (6-8) organisées en grille responsive, fond blanc, bordures fines ou légère ombre.
7. **Sections "Pourquoi l'eau ?" en bandeau horizontal de mots-clés courts** (Health / Education / Women / Economic Growth) plutôt que des paragraphes — très épuré, presque un slogan visuel avant d'aller plus loin.
8. **Beaucoup d'espace blanc / respiration** entre les sections, peu de texte dense par bloc, préférence pour des phrases courtes et percutantes plutôt que des paragraphes longs.
9. **Footer très structuré en colonnes thématiques** (Take Action / Get Involved / Get to know us / Connect) plutôt qu'un simple plan de site, + rangée de logos de confiance/transparence en bas (équivalent Candid/Charity Navigator/BBB) + mention légale complète.
10. **Palette de couleurs franche et confiante** — jaune vif en couleur d'accent principale (boutons CTA, éléments clés), associé à un bleu/teal profond et beaucoup de blanc. Typographie sans-serif géométrique, grande échelle de titres (H1 énorme), beaucoup de gras.
11. **Preuve/transparence comme argument central** ("Give water. Get proof. Every single time.") — position editorial forte sur la traçabilité des dons, pas juste un slogan générique.

### 7.2 — Traduction pour Partage la Vie (proposition de palette et typographie)

**Couleurs (à adapter à l'identité PLV, dans l'esprit charity:water sans copier leur marque) :**
- Couleur d'accent principale (CTA, chiffres clés) : à définir — suggestion dans une teinte chaude et confiante (ambre/orange terre cuite, en écho à l'eau et à la terre cambodgienne) plutôt que le jaune signature de charity:water (pour ne pas imiter leur identité de marque)
- Couleur secondaire profonde : bleu-vert (eau) ou terre/brun (agriculture, terrain) pour les fonds de section alternés
- Fond dominant : blanc / gris très clair, beaucoup de respiration

**Typographie :**
- Titres (H1/H2) : sans-serif géométrique, grande taille, graisse forte (bold/extrabold) — H1 de hero nettement plus grand que dans l'original (viser un effet "déclaration" plutôt que "titre de page")
- Corps de texte : sans-serif lisible, taille confortable, paragraphes courts
- Chiffres des compteurs : police display distincte, très grande taille, sans icône autour (rupture nette avec le style actuel icône+chiffre)

### 7.3 — Application concrète, composant par composant (mise à jour des sections 2 et 5bis)

**A. Header (remplace 2.1)**
- Logo à gauche, navigation simplifiée en 4 méga-menus max au lieu de la liste actuelle à plat : *Nos Projets* (WASH/Éducation/Entrepreunariat en dropdown, inchangé) / *S'impliquer* (regroupe Comment Aider + Blog) / *À propos* / **un seul bouton CTA fort à droite : "Faire un don"** → /faire-un-don/ (Twint). Le menu répété 2x en footer (sections 2.1 et 2.4 de l'original) est simplifié en un vrai footer structuré (voir point G).

**B. Bandeau d'annonce optionnel (NOUVEAU, au-dessus du header)**
- Fine barre de couleur d'accent, texte court + lien, réservée à une campagne ponctuelle (ex. "Chaque don pour le Spot WASH est doublé jusqu'au [date] — Faire un don"). Masquable/fermable. Optionnel selon actualité de l'association.

**C. Hero (remplace la version plate notée en 5bis.1.B)**
- Chaque page passe d'un hero "titre + sous-titre sur photo" à un hero **plus direct et plus grand**, dans l'esprit charity:water : UNE phrase-mission courte et forte en très gros titre, PAS de sous-titre générique répété partout ("– Un avenir meilleur se construit ensemble." est retiré des pages internes, remplacé par une phrase spécifique et courte par page — voir liste en 7.4), UN SEUL bouton CTA (pas deux comme sur l'accueil actuellement).

**D. Chiffres d'impact (remplace le traitement icône+compteur, MAIS conserve toutes les valeurs déjà définies en section 6.1)**
- Les compteurs actuels (WASH Objectifs 2025-2026, Eau potable, Hygiène, Roubroum Center) gardent exactement leurs valeurs déjà validées, mais changent de traitement visuel : **on retire les petites icônes de ligne autour des chiffres**, et on les affiche en très grand, sobrement, façon charity:water (gros chiffre + petit label capitalisé dessous), regroupés dans une bande dédiée à fond de couleur ou fond blanc épuré selon la page.

**E. Bandeau "100% de votre don" (remplace 2.5)**
- Devient une déclaration courte et isolée, pas un paragraphe : gros texte "100% de votre don finance directement nos projets sur le terrain." + un seul bouton "Faire un don" → /faire-un-don/. Le compteur "$100" décoratif de l'original est retiré (il n'apportait pas d'information claire) au profit de cette déclaration simple, dans l'esprit du "Give water. Get proof." de charity:water — éventuellement associée à la mention de traçabilité déjà présente sur la page WASH Project (cycle de projet, suivi, rapport final).

**F. Grille "façons d'agir" (remplace les 4 cartes de /comment-aider/, section 3.11)**
- Passe d'un format "grande carte + gros bouton" à un format plus compact façon charity:water : icône/illustration ronde simple + titre court + une phrase + lien texte stylé (pas de gros bouton plein à chaque carte). Les 4 cartes existantes (Faire un don / Devenir bénévole / Organiser / Partager) sont conservées telles quelles dans leur contenu et leurs destinations (déjà décidées en section 6.1), seul le traitement visuel change.

**G. Footer (remplace 2.2)**
- Restructuré en colonnes thématiques façon charity:water plutôt qu'en simple répétition du menu :
  - Colonne "Agir" : Faire un don / Devenir bénévole / Organiser un événement / Devenir partenaire
  - Colonne "Nos projets" : WASH Project / Éducation / Entrepreunariat
  - Colonne "Nous connaître" : À propos / Notre histoire / Notre équipe / Blog
  - Colonne "Contact" : téléphone, email, adresse (CH-1009 Pully), réseaux sociaux
  - Rangée basse : mention légale complète (association reconnue d'utilité publique depuis 2006, régie par les art. 60ss CC suisse — texte déjà présent en section 3.10 "À notre sujet"), copyright, liens réseaux sociaux (placeholders, voir décision 6.1)
- Suppression de la triple répétition actuelle du même menu (header + widget recherche + footer, voir 2.1/2.2/2.4 de l'original) — un seul footer structuré suffit, dans l'esprit épuré de charity:water.

**H. Formulaire de don/contact (2.3) et widget recherche (2.4)**
- Le widget "recherche" en bas de chaque page (actuellement quasi identique au footer) est retiré ou fusionné dans le footer — charity:water n'a pas ce pattern de répétition, préférant un footer unique et complet.
- Le formulaire de don/contact reste fonctionnellement identique (champs inchangés, voir 2.3) mais n'est plus dupliqué sur CHAQUE page en bas — il vit sur /faire-un-don/ et /comment-aider/ uniquement, avec un lien clair vers ces pages ailleurs sur le site plutôt qu'une répétition intégrale du formulaire partout.

**I. Bloc "Pourquoi c'est important" en mots-clés courts (NOUVEAU, inspiré du bandeau Health/Education/Women/Economic Growth)**
- À ajouter en haut de la page WASH Project (et adaptable pour Éducation/Entrepreunariat) : une bande horizontale de 4 mots-clés courts avant les paragraphes détaillés, ex. **Santé · Éducation · Femmes · Autonomie économique** — reprend les thèmes déjà développés en texte plus loin sur la page (Eau potable "Nos Réalisations"), mais les annonce d'abord de façon visuelle et immédiate.

### 7.4 — Nouvelles phrases-hero courtes (à remplacer le sous-titre générique répété)

Le sous-titre générique *"– Un avenir meilleur se construit ensemble."* (présent sur presque toutes les pages internes dans l'original) est remplacé par une phrase-mission courte et spécifique par page, dans l'esprit direct de charity:water. Propositions (à valider/ajuster) :
- WASH Project → **"De l'eau potable pour chaque famille, chaque village."**
- Eau potable → **"Une source propre change tout."**
- Assainissement → **"La dignité commence par des toilettes sûres."**
- Hygiène → **"De petits gestes, une vie en meilleure santé."**
- Agriculture → **"Cultiver l'autonomie, récolte après récolte."**
- Éducation → **"Chaque enfant mérite une salle de classe et un avenir."**
- Roubroum Center → **"Un lieu où grandir, apprendre et rêver."**
- Entrepreunariat → **"Former des mains, bâtir des avenirs."**
- À propos → **"Depuis 2006, l'humain au centre de chaque action."**
- Comment Aider → **"Chaque geste compte, chaque don change une vie."**

(Les H1 de page — "WASH Project", "Éducation", etc. — restent inchangés ; seul le sous-titre générique est remplacé par ces phrases courtes et spécifiques.)

### 7.5 — Ce qui NE change PAS avec cette direction visuelle
- Tout le contenu texte détaillé des sections 3.1 à 3.17 (paragraphes, témoignages, FAQ, articles de blog restants) reste identique
- Toutes les décisions de la section 6 (Twint, Centre Sensok fusionné, bios placeholder, logos partenaires retirés, articles supprimés, valeurs des compteurs) restent valables
- La direction "photo-first" de la section 5bis reste pleinement d'actualité et se combine avec ce layout — charity:water est lui-même un site très porté sur la photographie de terrain, donc les deux directions (5bis et 7) se renforcent plutôt qu'elles ne s'opposent
- Le système d'onglets WASH Project (Eau/Assainissement/Hygiène/Agriculture) est conservé, charity:water utilisant lui aussi des composants de navigation par onglets sur certaines pages internes

---

## 8. IMPLÉMENTATION TECHNIQUE — VS CODE (PAS DE WORDPRESS)

Le site original est WordPress + Elementor, mais la refonte sera construite en dur (VS Code + Claude Code / GPT), donc pas de médiathèque, pas d'upload dynamique, pas de CMS. Toutes les images sont des fichiers statiques versionnés dans le projet. Cette section fixe les conventions à suivre pour rester cohérent avec la structure de contenu définie en sections 1-7.

### 8.1 — Arborescence des dossiers du projet

```
partage-la-vie/
├── index.html
├── pages/                      (ou routing équivalent selon le framework choisi)
│   ├── wash-project/
│   ├── education/
│   ├── entrepreunariat/
│   ├── a-propos/
│   ├── comment-aider/
│   ├── faire-un-don/
│   └── blog/
├── css/
├── js/
└── assets/
    ├── images-source/           (fichiers bruts haute résolution — NON committés, voir 8.4)
    └── images/                  (fichiers optimisés, committés — servis par le site)
        ├── hero/                (photos de fond plein écran, une par page — voir 5bis.1.B / 7.3.C)
        │   ├── accueil-hero.webp
        │   ├── wash-project-hero.webp
        │   ├── eau-potable-hero.webp
        │   ├── assainissement-hero.webp
        │   ├── hygiene-hero.webp
        │   ├── agriculture-hero.webp
        │   ├── education-hero.webp
        │   ├── roubroum-center-hero.webp
        │   ├── entrepreunariat-hero.webp
        │   ├── a-propos-hero.webp
        │   └── comment-aider-hero.webp
        ├── wash/                (blocs "Nos Réalisations" / "La Solution" — voir 5bis.1.A)
        ├── education/
        ├── roubroum-center/
        ├── entrepreunariat/
        ├── team/                (portraits équipe — voir 5bis.1.E et bios 3.10)
        │   ├── sarah-venditti.webp
        │   ├── beatrice-hirt.webp
        │   ├── laurent-lavigne.webp
        │   └── damaris-waroux.webp
        ├── testimonials/        (Entrepreunariat, À propos, Comment Aider — voir 5bis.1.D)
        └── gallery/              (sections "Sur le terrain" — voir 5bis.1.C)
            ├── wash/
            ├── education/
            └── entrepreunariat/
```

### 8.2 — Convention de nommage des fichiers
- Toujours en minuscules, mots séparés par des tirets, sans accents ni espaces (ex. `puits-en-construction.webp`, jamais `Puits en Construction.jpg`) — évite les liens cassés en production sur serveur Linux (sensible à la casse), contrairement à un environnement local Mac/Windows qui masque le problème
- Nom descriptif du contenu, pas du numéro de série de l'appareil photo (`atelier-tissage-sokha.webp`, pas `IMG_4821.webp`)
- Suffixe de dossier implicite déjà donné par l'emplacement — pas besoin de préfixer chaque fichier avec `wash-` s'il est déjà dans `assets/images/wash/`

### 8.3 — Ajout des photos dans VS Code (workflow pratique)
1. Glisser-déposer les fichiers directement depuis l'explorateur du système (Finder/Explorateur Windows) vers le bon sous-dossier dans la barre latérale "Explorer" de VS Code — aucune extension nécessaire, ça copie le fichier dans le projet comme n'importe quel autre fichier
2. Alternative en ligne de commande : `cp ~/Downloads/photo.jpg assets/images/wash/nom-descriptif.webp`
3. Référencer ensuite avec un chemin relatif classique dans le HTML :
   ```html
   <img src="assets/images/wash/puits-en-construction.webp" alt="Puits en construction dans un village cambodgien">
   ```
4. **Toujours renseigner l'attribut `alt`** — utile pour l'accessibilité et le SEO ; absent de façon quasi systématique sur le site original (aucun alt texte significatif n'a été repéré dans le contenu extrait aux sections 3.1-3.17)

### 8.4 — Optimisation et gestion du poids des images
- Compresser AVANT de committer : les photos brutes (téléphone/appareil photo) pèsent souvent 3-8 Mo pièce, beaucoup trop pour le web — viser ~150-400 Ko par photo
- Outils simples : [Squoosh](https://squoosh.app) (gratuit, dans le navigateur, sans installation) ou ImageMagick/`sips` en ligne de commande pour un traitement par lot
- Format : privilégier `.webp` (plus léger qu'un `.jpg` à qualité équivalente) — cohérent avec les formats déjà utilisés sur le site original (voir inventaire section 4 : toutes les photos de la source étaient déjà en `.webp`)
- Séparer les fichiers sources haute résolution (`assets/images-source/`, à ajouter au `.gitignore`) des fichiers web optimisés réellement committés (`assets/images/`) — évite un dépôt Git lourd et lent ; envisager Git LFS si les fichiers sources doivent tout de même être versionnés
- Prévoir des tailles responsives (`srcset`, 2-3 résolutions par image clé) une fois la structure de base en place — pas indispensable dès le prototype, mais à ne pas oublier avant la mise en ligne, pour éviter qu'un mobile télécharge une image taillée pour desktop

### 8.5 — Correspondance avec les sections de contenu déjà définies
Ce dossier `assets/images/` doit couvrir, au minimum, tous les besoins déjà listés en **5bis.2** (liste des photos à fournir/shooter par thématique) et tous les héros listés en **7.3.C**. Se référer à ces deux sections comme checklist de tournage/collecte avant de commencer l'intégration technique.

---

**FIN DU DOCUMENT — 17 pages/contenus crawlés au total.**
