// ============================================
// BASE DE DONNÉES DES ANIMAUX - BAC PRO TCVA
// Images locales dans le dossier img/
// ============================================

window.ANIMALS_DB = {
    chien: [
        {
            id: 'chien-001',
            name: 'Labrador Retriever',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Chien sociable et intelligent. Excellente pour les familles.',
            characteristics: { taille: '54-57 cm', poids: '25-36 kg', esperanceVie: '10-14 ans', temperament: 'Amical, actif, intelligent', niveauActivite: 'Élevé' },
            needs: { alimentation: 'Croquettes ou pâtée de qualité', espace: 'Maison avec jardin idéal', exercice: '1-2 heures/jour', socialisation: 'Excellente avec enfants et autres animaux' },
            origin: 'Canada (Nouvelle-Écosse)',
            image: '../img/chien-001.png',
            funFact: 'Race de chien la plus populaire au monde.',
            regulation: 'Identification par puce obligatoire en France',
            advice: 'Éducation précoce recommandée',
            blocs: ["BC05", "BC06", "BC10"]
        },
        {
            id: 'chien-002',
            name: 'Berger Allemand',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Chien de travail polyvalent, loyal et protecteur.',
            characteristics: { taille: '55-65 cm', poids: '22-40 kg', esperanceVie: '9-13 ans', temperament: 'Loyal, intelligent, protecteur', niveauActivite: 'Élevé' },
            needs: { alimentation: 'Alimentation riche en protéines', espace: 'Besoin d\'espace', exercice: '2 heures minimum/jour' },
            origin: 'Allemagne',
            image: '../img/chien-002.png',
            funFact: 'Souvent utilisé comme chien policier ou de sauvetage.',
            regulation: 'Identification obligatoire',
            advice: 'Nécessite une éducation ferme et cohérente'
        },
        {
            id: 'chien-003',
            name: 'Caniche',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Chien élégant et intelligent, disponible en trois tailles.',
            characteristics: { taille: '24-60 cm', poids: '2-32 kg', esperanceVie: '12-15 ans', temperament: 'Intelligent, élégant, sociable', niveauActivite: 'Modéré' },
            needs: { alimentation: 'Alimentation adaptée à la taille', espace: 'S\'adapte à la vie en appartement', exercice: '30 min à 1 heure/jour' },
            origin: 'France/Allemagne (race ancienne)',
            image: '../img/chien-003.png',
            funFact: 'Souvent utilisé pour créer des races hybrides hypoallergéniques.',
            regulation: 'Identification obligatoire',
            advice: 'Toilettage professionnel nécessaire toutes les 6-8 semaines'
        },
        {
            id: 'chien-004',
            name: 'Bulldog Français',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Petit chien musclé et affectueux. Excellente pour la vie en appartement.',
            characteristics: { taille: '30 cm', poids: '8-14 kg', esperanceVie: '10-12 ans', temperament: 'Joueur, affectueux, calme', niveauActivite: 'Modéré' },
            needs: { alimentation: 'Attention à l\'obésité', espace: 'Adapté à la vie en appartement', exercice: '30 min/jour' },
            origin: 'France',
            image: '../img/chien-004.png',
            funFact: 'L\'une des races de chiens les plus populaires en France.',
            regulation: 'Identification obligatoire',
            advice: 'Éviter les températures extrêmes'
        },
        {
            id: 'chien-005',
            name: 'Golden Retriever',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Chien doux et patient. Excellente pour les familles.',
            characteristics: { taille: '51-61 cm', poids: '25-34 kg', esperanceVie: '10-12 ans', temperament: 'Doux, patient, sociable', niveauActivite: 'Élevé' },
            needs: { alimentation: 'Croquettes de qualité', espace: 'Maison avec jardin idéale', exercice: '1-2 heures/jour' },
            origin: 'Royaume-Uni (Écosse)',
            image: '../img/chien-005.png',
            funFact: 'Souvent utilisé comme chien guide pour aveugles.',
            regulation: 'Identification obligatoire',
            advice: 'Brossage régulier nécessaire',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-006',
            name: 'Berger Australien',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Chien de berger intelligent et énergique. Excellente pour les activités sportives.',
            characteristics: { taille: '46-58 cm', poids: '18-30 kg', esperanceVie: '12-15 ans', temperament: 'Intelligent, énergique, loyal', niveauActivite: 'Très élevé' },
            needs: { alimentation: 'Croquettes riches en protéines', espace: 'Maison avec jardin obligatoire', exercice: '2-3 heures/jour minimum' },
            origin: 'États-Unis (développé au XIXe siècle)',
            image: '../img/chien-006.png',
            funFact: 'Utilisé pour le travail du bétail mais aussi en agility et autres sports canins.',
            regulation: 'Identification obligatoire',
            advice: 'Nécessite une éducation ferme et beaucoup de stimulation mentale.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-007',
            name: 'Chihuahua',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Plus petite race de chien au monde. Vivace et loyal envers son propriétaire.',
            characteristics: { taille: '15-23 cm', poids: '1-3 kg', esperanceVie: '12-20 ans', temperament: 'Vif, loyal, parfois têtu', niveauActivite: 'Modéré' },
            needs: { alimentation: 'Petites portions de qualité', espace: 'Adapté à la vie en appartement', exercice: '30-45 min/jour' },
            origin: 'Mexique',
            image: '../img/chien-007.png',
            funFact: 'Nommé d après l État mexicain de Chihuahua où il a été découvert.',
            regulation: 'Identification obligatoire',
            advice: 'Sensible au froid, à protéger en hiver. Socialisation précoce nécessaire.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-008',
            name: 'Border Collie',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Chien de berger extrêmement intelligent et énergique. Considéré comme le chien le plus intelligent au monde.',
            characteristics: { taille: '46-56 cm', poids: '12-20 kg', esperanceVie: '12-15 ans', temperament: 'Intelligent, travailleur, sensible', niveauActivite: 'Très élevé' },
            needs: { alimentation: 'Croquettes haut de gamme', espace: 'Maison avec grand jardin obligatoire', exercice: '3-4 heures/jour minimum' },
            origin: 'Royaume-Uni (frontière Écosse-Angleterre)',
            image: '../img/chien-008.png',
            funFact: 'Capable d\'apprendre des centaines de mots et d\'exécuter des tâches complexes.',
            regulation: 'Identification obligatoire',
            advice: 'Nécessite une stimulation mentale intense. Pas adapté à la vie en appartement.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-009',
            name: 'Jack Russell Terrier',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Petit chien de chasse énergique et courageux. Très affectueux avec sa famille.',
            characteristics: { taille: '25-30 cm', poids: '5-7 kg', esperanceVie: '13-16 ans', temperament: 'Joyeux, courageux, tenace', niveauActivite: 'Très élevé' },
            needs: { alimentation: 'Croquettes adaptées aux petits chiens actifs', espace: 'Adaptable mais besoin de sorties fréquentes', exercice: '2 heures/jour minimum' },
            origin: 'Royaume-Uni (XIXe siècle)',
            image: '../img/chien-009.png',
            funFact: 'Utilisé à l\'origine pour la chasse au renard.',
            regulation: 'Identification obligatoire',
            advice: 'Éducation ferme nécessaire pour canaliser son énergie. Instinct de prédation fort.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-010',
            name: 'Shar Pei',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Chien chinoise reconnaissable à ses plis cutanés et son museau de hippocampe.',
            characteristics: { taille: '44-51 cm', poids: '18-30 kg', esperanceVie: '9-11 ans', temperament: 'Calme, indépendant, loyal', niveauActivite: 'Modéré' },
            needs: { alimentation: 'Croquettes de qualité, attention aux allergies', espace: 'Adapté à la vie en appartement', exercice: '1 heure/jour' },
            origin: 'Chine',
            image: '../img/chien-010.png',
            funFact: 'Son nom signifie "peau de sable" en chinois.',
            regulation: 'Identification obligatoire',
            advice: 'Nettoyage régulier des plis pour éviter les infections cutanées.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-011',
            name: 'Dogue Allemand',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Plus grand chien du monde. Doux et affectueux malgré sa taille imposante.',
            characteristics: { taille: '71-90 cm', poids: '50-90 kg', esperanceVie: '6-10 ans', temperament: 'Doux, amical, patient', niveauActivite: 'Modéré' },
            needs: { alimentation: 'Quantité importante de nourriture de qualité', espace: 'Maison avec grand espace obligatoire', exercice: '1-2 heures/jour' },
            origin: 'Allemagne',
            image: '../img/chien-011.png',
            funFact: 'Détient le record du plus grand chien du monde (111,8 cm au garrot).',
            regulation: 'Identification obligatoire',
            advice: 'Budget alimentation élevé. Problèmes de santé liés à la taille (dysplasie, problèmes cardiaques).',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-012',
            name: 'Carlin',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Petit chien trapu avec un visage ridé et un nez écrasé.',
            characteristics: { taille: '25-33 cm', poids: '6-8 kg', esperanceVie: '12-15 ans', temperament: 'Joyeux, sociable, parfait pour les enfants', niveauActivite: 'Faible' },
            needs: { alimentation: 'Petites portions de qualité', espace: 'Adapté à la vie en appartement', exercice: '30 min/jour' },
            origin: 'Chine',
            image: '../img/chien-012.png',
            funFact: 'Anciennement chien des empereurs chinois.',
            regulation: 'Identification obligatoire',
            advice: 'Attention aux problèmes respiratoires (syndrome brachycéphale). Éviter les températures élevées.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-013',
            name: 'Dogue de Bordeaux',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Chien puissant et musclé avec une tête massive. Très affectueux avec sa famille.',
            characteristics: { taille: '58-68 cm', poids: '50-65 kg', esperanceVie: '5-8 ans', temperament: 'Calme, protecteur, loyal', niveauActivite: 'Modéré' },
            needs: { alimentation: 'Croquettes de qualité en grande quantité', espace: 'Maison avec jardin idéal', exercice: '1-2 heures/jour' },
            origin: 'France (Bordeaux)',
            image: '../img/chien-013.png',
            funFact: 'Jouait le rôle de Boule dans le film "Le Chien" avec Jean-Paul Belmondo.',
            regulation: 'Identification obligatoire',
            advice: 'Problèmes de santé fréquents (dysplasie, problèmes cardiaques). Ronflements importants.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-014',
            name: 'Dalmatien',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Chien élégant reconnaissable à son pelage blanc tacheté de noir ou de foie.',
            characteristics: { taille: '56-61 cm', poids: '23-25 kg', esperanceVie: '11-13 ans', temperament: 'Joyeux, énergique, bon gardien', niveauActivite: 'Élevé' },
            needs: { alimentation: 'Croquettes de qualité', espace: 'Maison avec jardin idéal', exercice: '2 heures/jour minimum' },
            origin: 'Croatie (Dalmatie)',
            image: '../img/chien-014.png',
            funFact: 'Associé aux pompiers et souvent utilisé comme chien de feu dans les casernes.',
            regulation: 'Identification obligatoire',
            advice: 'Sourdité congénitale possible (10-12% des individus). Éducation ferme nécessaire.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-015',
            name: 'Shih Tzu',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Petit chien de compagnie au pelage long et soyeux. Très affectueux.',
            characteristics: { taille: '20-28 cm', poids: '4-7 kg', esperanceVie: '10-18 ans', temperament: 'Amical, doux, jouet', niveauActivite: 'Faible' },
            needs: { alimentation: 'Petites portions de qualité', espace: 'Adapté à la vie en appartement', exercice: '30 min/jour' },
            origin: 'Chine',
            image: '../img/chien-015.png',
            funFact: 'Son nom signifie "petit lion" en chinois.',
            regulation: 'Identification obligatoire',
            advice: 'Toilettage régulier nécessaire. Problèmes oculaires fréquents.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chien-016',
            name: 'Beagle',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            description: 'Chien de chasse de taille moyenne, joyeux et sociable. Excellente pour les familles.',
            characteristics: { taille: '33-40 cm', poids: '10-15 kg', esperanceVie: '12-15 ans', temperament: 'Joyeux, sociable, déterminé', niveauActivite: 'Élevé' },
            needs: { alimentation: 'Croquettes de qualité, attention à l\'obésité', espace: 'Adapté à la vie en appartement avec sorties', exercice: '2 heures/jour' },
            origin: 'Royaume-Uni',
            image: '../img/chien-016.png',
            funFact: 'Excellente odorat, utilisé comme chien détecteur dans les aéroports.',
            regulation: 'Identification obligatoire',
            advice: 'Instinct de chasse fort, à surveiller en extérieur. Tend à l\'obésité.',
            blocs: ["BC01", "BC02", "BC06"]
        }
    ],
    
    chat: [
        {
            id: 'chat-001',
            name: 'Chat Européen',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Chat domestique courant, robuste et adaptable.',
            characteristics: { taille: '30-40 cm', poids: '3-5 kg', esperanceVie: '12-15 ans', temperament: 'Robuste, adaptable, indépendant' },
            needs: { alimentation: 'Croquettes et/ou pâtée', espace: 'S\'adapte à la vie en intérieur', exercice: 'Jeux quotidiens' },
            origin: 'Europe (domestique)',
            image: '../img/chat-001.png',
            funFact: 'Race de chat la plus répandue en Europe.',
            regulation: 'Identification par puce ou tatouage obligatoire',
            advice: 'Vaccination et vermifugation régulières recommandées'
        },
        {
            id: 'chat-002',
            name: 'Persan',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Chat de luxe au pelage long et soyeux. Calme et affectueux.',
            characteristics: { taille: '45-50 cm', poids: '3-5 kg', esperanceVie: '12-16 ans', temperament: 'Calme, affectueux, paisible' },
            needs: { alimentation: 'Alimentation de qualité', espace: 'Adapté à la vie en intérieur', exercice: 'Jeux calmes' },
            origin: 'Perse (Iran)',
            image: '../img/chat-002.png',
            funFact: 'L\'une des races de chats les plus anciennes.',
            regulation: 'Identification obligatoire',
            advice: 'Brossage quotidien indispensable'
        },
        {
            id: 'chat-003',
            name: 'Siamois',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Chat élégant et vocal, connu pour ses yeux bleus.',
            characteristics: { taille: '40-50 cm', poids: '3-5 kg', esperanceVie: '15-20 ans', temperament: 'Vocal, élégant, sociable' },
            needs: { alimentation: 'Alimentation de qualité', espace: 'Besoin d\'espace', exercice: 'Jeux interactifs' },
            origin: 'Thaïlande',
            image: '../img/chat-003.png',
            funFact: 'L\'une des races de chats les plus bavardes.',
            regulation: 'Identification obligatoire',
            advice: 'N\'aime pas la solitude'
        },
        {
            id: 'chat-004',
            name: 'Maine Coon',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Un des plus grands chats domestiques, puissant et affectueux.',
            characteristics: { taille: '60-100 cm (avec queue)', poids: '5-10 kg', esperanceVie: '12-15 ans', temperament: 'Puissant, affectueux, joueur' },
            needs: { alimentation: 'Alimentation riche en protéines', espace: 'Besoin d\'espace', exercice: 'Jeux et griffoirs' },
            origin: 'États-Unis (Maine)',
            image: '../img/chat-004.png',
            funFact: 'Surnommé "le géant doux".',
            regulation: 'Identification obligatoire',
            advice: 'Arbre à chat solide nécessaire'
        },
        {
            id: 'chat-005',
            name: 'Bengal',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Chat au pelage tacheté rappelant celui d\'un léopard.',
            characteristics: { taille: '40-50 cm', poids: '4-6 kg', esperanceVie: '12-16 ans', temperament: 'Actif, énergique, joueur' },
            needs: { alimentation: 'Alimentation riche en protéines', espace: 'Grand espace nécessaire', exercice: 'Beaucoup de stimulation' },
            origin: 'États-Unis (hybride)',
            image: '../img/chat-005.png',
            funFact: 'Issu de croisements entre chats domestiques et chats léopards asiatiques.',
            regulation: 'Identification obligatoire',
            advice: 'Besoin de beaucoup d\'attention'
        },
        {
            id: 'chat-006',
            name: 'Sphynx',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Chat sans poils, élégant et affectueux. Connu pour son apparence unique.',
            characteristics: { taille: '40-50 cm', poids: '3-6 kg', esperanceVie: '12-15 ans', temperament: 'Affectueux, sociable, joueur' },
            needs: { alimentation: 'Alimentation riche en graisses', espace: 'Adapté à la vie en intérieur', exercice: 'Jeux interactifs' },
            origin: 'Canada (1966)',
            image: '../img/chat-006.png',
            funFact: 'Contre toute attente, le Sphynx n\'est pas hypoallergénique. Il produit moins de poils mais plus de sébum.',
            regulation: 'Identification obligatoire',
            advice: 'Peau sensible, nécessite des soins particuliers. Sensible au froid et au soleil.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chat-007',
            name: 'British Shorthair',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Chat robuste au pelage dense et court. Calme et indépendant.',
            characteristics: { taille: '50-60 cm', poids: '4-8 kg', esperanceVie: '14-20 ans', temperament: 'Calme, indépendant, doux' },
            needs: { alimentation: 'Alimentation équilibrée, attention à l\'obésité', espace: 'Adapté à la vie en intérieur', exercice: 'Jeux calmes' },
            origin: 'Royaume-Uni (Ier siècle)',
            image: '../img/chat-007.png',
            funFact: 'C\'est l\'une des plus anciennes races de chats anglais.',
            regulation: 'Identification obligatoire',
            advice: 'Toilettage régulier pour éliminer les poils morts. Problèmes d\'obésité fréquents.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chat-008',
            name: 'Scottish Fold',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Chat reconnaissable à ses oreilles pliées vers l\'avant. Doux et sociable.',
            characteristics: { taille: '40-50 cm', poids: '4-6 kg', esperanceVie: '11-14 ans', temperament: 'Calme, sociable, affectueux' },
            needs: { alimentation: 'Alimentation de qualité', espace: 'Adapté à la vie en intérieur', exercice: 'Jeux modérés' },
            origin: 'Écosse (1961)',
            image: '../img/chat-008.png',
            funFact: 'La mutation des oreilles pliées est due à un gène dominant.',
            regulation: 'Identification obligatoire',
            advice: 'Attention aux problèmes articulaires (ostéochondrodysplasie). Éviter les croisements entre Scottish Folds.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chat-009',
            name: 'Chartreux',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Chat robuste au pelage bleu gris. Connu pour son silence et sa discrétion.',
            characteristics: { taille: '45-55 cm', poids: '4-7 kg', esperanceVie: '12-16 ans', temperament: 'Calme, discret, fidèle' },
            needs: { alimentation: 'Alimentation de qualité', espace: 'Adapté à la vie en intérieur', exercice: 'Jeux calmes' },
            origin: 'France (XVIe siècle)',
            image: '../img/chat-009.png',
            funFact: 'Le Chartreux est souvent surnommé "le chat silencieux".',
            regulation: 'Identification obligatoire',
            advice: 'Peu sociable avec les autres chats. Toilettage régulier nécessaire.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chat-010',
            name: 'Abyssin',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Chat élancé au pelage tiqueté (agouti). Très actif et joueur.',
            characteristics: { taille: '40-50 cm', poids: '3-5 kg', esperanceVie: '12-15 ans', temperament: 'Actif, joueur, sociable' },
            needs: { alimentation: 'Alimentation riche en protéines', espace: 'Besoin d\'espace', exercice: 'Beaucoup de stimulation' },
            origin: 'Abyssinie (Éthiopie) ou Égypte',
            image: '../img/chat-010.png',
            funFact: 'L\'Abyssin est l\'une des races les plus anciennes.',
            regulation: 'Identification obligatoire',
            advice: 'Nécessite beaucoup d\'attention et de jeux. Très affectueux.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'chat-011',
            name: 'Sacré de Birmanie',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            description: 'Chat au pelage semi-long et aux "gants blancs". Doux et affectueux.',
            characteristics: { taille: '45-55 cm', poids: '4-6 kg', esperanceVie: '12-16 ans', temperament: 'Calme, doux, affectueux' },
            needs: { alimentation: 'Alimentation de qualité', espace: 'Adapté à la vie en intérieur', exercice: 'Jeux modérés' },
            origin: 'France (1919)',
            image: '../img/chat-011.png',
            funFact: 'Légende : il aurait été créé par des prêtres birmans pour accompagner les âmes des défunts.',
            regulation: 'Identification obligatoire',
            advice: 'Toilettage régulier nécessaire. Très sociable avec les enfants.',
            blocs: ["BC01", "BC02", "BC06"]
        }
    ],
    
    oiseau: [
        {
            id: 'oiseau-001',
            name: 'Perroquet Gris du Gabon (Jaco)',
            scientific: 'Psittacus erithacus',
            category: 'oiseau',
            description: 'Perroquet intelligent et bavard, capable d\'imiter la voix humaine.',
            characteristics: { taille: '30-40 cm', poids: '400-600 g', esperanceVie: '40-60 ans' },
            needs: { alimentation: 'Mélange de graines, fruits, légumes', espace: 'Grande cage', exercice: 'Sorties quotidiennes' },
            origin: 'Afrique centrale et de l\'Ouest (forêts tropicales)',
            image: '../img/oiseau-001.png',
            funFact: 'Certains Jacos peuvent apprendre plus de 100 mots.',
            regulation: 'Certificat de capacité obligatoire',
            advice: 'Nécessite beaucoup de stimulation intellectuelle'
        },
        {
            id: 'oiseau-002',
            name: 'Canari',
            scientific: 'Serinus canaria domestica',
            category: 'oiseau',
            description: 'Petit oiseau chanteur, coloré et facile à entretenir.',
            characteristics: { taille: '12-14 cm', poids: '15-20 g', esperanceVie: '7-10 ans' },
            needs: { alimentation: 'Mélange de graines pour canaris', espace: 'Cage spacieuse', exercice: 'Vol libre supervisé' },
            origin: 'Îles Canaries, Madère, Açores',
            image: '../img/oiseau-002.png',
            funFact: 'Seuls les mâles chantent.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Placer la cage dans un endroit lumineux'
        },
        {
            id: 'oiseau-003',
            name: 'Perruche Ondulée',
            scientific: 'Melopsittacus undulatus',
            category: 'oiseau',
            description: 'Petit perroquet coloré et sociable. Très populaire.',
            characteristics: { taille: '18 cm', poids: '30-40 g', esperanceVie: '5-10 ans' },
            needs: { alimentation: 'Mélange de graines, légumes frais', espace: 'Cage spacieuse avec jouets' },
            origin: 'Australie',
            image: '../img/oiseau-003.png',
            funFact: 'Peut apprendre à parler.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Nécessite une cage avec des barreaux horizontaux'
        },
        {
            id: 'oiseau-004',
            name: 'Calao Rhinocéros',
            scientific: 'Buceros rhinoceros',
            category: 'oiseau',
            description: 'Grand oiseau exotique au bec impressionnant.',
            characteristics: { taille: '90-120 cm (avec queue)', poids: '2-3 kg', esperanceVie: '30-40 ans' },
            needs: { alimentation: 'Fruits, insectes', espace: 'Très grand volière', exercice: 'Espace pour voler' },
            origin: 'Asie du Sud-Est (Indonésie, Malaisie, Thaïlande)',
            image: '../img/oiseau-004.png',
            funFact: 'Le casque amplifie son chant.',
            regulation: 'Certificat de capacité obligatoire',
            advice: 'Déconseillé aux débutants'
        },
        {
            id: 'oiseau-005',
            name: 'Diamant de Gould',
            scientific: 'Erythrura gouldiae',
            category: 'oiseau',
            description: 'Petit oiseau coloré très prisé pour sa beauté.',
            characteristics: { taille: '12-14 cm', poids: '14-16 g', esperanceVie: '4-6 ans' },
            needs: { alimentation: 'Mélange de graines fines', espace: 'Volière spacieuse', exercice: 'Espace pour voler' },
            origin: 'Australie',
            image: '../img/oiseau-005.png',
            funFact: 'Existe en trois variétés de couleur de tête.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Sensible aux courants d\'air'
        },
        // LOT 1 - Oiseaux 006-015
        {
            id: 'oiseau-006',
            name: 'Caille du Japon',
            scientific: 'Coturnix coturnix japonica',
            category: 'oiseau',
            description: 'Petit galliforme domestique, ponctuel et facile à élever. Avant tout élevée pour ses œufs.',
            characteristics: { taille: '15-20 cm', poids: '100-130 g', esperanceVie: '3-5 ans' },
            needs: { alimentation: 'Graines, légumes verts, granulés', espace: 'Volière spacieuse', exercice: 'Espace pour gratter' },
            origin: 'Asie de l\'Est (domestiquée)',
            image: '../img/oiseau-006.png',
            funFact: 'Pond presque un œuf par jour en période de ponte.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Éviter les courants d\'air'
        },
        {
            id: 'oiseau-007',
            name: 'Caille de Chine',
            scientific: 'Coturnix chinensis',
            category: 'oiseau',
            description: 'Caille plus petite et plus colorée que la caille du Japon. Excellente pondeuse.',
            characteristics: { taille: '13-16 cm', poids: '60-80 g', esperanceVie: '3-5 ans' },
            needs: { alimentation: 'Graines, insectes, légumes', espace: 'Volière avec cachettes', exercice: 'Espace pour se déplacer' },
            origin: 'Asie du Sud-Est',
            image: '../img/oiseau-007.png',
            funFact: 'Mâle et femelle ont un plumage différent (dimorphisme sexuel).',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Nécéssite une température stable'
        },
        {
            id: 'oiseau-008',
            name: 'Canard carolin',
            scientific: 'Aix sponsa',
            category: 'oiseau',
            description: 'Canard coloré et sociable, très apprécié en basse-cour ornementale.',
            characteristics: { taille: '40-45 cm', poids: '500-700 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Granulés pour canards, légumes, maïs', espace: 'Bassin ou étang', exercice: 'Nage quotidienne' },
            origin: 'Amérique du Nord',
            image: '../img/oiseau-008.png',
            funFact: 'Le mâle a un plumage très coloré avec un bec rouge vif.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'A besoin d\'eau pour se reproduire'
        },
        {
            id: 'oiseau-009',
            name: 'Canard mandarin',
            scientific: 'Aix galericulata',
            category: 'oiseau',
            description: 'Un des plus beaux canards ornements, aux couleurs vives.',
            characteristics: { taille: '41-49 cm', poids: '400-700 g', esperanceVie: '5-10 ans' },
            needs: { alimentation: 'Graines, plantes aquatiques, insectes', espace: 'Étang avec végétation', exercice: 'Vol et nage' },
            origin: 'Asie de l\'Est (Chine, Japon)',
            image: '../img/oiseau-009.png',
            funFact: 'Symbole de fidélité dans la culture asiatique.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Préfère les eaux calmes'
        },
        {
            id: 'oiseau-010',
            name: 'Colombe diamant',
            scientific: 'Geopelia cuneata',
            category: 'oiseau',
            description: 'Petite colombe terrestre, douce et sociable, idéale pour débuter.',
            characteristics: { taille: '19-21 cm', poids: '25-30 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Mélange de graines fines', espace: 'Volière spacieuse', exercice: 'Espace pour voler' },
            origin: 'Australie',
            image: '../img/oiseau-010.png',
            funFact: 'Forme des couples pour la vie.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en couple ou en petit groupe'
        },
        {
            id: 'oiseau-011',
            name: 'Perruche omnicolore',
            scientific: 'Platycercus eximius',
            category: 'oiseau',
            description: 'Perruche colorée avec un large éventail de couleurs vives.',
            characteristics: { taille: '30-33 cm', poids: '75-120 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Mélange de graines, fruits, légumes', espace: 'Grande volière', exercice: 'Sorties quotidiennes' },
            origin: 'Australie',
            image: '../img/oiseau-011.png',
            funFact: 'Son nom signifie "à toutes les couleurs".',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Nécessite beaucoup d\'espace pour voler'
        },
        {
            id: 'oiseau-012',
            name: 'Perruche de Pennant',
            scientific: 'Platycercus elegans',
            category: 'oiseau',
            description: 'Perruche élégante au plumage principalement rouge et vert.',
            characteristics: { taille: '25-30 cm', poids: '65-90 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Graines, fruits, légumes verts', espace: 'Volière spacieuse', exercice: 'Vol régulier' },
            origin: 'Australie',
            image: '../img/oiseau-012.png',
            funFact: 'Très sociable, adore interagir avec son propriétaire.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Préfère les températures modérées'
        },
        {
            id: 'oiseau-013',
            name: 'Perruche palliceps',
            scientific: 'Platycercus adscitus',
            category: 'oiseau',
            description: 'Perruche colorée avec une tête pâle distinctive.',
            characteristics: { taille: '30 cm', poids: '80-110 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Mélange de graines, légumes frais', espace: 'Volière spacieuse', exercice: 'Activité physique quotidienne' },
            origin: 'Australie (nord-est)',
            image: '../img/oiseau-013.png',
            funFact: 'Connaît une période de mue annuelle très marquée.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'A besoin de jouets pour se stimuler'
        },
        {
            id: 'oiseau-014',
            name: 'Perruche à croupion rouge',
            scientific: 'Psephotus haematonotus',
            category: 'oiseau',
            description: 'Perruche de taille moyenne avec un croupion rouge vif caractéristique.',
            characteristics: { taille: '27-28 cm', poids: '60-85 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Graines, légumes, fruits occasionnels', espace: 'Volière spacieuse', exercice: 'Vol libre supervisé' },
            origin: 'Australie (sud)',
            image: '../img/oiseau-014.png',
            funFact: 'Le mâle a des couleurs plus vives que la femelle.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Sociable, peut vivre en groupe'
        },
        {
            id: 'oiseau-015',
            name: 'Kakariki à front rouge',
            scientific: 'Cyanoramphus novaezelandiae',
            category: 'oiseau',
            description: 'Perruche de Nouvelle-Zélande, vive et intelligente.',
            characteristics: { taille: '25 cm', poids: '50-70 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Graines, fruits, légumes, bourgeons', espace: 'Grande volière', exercice: 'Beaucoup d\'activité' },
            origin: 'Nouvelle-Zélande',
            image: '../img/oiseau-015.png',
            funFact: 'Connaît pour sa capacité à résoudre des problèmes.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en couple ou en groupe'
        },
        // LOT 2 - Oiseaux 016-025
        {
            id: 'oiseau-016',
            name: 'Kakariki à front jaune',
            scientific: 'Cyanoramphus auriceps',
            category: 'oiseau',
            description: 'Perruche de Nouvelle-Zélande avec une tête jaune distinctive et un corps vert.',
            characteristics: { taille: '23-25 cm', poids: '50-70 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Graines, fruits, légumes verts', espace: 'Volière spacieuse', exercice: 'Activité physique quotidienne' },
            origin: 'Nouvelle-Zélande',
            image: '../img/oiseau-016.png',
            funFact: 'Espèce menacée dans la nature, protégée en captivité.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Préfère les températures fraîches'
        },
        {
            id: 'oiseau-017',
            name: 'Perruche de Bourke',
            scientific: 'Neopsephotus bourkii',
            category: 'oiseau',
            description: 'Petite perruche calme et discrète, idéale pour les petits espaces.',
            characteristics: { taille: '19 cm', poids: '35-45 g', esperanceVie: '8-12 ans' },
            needs: { alimentation: 'Graines, millet, légumes', espace: 'Cage moyenne', exercice: 'Vol modéré' },
            origin: 'Australie',
            image: '../img/oiseau-017.png',
            funFact: 'L\'une des rares perruches nocturne, active au crépuscule.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Très calme, adaptée aux appartements'
        },
        {
            id: 'oiseau-018',
            name: 'Perruche élégante',
            scientific: 'Neophema elegans',
            category: 'oiseau',
            description: 'Perruche élancée au plumage doux et aux couleurs pastel.',
            characteristics: { taille: '22-24 cm', poids: '40-55 g', esperanceVie: '8-12 ans' },
            needs: { alimentation: 'Mélange de graines fines, légumes verts', espace: 'Volière spacieuse', exercice: 'Vol régulier' },
            origin: 'Australie',
            image: '../img/oiseau-018.png',
            funFact: 'Se déplace avec élégance au sol comme dans les airs.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en couple'
        },
        {
            id: 'oiseau-019',
            name: 'Perruche turquoisine',
            scientific: 'Neophema pulchella',
            category: 'oiseau',
            description: 'Petite perruche aux couleurs vives de turquoise et orange.',
            characteristics: { taille: '20-22 cm', poids: '40-50 g', esperanceVie: '8-12 ans' },
            needs: { alimentation: 'Graines, millet, légumes frais', espace: 'Volière', exercice: 'Espace pour voler' },
            origin: 'Australie (sud-est)',
            image: '../img/oiseau-019.png',
            funFact: 'Son plumage change de couleur selon l\'angle de la lumière.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Sociable avec d\'autres petites perruches'
        },
        {
            id: 'oiseau-020',
            name: 'Perruche splendide',
            scientific: 'Neophema splendida',
            category: 'oiseau',
            description: 'Perruche colorée avec un mélange de vert, bleu, rouge et jaune.',
            characteristics: { taille: '19-21 cm', poids: '35-45 g', esperanceVie: '8-12 ans' },
            needs: { alimentation: 'Graines variées, légumes', espace: 'Volière', exercice: 'Activité régulière' },
            origin: 'Australie',
            image: '../img/oiseau-020.png',
            funFact: 'Mâle et femelle ont des plumages très différents.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Préfère les espaces calmes'
        },
        {
            id: 'oiseau-021',
            name: 'Inséparable à face rose',
            scientific: 'Agapornis roseicollis',
            category: 'oiseau',
            description: 'Petit perroquet très affectueux, connu pour ses liens forts avec son partenaire.',
            characteristics: { taille: '15-18 cm', poids: '45-60 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Graines, fruits, légumes, os de seiche', espace: 'Cage spacieuse', exercice: 'Jeux et interaction' },
            origin: 'Afrique du Sud-Ouest (Namibie, Angola)',
            image: '../img/oiseau-021.png',
            funFact: 'Doit son nom à son visage rose caractéristique.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Doit absolument être gardé en couple'
        },
        {
            id: 'oiseau-022',
            name: 'Inséparable de Fischer',
            scientific: 'Agapornis fischeri',
            category: 'oiseau',
            description: 'Inséparable coloré avec un bec rouge vif et un plumage vert avec des touches de rouge et jaune.',
            characteristics: { taille: '14-15 cm', poids: '40-55 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Graines, fruits, légumes', espace: 'Cage avec jouets', exercice: 'Stimulation mentale' },
            origin: 'Afrique de l\'Est (Tanzanie)',
            image: '../img/oiseau-022.png',
            funFact: 'Très sociable, adore interagir avec les humains.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Besoin de beaucoup d\'attention'
        },
        {
            id: 'oiseau-023',
            name: 'Inséparable à tête noire',
            scientific: 'Agapornis personatus',
            category: 'oiseau',
            description: 'Inséparable avec une tête noire distinctive et un collier orange.',
            characteristics: { taille: '15 cm', poids: '45-55 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Mélange de graines, fruits, légumes', espace: 'Cage spacieuse', exercice: 'Jeux interactifs' },
            origin: 'Afrique de l\'Est (Tanzanie, Kenya)',
            image: '../img/oiseau-023.png',
            funFact: 'Connaît pour imiter des sons simples.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en couple pour son bien-être'
        },
        {
            id: 'oiseau-024',
            name: 'Perruche à collier d\'âne',
            scientific: 'Psittacula krameri',
            category: 'oiseau',
            description: 'Perruche verte avec un collier noir, intelligente et sociable.',
            characteristics: { taille: '40-42 cm (avec queue)', poids: '100-140 g', esperanceVie: '20-30 ans' },
            needs: { alimentation: 'Graines, fruits, légumes, noix', espace: 'Grande cage ou volière', exercice: 'Sorties quotidiennes' },
            origin: 'Afrique subsaharienne et Asie du Sud',
            image: '../img/oiseau-024.png',
            funFact: 'Capable d\'imiter la parole et des sons.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Nécessite beaucoup de stimulation intellectuelle'
        },
        {
            id: 'oiseau-025',
            name: 'Perruche à collier d\'Asie (pas sur de la photo!)',
            scientific: 'Psittacula krameri manillensis',
            category: 'oiseau',
            description: 'Plus grande que la perruche à collier d\'âne, avec un bec rouge et un collier noir.',
            characteristics: { taille: '50-55 cm (avec queue)', poids: '120-180 g', esperanceVie: '20-30 ans' },
            needs: { alimentation: 'Graines, fruits, légumes, noix', espace: 'Grande volière', exercice: 'Espace pour voler' },
            origin: 'Asie du Sud et Sud-Est',
            image: '../img/oiseau-025.png',
            funFact: 'Son cri est plus puissant que celui de la perruche à collier d\'âne.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'A besoin de beaucoup d\'espace'
        },
        // LOT 3 - Oiseaux 026-035
        {
            id: 'oiseau-026',
            name: 'Perruche de tête de prune',
            scientific: 'Psittacula cyanocephala',
            category: 'oiseau',
            description: 'Perruche colorée avec une tête rouge vif ressemblant à une prune.',
            characteristics: { taille: '23-25 cm', poids: '70-90 g', esperanceVie: '15-20 ans' },
            needs: { alimentation: 'Graines, fruits, légumes verts', espace: 'Volière spacieuse', exercice: 'Activité physique quotidienne' },
            origin: 'Nouvelle-Guinée',
            image: '../img/oiseau-026.png',
            funFact: 'Son nom vient de sa tête rouge en forme de prune.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en couple'
        },
        {
            id: 'oiseau-027',
            name: 'Perruche grande alexandre',
            scientific: 'Psittacula eupatria alexandri',
            category: 'oiseau',
            description: 'Perruche à collier de grande taille, intelligente et sociable.',
            characteristics: { taille: '58-62 cm (avec queue)', poids: '180-250 g', esperanceVie: '25-30 ans' },
            needs: { alimentation: 'Graines, fruits, légumes, noix', espace: 'Très grande volière', exercice: 'Sorties quotidiennes' },
            origin: 'Asie du Sud (Inde, Sri Lanka, Bengladesh)',
            image: '../img/oiseau-027.png',
            funFact: 'Capable d\'apprendre à parler avec un vocabulaire étendu.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Nécessite beaucoup de stimulation mentale'
        },
        {
            id: 'oiseau-028',
            name: 'Perruche souris aussi appelée conure veuve',
            scientific: 'Myiopsitta monachus',
            category: 'oiseau',
            description: 'Toute petite perruche, très active et sociable.',
            characteristics: { taille: '13-14 cm', poids: '25-30 g', esperanceVie: '10-15 ans' },
            needs: { alimentation: 'Mélange de graines fines, légumes, fruits', espace: 'Cage spacieuse', exercice: 'Beaucoup de mouvement' },
            origin: 'Amérique du Sud (Colombie, Équateur)',
            image: '../img/oiseau-028.png',
            funFact: 'Son nom vient de sa petite taille et de son apparence de souris.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en groupe pour son épanouissement'
        },
        {
            id: 'oiseau-029',
            name: 'Perruche Catherine ou Toui catherine',
            scientific: 'Bolborhynchus lineola',
            category: 'oiseau',
            description: 'Perruche élégante aux couleurs douces, calme et discrète.',
            characteristics: { taille: '20-22 cm', poids: '40-55 g', esperanceVie: '8-12 ans' },
            needs: { alimentation: 'Graines, légumes verts', espace: 'Volière', exercice: 'Espace pour voler' },
            origin: 'Australie',
            image: '../img/oiseau-029.png',
            funFact: 'Son plumage rappelle celui d\'une poupée de porcelaine.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Préfère les environnements calmes'
        },
        {
            id: 'oiseau-030',
            name: 'Perruche princesse de Galles',
            scientific: 'Polytelis alexandrae',
            category: 'oiseau',
            description: 'Perruche élégante aux couleurs pastel, nommée en l\'honneur de la princesse Alexandra.',
            characteristics: { taille: '40-45 cm (avec queue)', poids: '100-130 g', esperanceVie: '15-20 ans' },
            needs: { alimentation: 'Graines, fruits, légumes, noix', espace: 'Grande volière', exercice: 'Vol régulier' },
            origin: 'Australie (centre et ouest)',
            image: '../img/oiseau-030.png',
            funFact: 'Très calme et peu bruyante pour une perruche de cette taille.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'S\'adapte bien à la vie en captivité'
        },
        {
            id: 'oiseau-031',
            name: 'Perruche céleste ou Toui céleste',
            scientific: 'Forpus coelestis',
            category: 'oiseau',
            description: 'Perruche de petite taille avec un ventre jaune vif et un dos vert.',
            characteristics: { taille: '20-22 cm', poids: '40-50 g', esperanceVie: '8-12 ans' },
            needs: { alimentation: 'Graines, légumes verts', espace: 'Volière', exercice: 'Activité modérée' },
            origin: 'Amérique du Sud (Equateur)',
            image: '../img/oiseau-031.png',
            funFact: 'Espèce rare en captivité, protégée dans certaines régions.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en couple'
        },
        {
            id: 'oiseau-032',
            name: 'Conure de Molina',
            scientific: 'Pyrrhura molinae',
            category: 'oiseau',
            description: 'Perruche verte avec des touches de rouge et bleu, très sociable.',
            characteristics: { taille: '25-28 cm', poids: '70-90 g', esperanceVie: '15-20 ans' },
            needs: { alimentation: 'Graines, fruits, légumes', espace: 'Volière spacieuse', exercice: 'Jeux et interaction' },
            origin: 'Amérique du Sud (Bolivie, Argentine, Brésil)',
            image: '../img/oiseau-032.png',
            funFact: 'Très câline, adore les grattouilles.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Nécessite beaucoup d\'attention'
        },
        {
            id: 'oiseau-033',
            name: 'Perruche calopsitte',
            scientific: 'Nymphicus hollandicus',
            category: 'oiseau',
            description: 'Perruche crêtée, intelligente et affectueuse, avec une huppe distinctive.',
            characteristics: { taille: '30-33 cm (avec queue)', poids: '80-120 g', esperanceVie: '15-20 ans' },
            needs: { alimentation: 'Graines, légumes, fruits', espace: 'Grande cage ou volière', exercice: 'Sorties quotidiennes' },
            origin: 'Australie',
            image: '../img/oiseau-033.png',
            funFact: 'Son nom vient de sa huppe qui rappelle un casque (calopsitte = "à belle huppe").',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Capable d\'apprendre des tours'
        },
        {
            id: 'oiseau-034',
            name: 'Moineau du Japon',
            scientific: 'Lonchura domestica',
            category: 'oiseau',
            description: 'Petit passereau domestique, sociable et facile à entretenir.',
            characteristics: { taille: '11-12 cm', poids: '12-15 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines pour exotiques, légumes verts', espace: 'Cage spacieuse', exercice: 'Espace pour sauter' },
            origin: 'Indonésie,Asie du Sud-Est (domestiqué)',
            image: '../img/oiseau-034.png',
            funFact: 'Très prolifique, se reproduit facilement en captivité.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en couple ou en groupe'
        },
        {
            id: 'oiseau-035',
            name: 'Diamant mandarin',
            scientific: 'Taeniopygia guttata',
            category: 'oiseau',
            description: 'Petit passereau coloré, très populaire en aviculture.',
            characteristics: { taille: '10-11 cm', poids: '8-12 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines fines, millet, légumes', espace: 'Volière spacieuse', exercice: 'Vol libre' },
            origin: 'Australie et Indonésie',
            image: '../img/oiseau-035.png',
            funFact: 'Le mâle a un bec rouge vif et des joues orange.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Se reproduit très facilement'
        },
        // LOT 4 - Oiseaux 036-045
        {
            id: 'oiseau-036',
            name: 'Diamant modeste',
            scientific: 'Neochmia modesta',
            category: 'oiseau',
            description: 'Petit diamant discret avec un plumage principalement gris et brun.',
            characteristics: { taille: '10-11 cm', poids: '8-12 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines fines, millet', espace: 'Volière', exercice: 'Espace pour voler' },
            origin: 'Asie, Australie',
            image: '../img/oiseau-036.png',
            funFact: 'Son chant est très mélodieux pour un si petit oiseau.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en couple'
        },
        {
            id: 'oiseau-037',
            name: 'Diamant à goutelettes',
            scientific: 'Stagonopleura guttata ou Emblema pictum',
            category: 'oiseau',
            description: 'Petit diamant reconnaissable à ses taches blanches en forme de goutelettes.',
            characteristics: { taille: '10-11 cm', poids: '8-12 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines fines, millet, légumes verts', espace: 'Volière', exercice: 'Activité modérée' },
            origin: 'Australie',
            image: '../img/oiseau-037.png',
            funFact: 'Son plumage semble constellé de petites étoiles blanches.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Sociable avec d autres petits passereaux'
        },
        {
            id: 'oiseau-038',
            name: 'Diamant à queue rousse',
            scientific: 'Neochmia ruficauda',
            category: 'oiseau',
            description: 'Diamant coloré avec une queue rousse caractéristique.',
            characteristics: { taille: '11-12 cm', poids: '10-14 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines, millet, légumes', espace: 'Volière spacieuse', exercice: 'Vol régulier' },
            origin: 'Australie (est)',
            image: '../img/oiseau-038.png',
            funFact: 'La queue rousse est très visible en vol.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en petit groupe'
        },
        {
            id: 'oiseau-039',
            name: 'Diamant à longue queue',
            scientific: 'Poephila acuticauda',
            category: 'oiseau',
            description: 'Diamant élancé avec une longue queue pointue, très élégant.',
            characteristics: { taille: '15-18 cm (avec queue)', poids: '12-16 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines fines, millet, insectes', espace: 'Volière longue', exercice: 'Espace pour voler' },
            origin: 'Australie (nord)',
            image: '../img/oiseau-039.png',
            funFact: 'Sa longue queue représente près de la moitié de sa taille totale.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Nécessite une volière adaptée à sa morphologie'
        },
        {
            id: 'oiseau-040',
            name: 'Diamant de Kittlitz',
            scientific: 'Erythrura trichroa',
            category: 'oiseau',
            description: 'Diamant coloré avec un plumage tri-coloré (vert, rouge, bleu).',
            characteristics: { taille: '10-12 cm', poids: '10-14 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines fines, millet', espace: 'Volière', exercice: 'Espace pour voler' },
            origin: 'Australie, Polynésie',
            image: '../img/oiseau-040.png',
            funFact: 'Espèce rare en captivité, très prisée des collectionneurs.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Préfère les environnements humides'
        },
        {
            id: 'oiseau-041',
            name: 'Pape de Nouméa ou Diamant à tête rouge',
            scientific: 'Erythrura psittacea',
            category: 'oiseau',
            description: 'Petit diamant avec un plumage bleu et vert vif.',
            characteristics: { taille: '10-12 cm', poids: '10-14 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines fines, millet, fruits', espace: 'Volière', exercice: 'Activité modérée' },
            origin: 'Nouvelle-Calédonie',
            image: '../img/oiseau-041.png',
            funFact: 'Son nom vient de la couleur de son plumage rappelant une robe de pape.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en couple'
        },
        {
            id: 'oiseau-042',
            name: 'Bec de plomb',
            scientific: 'Lonchura malabarica ou Euodice malabarica',
            category: 'oiseau',
            description: 'Petit passereau avec un bec épais de couleur plomb.',
            characteristics: { taille: '11-12 cm', poids: '12-15 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines, millet, insectes', espace: 'Volière', exercice: 'Espace pour sauter' },
            origin: 'Qatar, Inde, Sri Lanka',
            image: '../img/oiseau-042.png',
            funFact: 'Son bec puissant lui permet de casser des graines dures.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en groupe'
        },
        {
            id: 'oiseau-043',
            name: 'Bec d\'argent',
            scientific: 'Lonchura Cantans ou Euodice cantans',
            category: 'oiseau',
            description: 'Petit passereau au bec argenté et au plumage contrasté.',
            characteristics: { taille: '10-11 cm', poids: '10-12 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines fines, millet', espace: 'Volière', exercice: 'Activité modérée' },
            origin: 'Afrique sud-saharienne',
            image: '../img/oiseau-043.png',
            funFact: 'Son bec métallique brille sous la lumière.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Sociable avec d\'autres passereaux'
        },
        {
            id: 'oiseau-044',
            name: 'Padda',
            scientific: 'Lonchura oryzivora',
            category: 'oiseau',
            description: 'Petit passereau trapu, très populaire comme oiseau de cage.',
            characteristics: { taille: '11-12 cm', poids: '12-16 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines de riz, millet, légumes', espace: 'Cage spacieuse', exercice: 'Espace pour sauter' },
            origin: 'Indonésie (Java, Bali)',
            image: '../img/oiseau-044.png',
            funFact: 'Très prolifique, peut se reproduire toute l\'année.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en couple ou en groupe'
        },
        {
            id: 'oiseau-045',
            name: 'Cou-coupé',
            scientific: 'Amadina fasciata',
            category: 'oiseau',
            description: 'Passereau avec une queue très courte, donnant l\'impression d\'un cou coupé.',
            characteristics: { taille: '11-12 cm', poids: '12-15 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Graines, millet, légumes', espace: 'Volière', exercice: 'Espace pour se déplacer' },
            origin: 'Afrique subsaharienne',
            image: '../img/oiseau-045.png',
            funFact: 'Son nom vient de l\'apparence de son corps sans queue.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Très sociable avec ses congénères'
        },
        {
            id: 'oiseau-046',
            name: 'Cacatoès',
            scientific: 'Cacatua spp.',
            category: 'oiseau',
            description: 'Perroquet blanc ou coloré avec une huppe impressionnante. Très intelligent et sociable.',
            characteristics: { taille: '30-60 cm (selon espèce)', poids: '300-1200 g', esperanceVie: '40-60 ans' },
            needs: { alimentation: 'Mélange de graines, fruits, légumes, noix', espace: 'Très grande cage ou volière', exercice: 'Sorties quotidiennes' },
            origin: 'Australie et îles voisines',
            image: '../img/oiseau-046.png',
            funFact: 'Certains cacatoès peuvent vivre plus de 80 ans en captivité.',
            regulation: 'Certificat de capacité obligatoire pour certaines espèces',
            advice: 'Nécessite beaucoup de stimulation intellectuelle et d\'attention. Très bruyant.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'oiseau-047',
            name: 'Conure',
            scientific: 'Pyrrhura spp. ou Aratinga spp.',
            category: 'oiseau',
            description: 'Petit perroquet coloré et sociable. Très joueur et affectueux.',
            characteristics: { taille: '20-30 cm', poids: '70-150 g', esperanceVie: '20-30 ans' },
            needs: { alimentation: 'Graines, fruits, légumes, noix', espace: 'Grande cage ou volière', exercice: 'Sorties quotidiennes' },
            origin: 'Amérique du Sud',
            image: '../img/oiseau-047.png',
            funFact: 'Certaines espèces de conures peuvent apprendre à parler.',
            regulation: 'Aucune réglementation spécifique pour la plupart des espèces',
            advice: 'Très sociable, doit être gardé en couple ou en groupe.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'oiseau-048',
            name: 'Ara',
            scientific: 'Ara spp.',
            category: 'oiseau',
            description: 'Grand perroquet coloré aux ailes longues. Très intelligent et bruyant.',
            characteristics: { taille: '70-90 cm (avec queue)', poids: '800-1500 g', esperanceVie: '50-80 ans' },
            needs: { alimentation: 'Graines, fruits, légumes, noix', espace: 'Très grande volière', exercice: 'Espace pour voler' },
            origin: 'Amérique du Sud et Central',
            image: '../img/oiseau-048.png',
            funFact: 'Les aras sont monogames et forment des couples pour la vie.',
            regulation: 'Certificat de capacité obligatoire',
            advice: 'Nécessite beaucoup d\'espace et de stimulation. Détruit tout ce qu\'il peut atteindre avec son bec puissant.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'oiseau-049',
            name: 'Toucan tocard',
            scientific: 'Ramphastos toco',
            category: 'oiseau',
            icon: "🦜",
            image: '../img/oiseau-049.png',
            origin: 'Amérique du Sud (Brésil central et méridional, Bolivie, Paraguay, Argentine du Nord - forêts tropicales humides)',
            description: 'Oiseau tropical emblématique, reconnaissable à son bec coloré et surdimensionné qui représente jusqu\'à un tiers de sa taille totale. Ce bec, bien que très grand, est léger grâce à sa structure en kératine creuse. Sociable et bruyant.',
            characteristics: {
                taille: '55-65 cm (dont 18-20 cm pour le bec)',
                poids: '500-800 g',
                esperanceVie: '15-20 ans (record : 26 ans en captivité)',
                envergure: '80-90 cm',
                maturation: '2-3 ans'
            },
            needs: {
                alimentation: 'Fruits 70% (banane, papaye, mangue, melon, raisin), protéines 20% (insectes : grillons, vers, petits vertébrés : souris nouveau-nées), graines 5%, compléments en calcium (os de seiche)',
                espace: 'Volière tropicale 3x2x2m minimum pour un couple, 4x2x2m pour un groupe',
                temperature: '24-28°C (ne supporte pas < 18°C)',
                humidite: '60-80%',
                exercice: 'Branches épaisses pour se percher, espace de vol, bain quotidien',
                social: 'Groupe de 4-6 individus minimum'
            },
            health: {
                commonDiseases: ['Carence en calcium (ostéoporose du bec)', 'Problèmes hépatiques (excès de fruits)', 'Infections respiratoires', 'Aspergillose', 'Blessures du bec'],
                vaccinations: 'Aucun vaccin disponible',
                vermifuge: '2 fois par an',
                specific: 'Bec très sensible aux carences et aux blessures. Risque d\'obésité avec une alimentation trop riche. Sensible aux courants d\'air.'
            },
            behavior: {
                temperament: 'Sociable, joueur, bruyant, peu craintif',
                activity: 'Diurne, très actif le matin et en fin d\'après-midi',
                social: 'Groupe de 4-6 individus minimum (hierarchie complexe)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherBirds: '⭐⭐⭐ (avec précaution, éviter les espèces agressives)',
                    children: '⭐⭐⭐',
                    noise: '⭐ (très bruyant, cris puissants)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Certificat de capacité obligatoire (CDC) en France. Espèce protégée par la Convention de Washington (CITES Annexe III). Déclaration en mairie. Interdiction de détention pour la revente sans autorisation.',
            funFact: 'Son bec coloré (noir, orange, rouge selon les individus) sert à impressionner les prédateurs et à attraper les fruits dans les arbres. Il ne peut pas le saisir comme un perroquet, mais l\'utilise comme une cuillère. Les toucans dorment dans des cavités d\'arbres, bec tourné vers l\'arrière et recouvert par leur queue. Ils peuvent lancer des fruits à plusieurs mètres de distance.',
            advice: 'Budget initial : 2000-4000€ (volière climatisée, équipements). Budget mensuel : 150-300€ (nourriture fraîche coûteuse, électricité pour le chauffage). Nécessite un vétérinaire aviaire spécialisé. Prévoir un système de brumisation automatique pour maintenir l\'humidité. Éviter les fruits acides (agrumes) et la laitue.'
        },
        {
            id: 'oiseau-050',
            name: 'Mainate religieux',
            scientific: 'Gracula religiosa',
            category: 'oiseau',
            icon: "🎤",
            image: '../img/oiseau-050.png',
            origin: 'Asie du Sud (Inde, Sri Lanka, Bangladesh, Népal, Myanmar, Thaïlande, Malaisie, Indonésie - forêts tropicales et zones urbaines)',
            description: 'Oiseau noir brillant au bec jaune et aux yeux cerclés de rouge, connu pour son talent exceptionnel d\'imitation de la voix humaine et des sons environnementaux. Considéré comme l\'un des meilleurs imitateurs au monde, surpassant souvent les perroquets.',
            characteristics: {
                taille: '25-30 cm (queue : 12-15 cm)',
                poids: '200-300 g',
                esperanceVie: '10-15 ans (record : 25 ans)',
                envergure: '40-45 cm',
                maturation: '2-3 ans'
            },
            needs: {
                alimentation: 'Fruits 50% (figues, bananes, mangues, raisins, pommes), insectes 20% (grillons, criquets, vers), mélange de graines 15%, légumes 10%, compléments en calcium',
                espace: 'Volière 2x1x1.5m minimum pour un couple, 3x1.5x2m pour un groupe',
                temperature: '20-25°C (supporte 15-30°C)',
                humidite: '50-70%',
                exercice: 'Branches, jouets sonores, interaction sociale quotidienne, bain 2-3x/semaine',
                social: 'Groupe de 2-4 individus'
            },
            health: {
                commonDiseases: ['Avitaminose A (carence en fruits colorés)', 'Infections respiratoires', 'Problèmes de plumage (stress)', 'Obésité', 'Carence en calcium'],
                vaccinations: 'Aucun vaccin disponible',
                vermifuge: '2 fois par an',
                specific: 'Sensible aux carences en vitamine A. Bec robuste capable d\'ouvrir des noix dures. Risque de dépression si laissé seul trop longtemps.'
            },
            behavior: {
                temperament: 'Intelligent, sociable, affectueux, très vocal',
                activity: 'Diurne, très actif',
                social: 'Groupe de 2-4 individus (monogame)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherBirds: '⭐⭐⭐⭐ (s\'entend bien avec la plupart des espèces)',
                    children: '⭐⭐⭐⭐⭐ (excellente avec les enfants)',
                    noise: '⭐⭐⭐ (parle et imite beaucoup)'
                },
                speech: 'Excellent imitateur : peut reproduire des mots, des phrases, des rires, des sonneries de téléphone, des bruits de porte. Vocabulaire : 50-100 mots possibles.'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Aucune réglementation spécifique en France pour la détention. CITES Annexe III pour certaines sous-espèces. Déclaration conseillée.',
            funFact: 'Capable d\'imiter la voix humaine avec une précision surprenante, au point de pouvoir tenir une conversation basique. Certains spécimens peuvent chanter des mélodies. Au Sri Lanka, ils sont dressés pour parler et sont considérés comme porte-bonheur. Ils peuvent reconnaître leur propriétaire et réagir à leur nom.',
            advice: 'Budget initial : 500-1500€ (volière, équipements). Budget mensuel : 80-150€ (nourriture variée). Nécessite beaucoup d\'interaction sociale (minimum 2h/jour). Peut vivre en appartement sans volière si sorties quotidiennes. Apprentissage facile : répéter les mots clairement et régulièrement.'
        },
        {
            id: 'oiseau-051',
            name: 'Amazone à front jaune',
            scientific: 'Amazona ochrocephala',
            category: 'oiseau',
            icon: "🦜",
            image: '../img/oiseau-051.png',
            origin: 'Amérique du Sud (Brésil, Colombie, Venezuela, Guyana, Suriname, Bolivie), Amérique Centrale (Mexique, Belize, Guatemala) - forêts tropicales et zones boisées',
            description: 'Perroquet vert au front jaune caractéristique, très intelligent, bon parleur et excellent imitateur. Connu pour sa personnalité jouieuse et son attachement fort à son propriétaire. L\'une des espèces d\'Amazone les plus populaires.',
            characteristics: {
                taille: '33-38 cm (queue : 12-15 cm)',
                poids: '400-550 g',
                esperanceVie: '40-60 ans (record : 80 ans en captivité)',
                envergure: '50-55 cm',
                maturation: '4-5 ans'
            },
            needs: {
                alimentation: 'Graines 40% (mélange pour Amazone), fruits 25% (pomme, poire, banane, raisin), légumes 20% (carotte, poivron, brocoli), noix 10% (amande, noix, noisette), compléments en calcium',
                espace: 'Volière 2x1x1.5m minimum pour un couple, cage 1x0.8x1m minimum pour un individu',
                temperature: '18-25°C (supporte 15-30°C)',
                humidite: '50-70%',
                exercice: 'Jouets solides (bois dur, corde), balance, miroir, stimulation mentale quotidienne, bain 2-3x/semaine',
                social: 'Couple ou groupe (éviter la solitude)'
            },
            health: {
                commonDiseases: ['Carence en vitamine A', 'Problèmes respiratoires (psittacose)', 'Infections bactériennes', 'Obésité', 'Problèmes de plumage (picking)', 'Calcification des artères'],
                vaccinations: 'Aucun vaccin disponible',
                vermifuge: '2 fois par an',
                specific: 'Sensible à la psittacose (maladie contagieuse). Bec puissant capable de casser des noix très dures. Risque de comportements autodestructeurs si laissé seul sans stimulation.'
            },
            behavior: {
                temperament: 'Joueur, intelligent, affectueux, parfois têtu',
                activity: 'Diurne, très actif',
                social: 'Couple ou petit groupe (monogame)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐',
                    otherBirds: '⭐⭐⭐⭐ (s\'entend avec la plupart des perroquets)',
                    children: '⭐⭐⭐⭐ (bon avec les enfants s\'il est bien socialisé)',
                    noise: '⭐⭐⭐⭐ (cris puissants et fréquents)'
                },
                speech: 'Excellent parleur : peut apprendre 50-100 mots, des phrases courtes. Voix claire et distincte. Certains spécimens chantent.'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Certificat de capacité obligatoire (CDC) en France pour la détention. Espèce protégée par la Convention de Washington (CITES Annexe II). Déclaration en mairie. Interdiction de détention sans autorisation pour certaines sous-espèces.',
            funFact: 'Capable de danser au rythme de la musique et de faire des tours. Certains Amazones peuvent résoudre des énigmes simples. Ils ont une mémoire exceptionnelle et peuvent se souvenir de leur propriétaire après plusieurs années de séparation. En liberté, ils vivent en couples monogames toute leur vie.',
            advice: 'Budget initial : 800-2000€ (cage/cage solide, équipements). Budget mensuel : 60-120€ (nourriture, électricité, jouets). Nécessite beaucoup d\'attention et de stimulation mentale (minimum 3-4h/jour d\'interaction). Peut vivre 50 ans ou plus : engagement à très long terme. Éviter les aliments gras (avocat, chocolat) et les graines de tournesol en excès.'
        },
        {
            id: 'oiseau-052',
            name: 'Lori arlequin',
            scientific: 'Trichoglossus haematodus',
            category: 'oiseau',
            icon: "🌈",
            image: '../img/oiseau-052.png',
            origin: 'Asie du Sud-Est (Indonésie, Moluques, Timor, Nouvelle-Guinée) et Australie - forêts tropicales et zones boisées',
            description: 'Perroquet coloré au plumage arc-en-ciel éclatant (rouge, vert, bleu, jaune, orange). Langue spécialisée en forme de pinceau adaptée pour se nourrir de nectar. Très actif et social, nécessairement maintenu en groupe.',
            characteristics: {
                taille: '25-30 cm (queue : 10-12 cm)',
                poids: '100-150 g',
                esperanceVie: '15-20 ans (record : 30 ans)',
                envergure: '40-45 cm',
                maturation: '2-3 ans'
            },
            needs: {
                alimentation: 'Nectar de loris 60% (mélange commercial ou fait maison : miel, pollen, levure, vitamines), fruits 25% (pomme, poire, banane, fruits rouges), légumes 10%, graines germées 5%, compléments en calcium',
                espace: 'Volière 2x1x1.5m minimum pour un couple, 3x1.5x2m pour un groupe',
                temperature: '20-25°C (ne supporte pas < 15°C)',
                humidite: '50-70%',
                exercice: 'Branches nombreuses, jouets colorés, bain quotidien, stimulation sociale constante',
                social: 'Groupe de 4-6 individus minimum (très sociables, ne supportent pas la solitude)'
            },
            health: {
                commonDiseases: ['Carence en protéines (régime nectar mal équilibré)', 'Hémochromatose (excès de fer)', 'Infections respiratoires', 'Problèmes de plumage', 'Carence en calcium'],
                vaccinations: 'Aucun vaccin disponible',
                vermifuge: '2 fois par an',
                specific: 'Régime alimentaire très spécifique : ne peut pas survivre avec une alimentation classique pour perroquets. Sensible à l\'excès de fer (hémochromatose). Necessite des examens sanguins réguliers.'
            },
            behavior: {
                temperament: 'Joueur, très social, bruyant, affectueux',
                activity: 'Diurne, hyperactif',
                social: 'Groupe de 4-6 individus minimum',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherBirds: '⭐⭐⭐ (avec précaution, éviter les espèces agressives)',
                    children: '⭐⭐⭐⭐',
                    noise: '⭐⭐⭐⭐ (cris aigus et fréquents)'
                },
                speech: 'Bon parleur : peut apprendre 20-30 mots, imite bien les sons. Voix moins claire que les Amazones ou les Gris du Gabon.'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Certificat de capacité obligatoire (CDC) en France pour la détention. Espèce protégée par la Convention de Washington (CITES Annexe II). Déclaration en mairie.',
            funFact: 'Leur langue unique en forme de pinceau leur permet de récolter le nectar et le pollen des fleurs. Ils jouent un rôle important dans la pollinisation des plantes tropicales. En captivité, ils peuvent apprendre à boire le nectar directement dans une pipette. Certains spécimens peuvent vivre jusqu\'à 30 ans.',
            advice: 'Budget initial : 1500-3000€ (volière, équipements). Budget mensuel : 100-200€ (nectar spécial, fruits frais). Nécessite un vétérinaire aviaire spécialisé dans les loris. Prévoir un système de brumisation pour maintenir l\'humidité. Ne jamais donner d\'aliments secs (graines, croquettes) comme alimentation principale.'
        }
    ],
    
    NAC: [
        {
            id: 'NAC-001',
            name: 'Lapin Nain',
            scientific: 'Oryctolagus cuniculus',
            category: 'NAC',
            description: 'Petit mammifère herbivore, doux et sociable.',
            characteristics: { taille: '20-40 cm', poids: '800 g - 2 kg', esperanceVie: '8-12 ans' },
            needs: { alimentation: 'Foin à volonté, granulés, légumes frais', espace: 'Grand enclos', exercice: 'Sorties quotidiennes' },
            origin: 'Europe (domestique)',
            image: '../img/NAC-001.png',
            funFact: 'Peut apprendre à répondre à son nom.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Vaccination contre la myxomatose recommandée'
        },
        {
            id: 'NAC-002',
            name: 'Hamster Doré',
            scientific: 'Mesocricetus auratus',
            category: 'NAC',
            description: 'Petit rongeur nocturne, facile à entretenir.',
            characteristics: { taille: '12-17 cm', poids: '85-150 g', esperanceVie: '2-3 ans' },
            needs: { alimentation: 'Mélange de graines, légumes', espace: 'Cage spacieuse', exercice: 'Roue de course' },
            origin: 'Syrie (domestiqué en Europe)',
            image: '../img/NAC-002.png',
            funFact: 'A des abajoues pour transporter de la nourriture.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Ne pas réveiller pendant la journée'
        },
        {
            id: 'NAC-003',
            name: 'Cochon d\'Inde',
            scientific: 'Cavia porcellus',
            category: 'NAC',
            description: 'Petit mammifère sociable et vocal.',
            characteristics: { taille: '20-30 cm', poids: '700 g - 1,2 kg', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Foin, granulés, légumes riches en vitamine C', espace: 'Grand enclos', exercice: 'Sorties quotidiennes' },
            origin: 'Amérique du Sud (Andes)',
            image: '../img/NAC-003.png',
            funFact: 'Communique par une variété de sons.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Doit être gardé en groupe (minimum 2)'
        },
        {
            id: 'NAC-004',
            name: 'Chinchilla',
            scientific: 'Chinchilla lanigera',
            category: 'NAC',
            description: 'Petit rongeur au pelage dense et soyeux.',
            characteristics: { taille: '22-38 cm', poids: '400-600 g', esperanceVie: '10-20 ans' },
            needs: { alimentation: 'Foin de graminées, granulés', espace: 'Grande cage', exercice: 'Jouets, cachettes' },
            origin: 'Amérique du Sud (Chili, Pérou)',
            image: '../img/NAC-004.png',
            funFact: 'Possède l\'un des pelages les plus denses au monde.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Température idéale : 18-22°C'
        },
        {
            id: 'NAC-005',
            name: 'Furet',
            scientific: 'Mustela putorius furo',
            category: 'NAC',
            description: 'Petit carnivore joueur et affectueux.',
            characteristics: { taille: '30-50 cm', poids: '500 g - 2 kg', esperanceVie: '6-10 ans' },
            needs: { alimentation: 'Viande crue ou proies entières', espace: 'Grande cage multi-étages', exercice: 'Sorties quotidiennes' },
            origin: 'Europe (domestiqué à partir du putois d\'Afrique du Nord)',
            image: '../img/NAC-005.png',
            funFact: 'Dort 14 à 18 heures par jour.',
            regulation: 'Identification et vaccinations obligatoires',
            advice: 'Nécessite beaucoup d\'attention'
        },
        {
            id: 'NAC-006',
            name: 'Souris',
            scientific: 'Mus musculus domesticus',
            category: 'NAC',
            description: 'Petit rongeur intelligent et sociable, idéal pour débuter.',
            characteristics: { taille: '5-10 cm', poids: '20-40 g', esperanceVie: '2-3 ans' },
            needs: { alimentation: 'Graines, légumes, protéines', espace: 'Cage spacieuse avec cachettes', exercice: 'Roue et jouets' },
            origin: 'Monde entier (domestiquée)',
            image: '../img/NAC-006.png',
            funFact: 'Très intelligente, peut apprendre des tours.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'À garder en groupe de même sexe'
        },
        {
            id: 'NAC-007',
            name: 'Rat',
            scientific: 'Rattus norvegicus domesticus',
            category: 'NAC',
            description: 'Rongeur très intelligent et affectueux, excellent compagnon.',
            characteristics: { taille: '20-28 cm', poids: '250-500 g', esperanceVie: '2-3 ans' },
            needs: { alimentation: 'Granulés, légumes, fruits', espace: 'Grande cage multi-niveaux', exercice: 'Sorties quotidiennes' },
            origin: 'Europe (domestiqué)',
            image: '../img/NAC-007.png',
            funFact: 'Peut être apprivoisé et reconnaître son propriétaire.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Besoin de beaucoup de stimulation intellectuelle'
        },
        {
            id: 'NAC-008',
            name: 'Gerbille',
            scientific: 'Meriones unguiculatus',
            category: 'NAC',
            description: 'Petit rongeur actif et sociable, peu odorant.',
            characteristics: { taille: '10-15 cm', poids: '50-100 g', esperanceVie: '3-4 ans' },
            needs: { alimentation: 'Mélange de graines, légumes', espace: 'Grand bac avec substrat épais', exercice: 'Roue et tunnels' },
            origin: 'Afrique et Asie (Mongolie, Chine)',
            image: '../img/NAC-008.png',
            funFact: 'Creuse des galeries dans le sable.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Doit être gardée en groupe'
        },
        {
            id: 'NAC-009',
            name: 'Octodon (Dègue du Chili)',
            scientific: 'Octodon degus',
            category: 'NAC',
            description: 'Petit rongeur social et très intelligent, proche parent du chinchilla. Actif et joueur.',
            characteristics: { taille: '25-30 cm (avec queue)', poids: '175-300 g', esperanceVie: '5-8 ans' },
            needs: { alimentation: 'Foin, granulés, légumes frais, fruits', espace: 'Grande cage multi-étages', exercice: 'Beaucoup de stimulation et jeux' },
            origin: 'Chili',
            image: '../img/NAC-009.png',
            funFact: 'Son nom signifie "dents en forme de 8" en grec, en référence à ses molaires.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Doit être gardé en groupe (minimum 2). Nécessite une roue solide et des jouets à ronger.',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'NAC-010',
            name: 'Campbell (Dègue de Campbell)',
            scientific: 'Phodopus campbelli',
            category: 'NAC',
            description: 'Petit rongeur sociable et actif, très populaire comme animal de compagnie.',
            characteristics: { taille: '10-15 cm', poids: '20-40 g', esperanceVie: '2-3 ans' },
            needs: { alimentation: 'Mélange de graines, légumes, protéines', espace: 'Cage spacieuse avec substrat épais', exercice: 'Roue et jouets' },
            origin: 'Mongolie, Chine, Russie',
            image: '../img/NAC-010.png',
            funFact: 'Plus petit que le hamster syrien, mais plus sociable.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Doit être gardé en groupe de même sexe. Températures modérées (18-22°C).',
            blocs: ["BC01", "BC02", "BC06"]
        },
        {
            id: 'NAC-011',
            name: 'Dègue du Chili',
            scientific: 'Octodon degus',
            category: 'NAC',
            icon: "🐿️",
            image: '../img/NAC-011.png',
            origin: 'Chili (zones semi-arides du centre du pays)',
            description: 'Petit rongeur diurne sociable, ressemblant à un écureuil miniature avec une queue en panache. Très actif, intelligent et joueur. Considéré comme l\'un des NAC les plus sociables et adaptables.',
            characteristics: {
                taille: '15-20 cm (dont 10-12 cm pour la queue en panache)',
                poids: '170-300 g (mâle légèrement plus lourd)',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '1 an',
                taillePortée: '4-6 petits (2-3 portées/an)',
                dimorphisme: 'Mâle : testicules visibles chez l\'adulte'
            },
            needs: {
                alimentation: 'Foin 70% (foin de graminées de qualité), granulés pour dègues/chinchillas 20%, légumes frais 5% (courgette, poivron, carotte), fruits occasionnels 5% (pomme, poire), os de seiche pour le calcium',
                espace: 'Cage multi-étages 100x60x100 cm minimum pour 2 individus, 120x80x120 cm pour 4',
                temperature: '18-22°C (ne supporte pas > 25°C ou < 15°C)',
                humidite: '40-60%',
                exercice: 'Roues solides (pas de grillage), tubes, cachettes, branches, jouets en bois non traité, bac à sable pour le bain',
                social: 'Groupe de 2-4 individus minimum (hierarchie sociale complexe)'
            },
            health: {
                commonDiseases: ['Diabète sucré (fréquent chez cette espèce)', 'Problèmes dentaires (dents trop longues)', 'Infections respiratoires', 'Troubles digestifs (ballonnements)', 'Cancers'],
                prevention: 'Alimentation pauvre en sucres, foin à volonté, contrôle dentaire régulier',
                vermifuge: '2 fois par an',
                specific: 'Prédisposition génétique au diabète (éviter les fruits sucrés). Dents à croissance continue : usure nécessaire par le foin et les jouets en bois.'
            },
            behavior: {
                temperament: 'Sociable, joueur, curieux, très actif le jour',
                activity: 'Diurne, crépusculaire',
                social: 'Groupe de 2-4 individus minimum (ne supporte pas la solitude)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherRodents: '⭐⭐ (avec précaution, éviter les hamsters)',
                    children: '⭐⭐⭐⭐⭐ (excellent NAC pour les enfants)',
                    noise: '⭐⭐⭐ (communication par cri aigus)'
                },
                intelligence: 'Très intelligent : peut apprendre des tours, répondre à son nom, utiliser une litière'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Aucune réglementation spécifique en France. Déclaration conseillée. Interdiction de relâcher dans la nature (espèce exotique envahissante).',
            funFact: 'Le dègue du Chili peut sauter jusqu\'à 1 mètre de hauteur. Il communique par une variété de sons (cri, grognements, gazouillis). Il peut apprendre à ouvrir les portières de cage. En liberté au Chili, il vit en colonies dans des terriers qu\'il creuse lui-même.',
            advice: 'Budget initial : 300-600€ (cage, équipements). Budget mensuel : 30-60€ (nourriture, litière, électricité). Durée de vie longue : engagement à moyen terme. Nécessite une cage très sécurisée (capacité à ouvrir les loquets). Nettoyage complet 1x/semaine.'
        },
        {
            id: 'NAC-012',
            name: 'Hermine',
            scientific: 'Mustela erminea',
            category: 'NAC',
            icon: "🦊",
            image: '../img/NAC-012.png',
            origin: 'Holarctique (Europe, Asie, Amérique du Nord - zones tempérées et froides)',
            description: 'Petit mammifère carnivore élancé, connu pour son pelage qui devient blanc en hiver (sauf le bout de la queue qui reste noir). Très actif, intelligent et territorial. Rareté en captivité en raison de sa réglementation stricte.',
            characteristics: {
                taille: '20-30 cm (corps), 5-12 cm (queue)',
                poids: 'Mâle : 200-500 g, Femelle : 100-250 g',
                esperanceVie: '8-10 ans (jusqu\'à 14 ans en captivité)',
                maturation: '1 an',
                taillePortée: '3-8 petits (1 portée/an)',
                dimorphisme: 'Mâle : plus grand et plus lourd, couleur du pelage plus contrastée'
            },
            needs: {
                alimentation: 'Protéines animales 100% : petits rongeurs (souris, campagnols) 70%, volaille (poussin, caille) 20%, œufs de caille cuits 10%. Compléments en calcium et vitamines. Nourriture à température ambiante.',
                espace: 'Enclos intérieur/extérieur 2x1x1m minimum pour 1 individu, 3x2x1.5m pour un couple',
                temperature: '15-20°C (supporte 0-25°C), besoins différents selon la saison',
                humidite: '50-70%',
                exercice: 'Cachettes nombreuses, tunnels, branches, zone de fouille, grands espaces pour courir et chasser',
                social: 'Solitaires (très territoriales)'
            },
            health: {
                commonDiseases: ['Maladie du gras (steatite, due à un régime trop gras)', 'Infections parasitaires', 'Fractures (os fragiles)', 'Problèmes dentaires', 'Stress chronique'],
                prevention: 'Alimentation équilibrée, proies variées, vermifuges réguliers',
                vermifuge: '4 fois par an',
                specific: 'Métabolisme très rapide : doit manger tous les jours. Sensible au stress de la captivité. Os fragiles : éviter les chutes de hauteur.'
            },
            behavior: {
                temperament: 'Actif, intelligent, territorial, peu sociable avec l\'homme',
                activity: 'Crépusculaire/nocturne, très actif',
                social: 'Solitaires (territorialité forte, même entre sexes opposés)',
                compatibility: {
                    sameSpecies: '❌ (territorialité extrême)',
                    otherAnimals: '❌ (prédateur naturel)',
                    children: '⭐ (peu adapté aux enfants)',
                    noise: '⭐⭐ (communication par cris aigus)'
                },
                intelligence: 'Très intelligent : excellent chasseur, capable d\'apprendre des comportements complexes'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Certificat de capacité obligatoire (CDC) en France. Autorisation préfectorale nécessaire. Déclaration en mairie. CITES Annexe III. Interdiction de détention sans autorisation dans de nombreux pays.',
            funFact: 'L\'hermine change de couleur deux fois par an : brun en été et blanc en hiver (sauf le bout de la queue qui reste noir). Cette adaptation lui permet de se camoufler dans la neige. C\'est un chasseur redoutable qui peut tuer des proies deux fois plus grosses qu\'elle. En liberté, elle parcourt plusieurs kilomètres par jour.',
            advice: 'Budget initial : 1000-2000€ (enclos sécurisé, équipements). Budget mensuel : 100-200€ (nourriture coûteuse : proies vivantes). Animal difficile à maintenir : déconseillé aux débutants. Nécessite une grande expérience en maintient de carnivores. Prévoir un vétérinaire exotique spécialisé.'
        },
        {
            id: 'NAC-013',
            name: 'Escargot de Bourgogne',
            scientific: 'Helix pomatia',
            category: 'NAC',
            icon: "🐌",
            image: '../img/NAC-013.png',
            origin: 'Europe (France, Allemagne, Suisse, Autriche, Europe centrale - forêts, haies, prairies humides)',
            description: 'Escargot terrestre comestible, l\'un des plus grands escargots d\'Europe. Très apprécié en gastronomie, il peut aussi être élevé comme animal de compagnie ou pour la production de caviar d\'escargot. Herbivore et facile à maintenir.',
            characteristics: {
                taille: '3-5 cm (coquille), jusqu\'à 6 cm pour les gros spécimens',
                poids: '20-50 g (adulte)',
                esperanceVie: '5-10 ans (jusqu\'à 15 ans en captivité optimale)',
                maturation: '2-3 ans',
                taillePonte: '30-80 œufs (1-2 pontes/an)',
                tailleCoquille: 'Diamètre : 3-5 cm, hauteur : 2.5-4 cm'
            },
            needs: {
                alimentation: 'Légumes 70% (salade, chou, courgette, épinard, carotte râpée), fruits 10% (pomme, poire, melon), plantes sauvages 10% (pissenlit, plantain, ortie), farine d\'os ou os de seiche 5%, compléments en calcium',
                espace: 'Bac plastique ou terrarium 60x40x30 cm minimum pour 4-6 individus, 100x50x40 cm pour 10-15',
                temperature: '15-20°C (idéal : 18°C), hibernation à 5-10°C pendant 3-4 mois en hiver',
                humidite: '70-90% (substrat toujours humide)',
                exercice: 'Espace pour se déplacer, cachettes (coquilles vides, demi-noix de coco)',
                social: 'Groupe de 4-6 individus minimum'
            },
            health: {
                commonDiseases: ['Carence en calcium (coquille fragile)', 'Infections bactériennes', 'Parasites intestinaux', 'Problèmes respiratoires (substrat trop sec)', 'Intoxication (pesticides, métaux lourds)'],
                prevention: 'Calcium en permanence, substrat propre et humide, légumes bio',
                vermifuge: 'Non nécessaire en captivité contrôlée',
                specific: 'Coquille très sensible aux carences et aux blessures. Peut entrée en estivation (léthargie) en cas de sécheresse ou de chaleur excessive.'
            },
            behavior: {
                temperament: 'Calme, lent, peu actif',
                activity: 'Nocturne et crépusculaire (plus actif par temps humide)',
                social: 'Groupe (peu territorial)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherSnails: '⭐⭐⭐⭐',
                    children: '⭐⭐⭐⭐⭐ (excellent pour les enfants)',
                    noise: '⭐ (silencieux)'
                },
                intelligence: 'Peu intelligent mais peut apprendre à reconnaître son propriétaire'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Aucune réglementation spécifique en France pour la détention. Réglementation possible pour la vente (espèce protégée dans certaines régions). Déclaration conseillée pour les élevages.',
            funFact: 'L\'escargot de Bourgogne se déplace à une vitesse de 0,05 km/h. Il peut soulever jusqu\'à 50 fois son poids. Il est hermaphrodite : chaque individu possède les deux sexes, mais la fécondation est croisée. Il peut s\'auto-féconder en cas d\'isolement. Sa bave a des propriétés cicatrisantes et est utilisée en cosmétique.',
            advice: 'Budget initial : 50-200€ (bac, équipements). Budget mensuel : 10-30€ (nourriture, électricité). Entretien très simple : idéal pour les débutants. Nettoyage du bac 1x/semaine. Éviter les aliments acides (agrumes, tomate) et la laitue (peu nutritive). Prévoir une ventilation légère pour éviter la condensation.'
        },
        {
            id: 'NAC-014',
            name: 'Achatine (Escargot géant africain)',
            scientific: 'Achatina fulica',
            category: 'NAC',
            icon: "🐌",
            image: '../img/NAC-014.png',
            origin: 'Afrique de l\'Est (Kenya, Tanzanie, Éthiopie, Somalie) - introduit dans de nombreuses régions tropicales',
            description: 'Grand escargot terrestre tropical, l\'un des plus grands escargots du monde. Très populaire comme animal de compagnie pour sa taille impressionnante et son comportement actif. Herbivore et omnivore opportuniste. Espèce invasive dans de nombreux pays.',
            characteristics: {
                taille: '10-20 cm (coquille, jusqu\'à 27 cm pour les records)',
                poids: '200-500 g (adulte)',
                esperanceVie: '3-5 ans (jusqu\'à 10 ans en captivité)',
                maturation: '5-12 mois',
                taillePonte: '100-400 œufs (4-6 pontes/an)',
                tailleCoquille: 'Diamètre : 8-15 cm, hauteur : 10-20 cm'
            },
            needs: {
                alimentation: 'Légumes 50% (courgette, poivron, carotte, épinard, chou), fruits 25% (banane, pomme, poire, mangue, pastèque), protéines 15% (viande cuite, œufs cuits, granulés pour chats/chiens de qualité), farine d\'os ou os de seiche 10%, compléments en calcium',
                espace: 'Terrarium 60x40x40 cm minimum pour 1 individu, 100x50x50 cm pour 2-3',
                temperature: '22-28°C (idéal : 24-26°C), ne supporte pas < 15°C',
                humidite: '80-95% (substrat toujours très humide)',
                exercice: 'Espace pour explorer, cachettes, branches, bac à eau peu profonde',
                social: 'Solitaires ou en groupe (peu territorial)'
            },
            health: {
                commonDiseases: ['Carence en calcium (coquille molle ou déformée)', 'Infections bactériennes', 'Parasites intestinaux', 'Problèmes respiratoires (substrat trop sec)', 'Intoxication (métaux lourds, pesticides)'],
                prevention: 'Calcium en permanence, substrat propre et très humide, température stable, légumes bio',
                vermifuge: '1 fois par an',
                specific: 'Croissance très rapide les 2 premières années. Coquille très sensible : peut se casser facilement. Capacité à régénérer une coquille endommagée si l\'alimentation est riche en calcium.'
            },
            behavior: {
                temperament: 'Actif, curieux, peu craintif',
                activity: 'Nocturne et crépusculaire',
                social: 'Solitaires ou en petit groupe',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐',
                    otherSnails: '⭐⭐⭐⭐',
                    children: '⭐⭐⭐⭐⭐',
                    noise: '⭐ (silencieux)'
                },
                intelligence: 'Plus intelligent que les escargots européens : peut apprendre à reconnaître son propriétaire'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Réglementation stricte dans certains pays (Espagne, États-Unis) en raison de son statut d\'espèce invasive. En France : déclaration conseillée. Interdiction de relâcher dans la nature. CITES non concerné.',
            funFact: 'L\'Achatine fulica peut pondre jusqu\'à 400 œufs par an. Elle est capable de se reproduire seule (parthénogenèse) dans de rares cas. Elle peut estiver pendant plusieurs mois en cas de sécheresse. Sa bave contient des enzymes qui peuvent irriter la peau. Certaines cultures la considèrent comme un fléau pour les plantations.',
            advice: 'Budget initial : 100-300€ (terrarium, équipements). Budget mensuel : 20-50€ (nourriture variée). Entretien modéré. Nettoyage du terrarium 1x/semaine. Éviter les aliments salés, épicés ou acides. Prévoir un système de ventilation pour éviter les moisissures.'
        }
    ],
    
    poisson: [
        {
            id: 'poisson-001',
            name: 'Poisson Rouge',
            scientific: 'Carassius auratus',
            category: 'poisson',
            description: 'Poisson d\'aquarium résistant et coloré.',
            characteristics: { taille: '25-35 cm', temperature: '18-24°C', esperanceVie: '10-25 ans' },
            needs: { espace: 'Minimum 200L aquarium', alimentation: 'Granulés, flocons, légumes' },
            origin: 'Asie (Chine, domestiqué)',
            image: '../img/poisson-001.png',
            funFact: 'Peut reconnaître son propriétaire.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Éviter les petits bocaux'
        },
        {
            id: 'poisson-002',
            name: 'Guppy',
            scientific: 'Poecilia reticulata',
            category: 'poisson',
            description: 'Petit poisson coloré et prolifique.',
            characteristics: { taille: '4-6 cm', temperature: '22-28°C', esperanceVie: '2-3 ans' },
            needs: { espace: 'Minimum 50L aquarium', alimentation: 'Flocons, micro-granulés' },
            origin: 'Amérique du Sud (Brésil, Guyana, Venezuela)',
            image: '../img/poisson-002.png',
            funFact: 'Les femelles donnent naissance à des alevins déjà formés.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Attention à la reproduction non contrôlée'
        },
        {
            id: 'poisson-003',
            name: 'Discus',
            scientific: 'Symphysodon spp.',
            category: 'poisson',
            description: 'Poisson plat coloré et majestueux.',
            characteristics: { taille: '12-15 cm', temperature: '26-30°C', esperanceVie: '10-15 ans' },
            needs: { espace: 'Minimum 400L aquarium', alimentation: 'Nourriture spécialisée' },
            origin: 'Amazonie (Brésil, Colombie, Pérou)',
            image: '../img/poisson-003.png',
            funFact: 'Surnommé "le roi de l\'aquarium".',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Nécessite une eau très propre'
        },
        {
            id: 'poisson-004',
            name: 'Scalaire',
            scientific: 'Pterophyllum scalare',
            category: 'poisson',
            description: 'Poisson élégant en forme de triangle.',
            characteristics: { taille: '12-15 cm', temperature: '24-28°C', esperanceVie: '8-10 ans' },
            needs: { espace: 'Minimum 200L aquarium, hauteur 50 cm', alimentation: 'Flocons, granulés' },
            origin: 'Amazonie (Brésil, Colombie, Pérou)',
            image: '../img/poisson-004.png',
            funFact: 'Pond ses œufs sur des feuilles larges.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Éviter les poissons trop petits'
        },
        {
            id: 'poisson-005',
            name: 'Poisson-Clown',
            scientific: 'Amphiprion spp.',
            category: 'poisson',
            description: 'Poisson marin coloré, symbiose avec les anémones.',
            characteristics: { taille: '8-11 cm', temperature: '24-27°C', esperanceVie: '5-10 ans' },
            needs: { espace: 'Minimum 200L aquarium pour un couple', alimentation: 'Nourriture pour poissons marins' },
            origin: 'Océan Pacifique (Indo-Pacifique)',
            image: '../img/poisson-005.png',
            funFact: 'Immunisé contre les toxines des anémones.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'L\'anémone n\'est pas indispensable',
            blocs: ["BC05", "BC06"]
        },
        {
            id: 'poisson-006',
            name: 'Betta (Poisson combattant)',
            scientific: 'Betta splendens',
            category: 'poisson',
            description: 'Poisson tropical aux longues nageoires colorées. Mâle solitaire et territorial.',
            characteristics: { taille: '5-7 cm', temperature: '24-28°C', esperanceVie: '2-5 ans' },
            needs: { espace: 'Minimum 20L aquarium (30L idéal)', alimentation: 'Granulés spécifiques, proies vivantes' },
            origin: 'Asie du Sud-Est (Thaïlande, Cambodge)',
            image: '../img/poisson-006.png',
            funFact: 'Possède un organe labyrinthe qui lui permet de respirer l\'air atmosphérique.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Un seul mâle par aquarium. Eau très propre, pas de courant fort.',
            blocs: ["BC05", "BC06"]
        },
        {
            id: 'poisson-007',
            name: 'Comète',
            scientific: 'Carassius auratus',
            category: 'poisson',
            description: 'Variété de poisson rouge avec une longue queue en forme de voilure.',
            characteristics: { taille: '20-30 cm (avec queue)', temperature: '18-24°C', esperanceVie: '10-15 ans' },
            needs: { espace: 'Minimum 100L aquarium', alimentation: 'Granulés, flocons, légumes' },
            origin: 'Chine (variété sélectionnée)',
            image: '../img/poisson-007.png',
            funFact: 'Sa queue peut mesurer jusqu\'à 3 fois la longueur de son corps.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Éviter les petits bocaux. Filtration puissante nécessaire.',
            blocs: ["BC05", "BC06"]
        },
        {
            id: 'poisson-008',
            name: 'Shubunkin',
            scientific: 'Carassius auratus',
            category: 'poisson',
            description: 'Poisson rouge calico aux écailles nacrées et colorées.',
            characteristics: { taille: '20-30 cm', temperature: '18-24°C', esperanceVie: '10-15 ans' },
            needs: { espace: 'Minimum 100L aquarium', alimentation: 'Granulés, flocons, légumes' },
            origin: 'Japon (variété sélectionnée)',
            image: '../img/poisson-008.png',
            funFact: 'Son motif de couleurs est unique pour chaque individu.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Robuste et adapté aux débutants. Nécessite un aquarium spacieux.',
            blocs: ["BC05", "BC06"]
        },
        {
            id: 'poisson-009',
            name: 'Télescope',
            scientific: 'Carassius auratus',
            category: 'poisson',
            description: 'Poisson rouge avec des yeux proéminents en forme de télescope.',
            characteristics: { taille: '15-20 cm', temperature: '18-24°C', esperanceVie: '8-12 ans' },
            needs: { espace: 'Minimum 100L aquarium', alimentation: 'Granulés, flocons, légumes' },
            origin: 'Chine (variété sélectionnée)',
            image: '../img/poisson-009.png',
            funFact: 'Ses yeux se développent progressivement au cours des 6 premiers mois.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Yeux fragiles, éviter les objets pointus dans l\'aquarium. Eau très propre.',
            blocs: ["BC05", "BC06"]
        },
        {
            id: 'poisson-010',
            name: 'Tétra amande',
            scientific: 'Hyphessobrycon amandae',
            category: 'poisson',
            description: 'Petit poisson d\'eau douce coloré, très populaire en aquariophilie.',
            characteristics: { taille: '2-3 cm', temperature: '22-26°C', esperanceVie: '3-5 ans' },
            needs: { espace: 'Minimum 50L aquarium', alimentation: 'Flocons, micro-granulés' },
            origin: 'Amérique du Sud (Brésil)',
            image: '../img/poisson-010.png',
            funFact: 'Doit être maintenu en groupe d\'au moins 6 individus.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Eau douce et bien filtrée. Éviter les poissons trop grands.',
            blocs: ["BC05", "BC06"]
        },
        {
            id: 'poisson-011',
            name: 'Molly',
            scientific: 'Poecilia sphenops',
            category: 'poisson',
            description: 'Poisson vivipare résistant, idéal pour les débutants. Existe en plusieurs couleurs.',
            characteristics: { taille: '5-8 cm', temperature: '22-28°C', esperanceVie: '3-5 ans' },
            needs: { espace: 'Minimum 60L aquarium', alimentation: 'Flocons, granulés, légumes' },
            origin: 'Amérique du Sud (Mexique, Colombie)',
            image: '../img/poisson-011.png',
            funFact: 'Le Molly noir est une variété populaire. Peut s\'adapter à l\'eau légèrement saumâtre.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Reproduction facile, attention à la surpopulation.',
            blocs: ["BC05", "BC06"]
        },
        {
            id: 'poisson-012',
            name: 'Platy',
            scientific: 'Xiphophorus maculatus',
            category: 'poisson',
            description: 'Poisson vivipare coloré, très populaire auprès des débutants.',
            characteristics: { taille: '4-6 cm', temperature: '22-26°C', esperanceVie: '3-5 ans' },
            needs: { espace: 'Minimum 60L aquarium', alimentation: 'Flocons, granulés, légumes' },
            origin: 'Amérique Centrale (Mexique, Guatemala)',
            image: '../img/poisson-012.png',
            funFact: 'Existe en de nombreuses variétés de couleurs.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Très sociable, peut vivre en communauté avec d\'autres poissons paisibles.',
            blocs: ["BC05", "BC06"]
        },
        {
            id: 'poisson-013',
            name: 'Gourami',
            scientific: 'Trichogaster spp.',
            category: 'poisson',
            description: 'Poisson labyrinthe capable de respirer l\'air atmosphérique. Calme et sociable.',
            characteristics: { taille: '8-15 cm', temperature: '24-28°C', esperanceVie: '4-6 ans' },
            needs: { espace: 'Minimum 80L aquarium', alimentation: 'Flocons, granulés, légumes' },
            origin: 'Asie du Sud-Est',
            image: '../img/poisson-013.png',
            funFact: 'Possède un organe labyrinthe qui lui permet de survivre dans des eaux pauvres en oxygène.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Couverture de l\'aquarium nécessaire car il peut sauter. Préfère les eaux calmes.',
            blocs: ["BC05", "BC06"]
        },
        {
            id: 'poisson-015',
            name: 'Poisson-chirurgien bleu',
            scientific: 'Acanthurus coeruleus',
            category: 'poisson',
            icon: "🐠",
            image: '../img/poisson-015.png',
            origin: 'Caraïbes, Floride, Golfe du Mexique (récifs coralliens)',
            description: 'Poisson marin reconnaissable à ses épines scalpel près de la base de la queue et à sa coloration bleu électrique. Nageur rapide et actif, essentiel pour le contrôle des algues en aquarium.',
            characteristics: {
                taille: '15-25 cm (adulte)',
                temperature: '24-26°C (tolère 22-28°C)',
                esperanceVie: '5-10 ans (jusqu\'à 15 ans en captivité optimale)',
                croissance: 'Moyenne',
                comportement: 'Actif, nageur constant'
            },
            needs: {
                alimentation: 'Algues 70% (feuilles de nori, algues séchées), légumes 20% (courgette, épinard, poivron), granulés marins 10%, compléments vitaminés',
                espace: 'Minimum 300L pour 1 spécimen, 400L pour 2, 600L+ pour un groupe',
                eau: 'Densité : 1.023-1.025, pH : 8.1-8.4, ammoniaque/nitrites : 0, nitrates < 20ppm',
                decor: 'Roches vivantes, coraux artificiels, courants modérés',
                eclairage: '12-14h/jour, LED ou T5 avec spectre bleu'
            },
            health: {
                commonDiseases: ['Maladie des points blancs (Ichthyophthiriose)', 'Infections bactériennes (nécrose des nageoires)', 'Carences nutritionnelles', 'Stress dû à un espace insuffisant'],
                prevention: 'Quarantaine des nouveaux arrivants, changement d\'eau régulier (10% hebdomadaire), alimentation variée',
                specific: 'Sensible aux variations brutales de paramètres. Les épines scalpel peuvent blesser d\'autres poissons en cas de stress.'
            },
            behavior: {
                temperament: 'Pacifique mais territorial avec ses congénères',
                activity: 'Diurne, nageur constant',
                social: 'Groupe de 3-5 individus minimum pour réduire le stress',
                compatibility: {
                    sameSpecies: '⭐⭐⭐ (en grand aquarium)',
                    peacefulFish: '⭐⭐⭐⭐',
                    corals: '⭐⭐⭐⭐ (ne nuit pas aux coraux)',
                    invertebrates: '⭐⭐⭐⭐'
                }
            },
            bloc: ["BC01", "BC05", "BC06"],
            regulation: 'Aucune réglementation spécifique pour les spécimens de captivité. CITES pour certaines espèces sauvages.',
            funFact: 'Les épines scalpel sur sa queue sont en fait des lames tranchantes comme des rasoirs, qu\'il utilise pour se défendre contre les prédateurs. Il peut les deployer vers l\'avant. Une seule espèce peut consommer jusqu\'à plusieurs kg d\'algues par an dans un grand aquarium.',
            advice: 'Budget initial : 800-1500€ (aquarium, équipement). Budget mensuel : 50-100€ (nourriture, électricité, entretien). Tester régulièrement l\'eau (tests nitrate, nitrite, ammoniaque, pH). Éviter les poissons agressifs comme les labres.'
        },
        {
            id: 'poisson-016',
            name: 'Poisson-perroquet vert',
            scientific: 'Scarus coeruleus',
            category: 'poisson',
            icon: "🦜",
            image: '../img/poisson-016.png',
            origin: 'Caraïbes, Atlantique tropical (récifs coralliens)',
            description: 'Poisson marin coloré aux dents fusionnées formant un bec puissant. Joue un rôle écologique crucial dans la formation des plages en broyant les coraux morts pour produire du sable.',
            characteristics: {
                taille: '30-50 cm (adulte)',
                temperature: '24-26°C (tolère 22-28°C)',
                esperanceVie: '5-10 ans',
                croissance: 'Lente à moyenne',
                comportement: 'Actif, nageur constant, territorial'
            },
            needs: {
                alimentation: 'Algues coralliennes 60%, algues fraîches (nori, ulve) 20%, granulés spéciaux pour poissons-perroquets 15%, légumes 5%, compléments en calcium',
                espace: 'Minimum 500L pour 1 spécimen, 800L pour un couple, 1000L+ pour un groupe',
                eau: 'Densité : 1.024-1.026, pH : 8.1-8.4, nitrates < 10ppm, calcium : 400-450 ppm',
                decor: 'Roches vivantes, coraux massifs, zones ouvertes pour nager, courants modérés à forts',
                eclairage: '12-14h/jour, LED puissante ou HQI'
            },
            health: {
                commonDiseases: ['Ichthyophthiriose', 'Infections de la bouche (liées au broyage de coraux)', 'Parasites externes (monogénés)', 'Carences en vitamine C'],
                prevention: 'Alimentation riche et variée, quarantaine des nouveaux arrivants, eau de qualité irréprochable',
                specific: 'Bec très puissant capable de broyer le corail. Sensible aux carences si l\'alimentation n\'est pas adaptée.'
            },
            behavior: {
                temperament: 'Territorial, peut être agressif envers ses congénères',
                activity: 'Diurne, très actif',
                social: 'Solitaires ou en harems (1 mâle + 3-5 femelles)',
                compatibility: {
                    sameSpecies: '⭐⭐ (un seul mâle par aquarium)',
                    peacefulFish: '⭐⭐⭐',
                    largeFish: '⭐⭐⭐⭐',
                    corals: '❌ (peut endommager les coraux mous)'
                }
            },
            bloc: ["BC01", "BC05", "BC06"],
            regulation: 'Aucune réglementation spécifique. CITES Annexe II pour certaines espèces.',
            funFact: 'Un seul poisson-perroquet peut produire jusqu\'à 90 kg de sable par an en broyant les coraux morts. Ils dorment dans un cocon muqueux qu\'ils fabriquent chaque nuit pour se protéger des prédateurs. Leur bec est si puissant qu\'il peut casser des coquillages.',
            advice: 'Budget initial : 1500-2500€ (grand aquarium, équipement professionnel). Budget mensuel : 100-200€. Nécessite un aquariophile expérimenté. Prévoir un système de filtration très performant.'
        },
        {
            id: 'poisson-017',
            name: 'Demoiselle à trois bandes',
            scientific: 'Dascyllus aruanus',
            category: 'poisson',
            icon: "🐟",
            image: '../img/poisson-017.png',
            origin: 'Indo-Pacifique (récifs coralliens de 1 à 25m de profondeur)',
            description: 'Petit poisson marin vivant en groupe, reconnaissable à ses trois bandes noires sur fond blanc. Très coloré et actif, idéal pour les aquariums récifaux.',
            characteristics: {
                taille: '5-8 cm (adulte)',
                temperature: '24-26°C (tolère 22-28°C)',
                esperanceVie: '5-8 ans',
                croissance: 'Rapide',
                comportement: 'Actif, sociable en groupe'
            },
            needs: {
                alimentation: 'Flocons marins 50%, mysis 20%, crevettes décortiquées 20%, algues 10%, compléments vitaminés',
                espace: 'Minimum 100L pour un groupe de 4-6 individus',
                eau: 'Densité : 1.023-1.025, pH : 8.1-8.4, nitrates < 20ppm',
                decor: 'Roches vivantes, coraux, cachettes nombreuses, courants modérés',
                eclairage: '12h/jour, LED ou T5'
            },
            health: {
                commonDiseases: ['Ichthyophthiriose', 'Vélours (Oodinium)', 'Infections bactériennes', 'Parasites externes'],
                prevention: 'Quarantaine de 4-6 semaines, changement d\'eau régulier, alimentation variée',
                specific: 'Sensible au stress en cas de surpopulation ou de manque de cachettes. Peut sauter hors de l\'aquarium.'
            },
            behavior: {
                temperament: 'Pacifique mais territorial avec ses congénères de la même espèce',
                activity: 'Diurne, nageur actif',
                social: 'Groupe de 4-6 individus minimum',
                compatibility: {
                    sameSpecies: '⭐⭐⭐ (en groupe dans grand aquarium)',
                    peacefulFish: '⭐⭐⭐⭐⭐',
                    corals: '⭐⭐⭐⭐⭐',
                    invertebrates: '⭐⭐⭐⭐⭐'
                }
            },
            bloc: ["BC01", "BC05", "BC06"],
            regulation: 'Aucune réglementation spécifique',
            funFact: 'Les demoiselles sont parmi les poissons les plus faciles à maintenir en aquarium marin. Elles communiquent entre elles par des signes visuels. Certaines espèces peuvent changer de sexe (hermaphrodisme protogynique).',
            advice: 'Budget initial : 600-1000€ (aquarium 200L). Budget mensuel : 40-80€. Introduire les poissons par ordre de taille (les plus petits en dernier). Éviter de mélanger différentes espèces de Dascyllus.'
        },
        {
            id: 'poisson-018',
            name: 'Gobie de sable jaune',
            scientific: 'Valenciennea strigata',
            category: 'poisson',
            icon: "🐟",
            image: '../img/poisson-018.png',
            origin: 'Indo-Pacifique (sables des lagons, 1-40m de profondeur)',
            description: 'Petit poisson marin ou d\'eau saumâtre au comportement fascinant. Creuse activement dans le sable et forme des terriers. Certains forment des symbiotes avec des crevettes.',
            characteristics: {
                taille: '3-6 cm (adulte)',
                temperature: '22-26°C (tolère 20-28°C)',
                esperanceVie: '3-6 ans (jusqu\'à 8 ans en captivité)',
                croissance: 'Rapide',
                comportement: 'Pacifique, creuseur actif'
            },
            needs: {
                alimentation: 'Micro-granulés 40%, nauplies d\'artémias 30%, copepods 20%, aliments congelés 10%',
                espace: 'Minimum 50L pour 1 spécimen, 100L pour un groupe',
                eau: 'Densité : 1.023-1.025 (ou eau saumâtre : 1.015-1.020), pH : 8.0-8.4',
                decor: 'Sable fin de 5-10 cm d\'épaisseur, roches plates, tubes en PVC pour les terriers',
                eclairage: '10-12h/jour, LED ou T5'
            },
            health: {
                commonDiseases: ['Infections cutanées (dûes au frottement sur le sable)', 'Parasites externes', 'Malnutrition'],
                prevention: 'Sable non tranchant, alimentation variée et fine, changement d\'eau régulier',
                specific: 'Sensible à la qualité du sable (éviter le corail broyé trop tranchant). Peut sauter hors de l\'aquarium.'
            },
            behavior: {
                temperament: 'Pacifique, très sociable',
                activity: 'Diurne, creuseur constant',
                social: 'Solitaires ou en groupe (5-10 individus)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    peacefulFish: '⭐⭐⭐⭐⭐',
                    crevettes: '⭐⭐⭐⭐⭐ (symbiose possible)',
                    corals: '⭐⭐⭐⭐⭐'
                }
            },
            bloc: ["BC01", "BC05", "BC06"],
            regulation: 'Aucune réglementation spécifique',
            funFact: 'Certaines espèces de gobies forment une symbiose parfaite avec les crevettes pistolets : la crevette creuse et entretient le terrier tandis que le gobie monte la garde et signale les dangers. Ils communiquent par des signaux tactiles avec leurs antennes.',
            advice: 'Budget initial : 400-800€ (nano-aquarium). Budget mensuel : 30-60€. Idéal pour les nano-récifs. Prévoir un couvercle pour éviter les sauts. Le sable doit être assez fin pour leur permettre de creuser.'
        },
        {
            id: 'poisson-019',
            name: 'Blennie à tache noire',
            scientific: 'Ecsenius middendorffi',
            category: 'poisson',
            icon: "🐟",
            image: '../img/poisson-019.png',
            origin: 'Pacifique Ouest (Corée, Japon, Indonésie)',
            description: 'Petit poisson marin aux longues nageoires pelviennes et à la coloration variée. Robuste et résistant, parfait pour les débutants en aquarium marin.',
            characteristics: {
                taille: '5-10 cm (adulte)',
                temperature: '24-26°C (tolère 22-28°C)',
                esperanceVie: '5-8 ans (jusqu\'à 10 ans)',
                croissance: 'Moyenne',
                comportement: 'Calme, curieux, perche sur les rochers'
            },
            needs: {
                alimentation: 'Algues 50% (nori, algues séchées), flocons marins 30%, crevettes/mysis 20%',
                espace: 'Minimum 100L pour 1-2 spécimens, 200L pour un groupe',
                eau: 'Densité : 1.023-1.025, pH : 8.1-8.4, nitrates < 30ppm',
                decor: 'Roches vivantes, coraux, nombreuses cachettes, courants modérés',
                eclairage: '12h/jour, LED ou T5'
            },
            health: {
                commonDiseases: ['Ichthyophthiriose', 'Infections fongiques', 'Parasites externes', 'Carences nutritionnelles'],
                prevention: 'Eau de qualité, alimentation variée riche en fibres, quarantaine',
                specific: 'Très robuste une fois acclimaté. Peut résister à des conditions moins qu\'optimales. Sensible aux médicaments à base de cuivre.'
            },
            behavior: {
                temperament: 'Pacifique, peu territorial',
                activity: 'Diurne, percheur',
                social: 'Solitaires ou en petit groupe (3-4 individus)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐',
                    peacefulFish: '⭐⭐⭐⭐⭐',
                    corals: '⭐⭐⭐⭐⭐',
                    invertebrates: '⭐⭐⭐⭐⭐'
                }
            },
            bloc: ["BC01", "BC05", "BC06"],
            regulation: 'Aucune réglementation spécifique',
            funFact: 'Certaines blennies imitent parfaitement d\'autres poissons ou leur environnement pour échapper aux prédateurs. Elles peuvent "sauter" de roche en roche comme des petits singes. Certaines espèces "ferment" leur niche avec des algues la nuit.',
            advice: 'Budget initial : 500-900€. Budget mensuel : 35-70€. Excellente pour les débutants. Prévoir un couvercle car elles peuvent sauter. Acclimatation parfois longue.'
        },
        {
            id: 'poisson-014',
            name: 'Néon',
            scientific: 'Paracheirodon innesi',
            category: 'poisson',
            description: 'Petit poisson coloré aux bandes bleu électrique et rouge. Très populaire.',
            characteristics: { taille: '3-4 cm', temperature: '22-26°C', esperanceVie: '3-5 ans' },
            needs: { espace: 'Minimum 50L aquarium', alimentation: 'Flocons, micro-granulés' },
            origin: 'Amérique du Sud (Brésil, Colombie, Pérou)',
            image: '../img/poisson-014.png',
            funFact: 'Doit être maintenu en groupe d\'au moins 6 individus pour être à l\'aise.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Eau douce et très propre. Sensible aux variations de température.',
            blocs: ["BC05", "BC06"]
        }
    ],
    
    reptile: [
        {
            id: 'reptile-001',
            name: 'Tortue d\'Hermann',
            scientific: 'Testudo hermanni',
            category: 'reptile',
            icon: "🐢",
            image: '../img/reptile-001.png',
            origin: 'Europe du Sud (France, Espagne, Italie, Balkans - populations protégées)',
            description: 'Tortue terrestre européenne protégée. Idéale pour les terrariums extérieurs. Espèce menacée, nécessite un certificat de capacité.',
            characteristics: {
                taille: '15-25 cm (mâle plus petit)',
                poids: '1-3 kg (femelle plus lourde)',
                esperanceVie: '30-50 ans (record : 80 ans)',
                taillePortée: '1-12 œufs',
                dimorphisme: 'Plastron concave chez le mâle'
            },
            needs: {
                alimentation: '90% végétal (pissenlit, plantain, endive, trèfle), 10% fruits occasionnels (fraise, pomme), os de seiche pour le calcium',
                espace: 'Enclos extérieur de 2x4m minimum (pour 1 femelle) ou terrarium 120x60x60 cm pour juvéniles',
                temperature: 'Zone chaude : 28-32°C, zone fraîche : 20-24°C, nuit : 18-22°C',
                exercice: 'Espace pour creuser et explorer',
                uv: 'UVB 10-12% indispensable 10-12h/jour',
                humidite: '30-50%, zone humide pour la ponte'
            },
            health: {
                commonDiseases: ['Carence en calcium (MBD)', 'Infections respiratoires', 'Parasites intestinaux', 'Abcès', 'Problèmes de carapace (pyramiding)'],
                vaccinations: 'Aucun vaccin disponible',
                vermifuge: '2 fois par an (printemps et automne)',
                specific: 'Sensible aux carences en vitamine D3. Hibernation nécessaire pour les adultes en bonne santé.'
            },
            behavior: {
                temperament: 'Calme, timide, active le matin et en fin de journée',
                activity: 'Diurne, creuse activement',
                social: 'Solitaires ou en petit groupe (1 mâle + 2-3 femelles maximum)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐ (attention à la surpopulation)',
                    otherReptiles: '❌ (risque de stress et compétition)',
                    handling: '⭐⭐ (manipulation minimale, stressante)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10"],
            regulation: 'Certificat de capacité obligatoire (CDC) en France. Espèce protégée par la Convention de Berne. Déclaration en mairie. Interdiction de prélèvement dans la nature.',
            funFact: 'Hiberne 3-5 mois en hiver dans la nature. Peut vivre sans boire directement grâce à la rosée sur les plantes. Reconnaît son propriétaire et vient manger à la main.',
            advice: 'Budget mensuel : 40-60€ (nourriture, électricité, entretien). Prévoir un vétérinaire exotique. Éviter les protéines animales (viande, insectes) qui causent des problèmes rénaux. Enclos extérieur sécurisé contre les prédateurs (renards, rats).'
        },
        {
            id: 'reptile-002',
            name: 'Tortue sulcata',
            scientific: 'Centrochelys sulcata',
            category: 'reptile',
            icon: "🐢",
            image: '../img/reptile-002.png',
            origin: 'Afrique (Sahara, Sahel - Algérie, Mali, Niger, Tchad, Soudan)',
            description: 'Tortue terrestre africaine de grande taille, l\'une des plus grandes au monde. Très robuste mais exigeante en espace. Herbigère.',
            characteristics: {
                taille: '40-80 cm (femelles plus petites : 40-60 cm)',
                poids: '40-100 kg (femelle : 25-45 kg)',
                esperanceVie: '70-100 ans (record : 150 ans en captivité)',
                taillePortée: '15-30 œufs',
                croissance: 'Rapide les 10 premières années'
            },
            needs: {
                alimentation: '95% végétal (foin de graminées 80%, herbes fraîches, légumes verts), 5% fleurs comestibles. AUCUN fruit. Os de seiche.',
                espace: 'Enclos extérieur de 10x10m minimum pour un adulte. Terrarium 200x100x100 cm pour juvéniles.',
                temperature: 'Zone chaude : 35-40°C, zone fraîche : 22-26°C, nuit : 20-24°C',
                exercice: 'Espace pour creuser des terriers profonds (1-2m)',
                uv: 'UVB 10% indispensable 12h/jour',
                humidite: '10-30% (très sec)'
            },
            health: {
                commonDiseases: ['MBD (carence calcium/D3)', 'Problèmes rénaux (excès de protéines)', 'Infections respiratoires', 'Pyramiding de la carapace', 'Constipation'],
                vaccinations: 'Aucun',
                vermifuge: '2-3 fois par an',
                specific: 'Sensible à l\'humidité élevée. Risque de brûlures thermiques si chauffage mal réglé.'
            },
            behavior: {
                temperament: 'Calme, curieuse, sociale avec les humains',
                activity: 'Diurne, creuse intensément',
                social: 'Solitaires ou en groupe (1 mâle + plusieurs femelles)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐ (en grand espace)',
                    otherReptiles: '❌ (agressivité possible)',
                    handling: '⭐⭐⭐ (supporte bien la manipulation)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10"],
            regulation: 'Certificat de capacité obligatoire (CDC) en France pour les adultes. Déclaration en mairie. CITES Annexe II.',
            funFact: 'Peut creuser des terriers de 3 mètres de profondeur dans la nature. Sa carapace bombée lui permet de se retourner facilement. Produit des sons de grognement.',
            advice: 'Budget mensuel : 80-150€ (nourriture : 50kg de foin/mois pour un adulte). Prévoir un abri chauffé pour l\'hiver (température > 10°C). Éviter absolument l\'humidité. Espace vital : minimum 50m² pour un adulte.'
        },
        {
            id: 'reptile-003',
            name: 'Gecko Léopard',
            scientific: 'Eublepharis macularius',
            category: 'reptile',
            icon: "🦎",
            image: '../img/reptile-003.png',
            origin: 'Asie du Sud-Ouest (Pakistan, Afghanistan, Inde nord-ouest, Iran)',
            description: 'Lézard nocturne terrestre, docile et facile à maintenir. Idéal pour les débutants en reptiles. Capable de régénérer sa queue.',
            characteristics: {
                taille: '15-25 cm (queue incluse)',
                poids: '50-100 g',
                esperanceVie: '10-20 ans (record : 27 ans)',
                taillePortée: '1-2 œufs (pondeuse prolifique : jusqu\'à 8 pontes/an)',
                dimorphisme: 'Mâle : queue plus large à la base, pori fémoraux visibles'
            },
            needs: {
                alimentation: 'Insectes variés (grillons 60%, blattes, vers de farine occasionnels, criquets), calcium avec D3 2-3x/semaine',
                espace: 'Terrarium 40x40x50 cm minimum pour 1 adulte, 60x40x60 cm pour un couple',
                temperature: 'Jour : 26-30°C (point chaud : 32°C), Nuit : 20-24°C',
                exercice: 'Cachettes (minimum 2), branches, substrat épais pour creuser',
                uv: 'UVB 5-7% ou UVB 10% selon hauteur, 12h/jour',
                humidite: '30-40%, zone humide pour la mue'
            },
            health: {
                commonDiseases: ['MBD (carence calcium)', 'Rétention d\'œufs (dystocie)', 'Infections cutanées', 'Problèmes de mue', 'Obésité'],
                vaccinations: 'Aucun',
                vermifuge: '1 fois par an',
                specific: 'Stockage des graisses dans la queue (réserve énergétique). Sensible aux carences en calcium sans UVB.'
            },
            behavior: {
                temperament: 'Docile, calme, peu stressé',
                activity: 'Crépusculaire/nocturne, terricole',
                social: 'Solitaires ou en couple (1 mâle + 1-2 femelles)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐ (éviter les groupes de mâles)',
                    otherReptiles: '⭐⭐ (avec précaution, mêmes besoins)',
                    handling: '⭐⭐⭐⭐⭐ (très docile)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10"],
            regulation: 'Aucune réglementation spécifique en France (sauf revente nécessitant un CDC)',
            funFact: 'Peut perdre sa queue (autotomie) en cas de stress ou d\'attaque de prédateur, qui repousse en 6-8 semaines (plus foncée et moins bien formée). Communique par claquements de langue.',
            advice: 'Budget mensuel : 20-40€ (nourriture, électricité). Bains d\'eau tiède 1x/semaine pour l\'hydratation. Éviter le sable comme substrat (risque d\'impaction). Températures stables essentielles.'
        },
        {
            id: 'reptile-004',
            name: 'Pogona (Dragon barbue)',
            scientific: 'Pogona vitticeps',
            category: 'reptile',
            icon: "🦎",
            image: '../img/reptile-004.png',
            origin: 'Australie (zones arides et semi-arides)',
            description: 'Lézard australien docile et sociable, très populaire en terrariophilie. Connu pour son apparence de "dragon" et sa barbe extensible.',
            characteristics: {
                taille: '40-60 cm (queue : 60% de la longueur totale)',
                poids: '300-600 g (mâle plus lourd)',
                esperanceVie: '10-15 ans (record : 18 ans)',
                taillePortée: '10-30 œufs (2-4 pontes/an)',
                dimorphisme: 'Mâle : barbe plus développée, tête plus large, queue plus épaisse'
            },
            needs: {
                alimentation: 'Insectes 80% (grillons, blattes, vers), légumes 20% (courgette, poivron, pissenlit), fruits occasionnels. Calcium avec D3 4-5x/semaine',
                espace: 'Terrarium 100x50x50 cm minimum pour 1 adulte, 120x60x60 cm pour un couple',
                temperature: 'Point chaud : 38-42°C, zone fraîche : 24-28°C, nuit : 20-24°C',
                exercice: 'Branches pour grimper, rochers plats pour se chauffer, substrat profond',
                uv: 'UVB 10-12% indispensable 12h/jour',
                humidite: '30-40%, augmentation à 50-60% pendant la mue'
            },
            health: {
                commonDiseases: ['MBD (carence calcium/D3)', 'Infections respiratoires', 'Parasites intestinaux', 'Problèmes de mue', 'Rétention d\'œufs', 'Adipose hépatique'],
                vaccinations: 'Aucun',
                vermifuge: '2-3 fois par an',
                specific: 'Stockage des graisses dans la queue. Sensible aux brûlures thermiques. Besoin impératif d\'UVB pour synthétiser la vitamine D3.'
            },
            behavior: {
                temperament: 'Docile, sociable, curieux, peu agressif',
                activity: 'Diurne, semi-arbore',
                social: 'Solitaires, en couple ou petit groupe (1 mâle + 2-3 femelles)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐ (éviter plusieurs mâles ensemble)',
                    otherReptiles: '⭐⭐ (avec précaution)',
                    handling: '⭐⭐⭐⭐⭐ (très docile, supporte bien la manipulation)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10"],
            regulation: 'Aucune réglementation spécifique en France pour la détention. CITES Annexe II pour les exportations.',
            funFact: 'Peut changer légèrement de couleur selon son humeur ou sa température. Sa "barbe" (fanon gulaire) se gonfle quand il est stressé ou en parade nuptiale. Reconnaît son propriétaire.',
            advice: 'Budget mensuel : 40-80€ (nourriture, électricité, calcium). Bains d\'eau tiède 2-3x/semaine. Éviter les légumes riches en oxalates (épinards). Terrarium bien ventilé mais sans courants d\'air.'
        },
        {
            id: 'reptile-005',
            name: 'Lézard à collerette',
            scientific: 'Chlamydosaurus kingii',
            category: 'reptile',
            icon: "🦎",
            image: '../img/reptile-005.png',
            origin: 'Australie (Nord et Nord-Ouest, zones boisées)',
            description: 'Lézard arbore australien spectaculaire, reconnaissable à sa collerette extensible qu\'il déploie quand il se sent menacé. Moins docile que le Pogona mais fascinant.',
            characteristics: {
                taille: '60-90 cm (queue : 70% de la longueur)',
                poids: '500-1000 g',
                esperanceVie: '15-20 ans',
                taillePortée: '4-12 œufs',
                dimorphisme: 'Mâle : collerette plus grande, queue plus épaisse'
            },
            needs: {
                alimentation: 'Insectes 90% (grillons, blattes, sauterelles), petits vertébrés 10% (souriceaux occasionnels), légumes feuillus',
                espace: 'Terrarium vertical 120x60x120 cm minimum (hauteur essentielle)',
                temperature: 'Point chaud : 35-40°C, zone fraîche : 26-28°C, nuit : 22-24°C',
                exercice: 'Branches multiples, plantes artificielles, espace de grimper',
                uv: 'UVB 5-7% ou 10% selon hauteur, 12h/jour',
                humidite: '60-80% (nécessite un environnement humide)'
            },
            health: {
                commonDiseases: ['MBD', 'Infections respiratoires (liées à un manque d\'humidité)', 'Parasites internes', 'Problèmes de mue', 'Stress chronique'],
                vaccinations: 'Aucun',
                vermifuge: '2 fois par an',
                specific: 'Sensible à la déshydratation et aux problèmes liés à un taux d\'humidité insuffisant. Collerette fragile, à manipuler avec précaution.'
            },
            behavior: {
                temperament: 'Timide, nerveux, se stresse facilement',
                activity: 'Diurne, arbore',
                social: 'Solitaires (très territoriales)',
                compatibility: {
                    sameSpecies: '⭐ (un seul individu par terrarium)',
                    otherReptiles: '❌ (trop stressant)',
                    handling: '⭐ (manipulation déconseillée, très stressante)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10"],
            regulation: 'Aucune réglementation spécifique en France pour la détention. CITES Annexe II.',
            funFact: 'Sa collerette, normalement repliée, peut s\'étendre jusqu\'à 30 cm de diamètre en quelques secondes. Utilise sa queue comme contrepoids pour grimper. Peut "cracher" sur ses prédateurs en projetant du sang de ses yeux (à travers les sinus) jusqu\'à 1,5m de distance.',
            advice: 'Budget mensuel : 60-100€ (nourriture variée coûteuse). Nécessite un environnement très stable. Déconseillé aux débutants. Maintenir une humidité élevée constante.'
        },
        {
            id: 'reptile-006',
            name: 'Dragon d\'eau chinois',
            scientific: 'Physignathus cocincinus',
            category: 'reptile',
            icon: "🐉",
            image: '../img/reptile-006.png',
            origin: 'Asie du Sud-Est (Chine, Thaïlande, Vietnam, Birmanie, Laos)',
            description: 'Lézard semi-aquatique spectaculaire avec une crête dorsale impressionnante. Très actif et nécessite un grand espace. Excellente vision sous l\'eau.',
            characteristics: {
                taille: '60-90 cm (queue : 70% de la longueur)',
                poids: '1-2 kg',
                esperanceVie: '10-15 ans',
                taillePortée: '5-15 œufs',
                dimorphisme: 'Mâle : crête plus développée, queue plus épaisse, coloration plus vive'
            },
            needs: {
                alimentation: 'Insectes 50% (grillons, blattes), petits poissons 30% (guppys, mollys), légumes 20% (courgette, poivron), calcium avec D3',
                espace: 'Terrarium aquatique 120x60x60 cm minimum (50% eau, 50% terre)',
                temperature: 'Eau : 24-26°C, zone terrestre : 28-32°C (point chaud : 35°C), nuit : 22-24°C',
                exercice: 'Branches au-dessus de l\'eau, rochers, cachettes terrestres et aquatiques',
                uv: 'UVB 5-7% indispensable 12h/jour',
                humidite: '70-80%'
            },
            health: {
                commonDiseases: ['MBD', 'Infections cutanées (dûes à une eau de mauvaise qualité)', 'Problèmes respiratoires', 'Parasites intestinaux', 'Problèmes oculaires'],
                vaccinations: 'Aucun',
                vermifuge: '2-3 fois par an',
                specific: 'Sensible à la qualité de l\'eau. Nécessite une filtration puissante. Risque de prolifération bactérienne dans un environnement sale.'
            },
            behavior: {
                temperament: 'Actif, curieux, peut être agressif en période de reproduction',
                activity: 'Diurne, semi-aquatique',
                social: 'Solitaires ou en couple (éviter les groupes)',
                compatibility: {
                    sameSpecies: '⭐⭐ (1 mâle + 1 femelle maximum)',
                    otherReptiles: '❌ (trop différent)',
                    handling: '⭐⭐⭐ (supporte la manipulation mais peut mordre)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10"],
            regulation: 'Aucune réglementation spécifique en France pour la détention.',
            funFact: 'Peut rester immergé jusqu\'à 30 minutes en chasse. Utilise sa queue comme gouvernail pour nager. Les juvéniles ont une coloration plus vive que les adultes.',
            advice: 'Budget mensuel : 70-120€ (nourriture variée, entretien de l\'eau). Changer 30% de l\'eau chaque semaine. Prévoir un système de filtration performant. Éviter les poissons trop gros qui pourraient mordre la queue du lézard.'
        },
        {
            id: 'reptile-007',
            name: 'Serpent des blés',
            scientific: 'Pantherophis guttatus',
            category: 'reptile',
            icon: "🐍",
            image: '../img/reptile-007.png',
            origin: 'Amérique du Nord (États-Unis : Minnesota, Texas, Floride, Illinois)',
            description: 'Serpent constricteur non venimeux, docile et facile à maintenir. Idéal pour les débutants en serpent. Connu pour sa couleur rouge/orange caractéristique.',
            characteristics: {
                taille: '90-150 cm (femelles plus longues)',
                poids: '500-1500 g',
                esperanceVie: '15-20 ans (record : 32 ans)',
                taillePortée: '10-30 œufs',
                dimorphisme: 'Femelle : plus longue et plus lourde, mâle : queue plus longue'
            },
            needs: {
                alimentation: 'Rongeurs congelés/décongelés (souris de taille adaptée, jamais de proies vivantes), fréquence : 1 souris adulte tous les 7-10 jours (adulte), 1 souriceau tous les 5-7 jours (juvénile)',
                espace: 'Terrarium 100x50x50 cm minimum pour un adulte, 120x60x60 cm recommandé',
                temperature: 'Point chaud : 28-30°C, zone fraîche : 22-26°C, nuit : 20-24°C',
                exercice: 'Cachettes (minimum 2), branches pour grimper, substrat pour creuser',
                uv: 'Non indispensable mais bénéfique (UVB 2-5%)',
                humidite: '40-50%, augmentation à 60-70% pendant la mue'
            },
            health: {
                commonDiseases: ['Problèmes de mue (dysecdysis)', 'Infections respiratoires', 'Boules alimentaires (regurgitation)', 'Parasites internes', 'Burns (brûlures thermiques)'],
                vaccinations: 'Aucun',
                vermifuge: '1-2 fois par an',
                specific: 'Sensible aux températures trop élevées ou trop basses. Risque d\'obésité avec une alimentation trop fréquente.'
            },
            behavior: {
                temperament: 'Docile, calme, rarement agressif',
                activity: 'Crépusculaire/nocturne, terricole/arbore',
                social: 'Solitaires (peuvent être cannibales)',
                compatibility: {
                    sameSpecies: '❌ (risque de cannibalisme, même entre juvéniles)',
                    otherReptiles: '❌ (trop différent)',
                    handling: '⭐⭐⭐⭐ (très docile, supporte bien la manipulation)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10"],
            regulation: 'Aucune réglementation spécifique en France. CITES Annexe II pour les sous-espèces sauvages.',
            funFact: 'Ne possède pas de crochets à venin et ne mord practically jamais. Son nom vient des motifs en forme de grains de maïs sur son ventre. Peut jeûner plusieurs semaines sans problème.',
            advice: 'Budget mensuel : 20-50€ (nourriture, électricité). Changer la source de chaleur tous les 6 mois. Ne jamais nourrir avec des proies vivantes (risque de blessure). Vérifier régulièrement que le serpent a bien digéré.'
        },
        {
            id: 'reptile-008',
            name: 'Python royal',
            scientific: 'Python regius',
            category: 'reptile',
            icon: "🐍",
            image: '../img/reptile-008.png',
            origin: 'Afrique de l\'Ouest et Centrale (Ghana, Togo, Bénin, Nigeria, Cameroun, République centrafricaine)',
            description: 'Serpent constricteur docile et de taille modérée, très populaire. Connu pour se rouler en boule quand il se sent menacé. Excellente pour les débutants.',
            characteristics: {
                taille: '90-130 cm (femelles plus trapues)',
                poids: '1-2 kg',
                esperanceVie: '20-30 ans (record : 47 ans en captivité)',
                taillePortée: '3-11 œufs',
                dimorphisme: 'Femelle : plus lourde et plus courte, mâle : queue plus longue, éperons cloacaux plus marqués'
            },
            needs: {
                alimentation: 'Rongeurs congelés/décongelées (souris adultes pour les grands spécimens, souriceaux pour les juvéniles), fréquence : 1 souris adulte tous les 7-10 jours (adulte), 1 souriceau tous les 5 jours (juvénile)',
                espace: 'Terrarium 90x45x45 cm minimum pour un adulte, 120x60x60 cm recommandé',
                temperature: 'Point chaud : 30-32°C, zone fraîche : 24-28°C, nuit : 22-24°C',
                exercice: 'Cachettes (minimum 2), branches pour grimper, substrat profond',
                uv: 'Non indispensable mais bénéfique (UVB 2-5%)',
                humidite: '50-60%, augmentation à 70-80% pendant la mue et en période de reproduction'
            },
            health: {
                commonDiseases: ['Infections respiratoires (liées à une humidité trop faible)', 'Problèmes de mue', 'Anorexie (stress)', 'Parasites internes', 'Abcès', 'Kystes folliculaires (femelles)'],
                vaccinations: 'Aucun',
                vermifuge: '1-2 fois par an',
                specific: 'Sensible au stress. Peut refuser de s\'alimenter pendant plusieurs mois. Nécessite une cachette chaude et humide pour une digestion optimale.'
            },
            behavior: {
                temperament: 'Docile, calme, peu actif, se laisse manipuler facilement',
                activity: 'Nocturne, terricole',
                social: 'Solitaires',
                compatibility: {
                    sameSpecies: '❌ (risque de stress et de compétition alimentaire)',
                    otherReptiles: '❌',
                    handling: '⭐⭐⭐⭐⭐ (excellente pour les débutants)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10"],
            regulation: 'Aucune réglementation spécifique en France pour les spécimens de captivité. CITES Annexe II pour les spécimens sauvages.',
            funFact: 'Se roule en boule (d\'où son nom "royal" ou "ball python") quand il se sent menacé. Peut jeûner pendant des mois, surtout pendant la saison de reproduction. Les femelles pondent leurs œufs dans des termitières sauvages.',
            advice: 'Budget mensuel : 20-60€ (nourriture, électricité). Maintenir une humidité constante pour éviter les problèmes de mue. Éviter les manipulations dans les 48h suivant un repas. Patience recommandée : peut mettre du temps à s\'habituer à un nouvel environnement.'
        },
        {
            id: 'reptile-009',
            name: 'Couleuvre à collier',
            scientific: 'Coronella austrica',
            category: 'reptile',
            icon: "🐍",
            image: '../img/reptile-009.png',
            origin: 'Europe (France, Espagne, Portugal, Italie, Balkans, jusqu\'en Iran)',
            description: 'Serpent non venimeux natif d\'Europe, calme et de taille modérée. Excellente pour les terrariophiles européens. Menacée dans certaines régions.',
            characteristics: {
                taille: '60-80 cm (femelles plus longues : jusqu\'à 100 cm)',
                poids: '200-800 g',
                esperanceVie: '15-20 ans (record : 25 ans)',
                taillePortée: '3-15 œufs (ovipare)',
                dimorphisme: 'Femelle : plus longue, mâle : queue plus longue'
            },
            needs: {
                alimentation: 'Souris congelées/décongelées (taille adaptée), petits rongeurs, occasionnellement des œufs de caille. Fréquence : 1 proies tous les 7-10 jours (adulte), 1 proies tous les 5-7 jours (juvénile)',
                espace: 'Terrarium 100x50x50 cm minimum pour un adulte',
                temperature: 'Point chaud : 28-30°C, zone fraîche : 20-24°C, nuit : 18-22°C',
                exercice: 'Cachettes (minimum 2), branches, substrat pour creuser, zone fraîche bien définie',
                uv: 'UVB 2-5% bénéfique',
                humidite: '50-60%'
            },
            health: {
                commonDiseases: ['Infections respiratoires', 'Problèmes de mue', 'Parasites internes', 'Brûlures thermiques'],
                vaccinations: 'Aucun',
                vermifuge: '1-2 fois par an',
                specific: 'Sensible aux variations de température. Hiberne dans la nature (5-6 mois). En captivité, une période de jeûne hivernal peut être bénéfique.'
            },
            behavior: {
                temperament: 'Calme, peu active, timide',
                activity: 'Diurne/crépusculaire, terricole',
                social: 'Solitaires',
                compatibility: {
                    sameSpecies: '❌ (territoriale)',
                    otherReptiles: '❌',
                    handling: '⭐⭐⭐ (supporte la manipulation mais peut être stressée)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10"],
            regulation: 'Certificat de capacité obligatoire (CDC) en France pour la détention. Espèce protégée par la Convention de Berne et la Directive Habitats. Interdiction de prélèvement dans la nature.',
            funFact: 'Son nom vient du collier noir et jaune autour de son cou. Se défend en soufflant et en aplatissant son corps pour paraître plus grande. Chasse principalement des petits mammifères et des lézards dans la nature.',
            advice: 'Budget mensuel : 25-50€ (nourriture, électricité). Prévoir une hibernation artificielle en hiver (12-16°C pendant 8-12 semaines) pour stimuler la reproduction. Éviter les proies trop grosses (risque de régurgitation).'
        }
    ],
    
    jardin: [
        {
            id: 'jardin-001',
            name: 'Carpe Koï',
            scientific: 'Cyprinus carpio',
            category: 'jardin',
            description: 'Poisson d\'ornement coloré pour les bassins.',
            characteristics: { taille: '30-90 cm', temperature: '10-25°C', esperanceVie: '25-50 ans' },
            needs: { espace: 'Bassin minimum 1000L', alimentation: 'Granulés spécifiques' },
            origin: 'Asie de l\'Est (domestiquée)',
            image: '../img/jardin-001.png',
            funFact: 'Peut vivre plus de 50 ans.',
            regulation: 'Aucune réglementation spécifique',
            advice: 'Protéger le bassin contre les prédateurs'
        },
        {
            id: 'jardin-002',
            name: 'Tortue d\'eau',
            scientific: 'Trachemys scripta',
            category: 'jardin',
            description: 'Tortue aquatique populaire et longévive.',
            characteristics: { taille: '15-30 cm', temperature: '20-30°C', esperanceVie: '30-50 ans' },
            needs: { espace: 'Bassin ou aquarium spacieux', alimentation: 'Granulés, légumes, viande' },
            origin: 'Amérique du Nord (Floride)',
            image: '../img/jardin-002.png',
            funFact: 'Certaines espèces sont interdites à la vente en Europe.',
            regulation: 'Certificat de capacité obligatoire pour certaines espèces',
            advice: 'Filtre puissant nécessaire'
        },
        {
            id: 'jardin-003',
            name: 'Écrevisse Américaine',
            scientific: 'Procambarus clarkii',
            category: 'jardin',
            description: 'Crustacé d\'eau douce, très résistant.',
            characteristics: { taille: '10-15 cm', temperature: '15-25°C', esperanceVie: '3-6 ans' },
            needs: { espace: 'Bassin ou aquarium', alimentation: 'Omnivore' },
            origin: 'Amérique du Nord (Louisiane)',
            image: '../img/jardin-003.png',
            funFact: 'Peut régénérer ses pinces.',
            regulation: 'Espèce invasife, réglementée',
            advice: 'Ne pas relâcher dans la nature'
        },
        {
            id: 'jardin-004',
            name: 'Grenouille Verte',
            scientific: 'Pelophylax spp.',
            category: 'jardin',
            description: 'Amphibien commun, utile pour l\'écosystème.',
            characteristics: { taille: '5-10 cm', temperature: '15-25°C', esperanceVie: '5-10 ans' },
            needs: { espace: 'Étang ou mare', alimentation: 'Insectes' },
            origin: 'Europe, Afrique, Asie',
            image: '../img/jardin-004.png',
            funFact: 'Peut sauter jusqu\'à 2 mètres.',
            regulation: 'Protection de certaines espèces',
            advice: 'Éviter les produits chimiques'
        },
        {
            id: 'jardin-005',
            name: 'Axolotl',
            scientific: 'Ambystoma mexicanum',
            category: 'jardin',
            description: 'Amphibien mexicain fascinant, capable de régénération.',
            characteristics: { taille: '15-30 cm', temperature: '14-18°C', esperanceVie: '10-15 ans' },
            needs: { espace: 'Aquarium spécial', alimentation: 'Vers de terre, granulés' },
            origin: 'Mexique (lac Xochimilco)',
            image: '../img/jardin-005.png',
            funFact: 'Peut régénérer des membres entiers.',
            regulation: 'Espèce protégée, certificat obligatoire',
            advice: 'Attention à la température'
        },
        {
            id: 'jardin-006',
            name: 'Criquet migrateur',
            scientific: 'Locusta migratoria',
            category: 'jardin',
            icon: "🦗",
            image: '../img/jardin-006.png',
            origin: 'Monde entier (zones tempérées et tropicales - Afrique, Asie, Europe, Amérique, Australie)',
            description: 'Insecte orthoptère sauteur de la famille des Acrididae, connu pour son chant caractéristique et ses migrations massives. Utilisé comme nourriture vivante pour les reptiles, amphibiens et oiseaux insectivores. Très riche en protéines et lipides.',
            characteristics: {
                taille: '3-5 cm (adulte), 1-2 cm (jeune)',
                poids: '1-3 g',
                temperature: '25-30°C (idéal), 20-35°C (toléré)',
                esperanceVie: '3-5 mois (adulte), 1-2 mois (larve)',
                croissance: 'Rapide (1-2 mois pour atteindre la taille adulte)',
                reproduction: 'Pondeuse prolifique : 50-200 œufs par femelle'
            },
            needs: {
                alimentation: 'Légumes frais 60% (salade, carotte, courgette, poivron), céréales 30% (blé, avoine, maïs), protéines 10% (poudre de lait, levure de bière), compléments vitaminés et minéraux',
                espace: 'Boîte en plastique aérée 40x30x20 cm minimum pour 50 criquets, 60x40x30 cm pour 200',
                temperature: '25-30°C de jour, 20-25°C de nuit',
                humidite: '50-70%',
                eclairage: '12-14h/jour (lampe chauffante si nécessaire)',
                ventilation: 'Bonne aération pour éviter l\'accumulation d\'ammoniac',
                substrat: 'Papier absorbant ou tapis en fibre de coco'
            },
            health: {
                commonDiseases: ['Infections bactériennes (liées à un manque d\'hygiène)', 'Parasites (acariens, nématodes)', 'Carences nutritionnelles', 'Cannibalisme (en cas de surpopulation)'],
                prevention: 'Nettoyage régulier du bac, alimentation équilibrée, densité de population adaptée',
                specific: 'Sensible à l\'ammoniac issu des déjections. Peut devenir cannibale en cas de manque de nourriture ou d\'espace. Durée de vie réduite à basse température.'
            },
            behavior: {
                temperament: 'Actif, sauteur, grégaires',
                activity: 'Diurne, très actif le jour',
                social: 'Groupe (densité : 50-100 individus/m²)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐ (en densité adaptée)',
                    otherInsects: '⭐⭐⭐ (peut cohabiter avec d\'autres insectes)',
                    asFood: '⭐⭐⭐⭐⭐ (excellente nourriture vivante)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Aucune réglementation spécifique pour l\'élevage en captivité. Certains pays régulent l\'importation d\'espèces exotiques.',
            funFact: 'Le criquet mâle produit son chant en frottant ses ailes antérieures l\'une contre l\'autre (stridulation). Ce son peut atteindre 90 décibels et être entendu à plusieurs centaines de mètres. Les criquets migrateurs peuvent former des essaims de plusieurs milliards d\'individus, couvrant des milliers de km². Une seule femelle peut pondre jusqu\'à 200 œufs en une fois.',
            advice: 'Budget initial : 50-150€ (bac, équipements, premiers individus). Budget mensuel : 20-50€ (nourriture, électricité). Durée d\'élevage : 1-2 mois pour obtenir des adultes. Température et humidité stables essentielles pour éviter la mortalité. Éviter les aliments trop humides qui favorisent les moisissures.'
        },
        {
            id: 'jardin-007',
            name: 'Grillon domestique',
            scientific: 'Acheta domesticus',
            category: 'jardin',
            icon: "🦗",
            image: '../img/jardin-007.png',
            origin: 'Asie du Sud-Est (Chine, Thaïlande, Vietnam) - domestiqué et répandu dans le monde entier',
            description: 'Petit insecte orthoptère noir de la famille des Gryllidae, très utilisé comme nourriture vivante en terrariophilie. Riche en protéines (jusqu\'à 70% de son poids sec), lipides et minéraux. Elevage facile et prolifique.',
            characteristics: {
                taille: '1.5-2 cm (adulte)',
                poids: '0.2-0.3 g',
                temperature: '25-30°C (idéal), 20-35°C (toléré)',
                esperanceVie: '2-3 mois (adulte), 1 mois (larve)',
                croissance: 'Très rapide (30-40 jours pour atteindre la taille adulte)',
                reproduction: 'Pondeuse très prolifique : 100-150 œufs par femelle, toutes les 2-3 semaines'
            },
            needs: {
                alimentation: 'Légumes frais 40% (carotte, courgette, salade), céréales 30% (flocons d\'avoine, pain dur), protéines 20% (poudre de lait, granulés pour chats), fruits 10% (pomme, banane), compléments calcium',
                espace: 'Bac en plastique 40x30x20 cm minimum pour 100 grillons, 60x40x30 cm pour 500',
                temperature: '28-30°C de jour, 22-25°C de nuit (chauffage indispensable)',
                humidite: '60-70%',
                eclairage: '12h/jour (pas de lumière directe nécessaire)',
                ventilation: 'Excellente (les grillons ont besoin de beaucoup d\'oxygène)',
                substrat: 'Cartons d\'œufs empilés pour les cachettes et la ponte'
            },
            health: {
                commonDiseases: ['Infections bactériennes', 'Parasites (acariens)', 'Carences en calcium', 'Cannibalisme (larves sur les œufs ou jeunes)', 'Déshydratation'],
                prevention: 'Nettoyage hebdomadaire, substrat sec, alimentation riche en calcium',
                specific: 'Sensible à la déshydratation et aux variations de température. Les œufs ont besoin d\'une humidité de 80% pour éclore. Les larves sont cannibales si la nourriture manque.'
            },
            behavior: {
                temperament: 'Actif, sauteur, grégaires',
                activity: 'Nocturne (plus actif la nuit)',
                social: 'Groupe (densité : 100-200 individus par bac de 40x30x20 cm)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherInsects: '⭐⭐⭐ (peut cohabiter)',
                    asFood: '⭐⭐⭐⭐⭐ (nourriture vivante de choix)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Aucune réglementation spécifique',
            funFact: 'Le grillon domestique est capable de sauter jusqu\'à 20 fois sa taille. Il produit son chant en frottant ses ailes (stridulation), mais il est moins bruyant que le criquet. Une femelle peut pondre jusqu\'à 1 500 œufs au cours de sa vie. Les grillons sont riches en chitine, qui favorise la digestion des reptiles.',
            advice: 'Budget initial : 50-200€ (bac, équipements, chauffage). Budget mensuel : 30-80€ (nourriture, électricité). Production : 100-200 grillons par mois avec un petit élevage. Température constante essentielle (28-30°C). Prévoir plusieurs bacs pour séparer les adultes des jeunes.'
        },
        {
            id: 'jardin-008',
            name: 'Tenebrio molitor (Ver de farine)',
            scientific: 'Tenebrio molitor',
            category: 'jardin',
            icon: "🐛",
            image: '../img/jardin-008.png',
            origin: 'Monde entier (espèce cosmopolite - Europe, Asie, Afrique, Amérique)',
            description: 'Larve du coléoptère Tenebrio molitor, très utilisée comme nourriture vivante en terrariophilie et aquariophilie. Riche en protéines (18-20%), lipides (13-18%) et facile à élever. Stade larvaire très long, ce qui permet un stockage prolongé.',
            characteristics: {
                taille: '2-3 cm (larve adulte), 1-1.5 cm (jeune larve)',
                poids: '0.1-0.2 g (larve)',
                temperature: '20-25°C (idéal), 15-30°C (toléré)',
                esperanceVie: '6-12 mois (larve), 1-2 mois (adulte coléoptère)',
                croissance: 'Lente (3-6 mois pour atteindre la taille adulte)',
                reproduction: 'Pondeuse : 200-400 œufs par femelle'
            },
            needs: {
                alimentation: 'Céréales 60% (son de blé, flocons d\'avoine, farine complète), légumes 20% (carotte, courgette, pomme de terre cuite), protéines 10% (poudre de lait, levure), fruits 5% (pomme, poire), compléments calcium',
                espace: 'Bac en plastique 40x30x15 cm minimum pour 500 vers, 60x40x20 cm pour 2000',
                temperature: '22-25°C (croissance optimale), 15-20°C (ralentit la croissance)',
                humidite: '50-60% (substrat légèrement humide)',
                eclairage: 'Non nécessaire (préfère l\'obscurité)',
                ventilation: 'Modérée (éviter l\'accumulation de CO2)',
                substrat: 'Son de blé ou flocons d\'avoine (5-10 cm d\'épaisseur)'
            },
            health: {
                commonDiseases: ['Moississures (substrat trop humide)', 'Parasites (acariens, mites)', 'Carences nutritionnelles', 'Asphyxie (manque de ventilation)'],
                prevention: 'Substrat propre et sec, aération régulière, contrôle de l\'humidité',
                specific: 'Sensible aux moisissures qui peuvent tuer toute la colonie. Les larves peuvent ronger le plastique. Les coléoptères adultes ne mangent pas et meurent rapidement.'
            },
            behavior: {
                temperament: 'Calme, peu actif, fouisseur',
                activity: 'Nocturne',
                social: 'Groupe (peu territorial)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherInsects: '⭐⭐⭐⭐',
                    asFood: '⭐⭐⭐⭐⭐ (nourriture vivante très populaire)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Aucune réglementation spécifique',
            funFact: 'Le ver de farine peut survivre plusieurs semaines sans nourriture. Il est capable de digérer le polystyrène et certains plastiques. Une fois transformé en coléoptère (scarabée noir), il ne mange plus et vit seulement 1-2 mois. Les larves peuvent être conservées au réfrigérateur (4-8°C) pendant plusieurs semaines pour ralentir leur croissance.',
            advice: 'Budget initial : 50-150€ (bac, substrat, premiers individus). Budget mensuel : 10-30€ (nourriture). Production : 200-500 vers par mois avec un petit élevage. Conserver au frais pour prolonger la durée de vie des larves. Éviter les aliments trop humides.'
        },
        {
            id: 'jardin-009',
            name: 'Gryllus assimilis (Ver grillon)',
            scientific: 'Gryllus assimilis',
            category: 'jardin',
            icon: "🐛",
            image: '../img/jardin-009.png',
            origin: 'Afrique (zones tropicales et subtropicales - Kenya, Tanzanie, Ouganda)',
            description: 'Larve du grillon Gryllus assimilis, utilisé comme nourriture vivante très nutritive. Plus gros et plus riche en protéines que le grillon domestique. Appelé aussi "silent cricket" car il ne chante pas. Très actif et apprécié des reptiles pour stimuler leur instinct de chasse.',
            characteristics: {
                taille: '1.5-3 cm (larve)',
                poids: '0.3-0.5 g',
                temperature: '25-30°C (idéal), 20-35°C (toléré)',
                esperanceVie: '2-3 mois (larve)',
                croissance: 'Rapide (4-6 semaines pour atteindre la taille adulte)',
                reproduction: 'Pondeuse : 50-100 œufs par femelle'
            },
            needs: {
                alimentation: 'Légumes frais 40% (courgette, carotte, poivron), céréales 30% (son, flocons), protéines 20% (poudre de lait, levure), fruits 10%, compléments calcium',
                espace: 'Bac en plastique 40x30x20 cm pour 100-200 vers',
                temperature: '28-30°C (croissance optimale)',
                humidite: '60-70%',
                eclairage: '12h/jour',
                ventilation: 'Excellente',
                substrat: 'Cartons d\'œufs pour les cachettes'
            },
            health: {
                commonDiseases: ['Déshydratation', 'Carences nutritionnelles', 'Cannibalisme', 'Infections bactériennes'],
                prevention: 'Température et humidité stables, alimentation variée, densité adaptée',
                specific: 'Sensible à la déshydratation. Les larves sont très actives et peuvent sauter hors du bac. Moins bruyant que le grillon domestique.'
            },
            behavior: {
                temperament: 'Très actif, sauteur, vorace',
                activity: 'Nocturne/diurne',
                social: 'Groupe',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐',
                    otherInsects: '⭐⭐⭐',
                    asFood: '⭐⭐⭐⭐⭐ (stimule l\'instinct de chasse)'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Aucune réglementation spécifique',
            funFact: 'Gryllus assimilis est incapable de striduler (chanter) contrairement à la plupart des grillons. Il se déplace très rapidement et peut sauter sur de longues distances. Sa valeur nutritionnelle est supérieure à celle du grillon domestique, avec un meilleur ratio protéines/lipides.',
            advice: 'Budget initial : 80-200€ (bac, chauffage, premiers individus). Budget mensuel : 40-100€ (nourriture, électricité). Production : 100-300 vers par mois. Chauffage obligatoire (28-30°C). Prévoir un couvercle pour éviter les évasions.'
        },
        {
            id: 'jardin-010',
            name: 'Osmia cornuta (Abeille solitaire)',
            scientific: 'Osmia cornuta',
            category: 'jardin',
            icon: "🐝",
            image: '../img/jardin-010.png',
            origin: 'Europe (France, Allemagne, Espagne, Italie...), Afrique du Nord, Moyen-Orient - zones tempérées',
            description: 'Abeille solitaire non agressive, excellente pollinisatrice. Contrairement aux abeilles domestiques, elle ne vit pas en colonie mais chaque femelle construit son propre nid. Très facile à attirer dans les jardins et très utile pour la pollinisation des fruits et légumes.',
            characteristics: {
                taille: '1-1.5 cm (femelle), 0.8-1.2 cm (mâle)',
                envergure: '2-2.5 cm',
                poids: '0.1-0.2 g',
                temperature: '10-25°C (activité optimale à 18-22°C)',
                esperanceVie: 'Femelle : 4-6 semaines, Mâle : 2-3 semaines',
                reproduction: '1 génération par an (printemps)'
            },
            needs: {
                alimentation: 'Nectar et pollen 100% (fleurs variées : fruitiers, légumes, plantes sauvages)',
                eau: 'Point d\'eau peu profond (bassin, soucoupe avec cailloux)',
                espace: 'Nid artificiel : hôtel à insectes avec tubes en bambou (diamètre 6-8 mm) ou trous dans le bois (profondeur 10-15 cm)',
                temperature: '15-25°C (éviter les gelées)',
                environnement: 'Jardin avec fleurs variées, sans pesticides',
                social: 'Solitaires (chaque femelle a son propre nid)'
            },
            health: {
                commonDiseases: ['Parasites (acariens, guêpes parasites)', 'Infections fongiques', 'Intoxication (pesticides)'],
                prevention: 'Éviter les pesticides, fournir un habitat propre, visiteurs naturels (oiseaux) pour limiter les parasites',
                specific: 'Pas de soins vétérinaires spécifiques. Sensible aux pesticides même à faible dose.'
            },
            behavior: {
                temperament: 'Calme, non agressive, très active',
                activity: 'Diurne (par temps ensoleillé)',
                social: 'Solitaires',
                compatibility: {
                    withPlants: '⭐⭐⭐⭐⭐ (excellente pollinisatrice)',
                    withHumans: '⭐⭐⭐⭐⭐ (inoffensive)',
                    withOtherBees: '⭐⭐⭐⭐⭐ (cohabitation pacifique)'
                },
                pollination: 'Une seule abeille Osmia peut polliniser autant de fleurs qu\'une ruche de 10 000 abeilles domestiques'
            },
            bloc: ["BC01", "BC02", "BC07", "BC10"],
            regulation: 'Aucune réglementation spécifique en France. Espèce protégée dans certains pays. Interdiction d\'utiliser des pesticides près des nids.',
            funFact: 'L\'Osmia cornuta est l\'une des premières abeilles à sortir au printemps, parfois dès février-mars par temps doux. Elle pollinise les fruitiers (pommier, poirier, cerisier) avant même que les abeilles domestiques ne soient actives. Elle transporte le pollen sur son ventre poilu (pollinisation ventrale), contrairement aux abeilles domestiques qui le transportent sur leurs pattes. Une femelle peut pondre jusqu\'à 20 œufs dans son nid.',
            advice: 'Budget initial : 20-100€ (hôtel à insectes). Budget annuel : 0€ (entretien minimal). Installation : placer le nid face au sud-est, à 1-2m de hauteur, à proximité de fleurs. Periodes d\'activité : mars à juin. Pour favoriser leur installation : planter des fleurs riches en nectar (lavande, romarin, fruitiers).'
        }
    ]
};

// Catégories d'animaux
window.ANIMAL_CATEGORIES = [
    { id: "chien", name: "Chien", icon: "🐕", description: "Tous les aspects liés aux chiens" },
    { id: "chat", name: "Chat", icon: "🐈", description: "Tous les aspects liés aux chats" },
    { id: "oiseau", name: "Oiseau", icon: "🦜", description: "Oiseaux de compagnie" },
    { id: "NAC", name: "Petits mammifères NAC", icon: "🐹", description: "Nouveaux Animaux de Compagnie" },
    { id: "poisson", name: "Aquariophilie", icon: "🐠", description: "Poissons d'eau douce et de mer" },
    { id: "jardin", name: "Jardin aquatique", icon: "🐸", description: "Étangs, bassins et plantes aquatiques" },
    { id: "reptile", name: "Reptiles", icon: "🦎", description: "Tortues, lézards, serpents" },
    { id: "all", name: "Tous les animaux", icon: "🐾", description: "Toutes les catégories" }
];

// ============================================
// BLOCS DE COMPÉTENCES - BAC PRO TCVA
// ============================================

window.BLOCS = [
    { id: "BC01", name: "Accueillir et accompagner le client", icon: "👋", description: "Accueil physique et téléphonique, gestion des réclamations" },
    { id: "BC02", name: "Conseiller et vendre", icon: "💬", description: "Conseil et vente de produits et services" },
    { id: "BC03", name: "Gérer les stocks", icon: "📦", description: "Gestion des stocks et des approvisionnements" },
    { id: "BC04", name: "Participer à la gestion de l'animalerie", icon: "🏪", description: "Gestion administrative et commerciale" },
    { id: "BC05", name: "Conseiller sur les produits", icon: "🛒", description: "Conseil sur les produits d'animalerie" },
    { id: "BC06", name: "Conseiller sur les animaux", icon: "🐾", description: "Conseil sur les animaux et leur entretien" },
    { id: "BC07", name: "Assurer l'hygiène et la sécurité", icon: "🧼", description: "Hygiène, sécurité et normes sanitaires" },
    { id: "BC08", name: "Réceptionner et stocker", icon: "📥", description: "Réception et mise en stockage des marchandises" },
    { id: "BC09", name: "Participer à la gestion commerciale", icon: "📊", description: "Analyse commerciale et gestion" },
    { id: "BC10", name: "Participer à la gestion des animaux", icon: "🐕", description: "Gestion et soin des animaux en animalerie" },
    { id: "BC11", name: "Communiquer avec les professionnels", icon: "📞", description: "Communication avec fournisseurs et partenaires" },
    { id: "BC12", name: "Participer à l'animation commerciale", icon: "🎯", description: "Animation et promotion commerciale" }
];

// Map des blocs principaux pour chaque catégorie
window.CATEGORY_BLOCS = {
    chien: ["BC01", "BC02", "BC05", "BC06", "BC10"],
    chat: ["BC01", "BC02", "BC05", "BC06", "BC10"],
    oiseau: ["BC01", "BC02", "BC05", "BC06", "BC10"],
    NAC: ["BC01", "BC02", "BC05", "BC06", "BC10"],
    poisson: ["BC01", "BC02", "BC05", "BC06", "BC10"],
    jardin: ["BC01", "BC02", "BC05", "BC06", "BC10"],
    reptile: ["BC01", "BC02", "BC05", "BC06", "BC10"]
};

// ============================================
// RÉCOMPENSES & BADGES
// ============================================

// Types de récompenses
window.REWARD_TYPES = {
    BADGE: { name: 'Badge', icon: '🎖️' },
    MEDAL: { name: 'Médaille', icon: '🏅' },
    TROPHY: { name: 'Trophée', icon: '🏆' },
    DIPLOMA: { name: 'Diplôme', icon: '🎓' },
    STAR: { name: 'Étoile', icon: '⭐' }
};

// Niveaux globaux basés sur les points
window.GLOBAL_LEVELS = {
    BEGINNER: { name: 'Débutant', icon: '🐣', threshold: 0, color: '#9E9E9E' },
    NOVICE: { name: 'Novice', icon: '🌱', threshold: 100, color: '#8D6E63' },
    APPRENTICE: { name: 'Apprenti', icon: '👨‍🔧', threshold: 300, color: '#795548' },
    SKILLED: { name: 'Compétent', icon: '💪', threshold: 600, color: '#689F38' },
    EXPERT: { name: 'Expert', icon: '🧠', threshold: 1000, color: '#4CAF50' },
    MASTER: { name: 'Maître', icon: '👑', threshold: 1500, color: '#2196F3' },
    CHAMPION: { name: 'Champion', icon: '🏆', threshold: 2000, color: '#FFD700' },
    LEGEND: { name: 'Légende', icon: '🌟', threshold: 2500, color: '#9C27B0' }
};

// Récompenses (badges) à débloquer
window.REWARDS = {
    // Récompenses de base
    FIRST_STEPS: {
        id: 'RW01',
        name: 'Premiers pas',
        description: 'A étudier votre premier animal',
        icon: '👶',
        type: "BADGE",
        points: 10,
        unlockCondition: { viewedAnimals: 1 }
    },
    EXPLORER: {
        id: 'RW02',
        name: 'Explorateur',
        description: 'A étudié 10 animaux différents',
        icon: '🔍',
        type: "BADGE",
        points: 25,
        unlockCondition: { viewedAnimals: 10 }
    },
    DISCOVERER: {
        id: 'RW03',
        name: 'Découvreur',
        description: 'A étudié 25 animaux différents',
        icon: '🌍',
        type: "BADGE",
        points: 50,
        unlockCondition: { viewedAnimals: 25 }
    },
    
    // Récompenses par catégorie
    DOG_LOVER: {
        id: 'RW04',
        name: 'Amateur de chiens',
        description: 'A étudié tous les chiens',
        icon: '🐕',
        type: "MEDAL",
        points: 100,
        unlockCondition: { category: 'chien', percent: 100 }
    },
    CAT_LOVER: {
        id: 'RW05',
        name: 'Amateur de chats',
        description: 'A étudié tous les chats',
        icon: '🐈',
        type: "MEDAL",
        points: 100,
        unlockCondition: { category: 'chat', percent: 100 }
    },
    BIRD_LOVER: {
        id: 'RW06',
        name: 'Amateur d\'oiseaux',
        description: 'A étudié tous les oiseaux',
        icon: '🦜',
        type: "MEDAL",
        points: 100,
        unlockCondition: { category: 'oiseau', percent: 100 }
    },
    NAC_LOVER: {
        id: 'RW07',
        name: 'Amateur de NAC',
        description: 'A étudié tous les NAC',
        icon: '🐹',
        type: "MEDAL",
        points: 100,
        unlockCondition: { category: 'NAC', percent: 100 }
    },
    FISH_LOVER: {
        id: 'RW08',
        name: 'Amateur de poissons',
        description: 'A étudié tous les poissons',
        icon: '🐠',
        type: "MEDAL",
        points: 100,
        unlockCondition: { category: 'poisson', percent: 100 }
    },
    GARDEN_LOVER: {
        id: 'RW09',
        name: 'Amateur de jardin',
        description: 'A étudié tous les animaux de jardin',
        icon: '🐸',
        type: "MEDAL",
        points: 100,
        unlockCondition: { category: 'jardin', percent: 100 }
    },
    
    // Récompenses par bloc
    BC01_MASTER: {
        id: 'RW10',
        name: 'Maître de l\'accueil',
        description: 'A maîtrisé 100% du bloc BC01',
        icon: '👋',
        type: "TROPHY",
        points: 150,
        unlockCondition: { bloc: 'BC01', percent: 100 }
    },
    BC02_MASTER: {
        id: 'RW11',
        name: 'Maître du conseil',
        description: 'A maîtrisé 100% du bloc BC02',
        icon: '💬',
        type: "TROPHY",
        points: 150,
        unlockCondition: { bloc: 'BC02', percent: 100 }
    },
    BC05_MASTER: {
        id: 'RW12',
        name: 'Maître des produits',
        description: 'A maîtrisé 100% du bloc BC05',
        icon: '🛒',
        type: "TROPHY",
        points: 150,
        unlockCondition: { bloc: 'BC05', percent: 100 }
    },
    BC06_MASTER: {
        id: 'RW13',
        name: 'Maître animalier',
        description: 'A maîtrisé 100% du bloc BC06',
        icon: '🐾',
        type: "TROPHY",
        points: 150,
        unlockCondition: { bloc: 'BC06', percent: 100 }
    },
    BC07_MASTER: {
        id: 'RW14',
        name: 'Maître de l\'hygiène',
        description: 'A maîtrisé 100% du bloc BC07',
        icon: '🧼',
        type: "TROPHY",
        points: 150,
        unlockCondition: { bloc: 'BC07', percent: 100 }
    },
    BC10_MASTER: {
        id: 'RW15',
        name: 'Maître de la gestion',
        description: 'A maîtrisé 100% du bloc BC10',
        icon: '👨‍💼',
        type: "TROPHY",
        points: 150,
        unlockCondition: { bloc: 'BC10', percent: 100 }
    },
    
    // Récompenses globales
    ALL_CATEGORIES: {
        id: 'RW16',
        name: 'Explorateur complet',
        description: 'A étudié au moins un animal de chaque catégorie',
        icon: '🌈',
        type: "TROPHY",
        points: 200,
        unlockCondition: { allCategories: true }
    },
    ALL_BLOCS_50: {
        id: 'RW17',
        name: 'Polyvalent',
        description: 'A atteint 50% de maîtrise dans tous les blocs',
        icon: '🎯',
        type: "TROPHY",
        points: 300,
        unlockCondition: { allBlocs: 50 }
    },
    ALL_BLOCS_100: {
        id: 'RW18',
        name: 'Expert complet',
        description: 'A atteint 100% de maîtrise dans tous les blocs',
        icon: '🌟',
        type: "DIPLOMA",
        points: 1000,
        unlockCondition: { allBlocs: 100 }
    },
    
    // Récompenses spéciales
    PERFECT_SCORE: {
        id: 'RW19',
        name: 'Score parfait',
        description: 'A réussi un quiz avec 100% de bonnes réponses',
        icon: '⭐',
        type: "STAR",
        points: 50,
        unlockCondition: { quizPerfect: true }
    },
    QUIZ_MASTER: {
        id: 'RW20',
        name: 'Maître du quiz',
        description: 'A réussi 10 quiz avec 80% ou plus',
        icon: '🎯',
        type: "STAR",
        points: 200,
        unlockCondition: { quizCount: 10, quizScore: 80 }
    }
};

// ============================================
// DÉFIS PAR BLOC DE COMPÉTENCES
// ============================================

// Niveaux de défis
window.CHALLENGE_LEVELS = {
    BRONZE: { name: 'Bronze', icon: '🥉', threshold: 25, color: '#CD7F32', reward: 'Débutant' },
    SILVER: { name: 'Argent', icon: '🥈', threshold: 50, color: '#C0C0C0', reward: 'Intermédiaire' },
    GOLD: { name: 'Or', icon: '🥇', threshold: 75, color: '#FFD700', reward: 'Avancé' },
    PLATINUM: { name: 'Platine', icon: '🏆', threshold: 100, color: '#E5E4E2', reward: 'Expert' }
};

// Défis par bloc
window.CHALLENGES = [
    {
        id: 'CH01',
        blocId: 'BC01',
        name: 'Maîtriser l\'accueil client',
        description: 'Apprendre à accueillir et accompagner efficacement les clients en animalerie',
        objective: 'Étudier tous les animaux associés au bloc BC01',
        targetCount: 'all', // 'all' signifie tous les animaux du bloc
        difficulty: 'Facile',
        reward: 'Médaille Bronze',
        points: 100,
        icon: '👋'
    },
    {
        id: 'CH02',
        blocId: 'BC01',
        name: 'Devenir expert en accueil',
        description: 'Atteindre 100% de maîtrise pour le bloc Accueillir et accompagner le client',
        objective: '100% de maîtrise du bloc BC01',
        targetCount: 100, // 100% de maîtrise
        difficulty: 'Difficile',
        reward: 'Médaille Platine',
        points: 300,
        icon: '🎖️'
    },
    {
        id: 'CH03',
        blocId: 'BC02',
        name: 'Conseiller comme un pro',
        description: 'Maîtriser les techniques de conseil et de vente',
        objective: 'Étudier 75% des animaux du bloc BC02',
        targetCount: 75,
        difficulty: 'Moyen',
        reward: 'Médaille Argent',
        points: 200,
        icon: '💬'
    },
    {
        id: 'CH04',
        blocId: 'BC02',
        name: 'Vendeur hors pair',
        description: 'Atteindre l\'excellence en conseil et vente',
        objective: '100% de maîtrise du bloc BC02',
        targetCount: 100,
        difficulty: 'Difficile',
        reward: 'Médaille Platine',
        points: 300,
        icon: '💎'
    },
    {
        id: 'CH05',
        blocId: 'BC05',
        name: 'Conseiller sur les produits',
        description: 'Maîtriser le conseil sur les produits d\'animalerie',
        objective: 'Étudier 50% des animaux du bloc BC05',
        targetCount: 50,
        difficulty: 'Facile',
        reward: 'Médaille Bronze',
        points: 100,
        icon: '🛒'
    },
    {
        id: 'CH06',
        blocId: 'BC05',
        name: 'Expert produits',
        description: 'Connaître tous les produits et leurs utilisations',
        objective: '100% de maîtrise du bloc BC05',
        targetCount: 100,
        difficulty: 'Difficile',
        reward: 'Médaille Platine',
        points: 300,
        icon: '🏪'
    },
    {
        id: 'CH07',
        blocId: 'BC06',
        name: 'Spécialiste animalier',
        description: 'Conseiller sur tous les types d\'animaux',
        objective: 'Étudier 50% des animaux du bloc BC06',
        targetCount: 50,
        difficulty: 'Moyen',
        reward: 'Médaille Argent',
        points: 200,
        icon: '🐾'
    },
    {
        id: 'CH08',
        blocId: 'BC06',
        name: 'Encyclopédie animale',
        description: 'Devenir une référence sur les animaux d\'animalerie',
        objective: '100% de maîtrise du bloc BC06',
        targetCount: 100,
        difficulty: 'Difficile',
        reward: 'Médaille Platine',
        points: 300,
        icon: '📚'
    },
    {
        id: 'CH09',
        blocId: 'BC07',
        name: 'Champion de l\'hygiène',
        description: 'Maîtriser les normes d\'hygiène et de sécurité',
        objective: 'Étudier tous les animaux du bloc BC07',
        targetCount: 'all',
        difficulty: 'Facile',
        reward: 'Médaille Bronze',
        points: 100,
        icon: '🧼'
    },
    {
        id: 'CH10',
        blocId: 'BC07',
        name: 'Expert sanitaire',
        description: 'Connaître toutes les normes sanitaires par cœur',
        objective: '100% de maîtrise du bloc BC07',
        targetCount: 100,
        difficulty: 'Moyen',
        reward: 'Médaille Or',
        points: 250,
        icon: '⚕️'
    },
    {
        id: 'CH11',
        blocId: 'BC10',
        name: 'Gestionnaire d\'animaux',
        description: 'Apprendre à gérer et soigner les animaux',
        objective: 'Étudier 50% des animaux du bloc BC10',
        targetCount: 50,
        difficulty: 'Facile',
        reward: 'Médaille Bronze',
        points: 100,
        icon: '🐕'
    },
    {
        id: 'CH12',
        blocId: 'BC10',
        name: 'Responsable animalerie',
        description: 'Maîtriser la gestion complète des animaux',
        objective: '100% de maîtrise du bloc BC10',
        targetCount: 100,
        difficulty: 'Difficile',
        reward: 'Médaille Platine',
        points: 300,
        icon: '👨‍💼'
    },
    {
        id: 'CH13',
        blocId: 'all',
        name: 'Défi Ultimate TCVA',
        description: 'Maîtriser tous les blocs de compétences du Bac Pro TCVA',
        objective: 'Atteindre 80% de maîtrise globale',
        targetCount: 80,
        difficulty: 'Extrême',
        reward: 'Trophée Ultimate 🏆',
        points: 1000,
        icon: '🌟'
    },
    {
        id: 'CH14',
        blocId: 'all',
        name: 'Perfection absolue',
        description: 'Devenir un expert complet en animalerie',
        objective: '100% de maîtrise de tous les animaux',
        targetCount: 100,
        difficulty: 'Légendaire',
        reward: 'Diplôme Virtuel TCVA',
        points: 2000,
        icon: '🎓'
    }
];

// Mapping des blocs spécifiques pour certains animaux (avec réglementation ou particularités)
window.SPECIFIC_ANIMAL_BLOCS = {
    // Animaux nécessitant certificat de capacité
    'oiseau-001': ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10", "BC11"], // Perroquet Gris du Gabon
    'oiseau-004': ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10", "BC11"], // Calao Rhinocéros
    'jardin-002': ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10", "BC11"], // Tortue d'eau
    'jardin-005': ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10", "BC11"], // Axolotl
    'NAC-005': ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10", "BC11"], // Furet
    'NAC-004': ["BC05", "BC06", "BC07", "BC10", "BC11"], // Chinchilla (température spécifique)
    
    // Animaux populaires pour le conseil client (BC01, BC02)
    'chien-001': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Labrador
    'chien-002': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Berger Allemand
    'chien-003': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Caniche
    'chien-004': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Bulldog Français
    'chien-005': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Golden Retriever
    'chat-001': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Chat Européen
    'chat-002': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Persan
    'chat-003': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Siamois
    'chat-004': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Maine Coon
    'chat-005': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Bengal
    
    // Oiseaux populaires
    'oiseau-002': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Canari
    'oiseau-003': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Perruche Ondulée
    'oiseau-005': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Diamant de Gould
    
    // NAC populaires
    'NAC-001': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Lapin Nain
    'NAC-002': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Hamster Doré
    'NAC-003': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Cochon d'Inde
    'NAC-006': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Souris
    'NAC-007': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Rat
    'NAC-008': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Gerbille
    
    // Poissons populaires
    'poisson-001': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Poisson Rouge
    'poisson-002': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Guppy
    'poisson-003': ["BC05", "BC06", "BC07", "BC10"], // Discus (eau très propre)
    'poisson-004': ["BC05", "BC06", "BC07", "BC10"], // Scalaire (aquarium haut)
    'poisson-005': ["BC05", "BC06", "BC07", "BC10"], // Poisson-Clown (aquarium marin)
    
    // Jardin populaires
    'jardin-001': ["BC01", "BC02", "BC05", "BC06", "BC10"], // Carpe Koï
    'jardin-003': ["BC05", "BC06", "BC07", "BC10", "BC11"], // Écrevisse Américaine (espèce invasife)
    'jardin-004': ["BC05", "BC06", "BC10"], // Grenouille Verte
    
    // Blocs supplémentaires pour gestion de rayon (BC03, BC08)
    // Animaux nécessitant une gestion de stock particulière
    'poisson-003': ["BC03", "BC05", "BC06", "BC07", "BC08", "BC10"], // Discus
    'poisson-005': ["BC03", "BC05", "BC06", "BC07", "BC08", "BC10"], // Poisson-Clown
    
    // Animaux pour animation commerciale (BC12)
    'chien-001': ["BC01", "BC02", "BC05", "BC06", "BC10", "BC12"], // Labrador (animation)
    'chat-004': ["BC01", "BC02", "BC05", "BC06", "BC10", "BC12"], // Maine Coon (animation)
    'oiseau-001': ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10", "BC11", "BC12"], // Perroquet Gris (animation)
    'NAC-001': ["BC01", "BC02", "BC05", "BC06", "BC10", "BC12"]  // Lapin Nain (animation)
};