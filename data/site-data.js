/* ==========================================================================
   KGROUP PARFUMERY : LE FICHIER À MODIFIER
   --------------------------------------------------------------------------
   Tout le contenu du site est ici : prix, liens, parfums, bannières, affiches.
   Règles simples :
   - gardez les guillemets " " autour des textes et la virgule en fin de ligne ;
   - pour ajouter un parfum, copiez un bloc { ... } et changez les textes ;
   - sans « image », le site compose tout seul une étiquette KGROUP,
     posée sur la photo d'ambiance indiquée dans « fond » (facultatif) ;
   - sans « description » ou sans « maison », le site n'affiche rien à la place.
   ========================================================================== */

window.KGROUP = {

  /* ---------- MARQUE ---------- */
  marque: {
    nom: "KGROUP PARFUMERY",
    slogan: "Votre fragrance, notre signature",
    signature: "La senteur du luxe",
    logo: "images/logo.svg"
  },

  /* ---------- VENTE ----------
     commandeEnLigne : false = catalogue seul, les ventes passent par les commerciaux ;
                       true  = les boutons « Commander » sur WhatsApp reviennent partout.
     afficherPrix    : false = les prix et la promotion disparaissent du site. */
  vente: {
    commandeEnLigne: true,
    afficherPrix: true,
    message: "Pour commander, adressez-vous à votre commercial KGROUP PARFUMERY."
  },

  /* ---------- FORMATS ET PRIX (en dirhams) ---------- */
  formats: [
    { ml: 15,  prix: 15 },
    { ml: 30,  prix: 50 },
    { ml: 50,  prix: 80 },
    { ml: 100, prix: 150 }
  ],
  formatParDefaut: 50,
  quantiteMax: 99,                                  // quantité maximale par commande

  /* ---------- COMMERCIAUX PAR VILLE ----------
     Au moment de commander, le client choisit sa ville puis la personne à qui écrire.
     whatsapp : indicatif du pays puis numéro, sans + ni espace ni 0 (0612345678 devient 212612345678).
     villes   : une ou plusieurs villes ; une nouvelle ville apparaît toute seule dans la liste.
     L'ordre des personnes d'une ville change à chaque visite, pour que chacun ait sa chance.
     « Autre ville » envoie la commande au numéro indiqué dans « liens ».
     Liste vide ([]) : toutes les commandes vont directement à ce numéro. */
  equipe: [
    { nom: "Faïda",              whatsapp: "212689350325", villes: ["Casablanca"] },
    { nom: "Herliche MK",        whatsapp: "212780733963", villes: ["Casablanca"] },
    { nom: "Berma Cedric",       whatsapp: "212615586436", villes: ["Casablanca"] },
    { nom: "Plamdji",            whatsapp: "212713643785", villes: ["Casablanca"] },
    { nom: "Othniel",            whatsapp: "212610100904", villes: ["Rabat"] },
    { nom: "El’naël Joas Minko", whatsapp: "212645907115", villes: ["Rabat", "Salé"] },
    { nom: "Fariha",             whatsapp: "212678938801", villes: ["Mohammedia"] },
    { nom: "Cédric",             whatsapp: "212619173574", villes: ["Fès"] },
    { nom: "Mélie",              whatsapp: "242069457365", villes: ["Fès"] },
    { nom: "Zarra",              whatsapp: "212691454005", villes: ["Fès"] },
    { nom: "David Succès",       whatsapp: "212651784035", villes: ["Agadir"] },
    { nom: "Minah",              whatsapp: "243971579128", villes: ["Agadir"] }
  ],

  /* ---------- LIENS ---------- */
  liens: {
    whatsapp: "212696975699",                       // numéro des commandes, sans + ni espace
    telephone: "(+212) 6 96 97 56 99",
    recrutement: "https://kgrouphiring.vercel.app/",
    chaine: "https://whatsapp.com/channel/0029VbCE8b0FHWq3jNwsD01M",
    instagram: "https://www.instagram.com/kgroupparfumery?igsh=cHN4bTI5Y3ZrM2pj",
    compte: "kgroupparfumery"                       // nom du compte Instagram, Facebook et TikTok
  },

  /* ---------- MESSAGES WHATSAPP PRÉREMPLIS ----------
     {parfum}, {format}, {prix} (à l’unité), {quantite}, {total}, {offre}, {lignes}, {numero} et {sousTotal}
     sont remplacés automatiquement. « panier » contient une « lignePanier » par parfum choisi. */
  messages: {
    parfum: "Bonjour KGROUP PARFUMERY, je souhaite commander :\n• Parfum : {parfum}\n• Format : {format} ml\n• Quantité : {quantite}\n• Prix unitaire : {prix} DH\n• Total : {total} DH",
    panier: "Bonjour KGROUP PARFUMERY, je souhaite commander :\n\n{lignes}\n\nTotal : {total} DH",
    lignePanier: "{numero}. {parfum}\n{format} ml, {quantite} × {prix} DH = {sousTotal} DH",
    offre: "Bonjour KGROUP PARFUMERY, je souhaite commander la Promo Zawadi :\n• {offre}\n• Prix : {prix} DH",
    general: "Bonjour KGROUP PARFUMERY, je souhaite commander un parfum."
  },

  /* ---------- MENU ---------- */
  menu: [
    { texte: "L’univers",     cible: "#univers" },
    { texte: "Créations",     cible: "#creations" },
    { texte: "PRÉSENCE",      cible: "#presence" },
    { texte: "ZAWADI",        cible: "#zawadi" },
    { texte: "Maisons",       cible: "#maisons" },
    { texte: "Actualités",    cible: "#actualites" },
    { texte: "Recrutement",   cible: "#recrutement" }
  ],

  /* ---------- BANNIÈRES ----------
     video        : version ordinateur (paysage)
     videoMobile  : version légère (portrait)
     image        : image d'attente, ou bannière fixe s'il n'y a pas de vidéo
     Si un fichier manque, un visuel de remplacement s'affiche. */
  bannieres: {
    accueil: {
      video: "videos/accueil.mp4", videoMobile: "videos/accueil-mobile.mp4",
      image: "videos/accueil.webp", imageMobile: "videos/accueil-mobile.webp",
      bouton1: { texte: "Découvrir la collection", lien: "#creations" },
      bouton2: { texte: "Commander sur WhatsApp" },
      boutonCatalogue: { texte: "Voir les parfums de maisons", lien: "#maisons" }   // remplace bouton2 en mode catalogue
    },
    univers: {
      video: "videos/univers.mp4", videoMobile: "videos/univers-mobile.mp4",
      image: "videos/univers.webp", imageMobile: "videos/univers-mobile.webp"
    },
    presence: {
      video: "videos/presence.mp4", videoMobile: "videos/presence-mobile.mp4",
      image: "videos/presence.webp", imageMobile: "videos/presence-mobile.webp",
      titre: "PRÉSENCE", sousTitre: "Collection Été 2026",
      bouton: { texte: "Entrer dans l’été", lien: "#presence-parfums" }
    },
    zawadi: {
      video: "videos/zawadi.mp4", videoMobile: "videos/zawadi-mobile.mp4",
      image: "videos/zawadi.webp", imageMobile: "videos/zawadi-mobile.webp",
      titre: "ZAWADI", sousTitre: "Collection Hiver 2026",
      bouton: { texte: "Ouvrir le cadeau", lien: "#zawadi-parfums" }
    },
    maisons: {
      image: "images/banniere-fioles.webp", imageMobile: "images/banniere-fioles-mobile.webp",
      titre: "Des signatures reconnues",
      bouton: { texte: "Trouver mon parfum", lien: "#maisons-liste" }
    },
    recrutement: {
      image: "images/recrutement-fauteuil.webp",
      titre: "Votre place est ici",
      texte: "KGroup Parfumery recrute des commerciaux et commerciales pour renforcer ses équipes.",
      villes: ["Fès", "Casablanca", "Rabat", "Marrakech", "El Jadida", "Béni Mellal", "Salé", "Mohammedia"],
      bouton: { texte: "Postuler" }
    },
    chaine: {
      video: "videos/communaute.mp4", image: "videos/communaute.webp",
      titre: "Rejoignez la chaîne WhatsApp",
      bouton: { texte: "Suivre la chaîne" }
    }
  },

  /* ---------- L'UNIVERS ---------- */
  univers: {
    titre: "L’expression d’une personnalité à travers le parfum.",
    textes: [
      "KGROUP PARFUMERY célèbre le parfum comme une signature personnelle. Notre univers réunit des créations qui puisent leur inspiration dans les paysages, les matières et les cultures du monde, ainsi qu’une sélection de fragrances issues de maisons reconnues.",
      "Notre ambition : permettre à chacun de trouver une fragrance qui lui ressemble — masculine, féminine ou mixte — et de faire de chaque sillage une manière singulière de se raconter."
    ],
    planche: ["images/fond-dunes.webp", "images/fond-encens.webp", "images/fond-karite.webp"],   // trois photos d'ambiance
    missionTitre: "Notre mission",
    mission: "Proposer un univers olfactif riche et accessible, où se rencontrent créativité, élégance et diversité. À travers nos créations et notre sélection, nous invitons chacun à découvrir, choisir et porter le parfum comme une expression de soi.",
    valeursTitre: "Nos valeurs",
    valeurs: [
      { nom: "Authenticité", texte: "Des histoires et des inspirations assumées, nourries par les cultures et les sensibilités." },
      { nom: "Exigence",     texte: "Une attention portée à la sélection, à la présentation et à l’expérience proposée." },
      { nom: "Passion",      texte: "Le goût des belles compositions, des matières et des émotions qu’un parfum peut éveiller." },
      { nom: "Conseil",      texte: "Accompagner chaque personne vers une fragrance adaptée à ses goûts et à ses envies." }
    ]
  },

  /* ---------- LES NOMS ET LEURS SENS (tirés du catalogue) ---------- */
  noms: {
    titre: "Chaque nom porte un imaginaire",
    liste: [
      { mot: "Kouma", fond: "images/fond-tissage.webp", fondLarge: "images/decor-tissage.webp",     sens: "« parole » en bambara",                         parfum: "kouma" },
      { mot: "Akwaba", fond: "images/fond-soie.webp", fondLarge: "images/decor-soie.webp",    sens: "« bienvenue » en akan",                         parfum: "akwaba" },
      { mot: "Harmattan", fond: "images/fond-dunes.webp", fondLarge: "images/decor-dunes.webp", sens: "le vent sec d’Afrique",                         parfum: "harmattan" },
      { mot: "Ngoma", fond: "images/fond-tambour.webp", fondLarge: "images/decor-tambour.webp",     sens: "le tambour et le rythme du cœur de l’Afrique",  parfum: "ngoma" },
      { mot: "Zawadi", fond: "images/fond-plisse.webp", fondLarge: "images/decor-plisse.webp",    sens: "« cadeau » en swahili",                         lien: "#zawadi" },
      { mot: "Jabari", fond: "images/fond-epices.webp", fondLarge: "images/decor-epices.webp",    sens: "l’homme vaillant",                              parfum: "jabari" },
      { mot: "Kenza", fond: "images/fond-fleurs.webp", fondLarge: "images/decor-fleurs.webp",     sens: "le trésor",                                     parfum: "kenza" },
      { mot: "Zuri", fond: "images/fond-encens.webp", fondLarge: "images/decor-encens.webp",      sens: "la beauté",                                     parfum: "zuri" }
    ]
  },

  /* ---------- CRÉATIONS SIGNATURE ----------
     genre : "lui", "elle" ou "mixte"
     Facultatif, affiché dans la fiche seulement si rempli :
       notes : { tete: "…", coeur: "…", fond: "…" }  ou  { principales: "…" }
       sillage: "Modéré"   tenue: "6 à 8 heures"   concentration: "Eau de parfum"
       accords: "…"   caractere: "…"   evoque: "…"   moment: "…"
       avis : { tenue: 7.3, sillage: 7.1, version: "l’eau de parfum" }  moyennes sur 10 relevées sur Parfumo (décembre 2026)
     vedette : grande image dans la grille (une par genre) */
  creations: {
    titre: "Nos créations signature",
    textes: [
      "Les fragrances imaginées et présentées sous l’identité KGROUP PARFUMERY.",
      "La collection signature explore plusieurs facettes de la parfumerie : accords boisés, épicés, floraux, ambrés et frais. Chaque nom porte un imaginaire et une personnalité."
    ],
    parfums: [
      { id: "baobab-noir", nom: "Baobab Noir", genre: "lui", image: "images/baobab-noir.webp", vedette: "images/vedette-baobab-noir.webp",
        univers: ["Résineux", "Musqué"],
        caractere: "Mystérieux, profond, chaleureux", evoque: "La force tranquille du baobab",
        description: "Une composition au tempérament mystérieux. Son univers résineux et musqué évoque la profondeur, la chaleur et la force tranquille du baobab." },
      { id: "essence-debene", nom: "Essence d’Ébène", fond: "images/fond-ebene.webp", genre: "lui",
        univers: ["Boisé", "Épicé"],
        notes: { principales: "Bois précieux, épices" }, sillage: "Intense",
        caractere: "Profond, affirmé", evoque: "Les bois précieux et les épices",
        description: "Une signature profonde et affirmée, construite autour d’un imaginaire de bois précieux et d’épices. Une fragrance de caractère, pensée pour ceux qui apprécient les sillages intenses." },
      { id: "lumiere-du-sahel", nom: "Lumière du Sahel", genre: "lui", image: "images/lumiere-du-sahel.webp",
        univers: ["Frais", "Terreux"],
        concentration: "Eau de parfum",
        caractere: "Lumineux, élégant, libre", evoque: "Les grands espaces",
        description: "Une évocation des grands espaces : une fraîcheur lumineuse rencontre une dimension sèche et terreuse. Un parfum qui suggère l’élégance naturelle et la liberté." },
      { id: "zephyr-doasis", nom: "Zéphyr d’Oasis", fond: "images/fond-oasis.webp", genre: "lui",
        univers: ["Frais", "Aromatique"],
        concentration: "Eau de parfum",
        caractere: "Vibrant, vivifiant", evoque: "Un souffle d’air dans le désert",
        description: "Un souffle frais et vibrant inspiré des paysages désertiques. Une interprétation vivifiante, qui évoque le mouvement de l’air et la sensation d’évasion." },
      { id: "foret-dobsidienne", nom: "Forêt d’Obsidienne", fond: "images/fond-foret.webp", genre: "lui",
        univers: ["Cuiré", "Boisé", "Patchouli"],
        notes: { principales: "Cuir, patchouli" },
        caractere: "Doux, séduisant, enveloppant", evoque: "Une matière élégante et texturée",
        description: "Une fragrance douce et séduisante, où l’imaginaire du cuir rencontre la profondeur du patchouli. Une signature élégante, enveloppante et texturée." },
      { id: "kouma", nom: "Kouma", fond: "images/fond-tissage.webp", genre: "lui",
        univers: ["Univers de marque"],
        caractere: "Personnel, mémorable", evoque: "La parole, sens de « kouma » en bambara",
        description: "« Kouma » signifie « parole » en bambara. Cette création porte l’idée d’une signature qui s’exprime sans avoir besoin de se faire entendre : une empreinte personnelle et mémorable." },
      { id: "djembe", nom: "Djembe", fond: "images/fond-tambour.webp", genre: "lui",
        univers: ["Épicé", "Énergique"],
        caractere: "Vibrant, convivial", evoque: "Le rythme et la célébration de la vie",
        description: "Énergique et vibrant, Djembe évoque le rythme, le mouvement et la convivialité. Une fragrance imaginée comme une célébration de la vie." },

      { id: "ivresse-dambre", nom: "Ivresse d’Ambre", genre: "elle", image: "images/ivresse-dambre.webp", vedette: "images/vedette-ivresse-dambre.webp",
        univers: ["Ambré", "Oriental"],
        notes: { principales: "Ambre" }, concentration: "Extrait de parfum",
        caractere: "Enveloppant, profond, sensuel", evoque: "La chaleur de l’ambre",
        description: "Une fragrance enveloppante aux accents orientaux. L’ambre inspire ici une sensation de chaleur, de profondeur et de sensualité." },
      { id: "fleur-de-karite", nom: "Fleur de Karité", fond: "images/fond-fleurs.webp", genre: "elle",
        univers: ["Floral", "Crémeux", "Exotique"],
        notes: { principales: "Karité, fleurs" },
        caractere: "Doux, solaire, féminin", evoque: "La richesse du karité et la délicatesse des fleurs",
        description: "Une interprétation douce et enveloppante, inspirée par la richesse du karité et la délicatesse des fleurs. Un univers crémeux, solaire et féminin." },
      { id: "soleil-de-kalahari", nom: "Soleil de Kalahari", fond: "images/fond-dunes.webp", genre: "elle",
        univers: ["Vanillé", "Floral"],
        notes: { principales: "Vanille, jasmin" },
        caractere: "Chaleureux, sensuel", evoque: "La chaleur dorée du Kalahari",
        description: "Une signature chaleureuse et sensuelle, où la douceur de la vanille rencontre la luminosité du jasmin. Elle évoque la chaleur dorée des paysages du Kalahari." },
      { id: "douceur-dokoume", nom: "Douceur d’Okoumé", fond: "images/fond-okoume.webp", genre: "elle",
        univers: ["Boisé", "Floral"],
        caractere: "Naturel, élégant, subtil", evoque: "L’okoumé, arbre précieux",
        description: "Inspirée par l’arbre précieux, cette création associe dans son imaginaire la douceur florale à la profondeur du bois. Une élégance naturelle et subtile." },
      { id: "tiguidi", nom: "Tiguidi", fond: "images/fond-plisse.webp", genre: "elle",
        univers: ["Signature féminine"],
        caractere: "Singulier, moderne, libre", evoque: "Une femme sûre de son style",
        description: "Une signature singulière imaginée pour une femme moderne, libre et sûre de son style. Un parfum qui affirme une personnalité plutôt qu’il ne suit une tendance." },
      { id: "nyara", nom: "Nyara", fond: "images/fond-petale.webp", genre: "elle",
        univers: ["Floral"],
        caractere: "Délicat, envoûtant, lumineux", evoque: "La grâce et la douceur",
        description: "Une fragrance délicate et envoûtante, pensée autour d’un imaginaire floral. Elle évoque la grâce, la douceur et une féminité lumineuse." },
      { id: "aminata", nom: "Aminata", genre: "elle", image: "images/aminata.webp",
        univers: ["Oriental", "Ambré", "Vanillé"],
        concentration: "Extrait de parfum",
        caractere: "Tendre, élégant, affirmé", evoque: "Une signature que l’on reconnaît",
        description: "Une création qui célèbre la douceur et la féminité. Son univers se veut élégant, tendre et affirmé, comme une signature que l’on reconnaît." },

      { id: "harmattan", nom: "Harmattan", genre: "mixte", image: "images/harmattan.webp", vedette: "images/vedette-harmattan.webp",
        univers: ["Frais", "Épuré", "Boisé"],
        concentration: "Eau de parfum",
        caractere: "Sobre, net, facile à porter", evoque: "Le vent sec d’Afrique",
        description: "Inspiré par le vent sec d’Afrique, Harmattan traduit une sensation de fraîcheur épurée et de liberté. Une signature sobre, nette et facile à porter." },
      { id: "akwaba", nom: "Akwaba", genre: "mixte", image: "images/akwaba.webp",
        univers: ["Frais", "Accueillant", "Mixte"],
        notes: { principales: "Bergamote, jasmin, bois de cèdre" },
        caractere: "Ouvert, rassembleur", evoque: "La bienvenue, sens d’« akwaba » en akan",
        description: "Akwaba signifie « bienvenue » en akan. Cette fragrance incarne l’accueil, l’ouverture et le partage : un univers olfactif pensé pour rassembler." },
      { id: "terre-dafrique", nom: "Terre d’Afrique", genre: "mixte", image: "images/terre-dafrique.webp",
        univers: ["Terreux", "Chaleureux"],
        concentration: "Eau de parfum",
        caractere: "Terrien, profond, réconfortant", evoque: "Les grands paysages africains",
        description: "Une évocation chaleureuse des terres et des grands paysages africains. Une signature terrienne, profonde et réconfortante." },
      { id: "ndjoko", nom: "Ndjoko", genre: "mixte", image: "images/ndjoko.webp",
        univers: ["Puissant", "Harmonieux"],
        sillage: "Qui ne passe pas inaperçu",
        caractere: "De caractère, affirmé", evoque: "La force et l’harmonie",
        description: "Une création de caractère, imaginée autour de la force et de l’harmonie. Son nom évoque une présence affirmée et un sillage qui ne passe pas inaperçu." },
      { id: "ngoma", nom: "Ngoma", fond: "images/fond-ngoma.webp", genre: "mixte",
        univers: ["Vibrant", "Rythmé"],
        caractere: "Expressif, vivant, énergique", evoque: "Le tambour, rythme du cœur de l’Afrique",
        description: "Inspiré par le tambour et le rythme du cœur de l’Afrique, Ngoma évoque l’énergie, la pulsation et le mouvement. Une fragrance expressive et vivante." }
    ]
  },

  /* ---------- COLLECTIONS SAISONNIÈRES ---------- */
  collections: {
    presence: {
      nom: "PRÉSENCE",
      texte: "Trois fragrances, trois identités, une même ambition : marquer l’été. PRÉSENCE célèbre la lumière, la chaleur et l’intensité des beaux jours.",
      parfums: [
        { id: "solstice", nom: "Solstice", fond: "images/fond-agrumes.webp", titre: "L’Agrume Royal", univers: ["Agrumé", "Frais"],
          notes: { principales: "Agrumes" },
          caractere: "Lumineux, vivifiant", evoque: "L’éclat des agrumes", moment: "Été, heures ensoleillées",
          description: "Une interprétation lumineuse de la fraîcheur. Solstice évoque l’éclat des agrumes et une sensation vivifiante, idéale pour accompagner les heures ensoleillées." },
        { id: "presence-vanille", nom: "Présence", fond: "images/fond-vanille.webp", titre: "La Vanille Solaire", univers: ["Vanillé", "Solaire"],
          notes: { principales: "Vanille" },
          caractere: "Chaleureux, rayonnant, élégant", evoque: "La lumière des beaux jours", moment: "Été",
          description: "Le cœur de la collection. Une vanille chaleureuse et rayonnante, pensée comme une signature qui affirme son caractère avec élégance." },
        { id: "abysse", nom: "Abysse", fond: "images/fond-ocean.webp", titre: "Le Boisé Magnétique", univers: ["Boisé", "Profond"],
          caractere: "Profond, mystérieux, magnétique", evoque: "L’Atlantique", moment: "Été, à l’heure du soir",
          description: "Une fragrance profonde et mystérieuse, inspirée par l’Atlantique. Son univers boisé évoque les heures du soir, la profondeur et l’attraction." }
      ]
    },
    zawadi: {
      nom: "ZAWADI",
      texte: "Zawadi signifie « cadeau » en swahili. Cette collection hivernale réunit trois fragrances et trois personnalités autour d’une idée simple : le plaisir d’offrir et celui de se faire plaisir.",
      parfums: [
        { id: "jabari", nom: "Jabari", titre: "L’Homme vaillant", genre: "lui", image: "images/jabari.webp", univers: ["Cuiré", "Oud", "Épicé"],
          accroche: "Le froid n’a qu’à bien se tenir.",
          notes: { principales: "Cuir fumé, oud, épices chaudes" }, sillage: "Affirmé", concentration: "Eau de parfum",
          caractere: "Masculin, affirmé", evoque: "L’homme vaillant", moment: "Hiver",
          description: "Une signature masculine de caractère, imaginée pour les amateurs de sillages affirmés. L’univers créatif proposé associe cuir fumé, oud et épices chaudes." },
        { id: "kenza", nom: "Kenza", titre: "Le Trésor", genre: "elle", image: "images/kenza.webp", univers: ["Vanillé", "Floral", "Ambré"],
          accroche: "Un trésor, ça se porte.",
          notes: { principales: "Vanille-tonka, rose, ambre gourmand" }, concentration: "Eau de parfum",
          caractere: "Doux, sophistiqué, enveloppant", evoque: "Le trésor", moment: "Hiver",
          description: "Une interprétation féminine chaleureuse et enveloppante. La direction créative évoque la vanille-tonka, la rose et l’ambre gourmand, pour une signature douce et sophistiquée." },
        { id: "zuri", nom: "Zuri", titre: "La Beauté", genre: "mixte", image: "images/zuri.webp", univers: ["Résineux", "Ambré", "Boisé"],
          accroche: "La beauté laisse toujours une trace.",
          notes: { principales: "Encens, benjoin, bois chauds" }, concentration: "Eau de parfum",
          caractere: "Profond, réconfortant", evoque: "La beauté, dans un parfum cocon", moment: "Hiver",
          description: "Une fragrance mixte imaginée comme un parfum cocon, profond et réconfortant. Son univers créatif s’articule autour de l’encens, du benjoin et des bois chauds." }
      ]
    }
  },

  /* ---------- PROMOTION EN COURS ----------
     Le bloc disparaît tout seul après la date « fin » (AAAA-MM-JJ). */
  promo: {
    debut: "2026-12-20",
    fin: "2027-01-03",
    titre: "Promo Zawadi",
    dates: "Du 20 décembre 2026 au 3 janvier 2027",
    offres: [
      { lignes: ["1 parfum de 50 ml", "2 parfums de poche au choix"], prix: 100 },
      { lignes: ["1 parfum de 50 ml", "1 parfum de 30 ml", "3 parfums de poche"], prix: 155 }
    ]
  },

  /* ---------- PARFUMS DE MAISONS ----------
     Les filtres par univers sont déduits des mots de chaque description. */
  maisons: {
    titre: "Nos parfums de maisons",
    texte: "En complément de ses créations, KGROUP PARFUMERY présente une sélection de fragrances de maisons internationales.",
    noteFiche: "Notes généralement indiquées pour le parfum d’origine ; elles peuvent varier selon la concentration et la version.",
    noteAvis: "Sillage et tenue : moyenne des avis publiés sur Parfumo pour {version} d’origine ; le ressenti dépend de la peau.",
    note: "Les descriptions identifient l’univers olfactif des références ; les notes peuvent varier selon la concentration et la version exacte.",
    parfums: [
      /* Pour lui */
      { nom: "Bleu de Chanel", maison: "Chanel", genre: "lui", description: "Un aromatique-boisé élégant, aux facettes ambrées et musquées. Le cèdre et le bois de santal apportent profondeur et sensualité.",
        notes: { tete: "Pamplemousse, citron, menthe, baie rose", coeur: "Gingembre, muscade, jasmin", fond: "Encens, cèdre, bois de santal, patchouli" },
        avis: { tenue: 7.3, sillage: 7.1, version: "l’eau de parfum" } },
      { nom: "Sauvage", maison: "Dior", genre: "lui", description: "Une signature fraîche et puissante, construite autour d’une fraîcheur aromatique et d’accords épicés et ambrés.",
        notes: { tete: "Bergamote de Calabre", coeur: "Poivre de Sichuan", fond: "Ambroxan" },
        avis: { tenue: 7.8, sillage: 7.7, version: "l’eau de toilette" } },
      { nom: "La Nuit de l’Homme", maison: "Yves Saint Laurent", genre: "lui", description: "Un boisé épicé au caractère nocturne, apprécié pour son élégance sensuelle et son contraste entre fraîcheur et chaleur.",
        notes: { tete: "Cardamome", coeur: "Bergamote, lavande, cèdre", fond: "Vétiver, carvi" },
        avis: { tenue: 6.5, sillage: 6.5, version: "l’eau de toilette" } },
      { nom: "Acqua di Giò", maison: "Giorgio Armani", genre: "lui", description: "Un univers marin et frais, qui évoque l’air du large et une élégance décontractée.",
        notes: { tete: "Bergamote, néroli, mandarine verte, citron", coeur: "Notes marines, muscade, coriandre, kaki", fond: "Ambre, patchouli, mousse de chêne, cèdre" },
        avis: { tenue: 6.3, sillage: 6.3, version: "l’eau de toilette" } },
      { nom: "Noir Extreme", maison: "Tom Ford", genre: "lui", description: "Une fragrance ambrée et épicée, riche et enveloppante, qui joue sur une sensualité chaleureuse.",
        notes: { tete: "Mandarine, néroli, safran, cardamome, muscade", coeur: "Kulfi (dessert indien), rose, jasmin, fleur d’oranger", fond: "Ambre, bois de santal, vanille" },
        avis: { tenue: 7.7, sillage: 7.4, version: "l’eau de parfum" } },
      { nom: "Invictus", maison: "Rabanne", genre: "lui", description: "Une signature fraîche et énergique, associant un esprit aquatique à une dimension boisée et ambrée.",
        notes: { tete: "Pamplemousse", coeur: "Accord marin, feuille de laurier", fond: "Bois de gaïac, ambre gris" },
        avis: { tenue: 6.9, sillage: 6.8, version: "l’eau de toilette" } },
      { nom: "Boss Bottled", maison: "Hugo Boss", genre: "lui", description: "Un parfum aromatique et boisé, à l’équilibre entre fraîcheur fruitée, épices et chaleur boisée.",
        notes: { tete: "Pomme, agrumes", coeur: "Géranium, cannelle, clou de girofle", fond: "Bois de santal, vétiver, cèdre" },
        avis: { tenue: 6.4, sillage: 6.3, version: "l’eau de toilette" } },
      { nom: "Man in Black", maison: "Bvlgari", genre: "lui", description: "Un oriental ambré et épicé, marqué par des facettes de rhum, de cuir et de bois.",
        notes: { tete: "Épices, rhum ambré", coeur: "Tubéreuse, cuir", fond: "Benjoin, fève tonka, bois de gaïac" },
        avis: { tenue: 7.1, sillage: 6.8, version: "l’eau de parfum" } },
      { nom: "Aventus", maison: "Creed", genre: "lui", description: "Une composition fruitée et boisée, reconnaissable à son contraste entre éclat fruité et fond fumé/boisé.",
        notes: { tete: "Ananas, bergamote, pomme, cassis", coeur: "Bouleau, jasmin, genévrier", fond: "Mousse de chêne, ambre gris, musc, vanille" },
        avis: { tenue: 7.3, sillage: 7.3, version: "l’eau de parfum" } },
      { nom: "Le Male", maison: "Jean Paul Gaultier", genre: "lui", description: "Une signature aromatique et ambrée, où la lavande rencontre la menthe et une douceur vanillée.",
        notes: { tete: "Menthe", coeur: "Lavande", fond: "Vanille" },
        avis: { tenue: 7.6, sillage: 7.4, version: "l’eau de toilette" } },
      { nom: "L’Homme Idéal", maison: "Guerlain", genre: "lui", description: "Un univers amandé, boisé et aromatique, décliné en plusieurs concentrations et interprétations.",
        notes: { tete: "Agrumes, romarin, fleur d’oranger", coeur: "Amande, fève tonka", fond: "Vétiver, cèdre, cuir" },
        avis: { tenue: 7, sillage: 6.7, version: "l’eau de toilette" } },
      { nom: "Imagination", maison: "Louis Vuitton", genre: "lui", description: "Une fraîcheur citrus et aromatique, lumineuse et raffinée, autour d’un esprit de voyage.",
        notes: { principales: "Cédrat, bergamote, néroli, gingembre, cannelle, thé noir, ambrox" },
        avis: { tenue: 7.7, sillage: 7.6, version: "l’eau de parfum" } },

      /* Pour elle */
      { nom: "N°5", maison: "Chanel", genre: "elle", description: "Un grand floral aldéhydé, à la fois abstrait, poudré et intemporel.",
        notes: { principales: "Aldéhydes, jasmin, rose de mai, néroli, bois de santal, vanille" },
        avis: { tenue: 8.2, sillage: 7.9, version: "l’eau de parfum" } },
      { nom: "J’adore", maison: "Dior", genre: "elle", description: "Un bouquet floral lumineux où s’expriment notamment l’ylang-ylang, la rose et le jasmin.",
        notes: { principales: "Ylang-ylang, rose de Damas, jasmin grandiflorum, jasmin sambac" },
        avis: { tenue: 7.5, sillage: 7.1, version: "l’eau de parfum" } },
      { nom: "Black Opium", maison: "Yves Saint Laurent", genre: "elle", description: "Un accord café-vanille gourmand, enveloppé de fleurs blanches : une signature intense et contemporaine.",
        notes: { principales: "Café noir, fleur d’oranger, baie rose, vanille, cèdre, patchouli" },
        avis: { tenue: 7.5, sillage: 7.3, version: "l’eau de parfum" } },
      { nom: "La Vie est Belle", maison: "Lancôme", genre: "elle", description: "Un gourmand floral autour de l’iris, de notes fruitées et d’un fond doux et enveloppant.",
        notes: { tete: "Bergamote, baie rose, fruits rouges", coeur: "Jasmin, rose de Damas, fleur d’oranger", fond: "Iris, patchouli, vanille" },
        avis: { tenue: 8.2, sillage: 8.1, version: "l’eau de parfum" } },
      { nom: "Sì", maison: "Giorgio Armani", genre: "elle", description: "Une fragrance chyprée moderne, élégante, mêlant fruits, fleurs et accords boisés.",
        notes: { principales: "Cassis, rose de mai, freesia, vanille, patchouli, mousse de chêne" },
        avis: { tenue: 7.6, sillage: 7.3, version: "l’eau de parfum" } },
      { nom: "Flowerbomb", maison: "Viktor&Rolf", genre: "elle", description: "Une explosion florale riche et généreuse, aux accents doux et orientaux.",
        notes: { tete: "Thé, bergamote", coeur: "Orchidée, jasmin, freesia", fond: "Rose, patchouli" },
        avis: { tenue: 7.7, sillage: 7.3, version: "l’eau de parfum" } },
      { nom: "Chloé Eau de Parfum", maison: "Chloé", genre: "elle", description: "Un floral rose, frais et délicat, avec une facette poudrée et élégante.",
        notes: { tete: "Pivoine, freesia, litchi", coeur: "Rose, magnolia, muguet", fond: "Cèdre, ambre, miel" },
        avis: { tenue: 7.7, sillage: 7.2, version: "l’eau de parfum" } },
      { nom: "Black Orchid", maison: "Tom Ford", genre: "elle", description: "Une composition sombre et opulente, florale et ambrée, au caractère sensuel.",
        notes: { tete: "Truffe noire, ylang-ylang, bergamote", coeur: "Orchidée noire, prune noire", fond: "Patchouli, vanille" },
        avis: { tenue: 8.6, sillage: 8.2, version: "l’eau de parfum" } },
      { nom: "Prada Candy", maison: "Prada", genre: "elle", description: "Une fragrance gourmande dominée par une douceur caramélisée et musquée.",
        notes: { tete: "Musc blanc", coeur: "Benjoin", fond: "Caramel" },
        avis: { tenue: 6.5, sillage: 6.1, version: "l’eau de parfum" } },
      { nom: "Gucci Bloom", maison: "Gucci", genre: "elle", description: "Un bouquet floral blanc, généreux et naturel, qui évoque un jardin en pleine floraison.",
        notes: { principales: "Tubéreuse, bouton de jasmin, liane de Rangoon" },
        avis: { tenue: 7.3, sillage: 7.1, version: "l’eau de parfum" } },
      { nom: "Vanilla 28", maison: "Kayali", genre: "elle", description: "Une vanille ambrée et gourmande, aux accents chaleureux et sensuels.",
        notes: { tete: "Orchidée vanille, jasmin", coeur: "Vanille, fève tonka", fond: "Sucre brun, bois ambrés, musc, patchouli" },
        avis: { tenue: 7.4, sillage: 7.1, version: "l’eau de parfum" } },
      { nom: "Vanilla | 81", maison: "Kayali", genre: "elle", accords: "Vanille" },
      { nom: "Delina", maison: "Parfums de Marly", genre: "elle", description: "Un floral rose lumineux : litchi, bergamote et rhubarbe en tête, rose Damascena au cœur, puis muscs, cashmeran et vétiver.",
        notes: { tete: "Litchi, rhubarbe, bergamote", coeur: "Rose de Damas, vanille", fond: "Cashmeran, musc, vétiver" },
        avis: { tenue: 8.4, sillage: 8.1, version: "l’eau de parfum" } },
      { nom: "Alien", maison: "Mugler", genre: "elle", description: "Une signature ambrée et florale, solaire et reconnaissable, construite autour du jasmin.",
        notes: { tete: "Jasmin sambac", coeur: "Bois de cashmeran", fond: "Ambre blanc" },
        avis: { tenue: 8.7, sillage: 8.6, version: "l’eau de parfum" } },
      { nom: "Libre", maison: "Yves Saint Laurent", genre: "elle", description: "Un contraste entre lavande aromatique, fleur d’oranger et chaleur vanillée.",
        notes: { tete: "Mandarine, néroli, lavande", coeur: "Jasmin sambac, fleur d’oranger", fond: "Vanille, muscs blancs" },
        avis: { tenue: 7.8, sillage: 7.6, version: "l’eau de parfum" } },
      { nom: "Ambre Elixir", genre: "elle", accords: "Ambre" },
      { nom: "Princesse Arabe", genre: "elle" },
      { nom: "Oud Wood", maison: "Tom Ford", genre: "elle", description: "Un boisé ambré et épicé, autour du oud, du bois de santal et d’accords chauds.",
        notes: { principales: "Oud, bois de santal, cardamome, poivre de Chine, ambre" },
        avis: { tenue: 7.1, sillage: 7, version: "l’eau de parfum" } },
      { nom: "Oud Intense", genre: "elle", accords: "Oud" },
      { nom: "Devotion", maison: "Dolce&Gabbana", genre: "elle", description: "Une gourmandise lumineuse où le citron confit rencontre la douceur vanillée.",
        notes: { principales: "Citron confit, fleur d’oranger, vanille" },
        avis: { tenue: 7.4, sillage: 7.1, version: "l’eau de parfum" } },
      { nom: "Tobacco Vanille", maison: "Tom Ford", genre: "elle", description: "Un accord chaud et opulent de feuille de tabac, d’épices et de vanille.",
        notes: { tete: "Feuille de tabac, épices", coeur: "Vanille, fève tonka, cacao, fleur de tabac", fond: "Fruits secs, sève de bois" },
        avis: { tenue: 8.6, sillage: 8.3, version: "l’eau de parfum" } },
      { nom: "Rose Vanille", genre: "elle", accords: "Rose, vanille" },
      { nom: "Yum Boujee Marshmallow", maison: "Kayali", genre: "elle", description: "Une gourmandise moelleuse et sucrée autour d’un imaginaire marshmallow.",
        notes: { tete: "Pomme, citron, freesia, fleur de nectarinier", coeur: "Marshmallow, fraise, coco, eau de fleur d’oranger", fond: "Vanille fouettée, framboise, musc, ambrox" },
        avis: { tenue: 7.2, sillage: 7, version: "l’eau de parfum" } },

      /* Mixtes */
      { nom: "Green Irish Tweed", maison: "Creed", genre: "mixte", description: "Un parfum frais et vert, aromatique et boisé, évoquant une nature luxuriante.",
        notes: { tete: "Verveine citronnée, menthe poivrée, iris", coeur: "Feuille de violette", fond: "Bois de santal, ambre gris" },
        avis: { tenue: 7.5, sillage: 7.2, version: "l’eau de parfum" } },
      { nom: "Neroli Portofino", maison: "Tom Ford", genre: "mixte", description: "Une fraîcheur hespéridée et aromatique, inspirée de la Riviera italienne et de ses paysages côtiers.",
        notes: { tete: "Bergamote, mandarine, citron", coeur: "Néroli, fleur d’oranger, lavande", fond: "Ambre, romarin" },
        avis: { tenue: 6.1, sillage: 6, version: "l’eau de parfum" } },
      { nom: "Philosykos", maison: "Diptyque", genre: "mixte", description: "Une ode au figuier : feuilles vertes, sève lactée du fruit et bois de figuier composent un univers végétal et solaire.",
        notes: { principales: "Feuille de figuier, sève de figuier, bois de figuier, poivre noir, cèdre blanc" },
        avis: { tenue: 6.5, sillage: 6.3, version: "l’eau de parfum" } },
      { nom: "Santal 33", maison: "Le Labo", genre: "mixte", description: "Un boisé fumé et épicé, mêlant cardamome, iris, violette, santal, cèdre, cuir et muscs.",
        notes: { principales: "Cardamome, iris, violette, papyrus, bois de santal, cèdre, cuir, ambrox" },
        avis: { tenue: 7.8, sillage: 7.4, version: "l’eau de parfum" } },
      { nom: "Un Jardin sur le Nil", maison: "Hermès", genre: "mixte", description: "Une composition verte et boisée autour de la mangue verte acidulée, du lotus et du bois de sycomore.",
        notes: { principales: "Mangue verte, lotus, calamus, bois de sycomore" },
        avis: { tenue: 6.6, sillage: 6.1, version: "l’eau de toilette" } },
      { nom: "Wood Sage & Sea Salt", maison: "Jo Malone London", genre: "mixte", description: "Une fragrance minérale et aromatique qui évoque l’air marin, le sel et les herbes côtières.",
        notes: { tete: "Graines d’ambrette", coeur: "Sel marin", fond: "Sauge" },
        avis: { tenue: 5.4, sillage: 5.3, version: "la cologne" } },
      { nom: "Gypsy Water", maison: "Byredo", genre: "mixte", description: "Un boisé aromatique aux accents frais, résineux et légèrement vanillés, inspiré par la nature et la liberté.",
        notes: { tete: "Bergamote, baies de genévrier, citron, poivre", coeur: "Encens, iris, aiguilles de pin", fond: "Ambre, bois de santal, vanille" },
        avis: { tenue: 6.1, sillage: 5.6, version: "l’eau de parfum" } },
      { nom: "Replica Beach Walk", maison: "Maison Margiela", genre: "mixte", description: "Une fragrance solaire et fraîche, qui évoque la peau chauffée par le soleil, avec bergamote, ylang-ylang, coco et muscs.",
        notes: { tete: "Bergamote, baie rose, citron", coeur: "Ylang-ylang, lait de coco, héliotrope", fond: "Musc blanc, cèdre, benjoin" },
        avis: { tenue: 6.6, sillage: 6.3, version: "l’eau de toilette" } },
      { nom: "Bergamote 22", maison: "Le Labo", genre: "mixte", description: "Une interprétation lumineuse et pétillante de la bergamote, équilibrée par des facettes aromatiques et boisées.",
        notes: { principales: "Bergamote, pamplemousse, petit-grain, fleur d’oranger, vétiver, cèdre, ambre, musc" },
        avis: { tenue: 6.7, sillage: 6.2, version: "l’eau de parfum" } },
      { nom: "Blu Mediterraneo", maison: "Acqua di Parma", genre: "mixte", description: "Une collection inspirée des paysages méditerranéens.",
        accords: "Agrumes, figue ou myrte, selon la fragrance choisie" }
    ]
  },

  /* ---------- ACTIVITÉS ET ACTUALITÉS ----------
     Ajoutez vos affiches dans le dossier /affiches puis une ligne ici.
     ratio = largeur / hauteur de l'image. */
  actualites: {
    titre: "Nos activités et actualités",
    affiches: [
      { titre: "On arrive chez vous", texte: "Harmattan et Djembe en route pour Fès", image: "affiches/fes.webp", vignette: "affiches/fes-640.webp", ratio: 0.565 },
      { titre: "Promo Zawadi", texte: "Du 20 décembre 2026 au 3 janvier 2027", video: "videos/promo-zawadi.mp4", image: "videos/promo-zawadi.webp", ratio: 0.562 },
      { titre: "Rooted, not replaceable", texte: "Baobab Noir, le parfum des hommes qu’on écoute", image: "affiches/baobab-noir.webp", vignette: "affiches/baobab-noir-640.webp", ratio: 0.8 },
      { titre: "We’re hiring", texte: "Recrutement de commerciaux et commerciales dans huit villes", image: "affiches/recrutement.webp", vignette: "affiches/recrutement-640.webp", ratio: 0.8 },
      { titre: "Merci pour votre confiance", texte: "Harmattan en coffret, 15 ml", image: "affiches/coffret-harmattan.webp", vignette: "affiches/coffret-harmattan-640.webp", ratio: 0.564 },
      { titre: "Kenza et Zuri", texte: "Collection ZAWADI, 30 ml", image: "affiches/kenza-zuri.webp", vignette: "affiches/kenza-zuri-640.webp", ratio: 0.729 },
      { titre: "L’hiver approche", texte: "Le film d’annonce de la collection Hiver", video: "videos/teaser-hiver.mp4", image: "videos/teaser-hiver.webp", ratio: 0.562 },
      { titre: "Les parfums de poche", texte: "Kenza, Zuri et Jabari en 15 ml", image: "affiches/zawadi-trio.webp", vignette: "affiches/zawadi-trio-640.webp", ratio: 0.978 },
      { titre: "Jabari", texte: "Collection ZAWADI, 30 ml", image: "affiches/jabari.webp", vignette: "affiches/jabari-640.webp", ratio: 0.699 }
    ]
  },

  /* ---------- COMMANDER ---------- */
  commander: {
    titre: "Comment commander ?",
    texte: "Chez Kgroup Parfumery, nous facilitons votre expérience d’achat en vous proposant un processus simple et rapide.",
    etapes: [
      { nom: "Explorez notre catalogue", texte: "Consultez notre large sélection de parfums, incluant nos créations exclusives et les marques partenaires." },
      { nom: "Passez votre commande", texte: "Une fois votre choix fait, contactez-nous directement via WhatsApp ou en nous envoyant un message sur nos réseaux sociaux pour finaliser votre commande." },
      { nom: "Confirmation de commande", texte: "Nous vous envoyons un récapitulatif de votre commande, incluant les détails des produits choisis et le montant total. Vous pouvez vérifier et modifier votre commande si nécessaire." },
      { nom: "Paiement sécurisé", texte: "Une fois la commande confirmée, nous vous enverrons les options de paiement disponibles (virement bancaire, paiement mobile ou paiement en ligne)." },
      { nom: "Livraison", texte: "Maroc : Recevez votre commande directement à votre domicile ou à l’adresse de votre choix." }
    ]
  },

  /* ---------- ENGAGEMENTS ---------- */
  engagements: {
    titre: "Notre engagement",
    texte: "Une expérience parfum pensée avec attention.",
    image: "images/atelier-pipette.webp",
    imageTexte: "Un parfumeur dose une essence ambrée à la pipette",
    liste: [
      { nom: "Sélection attentive", texte: "Nous veillons à proposer un choix varié de créations et de références de maisons, en tenant compte des styles et des sensibilités." },
      { nom: "Créativité", texte: "Nos collections signature développent des univers propres, inspirés par les matières, les cultures et les émotions." },
      { nom: "Conseil personnalisé", texte: "Nous aidons chaque client à explorer les familles olfactives et à identifier les fragrances qui correspondent à ses préférences." },
      { nom: "Expérience client", texte: "De la découverte au choix final, nous souhaitons offrir un accompagnement clair, soigné et agréable." }
    ],
    conclusion: "Avec KGROUP PARFUMERY, découvrez un univers où se rencontrent créations signature et parfums de maisons, pour trouver la fragrance qui vous ressemble."
  },

  /* ---------- CONTACT ---------- */
  contact: {
    titre: "Des parfums pour chaque chapitre de ta vie.",
    texte: "Chez Kgroup Parfumery, nous sommes à votre écoute pour toute question, suggestion ou besoin d’assistance.",
    image: "images/dunes-soir.webp", imageMobile: "images/dunes-soir-mobile.webp"
  }
};
