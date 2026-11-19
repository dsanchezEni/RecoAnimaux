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
            icon: "🐕",
            image: '../img/chien-001.png',
            origin: 'Canada (Nouvelle-Écosse, XIXe siècle)',
            description: 'Chien sociable, intelligent et polyvalent. Excellente race pour les familles grâce à son tempérament équilibré. Utilisé comme chien de rapport, de sauvetage, de travail et de compagnie.',
            characteristics: {
                taille: 'Mâle : 56-57 cm, Femelle : 54-56 cm',
                poids: 'Mâle : 27-36 kg, Femelle : 25-32 kg',
                esperanceVie: '10-14 ans (record : 19 ans)',
                maturation: '18-24 mois',
                taillePortée: '5-10 chiots',
                couleurs: 'Noir, chocolat, jaune'
            },
            needs: {
                alimentation: 'Croquettes premium (400-600g/jour pour adulte) ou pâtée de qualité, adaptées à l\'âge et à l\'activité',
                espace: 'Maison avec jardin idéal, adaptable en appartement avec sorties fréquentes (3-4x/jour)',
                exercice: '1-2 heures/jour (promenades, jeux, natation, rapport)',
                socialisation: 'Excellente avec enfants et autres animaux, stimulation mentale indispensable',
                toilettage: 'Brossage 2-3 fois/semaine, toilettage professionnel tous les 2-3 mois',
                education: 'Éducation précoce et ferme recommandée'
            },
            health: {
                commonDiseases: ['Dysplasie de la hanche/du coude', 'Allergies cutanées (dermatite atopique)', 'Cataracte', 'Tumeurs (lymphome, mastocytome)', 'Ostéochondrite dissecante'],
                vaccinations: ['Rage (obligatoire si voyage ou Div 1)', 'DTP (Maladie de Carré, Toux de chenil, Parvovirose)', 'Leptospirose', 'Piropum (selon zone géographique)', 'Toux de chenil (Bordetella)'],
                vermifuge: 'Tous les 3-6 mois selon mode de vie (tous les mois pour les chiots)',
                specific: 'Prédisposition aux problèmes articulaires et aux allergies. Surpoids fréquent si alimentation non contrôlée. Risque de torsion d\'estomac (GDV).'
            },
            behavior: {
                temperament: 'Amical, patient, intelligent, joueur, sociable',
                training: 'Facile à éduquer, répond bien au renforcement positif, apprend rapidement',
                barking: 'Modéré (aboiements pour communiquer ou alerter)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellent avec les enfants)',
                    otherDogs: '⭐⭐⭐⭐⭐',
                    cats: '⭐⭐⭐⭐',
                    alone: '⭐⭐⭐ (ne supporte pas la solitude prolongée)'
                },
                energy: 'Élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce électronique obligatoire en France (loi depuis 1999). Passeport européen obligatoire pour les voyages. LOF (Livre des Origines Français) pour les chiens de race.',
            funFact: 'Race de chien la plus populaire au monde depuis plus de 20 ans. Les Labradors peuvent nager jusqu\'à 2-3 heures sans s\'arrêter. Certains spécimens sont capables de rapporter plus de 100 balles sans se fatiguer. Utilisés comme chiens guides d\'aveugles, chiens de sauvetage en mer, chiens détecteurs (drogues, explosifs), et chiens de thérapie.',
            advice: 'Budget mensuel estimé : 80-120€ (nourriture, assurance, entretien, vétérinaire). Choisir un éleveur sérieux (LOF) pour éviter les problèmes de santé héréditaires. Éviter les exercices intenses avant 12 mois pour protéger les articulations en développement. Brossage régulier pour limiter la perte de poils.'
        },
        {
            id: 'chien-002',
            name: 'Berger Allemand',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🐺",
            image: '../img/chien-002.png',
            origin: 'Allemagne (fin XIXe siècle, issu de croisements de chiens de berger)',
            description: 'Chien de travail polyvalent, loyal, protecteur et extrêmement intelligent. Considéré comme l\'une des races les plus intelligentes au monde. Utilisé comme chien policier, militaire, de sauvetage, de garde et de compagnie.',
            characteristics: {
                taille: 'Mâle : 60-65 cm, Femelle : 55-60 cm',
                poids: 'Mâle : 30-40 kg, Femelle : 22-32 kg',
                esperanceVie: '9-13 ans (record : 18 ans)',
                maturation: '24-36 mois',
                taillePortée: '4-9 chiots',
                couleurs: 'Noir et feu, sable et feu, noir unicolore'
            },
            needs: {
                alimentation: 'Alimentation riche en protéines (25-30%) et en lipides (15-20%), croquettes premium ou BARF (alimentation crue). 500-700g/jour pour un adulte.',
                espace: 'Besoin d\'espace important, maison avec grand jardin idéal. Peut vivre en appartement avec sorties très fréquentes.',
                exercice: '2 heures minimum/jour (promenades, jeux, entraînement, travail), stimulation mentale obligatoire',
                socialisation: 'Excellente avec sa famille, méfiante avec les étrangers (bon gardien)',
                toilettage: 'Brossage 2-3 fois/semaine, mue importante 2 fois par an',
                education: 'Éducation ferme et cohérente indispensable, dressage possible pour de nombreuses tâches'
            },
            health: {
                commonDiseases: ['Dysplasie de la hanche/du coude (très fréquente)', 'Myélopathie dégénérative (MND)', 'Dilatation-torsion de l\'estomac (GDV)', 'Allergies cutanées', 'Panostéite (chez les jeunes)', 'Exostose cartilagineuse'],
                vaccinations: ['DTP (obligatoire)', 'Rage (si voyage)', 'Leptospirose', 'Piropum', 'Toux de chenil', 'Coronavirus canin (optionnel)'],
                vermifuge: 'Tous les 3 mois (tous les mois pour les chiots)',
                specific: 'Prédisposition génétique très forte aux problèmes articulaires. Espérance de vie réduite par rapport à d\'autres races de cette taille. Problèmes digestifs fréquents. Sensible aux variations de température.'
            },
            behavior: {
                temperament: 'Loyal, intelligent, protecteur, courageux, équilibré, travailleur',
                training: 'Excellente capacité d\'apprentissage, utilisé dans de nombreux domaines (police, armée, sauvetage, garde)',
                barking: 'Modéré à élevé (aboiements pour alerter)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellent avec les enfants s\'il est bien socialisé)',
                    otherDogs: '⭐⭐⭐⭐',
                    cats: '⭐⭐⭐',
                    alone: '⭐⭐ (peut souffrir d\'anxiété de séparation)'
                },
                energy: 'Très élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF obligatoire pour les chiens de race. Réglementation spécifique pour les chiens de catégorie 1 et 2 (non concerné par le Berger Allemand standard).',
            funFact: 'Considéré comme le chien le plus intelligent au monde selon le classement de Stanley Coren. Capable d\'apprendre un mot nouveau après seulement 5 répétitions. Utilisé par les douanes pour détecter les stupéfiants, par les pompiers pour le sauvetage, et par l\'armée pour diverses missions. Le premier chien guide d\'aveugle était un Berger Allemand nommé Buddy en 1928.',
            advice: 'Budget mensuel estimé : 100-150€. Choisir un éleveur sérieux qui fait des tests de santé (hanches, coudes, cœur). Éviter les exercices intenses avant 2 ans. Éducation précoce et socialisation indispensables. Brossage régulier pendant les périodes de mue.'
        },
        {
            id: 'chien-003',
            name: 'Caniche',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🩰",
            image: '../img/chien-003.png',
            origin: 'France/Allemagne (race ancienne, développée pour la chasse aux canards dans les marais)',
            description: 'Chien élégant, intelligent et hypoallergénique, disponible en trois tailles (toy, moyen, standard). Connu pour son allure fière et son pelage bouclé ou cordé. Utilisé comme chien de compagnie, de chasse, de spectacle et de travail.',
            characteristics: {
                taille: 'Toy : 24-28 cm, Moyen : 35-45 cm, Standard : 45-60 cm',
                poids: 'Toy : 3-4 kg, Moyen : 7-10 kg, Standard : 20-32 kg',
                esperanceVie: '12-15 ans (Toy : 14-16 ans, Standard : 12-14 ans)',
                maturation: '12-18 mois',
                taillePortée: '1-8 chiots (variable selon la taille)',
                couleurs: 'Noir, blanc, marron, abricot, gris, rouge, parti-colore'
            },
            needs: {
                alimentation: 'Croquettes ou pâtée de qualité adaptées à la taille, 2-3% du poids corporel/jour. Éviter les aliments gras.',
                espace: 'S\'adapte très bien à la vie en appartement, mais a besoin de sorties quotidiennes',
                exercice: '30 min à 1 heure/jour (selon la taille), jeux de réflexion, dressage',
                socialisation: 'Excellente avec les enfants et autres animaux, très sociable',
                toilettage: 'Toilettage professionnel toutes les 6-8 semaines indispensable, brossage quotidien pour éviter les nœuds',
                education: 'Très facile à éduquer, apprend rapidement les tours et les commandes'
            },
            health: {
                commonDiseases: ['Dysplasie de la hanche (surtout chez les standards)', 'Atrophie progressive de la rétine (APR)', 'Épilepsie', 'Maladie de Legg-Calvé-Perthes', 'Hypothyroïdie', 'Problèmes dentaires'],
                vaccinations: ['DTP (obligatoire)', 'Rage (si voyage)', 'Leptospirose', 'Toux de chenil'],
                vermifuge: 'Tous les 3-6 mois',
                specific: 'Prédisposition aux problèmes oculaires et cutanés. Les Caniches standards peuvent avoir des problèmes articulaires. Sensible aux variations de température (surtout les toys).'
            },
            behavior: {
                temperament: 'Intelligent, élégant, sociable, joyeux, affectueux, orgueilleux',
                training: 'Excellente capacité d\'apprentissage, souvent utilisé dans les spectacles de dressage',
                barking: 'Modéré (aboiements pour communiquer)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherDogs: '⭐⭐⭐⭐⭐',
                    cats: '⭐⭐⭐⭐⭐',
                    alone: '⭐⭐⭐ (peut souffrir de solitude)'
                },
                energy: 'Modérée à élevée (variable selon la taille)'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF pour les chiens de race. Pas de réglementation spécifique.',
            funFact: 'Le Caniche est souvent utilisé pour créer des races hybrides dites "hypoallergéniques" comme le Labradoodle ou le Cockapoo. Son pelage bouclé lui donne un aspect de "peluche vivante". Les Caniches ont été utilisés comme chiens de guerre pendant la Seconde Guerre mondiale. Ils excellent dans de nombreux sports canins comme l\'agility, l\'obéissance et le canicross.',
            advice: 'Budget mensuel estimé : 60-120€ (variable selon la taille). Choisir un toiletteur expérimenté avec les Caniches. Éviter de raser complètement le pelage en été (protection contre les coups de soleil). Socialisation précoce indispensable.'
        },
        {
            id: 'chien-004',
            name: 'Bulldog Français',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🐶",
            image: '../img/chien-004.png',
            origin: 'France (fin XIXe siècle, issu de croisements entre Bulldogs anglais et terriers français)',
            description: 'Petit chien musclé, compact et affectueux, reconnaissable à ses oreilles de chauve-souris et son visage aplati. Excellente race pour la vie en appartement et les familles. Très populaire en France.',
            characteristics: {
                taille: '27-35 cm (au garrot)',
                poids: 'Mâle : 9-14 kg, Femelle : 8-13 kg',
                esperanceVie: '10-12 ans',
                maturation: '12-18 mois',
                taillePortée: '3-5 chiots (accouchements souvent par césarienne)',
                couleurs: 'Bringé, fauve, blanc bringé, blanc fauve'
            },
            needs: {
                alimentation: 'Croquettes de qualité premium (250-350g/jour), adaptées aux chiens brachycéphales. Attention à l\'obésité (risque élevé).',
                espace: 'Parfaitement adapté à la vie en appartement, ne nécessite pas de jardin',
                exercice: '30-45 min/jour (promenades courtes et fréquentes), éviter les exercices intenses',
                socialisation: 'Excellente avec les enfants et autres animaux, très sociable et affectueux',
                toilettage: 'Brossage 1-2 fois/semaine, nettoyage des plis cutanés (visage) quotidien',
                education: 'Éducation patiente et positive, sensible aux punitions'
            },
            health: {
                commonDiseases: ['Syndrome brachycéphale (problèmes respiratoires)', 'Dermatite des plis cutanés', 'Allergies cutanées', 'Problèmes oculaires (corne sèche)', 'Hernie discale', 'Dysplasie de la hanche', 'Problèmes dentaires'],
                vaccinations: ['DTP (obligatoire)', 'Rage (si voyage)', 'Leptospirose', 'Toux de chenil'],
                vermifuge: 'Tous les 3-6 mois',
                specific: 'Problèmes respiratoires fréquents dus au visage aplati (ronflements, intolérance à l\'effort, coup de chaleur). Accouchements souvent difficiles (césarienne dans 80% des cas). Sensible aux températures extrêmes (chaud et froid).'
            },
            behavior: {
                temperament: 'Joueur, affectueux, calme, sociable, têtu, amusant',
                training: 'Facile à éduquer mais peut être têtu, répond bien au renforcement positif',
                barking: 'Faible à modéré (ronflements bruyants)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellent avec les enfants)',
                    otherDogs: '⭐⭐⭐⭐',
                    cats: '⭐⭐⭐⭐⭐',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude)'
                },
                energy: 'Faible à modérée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF pour les chiens de race. Pas de réglementation spécifique.',
            funFact: 'L\'une des races de chiens les plus populaires en France. Son nom vient de son origine (croissement avec des Bulldogs anglais) et de sa popularité à Paris. Les Bulldogs Français sont incapables de nager à cause de leur morphologie. Ils font partie des chiens les plus « ronfleurs » au monde. Certains spécimens ont été vendus pour des sommes records (plus de 10 000€).',
            advice: 'Budget mensuel estimé : 80-120€. Éviter les températures > 25°C (risque de coup de chaleur). Ne pas faire reproduire sa femelle sans suivi vétérinaire (césarienne quasi systématique). Utiliser un harnais plutôt qu\'un collier pour éviter les problèmes respiratoires. Nettoyer régulièrement les plis du visage pour éviter les infections.'
        },
        {
            id: 'chien-005',
            name: 'Golden Retriever',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🏆",
            image: '../img/chien-005.png',
            origin: 'Royaume-Uni (Écosse, milieu du XIXe siècle)',
            description: 'Chien doux, patient, sociable et extrêmement intelligent. Excellente race pour les familles. Considéré comme l\'un des meilleurs chiens pour les enfants. Utilisé comme chien de rapport, chien guide, chien de sauvetage, chien de thérapie et chien de compagnie.',
            characteristics: {
                taille: 'Mâle : 56-61 cm, Femelle : 51-56 cm',
                poids: 'Mâle : 29-34 kg, Femelle : 25-29 kg',
                esperanceVie: '10-12 ans',
                maturation: '18-24 mois',
                taillePortée: '6-8 chiots'
            },
            needs: {
                alimentation: 'Croquettes premium (400-600g/jour) riches en protéines et oméga-3',
                espace: 'Maison avec jardin idéale, adaptable en appartement avec sorties fréquentes',
                exercice: '1-2 heures/jour (promenades, jeux de rapport, natation)',
                socialisation: 'Excellente avec enfants et autres animaux',
                toilettage: 'Brossage 2-3 fois/semaine, toilettage pro tous les 2-3 mois',
                education: 'Facile à éduquer, renforcement positif'
            },
            health: {
                commonDiseases: ['Dysplasie hanche/coude', 'Allergies cutanées', 'Cataracte', 'Tumeurs', 'MBD'],
                vaccinations: ['DTP (obligatoire)', 'Rage (si voyage)', 'Leptospirose', 'Piropum'],
                vermifuge: 'Tous les 3-6 mois',
                specific: 'Prédisposition aux problèmes articulaires et cancers. Sensible aux allergies.'
            },
            behavior: {
                temperament: 'Doux, patient, sociable, intelligent, joueur, affectueux',
                training: 'Excellente capacité, 4ème race la plus intelligente',
                barking: 'Modéré',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherDogs: '⭐⭐⭐⭐⭐',
                    cats: '⭐⭐⭐⭐⭐',
                    alone: '⭐⭐'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Puce obligatoire, LOF pour la race',
            funFact: 'Race la plus populaire au monde. Excellents nageurs. Utilisés comme chiens guides depuis 1920.',
            advice: 'Budget mensuel : 100-150€. Choisir un éleveur sérieux. Éviter les escaliers avant 12 mois.'
        },
        {
            id: 'chien-006',
            name: 'Berger Australien',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🌵",
            image: '../img/chien-006.png',
            origin: 'États-Unis',
            description: 'Chien de berger intelligent, énergique et polyvalent. Excellente pour les activités sportives.',
            characteristics: {
                taille: '46-58 cm',
                poids: '18-30 kg',
                esperanceVie: '12-15 ans',
                maturation: '24-36 mois'
            },
            needs: {
                alimentation: 'Croquettes riches en protéines (25-30%)',
                espace: 'Maison avec jardin obligatoire',
                exercice: '2-3 heures/jour minimum',
                socialisation: 'Excellente avec sa famille',
                toilettage: 'Brossage 2-3 fois/semaine',
                education: 'Éducation ferme et stimulation mentale indispensable'
            },
            health: {
                commonDiseases: ['Dysplasie hanche/coude', 'Épilepsie', 'Surdité congénitale', 'APR', 'Allergies'],
                vaccinations: ['DTP', 'Rage (si voyage)', 'Leptospirose'],
                vermifuge: 'Tous les 3 mois',
                specific: 'Prédisposition aux problèmes oculaires et neurologiques'
            },
            behavior: {
                temperament: 'Intelligent, énergique, loyal, travailleur, sensible',
                training: 'Excellente capacité, dans top 20 races intelligentes',
                barking: 'Modéré à élevé',
                compatibility: {
                    children: '⭐⭐⭐⭐',
                    otherDogs: '⭐⭐⭐⭐',
                    cats: '⭐⭐⭐',
                    alone: '⭐⭐'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Puce obligatoire, LOF pour la race',
            funFact: 'Développé aux USA, pas en Australie. Peut sauter 2m de haut. Excellente en agility.',
            advice: 'Budget mensuel : 100-150€. Éducation précoce indispensable. Nécessite un maître actif.'
        },
        {
            id: 'chien-007',
            name: 'Chihuahua',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🌶️",
            image: '../img/chien-007.png',
            origin: 'Mexique',
            description: 'Plus petite race de chien au monde, vivace et loyal. Très attaché à son propriétaire.',
            characteristics: {
                taille: '15-23 cm',
                poids: '1-3 kg',
                esperanceVie: '12-20 ans',
                maturation: '10-12 mois'
            },
            needs: {
                alimentation: 'Croquettes premium pour petits chiens (20-40g/jour)',
                espace: 'Adapté à la vie en appartement',
                exercice: '30-45 min/jour',
                socialisation: 'Socialisation précoce indispensable',
                toilettage: 'Brossage 1-2 fois/semaine',
                education: 'Éducation patiente et ferme'
            },
            health: {
                commonDiseases: ['Luxation rotule', 'Problèmes dentaires', 'Hypoglycémie', 'Hydrocéphalie'],
                vaccinations: ['DTP', 'Rage (si voyage)', 'Leptospirose'],
                vermifuge: 'Tous les 3-6 mois',
                specific: 'Sensible au froid, os fragiles'
            },
            behavior: {
                temperament: 'Vif, loyal, audacieux, têtu, affectueux',
                training: 'Intelligent mais peut être têtu',
                barking: 'Modéré à élevé',
                compatibility: {
                    children: '⭐⭐⭐ (fragile)',
                    otherDogs: '⭐⭐',
                    cats: '⭐⭐⭐',
                    alone: '⭐⭐⭐⭐'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Puce obligatoire, LOF pour la race',
            funFact: 'Descendant du Techichi aztèque. Peut tenir tête à des chiens plus grands.',
            advice: 'Budget mensuel : 50-100€. Prévoir des vêtements d\'hiver. Socialisation précoce.'
        },
        {
            id: 'chien-008',
            name: 'Border Collie',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🧠",
            image: '../img/chien-008.png',
            origin: 'Royaume-Uni',
            description: 'Chien de berger extrêmement intelligent et énergique. Considéré comme le chien le plus intelligent au monde.',
            characteristics: {
                taille: '46-56 cm',
                poids: '12-20 kg',
                esperanceVie: '12-15 ans',
                maturation: '18-24 mois'
            },
            needs: {
                alimentation: 'Croquettes haut de gamme (300-450g/jour)',
                espace: 'Maison avec grand jardin obligatoire',
                exercice: '3-4 heures/jour minimum',
                socialisation: 'Excellente avec sa famille',
                toilettage: 'Brossage 2-3 fois/semaine',
                education: 'Éducation ferme et stimulation mentale indispensable'
            },
            health: {
                commonDiseases: ['Dysplasie hanche', 'Épilepsie', 'CEO', 'APR', 'Surdité congénitale', 'MDR1'],
                vaccinations: ['DTP', 'Rage (si voyage)', 'Leptospirose'],
                vermifuge: 'Tous les 3 mois',
                specific: 'Prédisposition aux problèmes oculaires et neurologiques. Sensibilité aux médicaments.'
            },
            behavior: {
                temperament: 'Intelligent, énergique, travailleur, sensible, loyal',
                training: 'Excellente capacité, N°1 au monde pour l\'intelligence',
                barking: 'Modéré',
                compatibility: {
                    children: '⭐⭐⭐⭐',
                    otherDogs: '⭐⭐⭐⭐',
                    cats: '⭐⭐⭐',
                    alone: '⭐'
                }
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Puce obligatoire, LOF pour la race',
            funFact: 'Peut apprendre 1000 mots. Excellente en agility. Capable de travailler 10h/jour.',
            advice: 'Budget mensuel : 120-200€. Éducation précoce indispensable. Nécessite un maître expérimenté.'
        },
        {
            id: 'chien-009',
            name: 'Jack Russell Terrier',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🐿️",
            image: '../img/chien-009.png',
            origin: 'Royaume-Uni (XIXe siècle, développé par le Révérend John Russell pour la chasse au renard)',
            description: 'Petit chien de chasse énergique, courageux et tenace. Très affectueux avec sa famille. Connu pour son instinct de chasse très développé et son tempérament fougueux. Excellente race pour les maîtres actifs.',
            characteristics: {
                taille: '25-30 cm (au garrot)',
                poids: '5-7 kg',
                esperanceVie: '13-16 ans (record : 21 ans)',
                maturation: '12-18 mois',
                taillePortée: '4-8 chiots'
            },
            needs: {
                alimentation: 'Croquettes adaptées aux petits chiens actifs (150-250g/jour), riches en protéines (28-32%)',
                espace: 'Adaptable mais besoin de sorties très fréquentes (4-5x/jour). jardin sécurisé obligatoire (risque de fugue)',
                exercice: '2 heures/jour minimum (promenades, jeux, stimulation mentale, travail de pistage)',
                socialisation: 'Bonne avec sa famille, peut être méfiant avec les étrangers',
                toilettage: 'Brossage 1-2 fois/semaine (poil court ou broken)',
                education: 'Éducation ferme et cohérente nécessaire. Instinct de prédation fort à canaliser.'
            },
            health: {
                commonDiseases: ['Luxation de la rotule', 'Surdité congénitale (12% des individus)', 'Ataxie cérébelleuse', 'Syndrome de Legg-Calvé-Perthes', 'Problèmes oculaires (cataracte, atrophie rétinienne)', 'Allergies cutanées'],
                vaccinations: ['DTP - obligatoire', 'Rage - si voyage', 'Leptospirose - recommandée', 'Toux de chenil - recommandée'],
                vermifuge: 'Tous les 3 mois',
                specific: 'Prédisposition aux problèmes de patella (luxation). Risque de surdité congénitale (éviter les croisements entre sujets sourds). Très résistant malgré sa petite taille.'
            },
            behavior: {
                temperament: 'Joyeux, courageux, tenace, énergique, intelligent, vif, parfois têtu',
                training: 'Intelligent mais peut être difficile à éduquer à cause de son tempérament indépendant. Répond bien au renforcement positif.',
                barking: 'Élevé (aboiements fréquents, surtout en chasse ou pour alerter)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (bon avec les enfants s\'il est bien éduqué)',
                    otherDogs: '⭐⭐ (peut être dominant ou agressif avec les autres chiens)',
                    cats: '⭐ (instinct de prédation très fort)',
                    alone: '⭐⭐⭐ (supporte la solitude si bien fatigué)'
                },
                energy: 'Très élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF pour les chiens de race. Pas de réglementation spécifique.',
            funFact: 'Le Jack Russell Terrier a été développé pour chasser le renard dans son terrier. Il est capable de creuser très rapidement pour suivre sa proie. Certains spécimens peuvent creuser un trou de 1 mètre de profondeur en quelques minutes. Ils ont été utilisés pour chasser les rats dans les égouts de Paris. Malgré leur petite taille, ils sont capables de tenir tête à des chiens beaucoup plus grands. Certains Jack Russell ont été formés pour détecter des drogues ou des explosifs.',
            advice: 'Budget mensuel estimé : 60-100€ (nourriture : 30-50€, assurance : 15-30€, activités : 15-20€). Budget annuel vétérinaire : 300-600€. Choisir un éleveur sérieux qui fait des tests de santé (audition, patella, yeux). Prévoir un jardin très sécurisé (grillage enterré à 50 cm de profondeur). Éducation ferme indispensable pour canaliser son énergie. socialisation précoce avec d\'autres chiens.'
        },
        {
            id: 'chien-010',
            name: 'Shar Pei',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🐉",
            image: '../img/chien-010.png',
            origin: 'Chine (Dynastie Han, il y a plus de 2000 ans - région de Dah Let (Guangdong))',
            description: 'Chien chinois ancien reconnaissable à ses plis cutanés profonds et son museau en forme de hippocampe. Calme, indépendant et loyal. Utilisé à l\'origine comme chien de garde, de chasse et de combat.',
            characteristics: {
                taille: '44-51 cm',
                poids: '18-30 kg',
                esperanceVie: '9-11 ans (record : 15 ans)',
                maturation: '18-24 mois',
                taillePortée: '3-6 chiots'
            },
            needs: {
                alimentation: 'Croquettes de qualité (300-500g/jour), attention aux allergies (prédisposition aux allergies cutanées et alimentaires)',
                espace: 'Adapté à la vie en appartement, mais a besoin de sorties quotidiennes',
                exercice: '1 heure/jour (promenades, jeux modérés)',
                socialisation: 'Bonne avec sa famille, peut être distant avec les étrangers',
                toilettage: 'Brossage 2-3 fois/semaine, nettoyage quotidien des plis cutanés',
                education: 'Éducation patiente et ferme. Peut être têtu.'
            },
            health: {
                commonDiseases: ['Amylose rénale (maladie la plus fréquente et grave)', 'Dermatite des plis cutanés', 'Allergies cutanées et alimentaires', 'Problèmes oculaires (entropion, ectropion)', 'Ostéochondrite dissecante', 'Hypothyroïdie', 'Fièvre familiale du Shar Pei'],
                vaccinations: ['DTP - obligatoire', 'Rage - si voyage', 'Leptospirose - recommandée'],
                vermifuge: 'Tous les 3-6 mois',
                specific: 'Prédisposition très forte aux problèmes de peau (plis cutanés) et rénaux (amylose). Sensible aux allergies. Les plis cutanés nécessitent un entretien rigoureux pour éviter les infections. Fièvre familiale du Shar Pei (maladie auto-inflammatoire).'
            },
            behavior: {
                temperament: 'Calme, indépendant, loyal, digne, réservé, sérieux, affectueux avec sa famille',
                training: 'Peut être difficile à éduquer à cause de son caractère indépendant. Répond bien à une éducation ferme et patiente.',
                barking: 'Faible à modéré',
                compatibility: {
                    children: '⭐⭐⭐ (bon avec les enfants s\'il est bien socialisé)',
                    otherDogs: '⭐⭐⭐',
                    cats: '⭐⭐⭐',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude)'
                },
                energy: 'Modérée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF pour les chiens de race. Pas de réglementation spécifique.',
            funFact: 'Le Shar Pei est l\'une des races de chiens les plus anciennes au monde (plus de 2000 ans d\'histoire). Son nom signifie "peau de sable" en chinois, en référence à son pelage sableux et ses plis. À la naissance, les chiots ont encore plus de plis que les adultes. Au XIXe siècle, les Shar Peis étaient utilisés pour les combats de chiens en Chine. Dans les années 1970, la race a failli disparaître et a été sauvée grâce à un éleveur de Hong Kong.',
            advice: 'Budget mensuel estimé : 80-120€ (nourriture : 40-60€, assurance : 20-40€, soins des plis : 20-20€). Budget annuel vétérinaire : 400-800€. Choisir un éleveur sérieux qui fait des tests de santé (reins, peau, yeux). Nettoyage quotidien des plis avec un lingette humide ou un antiseptique doux. Éviter les températures extrêmes (sensible à la chaleur).'
        },
        {
            id: 'chien-011',
            name: 'Dogue Allemand',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🏰",
            image: '../img/chien-011.png',
            origin: 'Allemagne (XIXe siècle, issu de croisements entre Mastiffs et Lévriers)',
            description: 'Plus grand chien du monde, doux et affectueux malgré sa taille imposante. Connu pour son élégance et son allure majestueuse. Excellente race pour les familles avec de l\'espace. Utilisé comme chien de garde et de compagnie.',
            characteristics: {
                taille: 'Mâle : 80-90 cm, Femelle : 71-80 cm',
                poids: 'Mâle : 54-90 kg, Femelle : 45-68 kg',
                esperanceVie: '6-10 ans (record : 13 ans)',
                maturation: '24-36 mois',
                taillePortée: '6-10 chiots'
            },
            needs: {
                alimentation: 'Quantité importante de nourriture de qualité (800-1500g/jour pour adulte), croquettes riches en protéines (24-28%)',
                espace: 'Maison avec grand espace obligatoire (intérieur et extérieur). Ne supporte pas la vie en appartement.',
                exercice: '1-2 heures/jour (promenades, jeux modérés - éviter les exercices trop intenses)',
                socialisation: 'Excellente avec sa famille, peut être méfiant avec les étrangers',
                toilettage: 'Brossage 2-3 fois/semaine, mue modérée',
                education: 'Éducation douce mais ferme. Socialisation précoce indispensable.'
            },
            health: {
                commonDiseases: ['Dilatation-torsion de l\'estomac (GDV) - très fréquent', 'Dysplasie de la hanche', 'Cardiomyopathie', 'Ostéosarcome (cancer des os)', 'Hypothyroïdie', 'Problèmes articulaires', 'Syndrome de Wobbler'],
                vaccinations: ['DTP - obligatoire', 'Rage - si voyage', 'Leptospirose - recommandée'],
                vermifuge: 'Tous les 3 mois',
                specific: 'Prédisposition très forte aux problèmes cardiaques et osseux liés à sa taille. Espérance de vie courte par rapport à d\'autres races. Risque très élevé de torsion d\'estomac (GDV) - à nourrir en plusieurs petits repas par jour. Sensible aux variations de température.'
            },
            behavior: {
                temperament: 'Doux, amical, patient, calme, protecteur, loyal, affectueux',
                training: 'Facile à éduquer malgré sa taille. Très sensible aux punitions.',
                barking: 'Modéré (voix grave et profonde)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellent avec les enfants s\'il est bien éduqué)',
                    otherDogs: '⭐⭐⭐⭐',
                    cats: '⭐⭐⭐⭐',
                    alone: '⭐⭐ (peut souffrir d\'anxiété de séparation)'
                },
                energy: 'Modérée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF pour les chiens de race. Pas de réglementation spécifique.',
            funFact: 'Le Dogue Allemand détient le record du monde du plus grand chien jamais enregistré : Zeus, qui mesurait 111,8 cm au garrot (2011). Malgré sa taille, c\'est l\'une des races les plus douces et affectueuses. Ils sont souvent appelés "géants gentils". Certains Dogues Allemands ont été utilisés comme chiens de sauvetage en montagne. Ils peuvent atteindre une vitesse de 48 km/h. La race a failli disparaître après la Seconde Guerre mondiale.',
            advice: 'Budget mensuel estimé : 150-250€ (nourriture : 100-150€, assurance : 30-50€, entretien : 20-50€). Budget annuel vétérinaire : 800-1500€. Choisir un éleveur sérieux qui fait des tests de santé (cœur, hanches, coudes). Prévoir un lit très grand et des gamelles surélevées. Éviter les escaliers avant 2 ans. Utiliser un harnais pour les promenades (éviter la traction sur le cou).'
        },
        {
            id: 'chien-012',
            name: 'Carlin',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "👑",
            image: '../img/chien-012.png',
            origin: 'Chine (Dynastie Ming, il y a plus de 400 ans - chien de compagnie des empereurs chinois)',
            description: 'Petit chien trapu et compact avec un visage ridé et un nez écrasé (museau brachycéphale). Joyeux, sociable et parfait pour la vie en appartement. Excellente race pour les familles et les personnes âgées.',
            characteristics: {
                taille: '25-33 cm',
                poids: '6-8 kg',
                esperanceVie: '12-15 ans',
                maturation: '12-18 mois',
                taillePortée: '3-5 chiots (accouchements souvent par césarienne)'
            },
            needs: {
                alimentation: 'Petites portions de qualité (100-150g/jour), adaptées aux chiens brachycéphales. Attention à l\'obésité.',
                espace: 'Parfaitement adapté à la vie en appartement. Très petit espace nécessaire.',
                exercice: '30-45 min/jour (promenades courtes et fréquentes, jeux modérés). Éviter les exercices intenses.',
                socialisation: 'Excellente avec les enfants et autres animaux, très sociable et affectueux',
                toilettage: 'Brossage 1-2 fois/semaine, nettoyage quotidien des plis du visage',
                education: 'Éducation patiente et positive. Sensible aux punitions.'
            },
            health: {
                commonDiseases: ['Syndrome brachycéphale (problèmes respiratoires - le plus fréquent)', 'Dermatite des plis cutanés', 'Problèmes oculaires (cornée sèche, ulcère cornéen)', 'Luxation de la rotule', 'Hernie discale', 'Problèmes dentaires', 'Ostéochondrite dissecante'],
                vaccinations: ['DTP - obligatoire', 'Rage - si voyage', 'Leptospirose - recommandée', 'Toux de chenil - recommandée'],
                vermifuge: 'Tous les 3-6 mois',
                specific: 'Problèmes respiratoires fréquents dus au visage aplati (ronflements, intolérance à l\'effort, coup de chaleur). Accouchements souvent difficiles (césarienne dans 80% des cas). Sensible aux températures extrêmes (chaud et froid).'
            },
            behavior: {
                temperament: 'Joyeux, sociable, parfait pour les enfants, affectueux, calme, têtu, amusant, peu sportif',
                training: 'Facile à éduquer mais peut être têtu. Répond très bien au renforcement positif.',
                barking: 'Faible (ronflements bruyants fréquents)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (l\'une des meilleures races pour les enfants)',
                    otherDogs: '⭐⭐⭐⭐',
                    cats: '⭐⭐⭐⭐⭐',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude)'
                },
                energy: 'Faible'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF pour les chiens de race. Pas de réglementation spécifique.',
            funFact: 'Le Carlin était le chien préféré des empereurs chinois de la dynastie Ming. Il a été introduit en Europe par des marchands hollandais au XVIIe siècle. Son visage ridé lui donne une expression unique, presque humaine. Les Carlins sont incapables de nager à cause de leur morphologie. Ils font partie des chiens les plus "ronfleurs" au monde. Certains Carlins ont été vendus pour des sommes records (plus de 10 000€).',
            advice: 'Budget mensuel estimé : 60-100€ (nourriture : 30-40€, assurance : 20-40€). Budget annuel vétérinaire : 400-800€. Éviter les températures > 25°C (risque de coup de chaleur). Ne pas faire reproduire sa femelle sans suivi vétérinaire (césarienne quasi systématique). Utiliser un harnais plutôt qu\'un collier pour éviter les problèmes respiratoires. Nettoyer régulièrement les plis du visage pour éviter les infections.'
        },
        {
            id: 'chien-013',
            name: 'Dogue de Bordeaux',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "💪",
            image: '../img/chien-013.png',
            origin: 'France (Bordeaux, Aquitaine - race très ancienne remontant à l\'Antiquité, développée comme chien de garde et de combat)',
            description: 'Chien puissant et musclé, reconnaissable à sa tête massive et ridée. Très affectueux avec sa famille malgré son apparence impressionnante. Excellente race de garde et de protection. Utilisé historiquement pour la chasse au gros gibier et comme chien de guerre.',
            characteristics: {
                taille: 'Mâle : 58-68 cm, Femelle : 52-65 cm',
                poids: 'Mâle : 50-65 kg, Femelle : 45-55 kg',
                esperanceVie: '5-8 ans (record : 12 ans)',
                maturation: '18-24 mois',
                taillePortée: '5-8 chiots'
            },
            needs: {
                alimentation: 'Croquettes de qualité en grande quantité (800-1200g/jour), riches en protéines (26-30%). Éviter les aliments trop gras.',
                espace: 'Maison avec jardin idéal. Nécessite beaucoup d\'espace. Pas adapté à la vie en appartement.',
                exercice: '1-2 heures/jour (promenades, jeux modérés - éviter les exercices intenses en raison des problèmes respiratoires)',
                socialisation: 'Excellente avec sa famille, très protecteur. Peut être méfiant avec les étrangers.',
                toilettage: 'Brossage 2-3 fois/semaine, nettoyage quotidien des plis du visage',
                education: 'Éducation ferme et cohérente indispensable dès le plus jeune âge. Socialisation précoce nécessaire.'
            },
            health: {
                commonDiseases: ['Dysplasie de la hanche et du coude', 'Problèmes cardiaques (cardiomyopathie)', 'Syndrome brachycéphale (ronflements, intolérance à la chaleur)', 'Torsion de l\'estomac (GDV)', 'Problèmes cutanés (dermatite des plis)', 'Hypothyroïdie', 'Eczéma', 'Cancer (ostéosarcome)'],
                vaccinations: ['DTP - obligatoire', 'Rage - si voyage', 'Leptospirose - recommandée'],
                vermifuge: 'Tous les 3 mois',
                specific: 'Très sensible aux problèmes respiratoires (ronflements importants). Prédisposition aux problèmes cardiaques. Sensible à la chaleur (éviter les températures > 25°C). Taux de mortalité infantile élevé (20-30% des chiots meurent avant 1 an).'
            },
            behavior: {
                temperament: 'Calme à la maison, protecteur, loyal, courageux, affectueux avec sa famille, patient avec les enfants, méfiant avec les étrangers',
                training: 'Intelligent mais peut être têtu. Éducation ferme indispensable. Répond bien au renforcement positif.',
                barking: 'Faible à modéré (voix grave et puissante)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellent avec les enfants de sa famille)',
                    otherDogs: '⭐⭐ (peut être agressif avec les autres chiens, surtout les mâles)',
                    cats: '⭐⭐⭐ (bon si socialisé tôt)',
                    alone: '⭐⭐⭐ (supporte la solitude mais préfère la compagnie)'
                },
                energy: 'Modérée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF pour les chiens de race. Chien de catégorie 2 (non soumis à la loi sur les chiens dangereux en France, mais peut l\'être dans certains pays).',
            funFact: 'Le Dogue de Bordeaux a joué le rôle de Boule dans le film "Le Chien" avec Jean-Paul Belmondo (1979). C\'est l\'une des plus anciennes races françaises, probablement issue de croisements entre le Mastiff espagnol et le Bulldog anglais. Ils étaient utilisés comme chiens de guerre pendant la Révolution française et les deux guerres mondiales. Malgré leur apparence intimidante, ce sont des chiens très doux et affectueux avec leur famille. Ils ont une mâchoire particulièrement puissante (pression de 500-800 psi).',
            advice: 'Budget mensuel estimé : 150-200€ (nourriture : 80-120€, assurance : 40-60€, entretien : 30-20€). Budget annuel vétérinaire : 800-1500€. Choisir un éleveur sérieux qui fait des tests de santé (hanches, coudes, cœur). Prévoir un couchage spacieux et des gamelles surélevées. Éviter les escaliers avant 18 mois. Socialisation précoce indispensable pour éviter l\'agressivité envers les autres chiens.'
        },
        {
            id: 'chien-014',
            name: 'Dalmatien',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🔥",
            image: '../img/chien-014.png',
            origin: 'Croatie (région de Dalmatie, mais popularisé par les Britanniques qui l\'ont utilisé comme chien d\'escorte des carrosses)',
            description: 'Chien élégant et athlétique, reconnaissable à son pelage blanc tacheté de noir ou de foie (brown). Joyeux, énergique et excellent gardien. Excellente race pour les familles actives. Utilisé historiquement comme chien de carrosse, chien de guerre et chien de pompier.',
            characteristics: {
                taille: 'Mâle : 56-61 cm, Femelle : 54-59 cm',
                poids: 'Mâle : 25-27 kg, Femelle : 23-25 kg',
                esperanceVie: '11-13 ans (record : 18 ans)',
                maturation: '12-18 mois',
                taillePortée: '6-9 chiots'
            },
            needs: {
                alimentation: 'Croquettes de qualité (400-500g/jour), adaptées aux chiens actifs. Attention aux allergies (prédisposition aux allergies cutanées).',
                espace: 'Maison avec jardin idéal. Peut s\'adapter à la vie en appartement avec suffisamment d\'exercice.',
                exercice: '2 heures/jour minimum (promenades longues, course, jeux, stimulation mentale). Très endurant.',
                socialisation: 'Excellente avec sa famille et les enfants, peut être méfiant avec les étrangers',
                toilettage: 'Brossage 2-3 fois/semaine, mue importante 2 fois par an',
                education: 'Éducation ferme et cohérente nécessaire. Instinct de chasse fort à canaliser.'
            },
            health: {
                commonDiseases: ['Sourdité congénitale (10-12% des individus unilatérale, 3-5% bilatérale)', 'Calculs urinaires (prédisposition aux urates)', 'Dysplasie de la hanche', 'Allergies cutanées', 'Problèmes oculaires (cataracte, atrophie rétinienne)', 'Lipofuscinose céroïde'],
                vaccinations: ['DTP - obligatoire', 'Rage - si voyage', 'Leptospirose - recommandée'],
                vermifuge: 'Tous les 3 mois',
                specific: 'La surdité congénitale est la maladie la plus fréquente et la plus grave. Tous les éleveurs sérieux font tester l\'audition de leurs chiots (test BAER). Régime alimentaire pauvre en purines pour éviter les calculs urinaires. Très sensible aux variations de température.'
            },
            behavior: {
                temperament: 'Joyeux, énergique, bon gardien, sociable, intelligent, loyal, endroit, parfois têtu',
                training: 'Intelligent mais peut être têtu. Éducation ferme et patiente nécessaire. Répond bien au renforcement positif.',
                barking: 'Modéré à élevé',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellent avec les enfants)',
                    otherDogs: '⭐⭐⭐',
                    cats: '⭐⭐⭐⭐',
                    alone: '⭐⭐⭐ (supporte la solitude si bien fatigué)'
                },
                energy: 'Élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF pour les chiens de race. Pas de réglementation spécifique.',
            funFact: 'Le Dalmatien est associé aux pompiers et souvent utilisé comme chien de feu dans les casernes, surtout aux États-Unis. Cette tradition vient du XIXe siècle où les Dalmatiens couraient devant les carrioles de pompiers pour dégager le chemin. Ils sont capables de courir sur de longues distances (jusqu\'à 20 km sans s\'arrêter). Ils sont souvent appelés "Firehouse Dogs". Certains Dalmatiens naissent sans taches (blancs) et développent leurs taches au fur et à mesure qu\'ils grandissent. La race a failli disparaître après la Seconde Guerre mondiale.',
            advice: 'Budget mensuel estimé : 100-150€ (nourriture : 50-70€, assurance : 30-50€, entretien : 20-30€). Budget annuel vétérinaire : 500-1000€. Choisir un éleveur qui fait des tests d\'audition (BAER) sur tous ses chiots. Prévoir une alimentation pauvre en purines pour éviter les calculs urinaires. Éducation ferme indispensable pour canaliser son énergie.'
        },
        {
            id: 'chien-015',
            name: 'Shih Tzu',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🌸",
            image: '../img/chien-015.png',
            origin: 'Chine (Tibet, il y a plus de 1000 ans - offert comme cadeau sacré par les moines tibétains aux empereurs chinois)',
            description: 'Petit chien de compagnie au pelage long et soyeux. Très affectueux, doux et joyeux. Excellente race pour les personnes âgées et les familles avec enfants. Son nom signifie "petit lion" en chinois, en référence à son apparence majestueuse malgré sa petite taille.',
            characteristics: {
                taille: '20-28 cm',
                poids: '4-7 kg',
                esperanceVie: '10-18 ans (record : 23 ans)',
                maturation: '10-12 mois',
                taillePortée: '2-4 chiots (accouchements souvent difficiles)'
            },
            needs: {
                alimentation: 'Petites portions de qualité (100-150g/jour), adaptées aux petits chiens. Attention à l\'obésité.',
                espace: 'Parfaitement adapté à la vie en appartement. Très petit espace nécessaire.',
                exercice: '30-45 min/jour (promenades courtes et fréquentes, jeux modérés). Éviter les exercices intenses.',
                socialisation: 'Excellente avec les enfants et autres animaux, très sociable et affectueux',
                toilettage: 'Brossage quotidien nécessaire pour éviter les nœuds. Toilettage professionnel tous les 2-3 mois.',
                education: 'Éducation patiente et positive. Peut être têtu mais très affectueux.'
            },
            health: {
                commonDiseases: ['Problèmes oculaires (proptosis - déplacement du globe oculaire, ulcère cornéen, atrophie rétinienne)', 'Problèmes respiratoires (syndrome brachycéphale)', 'Problèmes dentaires (malocclusion, tartre)', 'Dysplasie de la hanche', 'Hernie discale', 'Problèmes rénaux', 'Allergies cutanées'],
                vaccinations: ['DTP - obligatoire', 'Rage - si voyage', 'Leptospirose - recommandée', 'Toux de chenil - recommandée'],
                vermifuge: 'Tous les 3-6 mois',
                specific: 'Problèmes oculaires fréquents en raison de la forme aplatie du visage. Problèmes respiratoires possibles (ronflements). Dents fragiles. Sensible aux variations de température (chaud et froid).'
            },
            behavior: {
                temperament: 'Amical, doux, jouet, joyeux, affectueux, calme, parfois têtu, sociable',
                training: 'Facile à éduquer mais peut être têtu. Répond très bien au renforcement positif et aux récompenses.',
                barking: 'Faible à modéré',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellent avec les enfants)',
                    otherDogs: '⭐⭐⭐⭐',
                    cats: '⭐⭐⭐⭐⭐',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude)'
                },
                energy: 'Faible'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF pour les chiens de race. Pas de réglementation spécifique.',
            funFact: 'Le Shih Tzu était le chien préféré des empereurs chinois de la dynastie Ming. Ils étaient élevés et soignés comme des trésors dans les palais impériaux. Leur pelage long et soyeux était comparé à celui d\'un lion, d\'où leur nom "Shih Tzu" qui signifie "petit lion". Ils étaient souvent offerts comme cadeaux diplomatiques. Le Shih Tzu moderne est le résultat de croisements entre le Lhassa Apso et le Pékinois. Ils sont capables de faire des tours impressionnants pour leur taille.',
            advice: 'Budget mensuel estimé : 80-120€ (nourriture : 30-40€, assurance : 20-40€, toilettage : 30-40€). Budget annuel vétérinaire : 500-1000€. Brossage quotidien indispensable pour éviter les nœuds. Toilettage professionnel régulier (tous les 2-3 mois). Éviter les températures extrêmes. Utiliser un harnais plutôt qu\'un collier pour éviter les problèmes respiratoires. Faire attention aux yeux (nettoyage régulier).'
        },
        {
            id: 'chien-016',
            name: 'Beagle',
            scientific: 'Canis lupus familiaris',
            category: 'chien',
            icon: "🐇",
            image: '../img/chien-016.png',
            origin: 'Royaume-Uni (issue de croisements entre des chiens de chasse anglais, peut-être avec des chiens de meute français. Développé pour la chasse au lièvre)',
            description: 'Chien de chasse de taille moyenne, joyeux, sociable et énergique. Excellente race pour les familles. Connu pour son odorat exceptionnel (l\'un des meilleurs au monde). Utilisé comme chien de détection (drogues, explosifs, aliments) dans les aéroports.',
            characteristics: {
                taille: 'Mâle : 33-40 cm, Femelle : 33-38 cm',
                poids: 'Mâle : 10-15 kg, Femelle : 10-12 kg',
                esperanceVie: '12-15 ans (record : 20 ans)',
                maturation: '12-18 mois',
                taillePortée: '5-7 chiots'
            },
            needs: {
                alimentation: 'Croquettes de qualité (250-350g/jour), adaptées aux chiens actifs. Attention à l\'obésité (tend à trop manger).',
                espace: 'Adapté à la vie en appartement avec sorties fréquentes. Maison avec jardin idéal.',
                exercice: '2 heures/jour minimum (promenades longues, jeux, stimulation olfactive). Très endurant.',
                socialisation: 'Excellente avec les enfants et autres animaux, très sociable',
                toilettage: 'Brossage 1-2 fois/semaine, mue modérée',
                education: 'Éducation ferme et patiente nécessaire. Instinct de chasse fort à canaliser.'
            },
            health: {
                commonDiseases: ['Épilepsie', 'Hypothyroïdie', 'Allergies cutanées', 'Problèmes oculaires (glaucome, cataracte)', 'Dysplasie de la hanche', 'Oreilles - otites fréquentes', 'Obesité'],
                vaccinations: ['DTP - obligatoire', 'Rage - si voyage', 'Leptospirose - recommandée'],
                vermifuge: 'Tous les 3 mois',
                specific: 'Prédisposition à l\'épilepsie (10-15% des individus). Problèmes d\'oreilles fréquents en raison de leur forme tombante. Très gourmand, risque élevé d\'obésité. Excellente santé globale.'
            },
            behavior: {
                temperament: 'Joyeux, sociable, déterminé, curieux, énergique, intelligent, affectueux',
                training: 'Intelligent mais peut être têtu. Éducation ferme et cohérente nécessaire. Répond bien au renforcement positif et aux récompenses alimentaires.',
                barking: 'Modéré à élevé (aboiements et hurlements fréquents)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (l\'une des meilleures races pour les enfants)',
                    otherDogs: '⭐⭐⭐⭐',
                    cats: '⭐⭐⭐ (instinct de chasse fort)',
                    alone: '⭐⭐ (peut souffrir d\'anxiété de séparation)'
                },
                energy: 'Élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC10"],
            regulation: 'Identification par puce obligatoire. LOF pour les chiens de race. Pas de réglementation spécifique.',
            funFact: 'Le Beagle a l\'un des meilleurs odorats au monde, juste derrière le Bloodhound. Ils sont souvent utilisés comme chiens détecteurs dans les aéroports pour détecter des drogues, des explosifs ou des aliments interdits. Dans la bande dessinée "Peanuts", le chien Snoopy est un Beagle. Les Beagles ont été élevés pour chasser en meute, ce qui explique leur excellent odorat et leur capacité à travailler en équipe. Ils peuvent suivre une piste sur plusieurs kilomètres. Certains Beagles ont été formés pour détecter le cancer chez les humains.',
            advice: 'Budget mensuel estimé : 80-120€ (nourriture : 40-60€, assurance : 20-40€, entretien : 20-20€). Budget annuel vétérinaire : 400-800€. Contrôler régulièrement les oreilles pour éviter les otites. Faire attention à l\'alimentation (risque d\'obésité). Prévoir un jardin très sécurisé (risque de fugue si piste olfactive intéressante). Éducation ferme indispensable pour canaliser son instinct de chasse.'
        }
    ],
    
    chat: [
        {
            id: 'chat-001',
            name: 'Chat Européen',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "🐈",
            image: '../img/chat-001.png',
            origin: 'Europe (domestiqué il y a plus de 10 000 ans, issu du chat sauvage africain Felis silvestris lybica)',
            description: 'Chat domestique courant, robuste, adaptable et très répandu en Europe. Connu pour sa santé de fer et son caractère indépendant. Excellente race pour les familles et les débutants.',
            characteristics: {
                taille: '30-40 cm (corps), 23-28 cm (au garrot)',
                poids: 'Mâle : 4-6 kg, Femelle : 3-5 kg',
                esperanceVie: '12-20 ans (record : 30 ans)',
                maturation: '12-18 mois'
            },
            needs: {
                alimentation: 'Croquettes et/ou pâtée de qualité (50-80g/jour). Régime adapté à son activité.',
                espace: 'Adapté à la vie en intérieur. A besoin de stimulation (jeux, griffoirs).',
                exercice: 'Jeux quotidiens (15-30 min). Chasse aux jouets, lasse, arbre à chat.',
                socialisation: 'Peut être indépendant mais apprécie la compagnie. Sociable avec les enfants et autres animaux.',
                toilettage: 'Brossage 1-2 fois/semaine. mue modérée 2 fois par an.',
                environnement: 'Bac à litière propre, griffoirs indispensables, cachettes'
            },
            health: {
                commonDiseases: ['Obésité (si alimentation non contrôlée)', 'Boules de poils (bezoard)', 'Problèmes dentaires (tartre, gingivite)', 'Insuffisance rénale chronique (surtout chez les chats âgés)', 'FIV/FeLV (si accès extérieur)', 'Parasites intestinaux'],
                vaccinations: ['Typhus (Panleucopénie féline) - obligatoire', 'Coryza (Herpèsvirus + Calicivirus) - obligatoire', 'Rage - obligatoire si voyage ou sortie à l\'extérieur', 'Leucose (FeLV) - recommandée pour chats sortant'],
                vermifuge: 'Tous les 3-6 mois (plus souvent si accès extérieur)',
                stérilisation: 'Recommandée pour éviter les portées non désirées et réduire les risques de maladies (cancer, fugues)',
                specific: 'Très robuste. Moins sujet aux maladies génétiques que les races pures. Résiste bien aux changements de température.'
            },
            behavior: {
                temperament: 'Robuste, adaptable, indépendant, intelligent, curieux, affectueux, bon chasseur',
                training: 'Facile à éduquer mais moins docile que les races sélectives. Répond bien aux récompenses alimentaires.',
                vocalisation: 'Miaule modérément. Communication variée (ronronnements, feulements, gazouillis)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherCats: '⭐⭐⭐⭐',
                    dogs: '⭐⭐⭐⭐',
                    alone: '⭐⭐⭐⭐⭐'
                },
                activity: 'Modérée à élevée selon le caractère'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce électronique ou tatouage obligatoire (depuis 2012 en France). Déclaration en mairie si chat de catégorie 1 ou 2 (non applicable pour les chats européens). Passeport européen pour les voyages.',
            funFact: 'Le chat européen est génétiquement très proche du chat sauvage africain. On estime qu\'il y a 60 millions de chats européens en Europe, ce qui en fait le chat domestique le plus répandu. Certains chats européens ont des capacités de chasse si développées qu\'ils peuvent rapporter jusqu\'à 20 proies par jour. La couleur de pelage la plus courante est le "tabby" (rayé). Les chats européens noirs étaient autrefois associés à la sorcellerie au Moyen Âge.',
            advice: 'Budget mensuel estimé : 30-60€ (nourriture : 15-30€, litière : 10-15€, entretien : 5-15€). Budget annuel vétérinaire : 200-400€. Privilégier une alimentation de qualité pour éviter les problèmes de santé. Vermifuger régulièrement. Stérilisation recommandée (coût : 80-200€). Prévoir un arbre à chat ou des étagères murales pour qu\'il puisse grimper.'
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
            icon: "👑",
            funFact: 'L une des races de chats les plus anciennes',
            regulation: 'Identification par puce obligatoire. LOF pour les chats de race.',
            advice: 'Budget mensuel estimé : 80-150€. Brossage quotidien indispensable. Choisir un éleveur sérieux.'
        },
        {
            id: 'chat-003',
            name: 'Siamois',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "🎭",
            image: '../img/chat-003.png',
            origin: 'Thaïlande (ancien Siam), connu depuis le XIVe siècle',
            description: 'Chat élégant, athlétique et vocal, connu pour ses yeux bleus en amande et son pelage colorpoint. Très sociable et affectueux.',
            characteristics: {
                taille: '40-50 cm (corps), 23-28 cm (au garrot)',
                poids: 'Mâle : 4-6 kg, Femelle : 2.5-4 kg',
                esperanceVie: '15-20 ans (record : 25 ans)',
                maturation: '12-18 mois'
            },
            needs: {
                alimentation: 'Alimentation de qualité riche en protéines animales (70-100g/jour)',
                espace: 'Besoin d\'espace. Aime grimper et explorer',
                exercice: 'Jeux interactifs quotidiens (30-45 min/jour)',
                socialisation: 'Excellente avec sa famille. Très sociable. N\'aime pas rester seul longtemps',
                toilettage: 'Brossage 1-2 fois/semaine. mue modérée',
                environment: 'Bac à litière propre, griffoirs, jouets nombreux, arbre à chat solide'
            },
            health: {
                commonDiseases: ['Cardiomyopathie hypertrophique (HCM)', 'Atrophie rétinienne progressive (PRA)', 'Strabisme (yeux croisés)', 'Sensibilité aux anesthésiques'],
                vaccinations: ['Typhus - obligatoire', 'Coryza - obligatoire', 'Rage - obligatoire si sortie'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée',
                specific: 'Sensible à l\'anesthésie en raison de son métabolisme particulier. Yeux bleus sensibles à la lumière vive.'
            },
            behavior: {
                temperament: 'Vocal, élégant, sociable, affectueux, intelligent, énergique, curieux, extraverti',
                training: 'Très intelligent et facile à éduquer. Peut apprendre des tours complexes, répondre à son nom, marcher en laisse',
                vocalisation: 'Très vocal. Miaule souvent et fort',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherCats: '⭐⭐⭐⭐⭐',
                    dogs: '⭐⭐⭐⭐',
                    alone: '⭐ (ne supporte pas bien la solitude)'
                },
                activity: 'Élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce obligatoire',
            funFact: 'Le Siamois est considéré comme un chat parlant en raison de sa vocalisation très développée. Certains peuvent apprendre jusqu\'à 100 mots. Dans l\'ancien Siam, ils étaient les gardiens des temples.',
            advice: 'Budget mensuel estimé : 70-120€. Choisir un éleveur sérieux qui fait des tests génétiques (HCM, PRA). Ne pas laisser seul trop longtemps.'
        },
        {
            id: 'chat-004',
            name: 'Maine Coon',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "🦁",
            image: '../img/chat-004.png',
            origin: 'États-Unis (État du Maine, XIXe siècle)',
            description: 'Un des plus grands chats domestiques au monde, puissant, musclé et très affectueux. Connu pour sa taille imposante, sa queue en panache et son pelage semi-long.',
            characteristics: {
                taille: 'Mâle : 70-100 cm (avec queue), Femelle : 60-90 cm. Queue : 30-40 cm',
                poids: 'Mâle : 6-10 kg, Femelle : 4-7 kg',
                esperanceVie: '12-15 ans (record : 20 ans)',
                maturation: '36-48 mois'
            },
            needs: {
                alimentation: 'Alimentation riche en protéines animales (100-150g/jour)',
                espace: 'Besoin d\'espace. Nécessite un environnement spacieux',
                exercice: 'Jeux et griffoirs quotidiens (30-45 min/jour)',
                socialisation: 'Excellente avec children et autres animaux',
                toilettage: 'Brossage 2-3 fois/semaine',
                environment: 'Arbre à chat solide et grand, bac à litière large'
            },
            health: {
                commonDiseases: ['Cardiomyopathie hypertrophique (HCM)', 'Dysplasie de la hanche', 'Myopathie héréditaire (SM)', 'Polykystose rénale (PKD)', 'Stomatite'],
                vaccinations: ['Typhus - obligatoire', 'Coryza - obligatoire', 'Rage - obligatoire si sortie'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée',
                specific: 'Prédisposition génétique à certaines maladies cardiaques et articulaires. Très robuste malgré sa grande taille. Croissance très longue.'
            },
            behavior: {
                temperament: 'Puissant, affectueux, joueur, calme, sociable, intelligent, doux, adaptable',
                training: 'Facile à éduquer. Peut apprendre des tours, marcher en laisse, apporter des objets',
                vocalisation: 'Miaule rarement. Communication douce. Ronronnements fréquents et puissants',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherCats: '⭐⭐⭐⭐⭐',
                    dogs: '⭐⭐⭐⭐⭐',
                    alone: '⭐⭐⭐⭐'
                },
                activity: 'Modérée à élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce obligatoire',
            funFact: 'Le Maine Coon est surnommé le geant doux en raison de sa taille imposante et de son temperament affectueux',
            advice: 'Budget mensuel estimé : 80-150€. Choisir un éleveur sérieux qui fait des tests génétiques (HCM, PKD, SM). Prévoir un arbre à chat très solide et grand.'
        },
        {
            id: 'chat-005',
            name: 'Bengal',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "🐆",
            image: '../img/chat-005.png',
            origin: 'États-Unis (années 1960-1970, créé par Jean Mill)',
            description: 'Chat au pelage tacheté ou marbré rappelant celui d\'un léopard sauvage. Énergique, intelligent et très joueur.',
            characteristics: {
                taille: '40-50 cm (corps), 25-30 cm (au garrot)',
                poids: 'Mâle : 5-7 kg, Femelle : 4-5 kg',
                esperanceVie: '12-16 ans (record : 20 ans)',
                maturation: '12-24 mois'
            },
            needs: {
                alimentation: 'Alimentation riche en protéines animales (100-150g/jour). Régime de type BARF souvent recommandé',
                espace: 'Grand espace nécessaire. A besoin de grimper, explorer et se dépenser',
                exercice: 'Beaucoup de stimulation (1h/jour minimum). Jeux de chasse, puzzle feeder, parcours d\'agility. Aime l\'eau',
                socialisation: 'Excellente avec sa famille. Très sociable. Peut être dominant avec d\'autres chats',
                toilettage: 'Brossage 1 fois/semaine. Pelage court et facile à entretenir',
                environment: 'Arbre à chat grand, griffoirs, jouets nombreux, cachettes'
            },
            health: {
                commonDiseases: ['Cardiomyopathie hypertrophique (HCM)', 'Atrophie rétinienne progressive (PRA)', 'Maladie du foie (lipofuscinose)', 'Entropion', 'Problèmes digestifs'],
                vaccinations: ['Typhus - obligatoire', 'Coryza - obligatoire', 'Rage - obligatoire si sortie'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée',
                specific: 'Prédisposition génétique à certaines maladies cardiaques et oculaires. Très robuste malgré son aspect sauvage. Sensible à l\'anesthésie. Besoin d\'une alimentation de très haute qualité.'
            },
            behavior: {
                temperament: 'Actif, énergique, joueur, intelligent, curieux, sociable, affectueux, parfois dominant',
                training: 'Très intelligent et facile à éduquer. Peut apprendre des tours complexes, marcher en laisse, ouvrir des portes',
                vocalisation: 'Miaule modérément. Communication variée (ronronnements, gazouillis, miaulements)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherCats: '⭐⭐⭐ (peut être dominant)',
                    dogs: '⭐⭐⭐⭐',
                    alone: '⭐⭐ (ne supporte pas bien la solitude)'
                },
                activity: 'Très élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce obligatoire. LOF pour les chats de race.',
            funFact: 'Le Bengal est le résultat de croisements entre des chats domestiques et des chats-léopards d\'Asie. Ils sont capables de sauter jusqu\'à 2 mètres de haut. Certains aiment se promener en laisse comme des chiens.',
            advice: 'Budget mensuel estimé : 100-180€. Choisir un éleveur sérieux qui fait des tests génétiques (HCM, PRA). Prévoir beaucoup d\'espace et de stimulation. Alimentation de très haute qualité.'
        },
        {
            id: 'chat-006',
            name: 'Sphynx',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "👗",
            image: '../img/chat-006.png',
            origin: 'Canada (1966, première naissance officielle à Toronto)',
            description: 'Chat sans poils, élégant et musclé. Connu pour son apparence unique, sa peau ridée et son tempérament extraverti. Très sociable et affectueux.',
            characteristics: {
                taille: '40-50 cm (corps), 23-28 cm (au garrot)',
                poids: 'Mâle : 4-6 kg, Femelle : 3-5 kg',
                esperanceVie: '12-15 ans (record : 20 ans)',
                maturation: '12-18 mois'
            },
            needs: {
                alimentation: 'Alimentation riche en graisses et en protéines (100-150g/jour). Besoins énergétiques plus élevés',
                espace: 'Adapté à la vie en intérieur. A besoin de chaleur (température ambiante minimum 20°C)',
                exercice: 'Jeux interactifs quotidiens (30-45 min/jour)',
                socialisation: 'Excellente avec sa famille. Très sociable. N\'aime pas rester seul',
                toilettage: 'Bain 1 fois par mois. Nettoyage quotidien de la peau avec une lingette. Nettoyage des oreilles et des yeux régulier',
                environment: 'Lit chauffant, vêtements si nécessaire, protection contre le soleil et le froid'
            },
            health: {
                commonDiseases: ['Cardiomyopathie hypertrophique (HCM)', 'Problèmes cutanés (dermatites, acné, infections)', 'Problèmes respiratoires (sensibilité aux infections)', 'Problèmes digestifs (sensibilité alimentaire)', 'Maladies gingivales (gingivite)', 'Myopathie'],
                vaccinations: ['Typhus - obligatoire', 'Coryza - obligatoire', 'Rage - obligatoire si sortie'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée',
                specific: 'Contre toute attente, le Sphynx n\'est pas hypoallergénique. Il produit moins de poils mais plus de sébum. Peau très sensible aux coups de soleil. Sensible au froid. Métabolisme très rapide.'
            },
            behavior: {
                temperament: 'Affectueux, sociable, joueur, extraverti, intelligent, curieux, espiègle, très attachant',
                training: 'Très intelligent et facile à éduquer. Peut apprendre des tours, marcher en laisse. Aime être le centre de l\'attention',
                vocalisation: 'Miaule modérément. Communication expressive',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherCats: '⭐⭐⭐⭐⭐',
                    dogs: '⭐⭐⭐⭐⭐',
                    alone: '⭐ (ne supporte pas la solitude)'
                },
                activity: 'Élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce obligatoire',
            funFact: 'Le premier Sphynx moderne, nommé Prune, est né en 1966 à Toronto (Canada). Son apparence sans poils est due à une mutation génétique récessive naturelle. Ils transpirent plus que les autres chats.',
            advice: 'Budget mensuel estimé : 100-180€. Protéger du soleil (crème solaire pour chat) et du froid (vêtements si nécessaire). Nettoyer la peau régulièrement. Bains mensuels recommandés.'
        },
        {
            id: 'chat-007',
            name: 'British Shorthair',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "🇬🇧",
            image: '../img/chat-007.png',
            origin: 'Royaume-Uni (Ier siècle, issu de croisements entre chats domestiques et chats sauvages persans)',
            description: 'Chat robuste, trapu et musclé au pelage dense et court. Connu pour son allure de "ourson en peluche" et son tempérament calme et indépendant.',
            characteristics: {
                taille: '50-60 cm (corps), 25-30 cm (au garrot)',
                poids: 'Mâle : 5-9 kg, Femelle : 4-7 kg',
                esperanceVie: '14-20 ans (record : 25 ans)',
                maturation: '18-24 mois'
            },
            needs: {
                alimentation: 'Alimentation équilibrée de qualité (80-120g/jour). Attention à l\'obésité (prédisposition forte)',
                espace: 'Adapté à la vie en intérieur. A besoin d\'un environnement calme',
                exercice: 'Jeux calmes (15-20 min/jour). Pas très actif mais aime jouer',
                socialisation: 'Calme et indépendant. Affectueux avec sa famille mais peut être distant avec les étrangers',
                toilettage: 'Brossage 2-3 fois/semaine. mue modérée. Pelage très dense',
                environment: 'Bac à litière, panier confortable, arbre à chat, jouets'
            },
            health: {
                commonDiseases: ['Obésité (très fréquente)', 'Cardiomyopathie hypertrophique (HCM)', 'Polykystose rénale (PKD)', 'Problèmes articulaires (dysplasie)', 'Diabète', 'Problèmes urinaires (crystaux)', 'Boules de poils (bezoard)'],
                vaccinations: ['Typhus - obligatoire', 'Coryza - obligatoire', 'Rage - obligatoire si sortie'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée (réduit les risques d\'obésité et de cancer)',
                specific: 'Très robuste malgré son apparence massive. Prédisposition à l\'obésité (à surveiller très régulièrement). Pelage dense nécessite un brossage régulier.'
            },
            behavior: {
                temperament: 'Calme, indépendant, doux, affectueux, patient, peu actif, facile à vivre',
                training: 'Peu motivé par les jeux. Apprend lentement mais peut apprendre quelques tours',
                vocalisation: 'Miaule rarement. Communication discrète',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherCats: '⭐⭐⭐⭐',
                    dogs: '⭐⭐⭐⭐',
                    alone: '⭐⭐⭐⭐⭐'
                },
                activity: 'Faible'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce obligatoire',
            funFact: 'Le British Shorthair est l\'une des plus anciennes races de chats anglais. Il a été utilisé pour améliorer d\'autres races, notamment le Persan. Le British Shorthair bleu est particulièrement prisé.',
            advice: 'Budget mensuel estimé : 60-100€. Contrôler régulièrement son poids (pésée mensuelle). Choisir un éleveur sérieux qui fait des tests génétiques (HCM, PKD). Brossage régulier.'
        },
        {
            id: 'chat-008',
            name: 'Scottish Fold',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "🎀",
            image: '../img/chat-008.png',
            origin: 'Écosse (1961, première chaton aux oreilles pliées nommé Susie découverte dans une ferme)',
            description: 'Chat reconnaissable à ses oreilles pliées vers l\'avant, lui donnant un air de hibou. Doux, sociable et très affectueux.',
            characteristics: {
                taille: '40-50 cm (corps), 23-28 cm (au garrot)',
                poids: 'Mâle : 4-6 kg, Femelle : 3-5 kg',
                esperanceVie: '11-14 ans (record : 20 ans)',
                maturation: '12-18 mois'
            },
            needs: {
                alimentation: 'Alimentation de qualité (70-100g/jour). Éviter les aliments trop caloriques',
                espace: 'Adapté à la vie en intérieur. A besoin de chaleur',
                exercice: 'Jeux modérés (20-30 min/jour). Aime les jeux calmes et les câlins',
                socialisation: 'Excellente avec sa famille. Très sociable et affectueux. S\'entend bien avec les enfants et autres animaux',
                toilettage: 'Brossage 2-3 fois/semaine. Pelage mi-long à long selon la variété',
                environment: 'Bac à litière, panier confortable, jouets, cachettes'
            },
            health: {
                commonDiseases: ['Ostéochondrodysplasie (OCD) - maladie des articulations et du cartilage due au gène des oreilles pliées', 'Cardiomyopathie hypertrophique (HCM)', 'Problèmes articulaires (arthrose)', 'Surdité (si oreilles trop pliées)', 'Problèmes oculaires'],
                vaccinations: ['Typhus - obligatoire', 'Coryza - obligatoire', 'Rage - obligatoire si sortie'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée',
                specific: 'La mutation des oreilles pliées est due à un gène dominant. Éviter absolument les croisements entre deux Scottish Folds (risque très élevé d\'ostéochondrodysplasie sévère). Les Scottish Folds peuvent avoir des oreilles droites (variété Straight) ou pliées (variété Fold).'
            },
            behavior: {
                temperament: 'Calme, sociable, affectueux, doux, patient, intelligent, facile à vivre',
                training: 'Facile à éduquer. Peut apprendre des tours simples. Répond bien au renforcement positif',
                vocalisation: 'Miaule rarement. Communication douce et discrète',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherCats: '⭐⭐⭐⭐⭐',
                    dogs: '⭐⭐⭐⭐',
                    alone: '⭐⭐⭐⭐'
                },
                activity: 'Modérée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce obligatoire. En France, la reproduction entre deux Scottish Folds est interdite',
            funFact: 'Le premier Scottish Fold, une chatte nommée Susie, a été découverte en 1961 dans une ferme écossaise. Tous les Scottish Folds actuels descendent de cette chatte. Les oreilles pliées apparaissent vers la 3e ou 4e semaine de vie. Ils aiment souvent dormir sur le dos, les pattes en l\'air.',
            advice: 'Budget mensuel estimé : 70-120€. Éviter absolument les croisements entre deux Scottish Folds (interdit en France). Choisir un éleveur sérieux qui fait des tests génétiques (OCD, HCM). Nettoyer régulièrement les oreilles pliées.'
        },
        {
            id: 'chat-009',
            name: 'Chartreux',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "🔷",
            image: '../img/chat-009.png',
            origin: 'France (XVIe siècle, développé par les moines chartreux)',
            description: 'Chat robuste et musclé au pelage bleu gris unique. Connu pour son silence, sa discrétion et son allure majestueuse. Excellente race pour les personnes cherchant un chat calme et indépendant.',
            characteristics: {
                taille: '45-55 cm (corps), 25-30 cm (au garrot)',
                poids: 'Mâle : 5-7 kg, Femelle : 4-6 kg',
                esperanceVie: '12-16 ans (record : 20 ans)',
                maturation: '18-24 mois'
            },
            needs: {
                alimentation: 'Alimentation de qualité (80-120g/jour). Éviter les aliments trop gras',
                espace: 'Adapté à la vie en intérieur. A besoin d\'un environnement calme',
                exercice: 'Jeux calmes (15-20 min/jour). Préfère les moments de calme',
                socialisation: 'Peu sociable avec les autres chats. Très attaché à son maître. Peut être distant avec les étrangers',
                toilettage: 'Brossage 2-3 fois/semaine. Pelage dense et court',
                environment: 'Bac à litière, panier confortable, cachettes'
            },
            health: {
                commonDiseases: ['Cardiomyopathie hypertrophique (HCM)', 'Obésité', 'Problèmes urinaires (crystaux)', 'Stomatite'],
                vaccinations: ['Typhus - obligatoire', 'Coryza - obligatoire', 'Rage - obligatoire si sortie'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée',
                specific: 'Très robuste. Peu de problèmes de santé génétiques. Pelage bleu gris peut varier du gris clair au bleu foncé.'
            },
            behavior: {
                temperament: 'Calme, discret, fidèle, silencieux, indépendant, affectueux avec son maître, peu vocal',
                training: 'Peu motivé par les jeux. Apprend lentement',
                vocalisation: 'Très peu vocal. Communication discrète',
                compatibility: {
                    children: '⭐⭐⭐ (bon avec les enfants calmes)',
                    otherCats: '⭐⭐ (peut être territorial)',
                    dogs: '⭐⭐⭐',
                    alone: '⭐⭐⭐⭐⭐'
                },
                activity: 'Faible'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce obligatoire',
            funFact: 'Le Chartreux est souvent surnommé le chat silencieux. La légende raconte qu\'il aurait été élevé par les moines chartreux dans les monastères français. Il est connu pour son pelage bleu unique et ses yeux dorés ou cuivrés.',
            advice: 'Budget mensuel estimé : 60-100€. Choisir un éleveur sérieux. Toilettage régulier nécessaire. Prévoir des moments de calme pour ce chat discret.'
        },
        {
            id: 'chat-010',
            name: 'Abyssin',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "🏺",
            image: '../img/chat-010.png',
            origin: 'Abyssinie (Éthiopie) ou Égypte, connu depuis l\'Antiquité',
            description: 'Chat élancé et athlétique au pelage tiqueté (agouti). Très actif, joueur et sociable. Connu pour son énergie débordante et son intelligence. Excellente race pour les maîtres actifs.',
            characteristics: {
                taille: '40-50 cm (corps), 25-30 cm (au garrot)',
                poids: 'Mâle : 4-6 kg, Femelle : 3-4 kg',
                esperanceVie: '12-15 ans (record : 20 ans)',
                maturation: '12-18 mois'
            },
            needs: {
                alimentation: 'Alimentation riche en protéines animales (80-120g/jour)',
                espace: 'Besoin d\'espace. Nécessite un environnement spacieux avec des possibilités de grimper',
                exercice: 'Beaucoup de stimulation (45-60 min/jour). Jeux de poursuite, parcours d\'agility, puzzle feeder',
                socialisation: 'Excellente avec sa famille. Très sociable et affectueux',
                toilettage: 'Brossage 1-2 fois/semaine. Pelage court et facile à entretenir',
                environment: 'Arbre à chat grand, griffoirs, jouets nombreux, cachettes'
            },
            health: {
                commonDiseases: ['Atrophie rétinienne progressive (PRA)', 'Cardiomyopathie hypertrophique (HCM)', 'Problèmes gingivaux (gingivite)', 'Problèmes rénaux (amyloïdose)', 'Luxation de la rotule'],
                vaccinations: ['Typhus - obligatoire', 'Coryza - obligatoire', 'Rage - obligatoire si sortie'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée',
                specific: 'Prédisposition génétique à certaines maladies oculaires et cardiaques. Très robuste malgré son aspect élancé. Besoin d\'une alimentation de très haute qualité.'
            },
            behavior: {
                temperament: 'Actif, joueur, sociable, intelligent, curieux, énergique, affectueux, extraverti',
                training: 'Très intelligent et facile à éduquer. Peut apprendre des tours complexes, marcher en laisse, ouvrir des portes',
                vocalisation: 'Miaule modérément. Communication expressive',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherCats: '⭐⭐⭐⭐⭐',
                    dogs: '⭐⭐⭐⭐',
                    alone: '⭐⭐ (ne supporte pas bien la solitude)'
                },
                activity: 'Très élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce obligatoire',
            funFact: 'L Abyssin est l une des races les plus anciennes. Des représentations de chats ressemblant à l Abyssin ont été trouvées sur des fresques égyptiennes anciennes. Il est connu pour son pelage tiqueté unique (agouti) qui lui donne un aspect sauvage.',
            advice: 'Budget mensuel estimé : 70-120€. Choisir un éleveur sérieux qui fait des tests génétiques (PRA, HCM). Nécessite beaucoup d\'attention et de jeux. Prévoir beaucoup de stimulation mentale et physique.'
        },
        {
            id: 'chat-011',
            name: 'Sacré de Birmanie',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "🌸",
            image: '../img/chat-011.png',
            origin: 'France (1919, développé par Madame Leot)',
            description: 'Chat au pelage semi-long et aux "gants blancs" caractéristiques. Doux, affectueux et très sociable. Connu pour son allure majestueuse et son tempérament paisible.',
            characteristics: {
                taille: '45-55 cm (corps), 25-30 cm (au garrot)',
                poids: 'Mâle : 4-6 kg, Femelle : 3-5 kg',
                esperanceVie: '12-16 ans (record : 20 ans)',
                maturation: '18-24 mois'
            },
            needs: {
                alimentation: 'Alimentation de qualité (80-120g/jour)',
                espace: 'Adapté à la vie en intérieur. A besoin d\'un environnement calme',
                exercice: 'Jeux modérés (20-30 min/jour). Aime les moments de jeu et de câlins',
                socialisation: 'Très sociable avec les enfants et autres animaux. Très affectueux avec sa famille',
                toilettage: 'Brossage 2-3 fois/semaine. Pelage semi-long nécessite un entretien régulier',
                environment: 'Bac à litière, panier confortable, arbre à chat, jouets'
            },
            health: {
                commonDiseases: ['Cardiomyopathie hypertrophique (HCM)', 'Polykystose rénale (PKD)', 'Problèmes oculaires', 'Obésité', 'Problèmes dentaires'],
                vaccinations: ['Typhus - obligatoire', 'Coryza - obligatoire', 'Rage - obligatoire si sortie'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée',
                specific: 'Très robuste. Peu de problèmes de santé génétiques. Les "gants blancs" sont une caractéristique génétique unique.'
            },
            behavior: {
                temperament: 'Calme, doux, affectueux, paisible, sociable, patient, intelligent',
                training: 'Facile à éduquer. Apprend rapidement les tours simples',
                vocalisation: 'Miaule rarement. Communication douce et discrète',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherCats: '⭐⭐⭐⭐⭐',
                    dogs: '⭐⭐⭐⭐',
                    alone: '⭐⭐⭐⭐'
                },
                activity: 'Modérée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce obligatoire',
            funFact: 'Legende il aurait ete cree par des pretres birmans pour accompagner les ames des defunts',
            advice: 'Budget mensuel estimé : 80-120€. Toilettage régulier nécessaire pour éviter les nœuds. Tres sociable avec les enfants. Choisir un éleveur sérieux qui fait des tests génétiques (HCM, PKD).'
        },
        {
            id: 'chat-012',
            name: 'Ragdoll',
            scientific: 'Felis silvestris catus',
            category: 'chat',
            icon: "🧸",
            image: '../img/chat-012.png',
            origin: 'États-Unis (Californie, années 1960, développé par Ann Baker)',
            description: 'Chat de grande taille au pelage semi-long et aux yeux bleus. Connu pour son tempérament extrêmement doux et calmes, d\'où son nom "Ragdoll" (poupée de chiffon). Quand on le porte, il se relâche complètement comme une poupée.',
            characteristics: {
                taille: 'Mâle : 50-60 cm, Femelle : 45-55 cm',
                poids: 'Mâle : 5-9 kg, Femelle : 4-7 kg',
                esperanceVie: '12-17 ans (record : 20 ans)',
                maturation: '24-36 mois (croissance très lente)'
            },
            needs: {
                alimentation: 'Alimentation riche en protéines animales (100-150g/jour)',
                espace: 'Adapté à la vie en intérieur. A besoin de grands espaces pour se déplacer',
                exercice: 'Jeux modérés (30-45 min/jour). Aime les jeux interactifs mais préfere les moments calmes',
                socialisation: 'Excellente avec les enfants et autres animaux. Très affectueux et sociable',
                toilettage: 'Brossage 2-3 fois/semaine. Pelage semi-long nécessite un entretien régulier',
                environment: 'Arbre à chat grand, panier confortable, griffoirs, jouets'
            },
            health: {
                commonDiseases: ['Cardiomyopathie hypertrophique (HCM)', 'Polykystose rénale (PKD)', 'Problèmes urinaires (crystaux)', 'Obésité'],
                vaccinations: ['Typhus - obligatoire', 'Coryza - obligatoire', 'Rage - obligatoire si sortie'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée',
                specific: 'Prédisposition génétique à certaines maladies cardiaques et rénales. Très robuste malgré sa grande taille. Croissance très lente (jusqu\'à 3 ans).'
            },
            behavior: {
                temperament: 'Extremement doux, calme, affectueux, sociable, patient, intelligent, peu vocal, détendu',
                training: 'Facile à éduquer. Peut apprendre des tours simples. Aime être porté comme un bébé',
                vocalisation: 'Miaule rarement. Voix douce et discrète',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherCats: '⭐⭐⭐⭐⭐',
                    dogs: '⭐⭐⭐⭐⭐',
                    alone: '⭐⭐⭐'
                },
                activity: 'Modérée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce obligatoire',
            funFact: 'Le Ragdoll est surnommé "poupée de chiffon" car il se relâche complètement quand on le porte. Ils ont été développés à partir de chats à poils mi-longs avec des yeux bleus. La légende raconte que les premiers Ragdolls étaient les descendants de chats sacrés de temples.',
            advice: 'Budget mensuel estimé : 80-150€. Choisir un éleveur sérieux qui fait des tests génétiques (HCM, PKD). Brossage régulier nécessaire. Prévoir beaucoup d\'espace pour ce grand chat.'
        }
    ],
    
    oiseau: [
        {
            id: 'oiseau-001',
            name: 'Perroquet Gris du Gabon (Jaco)',
            scientific: 'Psittacus erithacus',
            category: 'oiseau',
            icon: "🦜",
            image: '../img/oiseau-001.png',
            origin: 'Afrique centrale et de l\'Ouest (forêts tropicales, Ghana, Cameroun, Angola, Congo)',
            description: 'Perroquet intelligent et bavard, capable d\'imiter la voix humaine avec une précision remarquable. Connu pour son plumage gris distinctif et sa queue rouge vif. Excellente imitation et grande capacité d\'apprentissage.',
            characteristics: {
                taille: '30-40 cm (de la tête à la queue)',
                envergure: '45-50 cm',
                poids: 'Mâle : 400-600 g, Femelle : 400-550 g',
                esperanceVie: '40-60 ans (record : 80 ans en captivité)',
                maturation: '4-7 ans'
            },
            needs: {
                alimentation: 'Mélange de graines de qualité (40-60g/jour), fruits frais (10-20g/jour), légumes verts, noix (occasionnellement). Éviter chocolat, avocat, oignon',
                espace: 'Grande cage (minimum 100x100x150 cm pour 1 oiseau). Plusieurs perchoirs de différents diamètres',
                exercice: 'Sorties quotidiennes hors de la cage (3-4 heures/jour). Jeux d\'intelligence, jouets à grimper',
                socialisation: 'Excellente avec son maître. Peut être jaloux. A besoin de beaucoup d\'attention. Peut vivre seul ou en couple',
                toilettage: 'Bain ou douche 2-3 fois/semaine avec de l\'eau tiède. Couper les plumes des ailes si nécessaire',
                environment: 'Température : 18-24°C, humidité : 60-80%. Éloigner des courants d\'air et de la cuisine'
            },
            health: {
                commonDiseases: ['Dépilage (plucking) - stress ou ennui', 'Problèmes respiratoires (infections, aspergillose)', 'Problèmes hépatiques (lipidose hépatique)', 'Carence en vitamine A et calcium', 'Problèmes de plumage (perte de couleur)', 'Infections parasitaires (vers, acariens)'],
                vaccinations: ['Aucune vaccination obligatoire pour les oiseaux de compagnie en France'],
                vermifuge: 'Tous les 6-12 mois ou selon les recommandations du vétérinaire',
                specific: 'Sensible au stress et à l\'ennui. Prédisposition aux problèmes de plumage en cas de carences alimentaires ou de stress. Peut développer des troubles du comportement (cri excessif, automutilation).'
            },
            behavior: {
                temperament: 'Intelligent, bavard, sociable, affectueux, joueur, curieux, parfois têtu',
                training: 'Très facile à éduquer. Peut apprendre des centaines de mots, des chansons, des bruits. Capable de comprendre des concepts simples',
                noise: 'Élevé (capable de crier très fort). Parle plusieurs fois par jour',
                compatibility: {
                    children: '⭐⭐⭐⭐ (bon avec les enfants calmes)',
                    otherBirds: '⭐⭐⭐⭐',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐ (selon le chien)',
                    alone: '⭐⭐ (ne supporte pas bien la solitude)'
                },
                activity: 'Très élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Certificat de capacité obligatoire (pour la détention). Identification par puce ou baguage obligatoire. Déclaration en mairie obligatoire. CITES Annexe II (pour les spécimens sauvages).',
            funFact: 'Certains Jacos peuvent apprendre plus de 100 mots et comprendre leur signification. Un Jaco nommé Einstein détenait le record du monde avec plus de 200 mots appris. Ils sont capables de reconnaître des couleurs et des formes. Certains peuvent compter jusqu\'à 5. Ils peuvent vivre jusqu\'à 80 ans en captivité. Le Jaco est considéré comme l\'un des perroquets les plus intelligents au monde.',
            advice: 'Budget mensuel estimé : 80-150€ (nourriture : 40-60€, accessoires : 20-40€, entretien : 20-50€). Budget annuel vétérinaire : 200-500€. Nécessite beaucoup de stimulation intellectuelle et d\'attention. Prévoir un budget important pour les jouets et accessoires. Choisir un vétérinaire spécialisé en oiseaux. Éviter de laisser l\'oiseau seul trop longtemps.'
        },
        {
            id: 'oiseau-002',
            name: 'Canari',
            scientific: 'Serinus canaria domestica',
            category: 'oiseau',
            icon: "🎵",
            image: '../img/oiseau-002.png',
            origin: 'Îles Canaries, Madère, Açores (domestiqué au XVe siècle par les Espagnols)',
            description: 'Petit oiseau chanteur, coloré et facile à entretenir. Connu pour son chant mélodieux et sa grande variété de couleurs. Excellente race pour les débutants en ornithologie.',
            characteristics: {
                taille: '12-14 cm (de la tête à la queue)',
                envergure: '18-22 cm',
                poids: 'Mâle : 18-25 g, Femelle : 15-20 g',
                esperanceVie: '7-10 ans (record : 15 ans)',
                maturation: '6-12 mois'
            },
            needs: {
                alimentation: 'Mélange de graines pour canaris de qualité (15-20g/jour). Fruits frais (pomme, poire, raisin) 2-3 fois/semaine. Légumes verts (épinards, pissenlit). Os de seiche pour le calcium',
                espace: 'Cage spacieuse (minimum 60x40x40 cm pour 1 oiseau, 80x50x50 cm pour un couple). Plusieurs perchoirs naturels',
                exercice: 'Vol libre supervisé (1-2 heures/jour dans une pièce sécurisée). Bain quotidien à disposition',
                socialisation: 'Sociable avec son maître. Peut être gardé seul ou en couple. Calme et peu exigeant',
                toilettage: 'Bain quotidien à disposition (eau fraîche). Nettoyage des plumes régulier',
                environment: 'Température : 15-25°C. Éloigner des courants d\'air, de la cuisine et des pièces enfumées. Lumière naturelle indispensable'
            },
            health: {
                commonDiseases: ['Problèmes respiratoires (infections, aspergillose)', 'Carence en vitamine A et D', 'Problèmes hépatiques (lipidose)', 'Infections parasitaires (vers, acariens, poux rouges)', 'Problèmes de plumage (mue anormale)', 'Tumeurs (lipomes)'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: 'Tous les 6-12 mois ou selon les recommandations du vétérinaire',
                specific: 'Sensible aux courants d\'air et aux variations brusques de température. Mue 2-3 fois par an (pendant 4-6 semaines). Les mâles chantent presque toute l\'année, sauf pendant la mue.'
            },
            behavior: {
                temperament: 'Calme, sociable, peu exigeant, joyeux, chantant, peu destructeur',
                training: 'Facile à apprivoiser. Peut apprendre à sortir de sa cage sur commande. Capable de reconnaître son maître',
                noise: 'Modéré (chant mélodieux, surtout le matin). Les mâles chantent presque toute l\'année',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherBirds: '⭐⭐⭐⭐',
                    cats: '⭐⭐⭐',
                    dogs: '⭐⭐⭐',
                    alone: '⭐⭐⭐⭐⭐'
                },
                activity: 'Modérée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Aucune réglementation spécifique en France pour les canaris domestiques. Identification non obligatoire mais recommandée.',
            funFact: 'Seuls les mâles chantent. Ils peuvent apprendre à imiter des sons simples (téléphone, sonnette). Il existe plus de 200 variétés de canaris (couleurs et formes différentes). Les canaris étaient autrefois utilisés dans les mines de charbon pour détecter les gaz toxiques (le gaz carbonique les tuait avant les mineurs). Le canari Harz Roller est réputé pour son chant exceptionnel.',
            advice: 'Budget mensuel estimé : 20-50€ (nourriture : 10-20€, accessoires : 5-15€, entretien : 5-15€). Budget annuel vétérinaire : 100-300€. Placer la cage dans un endroit lumineux (mais pas en plein soleil). Changer l\'eau quotidiennement. Nettoyer la cage régulièrement. Éviter les courants d\'air.'
        },
        {
            id: 'oiseau-003',
            name: 'Perruche Ondulée',
            scientific: 'Melopsittacus undulatus',
            category: 'oiseau',
            icon: "🦜",
            image: '../img/oiseau-003.png',
            origin: 'Australie (régions arides et semi-arides)',
            description: 'Petit perroquet coloré, sociable et très populaire. Connu pour son plumage ondulé caractéristique et sa grande variété de couleurs. Excellente race pour les débutants en ornithologie. Très intelligent et joueur.',
            characteristics: {
                taille: '18 cm (de la tête à la queue)',
                envergure: '25-30 cm',
                poids: '30-40 g',
                esperanceVie: '5-10 ans (record : 15 ans en captivité)',
                maturation: '3-5 mois'
            },
            needs: {
                alimentation: 'Mélange de graines spécial perruche ondulée (20-30g/jour). Légumes frais quotidiennement (épinards, carottes, concombre). Fruits (pomme, poire) 2-3 fois/semaine. Os de seiche pour le calcium',
                espace: 'Cage spacieuse avec jouets (minimum 60x40x40 cm pour 1 oiseau, 80x50x50 cm pour un couple). Barreaux horizontaux indispensables',
                exercice: 'Vol libre supervisé (2-3 heures/jour). Jouets à grimper, balançoires, miroirs, clochettes. Bain quotidien à disposition',
                socialisation: 'Excellente avec son maître. Très sociable. Peut être gardé seul ou en couple. Aime la compagnie',
                toilettage: 'Bain quotidien à disposition. Nettoyage des plumes régulier',
                environment: 'Température : 18-25°C. Éloigner des courants d\'air, de la cuisine et des pièces enfumées'
            },
            health: {
                commonDiseases: ['Problèmes respiratoires (infections, aspergillose)', 'Carence en vitamine A et calcium', 'Problèmes hépatiques (lipidose)', 'Infections parasitaires (vers, acariens, poux rouges)', 'Tumeurs (lipomes)', 'Problèmes de plumage (dépilation)'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: 'Tous les 6-12 mois ou selon les recommandations du vétérinaire',
                specific: 'Sensible aux courants d\'air et aux variations brusques de température. Mue 2-3 fois par an. Peut développer des troubles du comportement (cri excessif, dépilation) en cas de stress ou d\'ennui.'
            },
            behavior: {
                temperament: 'Sociable, joueur, intelligent, affectueux, curieux, actif, peu destructeur',
                training: 'Très facile à apprivoiser. Peut apprendre à parler (50-100 mots). Capable de reconnaître son maître. Peut apprendre des tours simples',
                noise: 'Modéré à élevé (gazouillis, cris). Les mâles sont plus bavards que les femelles',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherBirds: '⭐⭐⭐⭐⭐',
                    cats: '⭐⭐⭐',
                    dogs: '⭐⭐⭐',
                    alone: '⭐⭐⭐'
                },
                activity: 'Élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Aucune réglementation spécifique en France pour les perruches ondulées domestiques. Identification non obligatoire mais recommandée.',
            funFact: 'Les perruches ondulées sont l\'espèce de perroquet la plus populaire au monde. Elles peuvent apprendre à parler et imiter des sons avec une précision surprenante. Certains spécimens peuvent apprendre jusqu\'à 100 mots. Elles sont capables de reconnaître des couleurs et des formes. En Australie, elles vivent en grands groupes de plusieurs centaines d\'individus. Elles ont une capacité de vol très développée et peuvent atteindre des vitesses de 40-50 km/h.',
            advice: 'Budget mensuel estimé : 30-60€ (nourriture : 15-25€, accessoires : 10-20€, entretien : 5-15€). Budget annuel vétérinaire : 100-300€. Nécessite une cage avec des barreaux horizontaux. Prévoir beaucoup de jouets pour éviter l\'ennui. Choisir un vétérinaire spécialisé en oiseaux. Éviter les courants d\'air.'
        },
        {
            id: 'oiseau-004',
            name: 'Calao Rhinocéros',
            scientific: 'Buceros rhinoceros',
            category: 'oiseau',
            icon: "🦜",
            image: '../img/oiseau-004.png',
            origin: 'Asie du Sud-Est (Indonésie : Sumatra, Java, Bornéo, Malaisie, Thaïlande, Myanmar, Bhoutan, Népal)',
            description: 'Grand oiseau exotique au bec impressionnant en forme de casque. Connu pour son apparence spectaculaire et son chant puissant. Excellente race pour les ornithologues expérimentés.',
            characteristics: {
                taille: '90-120 cm (avec queue)',
                envergure: '150-180 cm',
                poids: 'Mâle : 2-3 kg, Femelle : 1.8-2.5 kg',
                esperanceVie: '30-40 ans (record : 50 ans en captivité)',
                maturation: '5-6 ans'
            },
            needs: {
                alimentation: 'Régime spécialisé : fruits (50-60% - figues, mangues, papayes, bananes), insectes (20-30% - grillons, vers, sauterelles), petits vertébrés (lézards, grenouilles) occasionnellement, granulés pour calaos. Vitamines et minéraux indispensables',
                espace: 'Très grand volière (minimum 3x2x2,5 m pour 1 couple). Plusieurs perchoirs solides (diamètre 5-8 cm). Cachettes',
                exercice: 'Espace pour voler librement. Stimulation mentale indispensable (jouets à destructurer, branches à picorer)',
                socialisation: 'Peut être gardé seul ou en couple. Déconseillé aux débutants. A besoin de tranquillité',
                toilettage: 'Bain 2-3 fois/semaine. Nettoyage du bec et des pattes',
                environment: 'Température : 22-28°C, humidité : 70-80%. Volière à l\'extérieur dans les climats chauds, intérieure dans les climats froids'
            },
            health: {
                commonDiseases: ['Carence en calcium (déformation du bec)', 'Problèmes respiratoires', 'Infections parasitaires (vers, protozoaires)', 'Problèmes hépatiques (lipidose)', 'Dystrophie musculaire', 'Problèmes de plumage'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: 'Tous les 6 mois ou selon les recommandations du vétérinaire',
                specific: 'Très sensible aux carences alimentaires. Le casque peut devenir trop lourd en cas de carence en calcium, causant des problèmes de vol. Sensible au stress et aux variations de température. Espérance de vie longue mais nécessite des soins spécialisés.'
            },
            behavior: {
                temperament: 'Impressionnant, calmes, majestueux, peu actif, territorial, peu sociable avec l\'homme, bruyant',
                training: 'Difficile à apprivoiser. Peu adapté à la vie en captivité. Nécessite des soigneurs expérimentés',
                noise: 'Élevé (chant puissant et portée vocale importante). Le casque amplifie son chant',
                compatibility: {
                    children: '⭐ (déconseillé)',
                    otherBirds: '⭐⭐ (peut être agressif)',
                    cats: '⭐ (risque de prédation)',
                    dogs: '⭐ (risque de prédation)',
                    alone: '⭐⭐⭐'
                },
                activity: 'Faible'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07", "BC10", "BC11"],
            regulation: 'Certificat de capacité obligatoire (pour la détention). Identification par puce obligatoire. Déclaration en mairie obligatoire. CITES Annexe II (espèce protégée). Autorisation préfectorale obligatoire.',
            funFact: 'Le casque du Calao Rhinocéros amplifie son chant et lui permet de produire des sons très puissants. Dans la nature, les calaos vivent en couples ou en petits groupes dans les forêts tropicales. Ils sont frugivores mais se nourrissent aussi de petits animaux. Leur vol est bruyant et puissant. Ils construisent des nids dans des cavités d\'arbres. Le mâle nourrit la femelle pendant la période de nidification. Ils jouent un rôle écologique important dans la dispersion des graines.',
            advice: 'Budget mensuel estimé : 200-400€ (nourriture : 100-200€, entretien : 50-150€, vétérinaire spécialisé : 50-100€). Budget annuel vétérinaire : 500-1000€. Déconseillé aux débutants. Nécessite des connaissances spécifiques en ornithologie. Prévoir une volière très spacieuse. Choisir un vétérinaire spécialisé en oiseaux exotiques.'
        },
        {
            id: 'oiseau-005',
            name: 'Diamant de Gould',
            scientific: 'Erythrura gouldiae',
            category: 'oiseau',
            icon: "🌈",
            image: '../img/oiseau-005.png',
            origin: 'Australie (Nord de l\'Australie, de l\'Australie-Occidentale au Queensland)',
            description: 'Petit oiseau coloré très prisé pour sa beauté. Connu pour son plumage aux couleurs vives et son allure élégante. Excellente race pour les ornithologues débutants ou confirmés.',
            characteristics: {
                taille: '12-14 cm (de la tête à la queue)',
                envergure: '18-20 cm',
                poids: '14-16 g',
                esperanceVie: '4-6 ans (record : 10 ans en captivité)',
                maturation: '4-6 mois'
            },
            needs: {
                alimentation: 'Mélange de graines fines spécial diamant de Gould (15-20g/jour). Légumes verts quotidiennement (épinards, pissenlit). Fruits (pomme) occasionnellement. Insectes (petits coléoptères) pendant la période de reproduction. Compléments vitaminés',
                espace: 'Volière spacieuse (minimum 100x50x50 cm pour un couple). Plusieurs perchoirs naturels',
                exercice: 'Espace pour voler librement. Bain quotidien à disposition',
                socialisation: 'Sociable avec son maître. Doit être gardé en couple ou en groupe (minimum 4-6 oiseaux). Très grégaires',
                toilettage: 'Bain quotidien à disposition. Nettoyage des plumes régulier',
                environment: 'Température : 20-28°C, humidité : 60-70%. Éloigner des courants d\'air. Lumière naturelle indispensable'
            },
            health: {
                commonDiseases: ['Infections respiratoires (mycoplasmose)', 'Coccidiose (parasite intestinal)', 'Infections parasitaires (vers, acariens)', 'Carence en vitamine A et E', 'Problèmes de plumage', 'Insuffisance rénale'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: 'Tous les 6 mois ou selon les recommandations du vétérinaire',
                specific: 'Sensible aux courants d\'air et aux variations brusques de température. Sensible au stress. Doit être gardé en groupe pour son bien-être. Prédisposition aux infections respiratoires.'
            },
            behavior: {
                temperament: 'Actif, vif, sociable, grégaires, peu destructeur, peu vocal',
                training: 'Peu adapté à l\'apprivoisement. Oiseau de volière plutôt que de compagnie. Peut s\'habituer à son soigneur avec le temps',
                noise: 'Faible (gazouillis doux). Peu bruyant',
                compatibility: {
                    children: '⭐⭐⭐⭐',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente en groupe)',
                    cats: '⭐⭐',
                    dogs: '⭐⭐',
                    alone: '⭐ (doit être gardé en groupe)'
                },
                activity: 'Élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Aucune réglementation spécifique en France pour les diamants de Gould domestiques. Identification non obligatoire mais recommandée.',
            funFact: 'Existe en trois variétés de couleur de tête : tête rouge, tête noire, tête orange. Il existe aussi des variétés avec différentes couleurs de corps (vert, bleu, violet, blanc, jaune). En Australie, ils vivent en grands groupes de plusieurs centaines d\'individus dans les zones boisées proches des points d\'eau. Ils sont migrateurs dans certaines régions. Leur plumage coloré leur permet de se camoufler dans les herbes hautes.',
            advice: 'Budget mensuel estimé : 50-100€ (nourriture : 20-40€, entretien : 20-40€, vétérinaire : 10-20€). Budget annuel vétérinaire : 200-500€. Sensible aux courants d\'air. Doit être gardé en groupe (minimum 4-6 oiseaux). Prévoir une volière spacieuse. Changer l\'eau quotidiennement. Nettoyer la volière régulièrement.'
        },
        // LOT 1 - Oiseaux 006-015
        {
            id: 'oiseau-006',
            name: 'Caille du Japon',
            scientific: 'Coturnix coturnix japonica',
            category: 'oiseau',
            icon: '🐦',
            description: 'Petit galliforme domestique, ponctuel et facile à élever. Principalement élevée pour ses œufs délicieux et sa chair tendre. Très productive, elle peut pondre presque un œuf par jour. Idéale pour les débutants en élevage avicole grâce à sa taille réduite et son entretien simple.',
            characteristics: {
                taille: 'Mâle : 14-16 cm, Femelle : 15-20 cm',
                envergure: '20-25 cm',
                poids: 'Mâle : 90-110 g, Femelle : 100-130 g',
                esperanceVie: '3-5 ans (jusqu\'à 8 ans dans de bonnes conditions)',
                maturation: '6-8 semaines',
                taillePonte: '8-13 œufs (par série), 200-300 œufs/an',
                incubation: '16-18 jours'
            },
            needs: {
                alimentation: 'Aliment spécial caille (60-70g/jour pour 10 cailles), graines variées (20% : millet, sorgho, tournesol), légumes verts (10% : salade, épinard, fanes de carotte), protéines animales (10% : vers, insectes, viande séchée), compléments en calcium (coquilles d\'huitres broyées)',
                espace: 'Volière minimum 100x50x50 cm pour 4-6 cailles, 200x100x100 cm pour 20-30. Espacement : 10 cailles/m². Hauteur minimale : 50 cm.',
                exercice: 'Espace pour gratter, perchoirs bas, bain de poussière régulier',
                socialisation: 'Sociable avec son propriétaire, peut être apprivoisée. Éviter les manipulations brutales.',
                toilettage: 'Bain de poussière 1 fois/semaine, pas de toilettage nécessaire',
                environment: 'Température : 18-25°C (tolère 10-30°C), humidité : 40-60%. Éloigner des courants d\'air. Éclairage : 14-16h/jour pour stimuler la ponte.'
            },
            health: {
                commonDiseases: ['Coccidiose', 'Infections respiratoires', 'Problèmes de ponte (œufs coincés)', 'Parasites externes (poux, acariens)', 'Carence en calcium', 'Entérite'],
                vaccinations: ['Aucune vaccination obligatoire pour les cailles en captivité'],
                vermifuge: '2-3 fois par an ou selon les recommandations du vétérinaire',
                specific: 'Sensible aux variations brutales de température. Les femelles peuvent souffrir d\'épuisement si la ponte est trop intense. Surveillance régulière des excréments.'
            },
            behavior: {
                temperament: 'Calme, discret, ponctuel, peu craintif',
                training: 'Peu éducable, mais peut être apprivoisé avec de la patience',
                noise: 'Faible (le mâle chantent "cou-cou-crou" au printemps)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (inoffensif et facile à manipuler)',
                    otherBirds: '⭐⭐⭐⭐ (cohabitation possible avec d\'autres galliformes)',
                    cats: '⭐ (risque de prédation)',
                    dogs: '⭐⭐ (selon le chien)',
                    alone: '⭐⭐⭐ (supporte bien la solitude)'
                },
                activity: 'Diurne, très active le matin'
            },
            origin: 'Asie de l\'Est (domestiquée à partir de la caille commune Coturnix coturnix, introduite au Japon au XIIe siècle)',
            image: '../img/oiseau-006.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC10'],
            regulation: 'Aucune réglementation spécifique en France pour les cailles domestiques. Non soumis à CDC. Déclaration obligatoire pour les élevages de plus de 100 individus.',
            funFact: 'La caille du Japon pond presque un œuf par jour en période de ponte (printemps-été). Ses œufs, tachetés de brun, sont délicieux et très recherchés en gastronomie. Elle peut commencer à pondre dès l\'âge de 6-8 semaines. Le mâle a un plumage plus coloré (gorge rousse) et chante pour attirer les femelles. Contrairement aux poules, les cailles ne couvrent pas leurs œufs et n\'élèvent pas leurs petits. Les cailles peuvent voler mais préfèrent courir. Elles sont capables de se cacher très efficacement dans la végétation.',
            advice: 'Budget initial : 50-200€ (volière, équipements, cailles). Budget mensuel : 10-30€ (nourriture : 5-15€, litière : 5-10€, entretien : 5€). Budget annuel vétérinaire : 50-150€. Choisir une volière spacieuse et bien ventilée. Prévoir un sol recouvert de litière (paille, copeaux de bois). Nourriture riche en calcium pour une bonne ponte. Éviter les courants d\'air et l\'humidité excessive. Collecter les œufs quotidiennement pour éviter qu\'ils ne soient piétinés.'
        },
        {
            id: 'oiseau-007',
            name: 'Caille de Chine',
            scientific: 'Coturnix chinensis',
            category: 'oiseau',
            icon: '🐦',
            description: 'Caille plus petite et plus colorée que la caille du Japon. Excellente pondeuse, très appréciée pour son plumage élégant et sa taille réduite. Le mâle a un plumage très coloré (rouge, noir et blanc) tandis que la femelle est plus discrète (gris-brun).',
            characteristics: {
                taille: 'Mâle : 12-14 cm, Femelle : 13-16 cm',
                envergure: '18-22 cm',
                poids: 'Mâle : 50-70 g, Femelle : 60-80 g',
                esperanceVie: '3-5 ans (jusqu\'à 7 ans dans de bonnes conditions)',
                maturation: '5-6 semaines',
                taillePonte: '6-12 œufs (par série), 150-250 œufs/an',
                incubation: '15-16 jours',
                dimorphisme: 'Très marqué : mâle coloré (gorge rousse, joué noir et blanc), femelle grise'
            },
            needs: {
                alimentation: 'Aliment spécial caille ou poules pondeuses (50-60g/100g de poids corporel/jour), graines variées (20% : millet, sorgho, maïs), insectes (15% : vers, grillons), légumes verts (10% : pissenlit, épinard), compléments en calcium (5%)',
                espace: 'Volière minimum 80x40x40 cm pour 3-4 cailles, 150x80x60 cm pour 15-20. Espacement : 12-15 cailles/m². Hauteur minimale : 40 cm.',
                exercice: 'Espace pour gratter, perchoirs bas, bain de poussière régulier, cachettes (buissons, plantes)',
                socialisation: 'Sociable avec son propriétaire, peut être apprivoisée avec de la patience. Le mâle peut être territorial avec d\'autres mâles.',
                toilettage: 'Bain de poussière 2 fois/semaine, pas de toilettage nécessaire',
                environment: 'Température : 20-28°C (optimal : 24-26°C), humidité : 50-70%. Éloigner des courants d\'air. Éclairage : 14-16h/jour pour stimuler la ponte. Protection contre les prédateurs (rats, belettes).'
            },
            health: {
                commonDiseases: ['Coccidiose', 'Infections respiratoires (mycoplasmose)', 'Problèmes de ponte (prolapsus)', 'Parasites externes (acariens, poux rouges)', 'Carence en vitamine D3', 'Entérite bactérienne'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible au froid et à l\'humidité. Les mâles peuvent se battre s\'ils sont en trop grand nombre. Les œufs sont plus petits que ceux de la caille du Japon mais tout aussi savoureux.'
            },
            behavior: {
                temperament: 'Vif, actif, timide au début, devient confiant avec le temps',
                training: 'Peu éducable, mais peut être apprivoisé. Peut apprendre à venir manger dans la main.',
                noise: 'Faible (le mâle émet un chant doux "prr-prr-prr")',
                compatibility: {
                    children: '⭐⭐⭐⭐ (inoffensif mais peut être stressé par les manipulations)',
                    otherBirds: '⭐⭐⭐⭐ (cohabitation possible avec d\'autres cailles ou petits oiseaux)',
                    cats: '⭐ (risque de prédation)',
                    dogs: '⭐⭐ (selon le chien)',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude)'
                },
                activity: 'Diurne, très active'
            },
            origin: 'Asie du Sud-Est (Chine, Inde, Birmanie), domestiquée il y a plusieurs siècles',
            image: '../img/oiseau-007.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC10'],
            regulation: 'Aucune réglementation spécifique en France pour les cailles domestiques. Non soumis à CDC. Déclaration obligatoire pour les élevages commerciaux.',
            funFact: 'La caille de Chine est également appelée "caille peinte" en raison de son plumage coloré. Le mâle a un plumage nuptial spectaculaire avec des couleurs vives (rouge, noir, blanc, gris) qu\'il utilise pour séduire les femelles. Elle commence à pondre plus tôt que la caille du Japon (dès 5-6 semaines). Ses œufs sont légèrement plus petits mais très savoureux. Contrairement à la caille du Japon, la caille de Chine est plus difficile à élever en grand nombre à cause de la territorialité des mâles. Elle est souvent élevée comme oiseau d\'agrément pour son beau plumage.',
            advice: 'Budget initial : 60-200€ (volière, équipements, cailles). Budget mensuel : 15-30€ (nourriture : 10-15€, litière : 5-10€, entretien : 5€). Budget annuel vétérinaire : 50-150€. Choisir une volière bien ventilée et sécurisée. Prévoir un sol avec litière absorbante (paille, copeaux). Nourriture riche en protéines et calcium pour une bonne ponte. Éviter les courants d\'air et l\'humidité. Maintenir une température stable (20-28°C). Ratio mâles/femelles : 1 mâle pour 2-3 femelles.'
        },
        {
            id: 'oiseau-008',
            name: 'Canard carolin',
            scientific: 'Aix sponsa',
            category: 'oiseau',
            icon: '🦆',
            description: 'Canard coloré et sociable, très apprécié en basse-cour ornementale. Connu pour son plumage spectaculaire et son tempérament paisible. Le mâle, avec ses couleurs vives (vert, rouge, bleu, blanc), est considéré comme l\'un des plus beaux canards d\'ornement. Originaire d\'Amérique du Nord, il s\'est bien adapté à la captivité.',
            characteristics: {
                taille: 'Mâle : 43-48 cm, Femelle : 40-45 cm',
                envergure: '65-75 cm',
                poids: 'Mâle : 500-650 g, Femelle : 400-550 g',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                maturation: '1 an',
                taillePonte: '9-12 œufs (par série), 2-3 séries/an',
                incubation: '28-30 jours',
                dimorphisme: 'Très marqué : mâle coloré, femelle grise'
            },
            needs: {
                alimentation: 'Granulés pour canards ou poules (60% : 50-80g/jour), maïs (15%), légumes verts (10% : laitue, épinard, pois), plantes aquatiques (10% : lentilles d\'eau, algues), protéines animales (5% : vers, petits poissons)',
                espace: 'Bassin ou étang minimum 10x5m pour un couple, 20x10m pour un groupe de 4-6. Profondeur : 0,5-1m. Zone terrestre avec abri.',
                exercice: 'Nage quotidienne, vol limité (les carolins préfèrent nager). Espace pour fouiller et gratter.',
                socialisation: 'Sociable avec son propriétaire, peut être apprivoisé. Très sociable avec d\'autres canards.',
                toilettage: 'Bain d\'eau propre tous les jours, pas de toilettage nécessaire. Couper les rémiges si nécessaire pour éviter les évasions.',
                environment: 'Température : 5-25°C (résistant au froid), humidité : 50-80%. Éloigner des courants d\'air. Abri contre le vent et la pluie. Eau propre indispensable.'
            },
            health: {
                commonDiseases: ['Infections respiratoires', 'Problèmes de pattes (bumblefoot)', 'Parasites intestinaux', 'Carence en niacine', 'Botulisme (intoxication alimentaire)', 'Infections oculaires'],
                vaccinations: ['Aucune vaccination obligatoire pour les canards en captivité'],
                vermifuge: '2 fois par an (printemps et automne)',
                specific: 'Sensible à la mauvaise qualité de l\'eau. Peut souffrir de carences si l\'alimentation n\'est pas variée. Les œufs sont comestibles mais moins savoureux que ceux des poules.'
            },
            behavior: {
                temperament: 'Calme, sociable, paisible, confiant',
                training: 'Peu éducable, mais peut être apprivoisé. Peut apprendre à reconnaître son propriétaire.',
                noise: 'Faible (la femelle émets des "caoin-caoin" doux, le mâle est plus silencieux)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (inoffensif et facile à approcher)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres canards)',
                    cats: '⭐⭐ (risque de prédation des petits)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐⭐ (préfère la compagnie)'
                },
                activity: 'Diurne, très active le matin et le soir'
            },
            origin: 'Amérique du Nord (États-Unis, Canada, Mexique), dans les zones boisées près des plans d\'eau',
            image: '../img/oiseau-008.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC10'],
            regulation: 'Aucune réglementation spécifique en France pour les canards carolins en captivité. Non soumis à CDC. Déclaration obligatoire pour les élevages commerciaux.',
            funFact: 'Le canard carolin est aussi appelé "canard multicolore" en raison de son plumage coloré. Le mâle a un plumage nuptial spectaculaire avec des reflets métalliques verts, rouges et bleus. Il utilise ses couleurs pour séduire les femelles lors de parades nuptiales élaborées. Les canards carolins peuvent voler mais préfèrent nager. Ils sont capables de plonger pour trouver de la nourriture sous l\'eau. Les œufs sont pondus dans des nids cachés dans la végétation dense. Les canetons suivent leur mère dès la naissance et sont capables de nager et de se nourrir seuls après quelques heures. Le canard carolin est très résistant et peut supporter des températures très basses.',
            advice: 'Budget initial : 100-300€ (bassin, abri, canards). Budget mensuel : 20-50€ (nourriture : 10-20€, entretien : 10-20€, électricité : 5-10€). Budget annuel vétérinaire : 100-300€. Choisir un bassin avec une eau propre et bien oxygénée. Prévoir un abri contre les intempéries. Nourriture variée et de qualité. Éviter les courants d\'air. Protéger contre les prédateurs (renards, belettes, rats). Ratio mâles/femelles : 1 mâle pour 2-3 femelles.'
        },
        {
            id: 'oiseau-009',
            name: 'Canard mandarin',
            scientific: 'Aix galericulata',
            category: 'oiseau',
            icon: '🦆',
            description: 'Un des plus beaux canards ornements, aux couleurs vives. Symbole de fidélité et d\'amour dans la culture asiatique, le canard mandarin est célèbre pour son plumage spectaculaire et sa grâce. Le mâle, avec ses plumes élégantes et colorées, est l\'un des plus beaux canards au monde. Femelle plus discrète, elle se fond parfaitement dans son environnement.',
            characteristics: {
                taille: 'Mâle : 45-49 cm, Femelle : 41-45 cm',
                envergure: '70-80 cm',
                poids: 'Mâle : 500-600 g, Femelle : 400-500 g',
                esperanceVie: '5-10 ans (record : 15 ans en captivité)',
                maturation: '1 an',
                taillePonte: '9-12 œufs (par série), 1-2 séries/an',
                incubation: '28-30 jours',
                dimorphisme: 'Très marqué : mâle multicolore avec des plumes élégantes, femelle grise'
            },
            needs: {
                alimentation: 'Granulés pour canards (50% : 60-80g/jour), plantes aquatiques (20% : lentilles d\'eau, algues, élodée), graines (15% : maïs, blé, tournesol), insectes (10% : vers, escargots, petits crustacés), légumes (5% : laitue, épinard)',
                espace: 'Étang ou bassin minimum 15x8m pour un couple, 30x15m pour un groupe de 4-6. Profondeur : 0,5-1,5m. Végétation aquatique abondante.',
                exercice: 'Nage quotidienne, vol limité mais possible. Espace pour fouiller et chercher de la nourriture.',
                socialisation: 'Très sociable avec son partenaire (couple pour la vie). Peut être méfiant avec les humains au début.',
                toilettage: 'Bain d\'eau propre tous les jours, pas de toilettage nécessaire. Éviter de couper les rémiges (vol utile pour échapper aux prédateurs).',
                environment: 'Température : 5-25°C (résistant au froid modéré), humidité : 60-80%. Abri contre le vent et la pluie. Eau propre et bien oxygénée indispensable.'
            },
            health: {
                commonDiseases: ['Infections respiratoires', 'Problèmes de pattes', 'Parasites intestinaux (vers, coccidies)', 'Carence en vitamines', 'Botulisme', 'Infections oculaires'],
                vaccinations: ['Aucune vaccination obligatoire pour les canards mandarins en captivité'],
                vermifuge: '2 fois par an (printemps et automne)',
                specific: 'Sensible à la mauvaise qualité de l\'eau. Peut souffrir de stress si l\'environnement est bruyant ou perturbé. Les mâles peuvent se battre pendant la période de reproduction.'
            },
            behavior: {
                temperament: 'Calme, élégant, timide au début, fidèle',
                training: 'Peu éducable, mais peut être apprivoisé avec beaucoup de patience. Peut apprendre à reconnaître son propriétaire.',
                noise: 'Faible (la femelle émets des sons doux, le mâle est silencieux)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (inoffensif mais peut être stressé par les manipulations)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres canards mandarins)',
                    cats: '⭐ (risque de prédation)',
                    dogs: '⭐⭐ (selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en couple)'
                },
                activity: 'Diurne, très actif le matin et en fin d\'après-midi'
            },
            origin: 'Asie de l\'Est (Chine, Japon, Corée, Sibérie), dans les forêts humides et les zones boisées près des plans d\'eau',
            image: '../img/oiseau-009.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC10'],
            regulation: 'Aucune réglementation spécifique en France pour les canards mandarins en captivité. Non soumis à CDC. Déclaration obligatoire pour les élevages commerciaux.',
            funFact: 'Le canard mandarin est un symbole de fidélité conjugale dans la culture asiatique. En Chine, il est appelé "yuan-yang" et représente l\'amour éternel. Le mâle perd ses couleurs vives après la période de reproduction et ressemble à la femelle pendant l\'été (plumage d\'éclipse). Il retrouve ses couleurs en automne. Les mandarins sont capables de voler sur de longues distances et peuvent s\'envoler si effrayés. Ils hibernent dans les zones froides en restant en couple. Le nid est souvent caché dans des creux d\'arbres (nid de pie ou de rapace abandonné). Les canetons sont nidifuges : ils quittent le nid dès l\'éclosion et suivent leur mère.',
            advice: 'Budget initial : 200-500€ (étang, abri, canards). Budget mensuel : 30-60€ (nourriture : 15-25€, entretien : 10-20€, électricité : 5-10€). Budget annuel vétérinaire : 100-300€. Choisir un étang avec une végétation dense et une eau propre. Prévoir un abri contre les intempéries. Nourriture variée et de qualité. Éviter les courants d\'air. Protéger contre les prédateurs (renards, belettes, aigles). Garder en couple pour leur bien-être. Ratio mâles/femelles : 1 mâle pour 1 femelle (couple fidèle).'
        },
        {
            id: 'oiseau-010',
            name: 'Colombe diamant',
            scientific: 'Geopelia cuneata',
            category: 'oiseau',
            icon: '🕊️',
            description: 'Petite colombe terrestre, douce et sociable, idéale pour les débutants en colombophilie. Connu pour son plumage gris perlé avec des taches blanches et son caractère paisible. Excellente pondeuse et très facile à élever. Forme des couples pour la vie, symbolisant la fidélité.',
            characteristics: {
                taille: '19-21 cm (dont 8-10 cm pour la queue)',
                envergure: '25-30 cm',
                poids: '25-30 g',
                esperanceVie: '5-8 ans (record : 12 ans en captivité)',
                maturation: '4-5 mois',
                taillePonte: '2 œufs (par série), 6-8 séries/an',
                incubation: '13-14 jours'
            },
            needs: {
                alimentation: 'Mélange de graines fines (60% : millet, alpiste, niger, sorgho, maïs concassé), graines germées (15%), légumes verts (10% : épinard, laitue, pissenlit), fruits (10% : pomme, poire, banane), compléments minéraux (5% : os de seiche, grit)',
                espace: 'Volière minimum 100x50x50 cm pour un couple, 150x80x80 cm pour un groupe de 4-6. Espacement : 2-3 colombes/m². Hauteur minimale : 50 cm.',
                exercice: 'Espace pour voler et se percher. Perchoirs à différents niveaux. Bain d\'eau peu profond.',
                socialisation: 'Sociable avec son propriétaire, peut être apprivoisée et manger dans la main. Très sociable avec son/sa partenaire.',
                toilettage: 'Bain d\'eau 2-3 fois/semaine, pas de toilettage nécessaire',
                environment: 'Température : 15-25°C (tolère 10-30°C), humidité : 50-70%. Éloigner des courants d\'air. Éclairage naturel recommandé. Protection contre les prédateurs (rats, belettes).'
            },
            health: {
                commonDiseases: ['Coccidiose', 'Infections respiratoires', 'Parasites externes (acariens, poux rouges)', 'Parasites intestinaux (vers)', 'Carence en calcium', 'Salmonellose'],
                vaccinations: ['Aucune vaccination obligatoire pour les colombes en captivité'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux variations brutales de température. Peut souffrir de carences si l\'alimentation n\'est pas variée. Les œufs sont comestibles mais petits.'
            },
            behavior: {
                temperament: 'Douce, paisible, sociable, affectueuse, très peu craintive',
                training: 'Peu éducable, mais très facile à apprivoiser. Peut apprendre à reconnaître son propriétaire et venir manger dans la main.',
                noise: 'Faible (roucoulement doux et mélodieux)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (parfaite pour les enfants)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres colombes ou petits oiseaux)',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐⭐ (préfère être en couple)'
                },
                activity: 'Diurne, active le matin et en fin d\'après-midi'
            },
            origin: 'Australie (Nord-Ouest), introduite dans le monde entier comme oiseau d\'agrément',
            image: '../img/oiseau-010.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France pour les colombes diamant en captivité. Non soumis à CDC. Déclaration obligatoire pour les élevages commerciaux.',
            funFact: 'La colombe diamant est l\'une des colombes les plus populaires au monde grâce à son tempérament doux et son entretien facile. Elle forme des couples pour la vie, symbolisant la fidélité. Son nom vient des petites taches blanches sur ses ailes qui brillent comme des diamants au soleil. Elle peut se reproduire toute l\'année si les conditions sont favorables. Les deux parents s\'occupent des œufs et des petits. Les jeunes quittent le nid après 12-14 jours. La colombe diamant est capable de faire plusieurs pontes par an si les œufs sont retirés. Elle est souvent élevée pour la consommation de sa chair (pigeonneau) dans certains pays.',
            advice: 'Budget initial : 50-150€ (volière, équipements, couple de colombes). Budget mensuel : 10-20€ (nourriture : 5-10€, litière : 5€). Budget annuel vétérinaire : 50-100€. Choisir une volière spacieuse et bien ventilée. Prévoir des perchoirs et des cachettes. Nourriture variée et de qualité. Éviter les courants d\'air. Protéger contre les prédateurs. Garder en couple pour leur bien-être. Ratio mâles/femelles : 1 mâle pour 1-2 femelles.'
        },
        {
            id: 'oiseau-011',
            name: 'Perruche omnicolore',
            scientific: 'Platycercus eximius',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche colorée avec un large éventail de couleurs vives, l\'une des plus belles perruches australiennes. Son nom scientifique "eximius" signifie "remarquable" ou "exquis". Intelligente, sociable et très active, elle est parfaite pour les amateurs de perruches grâce à sa beauté et son caractère attachant.',
            characteristics: {
                taille: '30-33 cm (dont 15-18 cm pour la queue)',
                envergure: '35-40 cm',
                poids: '75-120 g',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                maturation: '8-12 mois',
                taillePonte: '4-6 œufs (par série), 1-2 séries/an',
                incubation: '18-21 jours'
            },
            needs: {
                alimentation: 'Mélange de graines pour perruches (40-50g/jour : millet, alpiste, tournesol, sorgho), fruits frais (20% : pomme, poire, orange, kiwi), légumes verts (20% : épinard, carotte râpée, brocoli), graines germées (10%), compléments minéraux (10% : os de seiche, grit)',
                espace: 'Grande volière minimum 100x80x80 cm pour un couple, 200x100x100 cm pour 4-6 perruches. Espacement : 1-2 perruches/m². Longueur minimale : 100 cm pour permettre le vol.',
                exercice: 'Sorties quotidiennes hors de la cage (2-4h/jour), jeux d\'intelligence, jouets à grimper et à ronger, miroir pour la stimulation',
                socialisation: 'Très sociable avec son propriétaire, peut être apprivoisée et parler (mots simples). A besoin de beaucoup d\'attention et d\'interaction.',
                toilettage: 'Bain ou douche 2-3 fois/semaine avec de l\'eau tiède, brossage occasionnel pour enlever les plumes mortes',
                environment: 'Température : 18-24°C, humidité : 50-70%. Éloigner des courants d\'air et de la cuisine. Éclairage naturel recommandé.'
            },
            health: {
                commonDiseases: ['Psittacose (chlamydiose)', 'Infections respiratoires', 'Problèmes de plumage (dépilage)', 'Carence en vitamine A et D3', 'Parasites intestinaux (vers)', 'Obésité', 'Problèmes hépatiques'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2 fois par an',
                specific: 'Sensible aux courants d\'air et à la fumée de cigarette. Peut développer des problèmes de comportement (cri excessif, automutilation) si elle s\'ennuie ou est stressée.'
            },
            behavior: {
                temperament: 'Joyeuse, active, intelligente, sociable, affectueuse, parfois bruyante',
                training: 'Facile à éduquer, peut apprendre des mots simples, des tours et répondre à son nom. Très joueuse.',
                noise: 'Élevé (cris et jacassements fréquents)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (bon avec les enfants calmes)',
                    otherBirds: '⭐⭐⭐⭐ (cohabitation possible avec d\'autres perruches)',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐ (selon le chien)',
                    alone: '⭐⭐ (ne supporte pas bien la solitude)'
                },
                activity: 'Très élevée'
            },
            origin: 'Australie (Sud-Est), dans les forêts ouvertes, les savanes boisées et les zones côtières',
            image: '../img/oiseau-011.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC07'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration en mairie pour les élevages.',
            funFact: 'Son nom "omnicolore" signifie "à toutes les couleurs", ce qui décrit parfaitement son plumage multicolore (vert, bleu, rouge, jaune, noir). La perruche omnicolore a été l\'une des premières perruches australiennes importées en Europe au XIXe siècle. Elle peut imiter la voix humaine, bien que moins bien que les grands perroquets. Elle a une excellente mémoire et peut reconnaître des visages et des objets. Les perruches omnicolores sont très attachées à leur propriétaire et peuvent devenir dépressives si elles sont ignorées. Elles aiment se baigner et peuvent passer des heures à s\'amuser dans l\'eau.',
            advice: 'Budget initial : 150-400€ (volière, équipements, perruches). Budget mensuel : 30-60€ (nourriture : 20-30€, accessoires : 10-20€, entretien : 10€). Budget annuel vétérinaire : 100-200€. Choisir une volière spacieuse avec de nombreux jouets. Prévoir des sorties quotidiennes pour l\'exercice. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Stériliser la volière régulièrement. Apprivoiser progressivement avec de la patience. Éviter de laisser la perruche seule trop longtemps.'
        },
        {
            id: 'oiseau-012',
            name: 'Perruche de Pennant',
            scientific: 'Platycercus elegans',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche élégante au plumage principalement rouge et vert, avec des reflets bleutés sur les ailes. également appelée perruche élégante ou perruche de King. Très sociable et affectueuse, elle est appréciée pour sa beauté et son tempérament doux. C\'est une excellente compagne pour les familles.',
            characteristics: {
                taille: '25-30 cm (dont 12-15 cm pour la queue)',
                envergure: '30-35 cm',
                poids: '65-90 g',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                maturation: '8-12 mois',
                taillePonte: '4-6 œufs (par série), 1-2 séries/an',
                incubation: '19-21 jours'
            },
            needs: {
                alimentation: 'Mélange de graines pour perruches (40-50g/jour : alpiste, millet, tournesol, sorgho), fruits frais (20% : pomme, poire, orange, kiwi), légumes verts (20% : épinard, carotte, brocoli), graines germées (10%), compléments minéraux (10% : os de seiche, grit)',
                espace: 'Volière minimum 100x60x80 cm pour un couple, 150x100x100 cm pour 4-6 perruches. Espacement : 1-2 perruches/m². Longueur minimale : 80 cm.',
                exercice: 'Vol régulier, sorties quotidiennes (2-3h/jour), jouets à ronger, jouets suspendus, miroir pour la stimulation',
                socialisation: 'Très sociable avec son propriétaire, adore interagir et être caressée. Peut être apprivoisée facilement.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 18-24°C (tolère 15-28°C), humidité : 50-70%. Éloigner des courants d\'air et de la cuisine. Éclairage naturel recommandé.'
            },
            health: {
                commonDiseases: ['Psittacose', 'Infections respiratoires', 'Problèmes de plumage (dépilage)', 'Carence en vitamine A et D3', 'Parasites intestinaux', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Peut devenir obèse si l\'alimentation est trop riche.'
            },
            behavior: {
                temperament: 'Sociable, affectueuse, douce, peu bruyante, intelligente',
                training: 'Facile à apprivoiser, peut apprendre des mots simples. Très joueuse et attachante.',
                noise: 'Faible à modéré (jacassements doux, moins bruyante que d\'autres perruches)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellent avec les enfants)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres perruches)',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐⭐⭐ (supporte mieux la solitude que d\'autres espèces)'
                },
                activity: 'Modérée à élevée'
            },
            origin: 'Australie (Sud-Est), dans les forêts de gommiers et les zones boisées',
            image: '../img/oiseau-012.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC07'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée.',
            funFact: 'La perruche de Pennant a été décrite pour la première fois en 1792 par l\'ornithologiste anglais George Shaw. Son nom "elegans" vient du latin et signifie "élégante", ce qui décrit parfaitement son apparence. Elle a un plumage principalement rouge sur la tête et la poitrine, avec des ailes vertes et des reflets bleutés. Contrairement à d\'autres perruches, elle est très calme et peu destructrice. Elle peut imiter des sons, bien que moins bien que les grands perroquets. Elle est souvent élevée en couple et forme des liens très forts avec son partenaire. Les perruches de Pennant sont capables de reconnaître leur propriétaire et peuvent devenir très affectueuses.',
            advice: 'Budget initial : 100-300€ (volière, équipements, perruches). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5-10€, entretien : 5-10€). Budget annuel vétérinaire : 50-150€. Choisir une volière spacieuse avec des perchoirs naturels. Prévoir des sorties quotidiennes pour l\'exercice. Nourriture variée et de qualité. Éviter les courants d\'air. Garder en couple pour leur bien-être. Éviter les températures extrêmes.'
        },
        {
            id: 'oiseau-013',
            name: 'Perruche palliceps',
            scientific: 'Platycercus adscitus',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche colorée avec une tête pâle distinctive, souvent appelée perruche à tête pâle. Son plumage présente une belle combinaison de vert, jaune et bleu, avec une tête presque blanche ou très claire chez certaines sous-espèces. C\'est une perruche active, intelligente et très sociable, idéale pour les amateurs d\'oiseaux.',
            characteristics: {
                taille: '28-30 cm (dont 12-14 cm pour la queue)',
                envergure: '30-35 cm',
                poids: '80-110 g',
                esperanceVie: '10-15 ans (record : 18 ans en captivité)',
                maturation: '8-12 mois',
                taillePonte: '4-6 œufs (par série), 1-2 séries/an',
                incubation: '18-21 jours'
            },
            needs: {
                alimentation: 'Mélange de graines pour perruches (45-55g/jour : alpiste, millet, tournesol, sorgho, maïs), fruits frais (20% : pomme, poire, orange, banane), légumes verts (20% : épinard, carotte, brocoli, pissenlit), graines germées (10%), compléments minéraux (5% : os de seiche, grit)',
                espace: 'Volière minimum 120x80x80 cm pour un couple, 200x100x100 cm pour 4-6 perruches. Espacement : 1-2 perruches/m². Longueur minimale : 100 cm.',
                exercice: 'Activité physique quotidienne, sorties hors de la cage (2-3h/jour), jouets variés (balles, clochettes, cordes à grimper), miroir pour la stimulation mentale',
                socialisation: 'Très sociable avec son propriétaire, adore les interactions. Peut être apprivoisée et devenir très affectueuse. A besoin de compagnie.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 18-25°C (tolère 15-28°C), humidité : 50-70%. Éloigner des courants d\'air et de la cuisine. Éclairage naturel recommandé.'
            },
            health: {
                commonDiseases: ['Psittacose', 'Infections respiratoires', 'Problèmes de plumage (dépilage, mue difficile)', 'Carence en vitamine A et D3', 'Parasites intestinaux', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2 fois par an',
                specific: 'Connaît une période de mue annuelle très marquée qui peut durer plusieurs semaines. Sensible au stress pendant la mue. Peut devenir apathique si elle s\'ennuie.'
            },
            behavior: {
                temperament: 'Active, intelligente, sociable, joyeuse, parfois espiègle',
                training: 'Facile à apprivoiser, peut apprendre des mots simples et des tours. Très joueuse et curieuse.',
                noise: 'Modéré (jacassements variés, moins bruyante que certaines perruches)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (bon avec les enfants calmes)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres perruches)',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐⭐ (ne supporte pas bien la solitude)'
                },
                activity: 'Élevée'
            },
            origin: 'Australie (nord-est), dans les forêts ouvertes et les zones boisées',
            image: '../img/oiseau-013.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC07'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée.',
            funFact: 'Le nom "palliceps" vient du latin "pallidus" (pâle) et "ceps" (tête), en référence à sa tête pâle distinctive. La perruche palliceps a été découverte en 1805 par l\'ornithologiste anglais John Latham. Pendant la mue, elle peut perdre beaucoup de plumes et paraître presque nue sur certaines parties du corps. Elle se distingue des autres perruches par son front presque blanc et son attitude très active. Elle adore se balancer sur des cordes et explorer son environnement. Elle peut vivre en groupe hiérarchisé.',
            advice: 'Budget initial : 150-400€ (volière, équipements, perruches). Budget mensuel : 30-50€ (nourriture : 20-30€, accessoires : 10-15€, entretien : 5-10€). Budget annuel vétérinaire : 100-200€. Choisir une volière très spacieuse avec de nombreux jouets pour stimuler son intelligence. Prévoir des sorties quotidiennes. Nourriture variée et riche en vitamines. Éviter les courants d\'air. Garder en groupe pour son bien-être. Pendant la mue, augmenter la quantité de protéines dans l\'alimentation.'
        },
        {
            id: 'oiseau-014',
            name: 'Perruche à croupion rouge',
            scientific: 'Psephotus haematonotus',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche de taille moyenne avec un croupion rouge vif caractéristique, ce qui lui vaut son nom. Originaire du sud de l\'Australie, cette perruche est appréciée pour son apparence colorée et son tempérament sociable. Le mâle a des couleurs plus vives que la femelle, avec un rouge plus intense au niveau du croupion et des ailes.',
            characteristics: {
                taille: '27-28 cm (dont 12-14 cm pour la queue)',
                envergure: '35-40 cm',
                poids: 'Mâle : 65-85 g, Femelle : 60-75 g',
                esperanceVie: '10-15 ans (record : 18 ans en captivité)',
                maturation: '10-12 mois',
                taillePonte: '4-6 œufs (par série), 1-2 séries/an',
                incubation: '18-20 jours',
                dimorphisme: 'Mâle : croupion rouge vif, joues bleues, poitrine jaune. Femelle : croupion orange pâle, couleurs plus ternes.'
            },
            needs: {
                alimentation: 'Mélange de graines pour perruches (45-50g/jour : alpiste, millet, tournesol, sorgho), légumes frais (25% : épinard, carotte, brocoli, pissenlit), fruits occasionnels (15% : pomme, poire, orange), graines germées (10%), compléments minéraux (5% : os de seiche, grit)',
                espace: 'Volière minimum 120x80x80 cm pour un couple, 200x100x100 cm pour 4-6 perruches. Espacement : 1-2 perruches/m². Longueur minimale : 100 cm pour permettre le vol.',
                exercice: 'Vol libre supervisé (2-3h/jour dans une pièce sécurisée), jouets variés (balançoires, cordes, clochettes), miroir pour la stimulation',
                socialisation: 'Sociable avec son propriétaire, peut être apprivoisée. Très sociable avec d\'autres perruches de son espèce.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 18-25°C (tolère 15-28°C), humidité : 50-70%. Éloigner des courants d\'air et de la cuisine. Éclairage naturel recommandé.'
            },
            health: {
                commonDiseases: ['Psittacose', 'Infections respiratoires', 'Problèmes de plumage', 'Carence en vitamine A', 'Parasites intestinaux', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Peut souffrir de stress si elle est isolée. Le croupion rouge vif du mâle est un indicateur de bonne santé.'
            },
            behavior: {
                temperament: 'Sociable, douce, peu bruyante, intelligente, parfois timide au début',
                training: 'Facile à apprivoiser avec de la patience, peut apprendre des tours simples',
                noise: 'Faible à modéré (jacassements doux)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (bon avec les enfants calmes)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres perruches)',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐⭐ (préfère la compagnie)'
                },
                activity: 'Modérée'
            },
            origin: 'Australie (sud et sud-est), dans les forêts ouvertes, les savanes et les zones semi-arides',
            image: '../img/oiseau-014.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC07'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée.',
            funFact: 'La perruche à croupion rouge a été décrite pour la première fois en 1838 par l\'ornithologiste anglais John Gould. Le croupion rouge vif du mâle est un signal important pour attirer les femelles pendant la période de reproduction. Contrairement à d\'autres perruches, elle ne détruit pas les plantes et peut être gardée dans des volières plantées. Elle a un vol rapide et agile. Elle communique avec son partenaire par des sons doux et des postures. Elle peut vivre jusqu\'à 15 ans en captivité si elle est bien soignée.',
            advice: 'Budget initial : 150-400€ (volière, équipements, perruches). Budget mensuel : 25-40€ (nourriture : 15-20€, accessoires : 5-10€, entretien : 5-10€). Budget annuel vétérinaire : 100-200€. Choisir une volière spacieuse avec des perchoirs naturels. Prévoir des sorties quotidiennes pour l\'exercice. Nourriture variée et équilibrée. Éviter les courants d\'air et la fumée. Garder en couple ou en petit groupe pour leur bien-être. Éviter les températures extrêmes.'
        },
        {
            id: 'oiseau-015',
            name: 'Kakariki à front rouge',
            scientific: 'Cyanoramphus novaezelandiae',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche de Nouvelle-Zélande, vive et intelligente. Le kakariki (ou "kāriki" en maori) est une petite perruche très active, connue pour sa capacité à résoudre des problèmes et son tempérament sociable. Son front rouge caractéristique lui donne un aspect unique. C\'est une espèce menacée dans son habitat naturel mais qui s\'adapte bien à la captivité.',
            characteristics: {
                taille: '25-27 cm (dont 10-12 cm pour la queue)',
                envergure: '30-35 cm',
                poids: '50-70 g',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                maturation: '8-12 mois',
                taillePonte: '5-9 œufs (par série), 1-2 séries/an',
                incubation: '18-20 jours',
                dimorphisme: 'Léger : mâle a souvent un front rouge plus vif, femelle peut avoir un front orange'
            },
            needs: {
                alimentation: 'Mélange de graines pour perruches (30-40g/jour : alpiste, millet, tournesol, sorgho), fruits frais (20% : pomme, poire, kiwi, baies), légumes verts (20% : épinard, brocoli, carotte), bourgeons et jeunes pousses (15% : luzerne, pissenlit), graines germées (10%), compléments minéraux (5% : os de seiche)',
                espace: 'Grande volière minimum 150x100x100 cm pour un couple, 200x120x120 cm pour 4-6 kakarikis. Espacement : 1-2 kakarikis/m². Hauteur minimale : 100 cm pour permettre le vol.',
                exercice: 'Beaucoup d\'activité, sorties quotidiennes hors de la cage (3-4h/jour), jouets d\'intelligence (puzzles, jouets à ouvrir), cordes à grimper, balançoires',
                socialisation: 'Très sociable avec son propriétaire, adore interagir et jouer. Très sociable avec d\'autres kakarikis. Doit être gardée en couple ou en groupe.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 15-22°C (tolère 10-25°C), humidité : 50-70%. Éloigner des courants d\'air. Éclairage naturel recommandé. Protection contre les prédateurs.'
            },
            health: {
                commonDiseases: ['Psittacose', 'Infections respiratoires', 'Problèmes de plumage (dépilage)', 'Carence en vitamine A et D3', 'Parasites intestinaux', 'Obésité', 'Problèmes hépatiques'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2-3 fois par an',
                specific: 'Sensible au stress si elle est isolée ou ennuyée. A besoin de beaucoup de stimulation mentale. Peut développer des comportements stéréotypés (balancement, cri excessif) si elle manque d\'espace ou de jouets.'
            },
            behavior: {
                temperament: 'Vive, intelligente, sociable, joueuse, active, parfois espiègle',
                training: 'Facile à éduquer, peut apprendre des tours complexes, résoudre des énigmes, ouvrir des boîtes. Très bonne mémoire.',
                noise: 'Modéré (jacassements variés, peut imiter des sons)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (bon avec les enfants calmes)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres kakarikis)',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude)'
                },
                activity: 'Très élevée'
            },
            origin: 'Nouvelle-Zélande (îles du Nord et du Sud, îles voisines), dans les forêts tempérées et les zones boisées',
            image: '../img/oiseau-015.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC07'],
            regulation: 'Aucune réglementation spécifique en France pour les kakarikis d\'élevage. Identification par baguage recommandée. Déclaration en mairie pour les élevages. Espèce protégée dans son habitat naturel.',
            funFact: 'Le kakariki à front rouge est connu pour sa capacité exceptionnelle à résoudre des problèmes. Des études ont montré qu\'il peut utiliser des outils et comprendre des concepts simples. En liberté, il vit dans des forêts d\'eucalyptus et se nourrit principalement de graines et de fruits. Son nom maori "kakariki" signifie "petit perroquet vert". Il existe plusieurs espèces de kakariki en Nouvelle-Zélande, différenciées par la couleur de leur front. Le kakariki à front rouge est le plus commun en captivité. Il peut apprendre à reconnaître son nom et répondre à des commandes simples.',
            advice: 'Budget initial : 200-500€ (volière, équipements, kakarikis). Budget mensuel : 40-80€ (nourriture : 20-40€, accessoires : 15-20€, entretien : 5-15€). Budget annuel vétérinaire : 150-300€. Choisir une grande volière avec de nombreux jouets de stimulation mentale. Prévoir des sorties quotidiennes prolongées. Nourriture variée et riche en vitamines. Éviter les courants d\'air. Garder en couple ou en groupe (minimum 2). Prévoir des défis intellectuels (cachettes de nourriture, puzzles).'
        },
        // LOT 2 - Oiseaux 016-025
        {
            id: 'oiseau-016',
            name: 'Kakariki à front jaune',
            scientific: 'Cyanoramphus auriceps',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche de Nouvelle-Zélande avec une tête jaune distinctive et un corps vert. Le kakariki à front jaune (ou "yellow-crowned parakeet") est l\'une des deux espèces de kakarikis les plus courantes en captivité. Tout comme le kakariki à front rouge, c\'est une perruche intelligente, sociable et très active. Son front jaune vif lui donne un aspect unique et charmant.',
            characteristics: {
                taille: '23-25 cm (dont 10-12 cm pour la queue)',
                envergure: '30-35 cm',
                poids: '50-70 g',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                maturation: '8-12 mois',
                taillePonte: '5-9 œufs (par série), 1-2 séries/an',
                incubation: '18-20 jours',
                dimorphisme: 'Très marqué : mâle a un front jaune vif et une bande rouge entre les yeux, femelle a un front jaune plus pâle ou orange'
            },
            needs: {
                alimentation: 'Mélange de graines pour perruches (30-40g/jour : alpiste, millet, tournesol, sorgho), fruits frais (20% : pomme, poire, kiwi, baies), légumes verts (20% : épinard, brocoli, carotte), bourgeons et jeunes pousses (15% : luzerne, pissenlit), graines germées (10%), compléments minéraux (5% : os de seiche)',
                espace: 'Volière minimum 150x100x100 cm pour un couple, 200x120x120 cm pour 4-6 kakarikis. Espacement : 1-2 kakarikis/m². Hauteur minimale : 100 cm.',
                exercice: 'Activité physique quotidienne, sorties hors de la cage (3-4h/jour), jouets d\'intelligence (puzzles, jouets à ouvrir), cordes à grimper, balançoires, cachettes',
                socialisation: 'Très sociable avec son propriétaire, adore interagir et jouer. Très sociable avec d\'autres kakarikis. Doit être gardée en couple ou en groupe.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 15-20°C (préfère les températures fraîches), humidité : 50-70%. Éloigner des courants d\'air. Éclairage naturel recommandé. Protection contre les prédateurs.'
            },
            health: {
                commonDiseases: ['Psittacose', 'Infections respiratoires', 'Problèmes de plumage (dépilage)', 'Carence en vitamine A et D3', 'Parasites intestinaux', 'Obésité', 'Problèmes hépatiques'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2-3 fois par an',
                specific: 'Espèce menacée dans la nature, protégée en captivité. Sensible au stress si elle est isolée ou ennuyée. A besoin de beaucoup de stimulation mentale. Peut développer des comportements stéréotypés si elle manque d\'espace ou de jouets.'
            },
            behavior: {
                temperament: 'Vive, intelligente, sociable, joueuse, active, parfois espiègle',
                training: 'Facile à éduquer, peut apprendre des tours complexes, résoudre des énigmes, ouvrir des boîtes. Très bonne mémoire.',
                noise: 'Modéré (jacassements variés et mélodieux, moins bruyante que d\'autres perruches)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (bon avec les enfants calmes)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres kakarikis)',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude)'
                },
                activity: 'Très élevée'
            },
            origin: 'Nouvelle-Zélande (îles du Nord et du Sud, îles Chatham), dans les forêts tempérées et les zones boisées. Espèce menacée dans la nature.',
            image: '../img/oiseau-016.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC07'],
            regulation: 'Aucune réglementation spécifique en France pour les kakarikis d\'élevage. Identification par baguage obligatoire. Déclaration en mairie pour les élevages. Espèce protégée dans son habitat naturel (CITES Annexe II).',
            funFact: 'Le kakariki à front jaune est souvent confondu avec le kakariki à front rouge. La principale différence est la couleur du front : jaune vif chez cette espèce, rouge chez l\'autre. En liberté, il vit dans des forêts de hêtres et de podocarpes. Il se nourrit de graines, de fruits, de fleurs et parfois d\'insectes. Son nom scientifique "auriceps" vient du latin "aurum" (or) et "ceps" (tête), en référence à son front jaune doré. C\'est une espèce très menacée dans la nature à cause de la destruction de son habitat et de l\'introduction d\'espèces prédatrices. En captivité, elle se reproduit bien et est très appréciée pour son intelligence.',
            advice: 'Budget initial : 200-500€ (volière, équipements, kakarikis). Budget mensuel : 40-80€ (nourriture : 20-40€, accessoires : 15-20€, entretien : 5-15€). Budget annuel vétérinaire : 150-300€. Choisir une volière grande avec de nombreux jouets de stimulation mentale. Prévoir des sorties quotidiennes prolongées. Nourriture variée et riche en vitamines. Éviter les courants d\'air. Garder en couple ou en groupe (minimum 2). Prévoir des défis intellectuels. Maintenir des températures fraîches (15-20°C).'
        },
        {
            id: 'oiseau-017',
            name: 'Perruche de Bourke',
            scientific: 'Neopsephotus bourkii',
            category: 'oiseau',
            icon: '🦜',
            description: 'Petite perruche calme et discrète, idéale pour les petits espaces. Surnommée "perruche nocturne" car elle est l\'une des rares perruches crépusculaires. Son plumage doux et ses couleurs pastel (rose, bleu, marron) en font une perruche très appréciée des amateurs. C\'est une compagne parfaite pour les débutants ou ceux qui cherchent un oiseau paisible.',
            characteristics: {
                taille: '18-19 cm (dont 8-9 cm pour la queue)',
                envergure: '20-25 cm',
                poids: '35-45 g',
                esperanceVie: '8-12 ans (record : 15 ans en captivité)',
                maturation: '6-8 mois',
                taillePonte: '3-6 œufs (par série), 1-2 séries/an',
                incubation: '17-19 jours',
                dimorphisme: 'Mâle : joues roses, bandeau bleu sur le front. Femelle : plumage plus terne, pas de bandeau bleu.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour petites perruches (30-35g/jour : millet, alpiste, niger, sorgho), millet en épi (20%), légumes verts (15% : épinard, pissenlit, carotte râpée), fruits occasionnels (10% : pomme, poire), graines germées (10%), compléments minéraux (10% : os de seiche, grit), sable digestif',
                espace: 'Cage moyenne minimum 80x40x60 cm pour un couple, 120x60x80 cm pour 3-4 perruches. Espacement : 2-3 perruches/m². Hauteur minimale : 60 cm.',
                exercice: 'Vol modéré, sorties quotidiennes hors de la cage (1-2h/jour), jouets simples (clochettes, miroirs, perchoirs naturels)',
                socialisation: 'Très sociable avec son propriétaire, peut être apprivoisée. Très calme et discrète, ne dérange pas les voisins.',
                toilettage: 'Bain ou douche 1-2 fois/semaine, brossage occasionnel',
                environment: 'Température : 18-24°C (tolère 15-28°C), humidité : 50-70%. Éloigner des courants d\'air et de la cuisine. Éclairage naturel recommandé. Protection contre les prédateurs.'
            },
            health: {
                commonDiseases: ['Infections respiratoires', 'Problèmes de plumage', 'Carence en vitamine A', 'Parasites intestinaux', 'Obésité', 'Aspergillose'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2 fois par an',
                specific: 'Très calme et discrète, adaptée aux appartements. Sensible aux courants d\'air et à la fumée. Peut souffrir de carences si l\'alimentation n\'est pas variée.'
            },
            behavior: {
                temperament: 'Calme, discrète, douce, sociable, peu craintive',
                training: 'Peu éducable mais très facile à apprivoiser. Peut apprendre à venir manger dans la main.',
                noise: 'Très faible (gazouillis doux, presque inaudible)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (parfaite pour les enfants et les appartements)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres perruches calmes)',
                    cats: '⭐⭐⭐ (selon le chat)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐⭐⭐ (supporte mieux la solitude que d\'autres espèces)'
                },
                activity: 'Crépusculaire (plus active au coucher et au lever du soleil)'
            },
            origin: 'Australie (centre et centre-ouest), dans les zones arides et semi-arides',
            image: '../img/oiseau-017.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée.',
            funFact: 'La perruche de Bourke a été découverte en 1835 par l\'ornithologiste anglais Sir Richard Bourke. C\'est l\'une des rares perruches crépusculaires, c\'est-à-dire qu\'elle est plus active au coucher et au lever du soleil. Son plumage doux et ses couleurs pastel (rose, bleu, marron) lui donnent un aspect délicat et charmant. Elle est capable de se reproduire toute l\'année si les conditions sont favorables. Contrairement à d\'autres perruches, elle ne crie pas et ne dérange pas les voisins, ce qui en fait une compagne idéale pour les appartements. Elle peut être élevée en couple ou en petit groupe. Les jeunes sont très colorés et ressemblent aux parents dès la naissance.',
            advice: 'Budget initial : 100-250€ (cage, équipements, perruches). Budget mensuel : 15-30€ (nourriture : 10-15€, accessoires : 5€, entretien : 5-10€). Budget annuel vétérinaire : 50-100€. Parfaite pour les appartements grâce à son calme. Choisir une cage adaptée à sa taille. Prévoir des sorties quotidiennes pour l\'exercice. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Éviter les températures extrêmes. Garder en couple pour leur bien-être.'
        },
        {
            id: 'oiseau-018',
            name: 'Perruche élégante',
            scientific: 'Neophema elegans',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche élancée au plumage doux et aux couleurs pastel (bleu, marron, jaune). Comme son nom l\'indique, c\'est une perruche particulièrement élégante, avec une silhouette fine et des mouvements gracieux. Calme et discrète, elle est parfaite pour les amateurs d\'oiseaux paisibles. Elle se déplace avec élégance au sol comme dans les airs.',
            characteristics: {
                taille: '22-24 cm (dont 10-12 cm pour la queue)',
                envergure: '25-30 cm',
                poids: '40-55 g',
                esperanceVie: '8-12 ans (record : 15 ans en captivité)',
                maturation: '6-8 mois',
                taillePonte: '3-6 œufs (par série), 1-2 séries/an',
                incubation: '17-19 jours',
                dimorphisme: 'Mâle : plumage plus coloré (bleu turquoise sur les ailes, jaune sur le ventre). Femelle : plumage plus terne (marron, vert).'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour perruches (30-35g/jour : millet, alpiste, niger, sorgho), graines germées (20%), légumes verts (20% : épinard, pissenlit, carotte, brocoli), fruits occasionnels (10% : pomme, poire), compléments minéraux (10% : os de seiche, grit), sable digestif (5%)',
                espace: 'Volière spacieuse minimum 100x60x80 cm pour un couple, 150x80x100 cm pour 3-4 perruches. Espacement : 2-3 perruches/m². Longueur minimale : 80 cm pour permettre le vol.',
                exercice: 'Vol régulier, sorties quotidiennes hors de la cage (2-3h/jour), perchoirs naturels, jouets simples (clochettes, miroirs)',
                socialisation: 'Sociable avec son propriétaire, peut être apprivoisée. Très calme et peu bruyante.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 18-24°C (tolère 15-28°C), humidité : 50-70%. Éloigner des courants d\'air et de la cuisine. Éclairage naturel recommandé.'
            },
            health: {
                commonDiseases: ['Infections respiratoires', 'Problèmes de plumage', 'Carence en vitamine A', 'Parasites intestinaux', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2 fois par an',
                specific: 'Sensible aux courants d\'air et à la fumée de cigarette. Peut souffrir de carences si l\'alimentation n\'est pas variée. Très calme et discrète.'
            },
            behavior: {
                temperament: 'Calme, élégante, douce, sociable, peu bruyante',
                training: 'Peu éducable mais très facile à apprivoiser. Peut apprendre à venir manger dans la main.',
                noise: 'Faible (gazouillis doux et mélodieux)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (parfaite pour les enfants et les appartements)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres perruches calmes)',
                    cats: '⭐⭐⭐ (selon le chat)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐⭐⭐ (supporte bien la solitude)'
                },
                activity: 'Diurne, modérée'
            },
            origin: 'Australie (Sud et Sud-Est), dans les zones boisées et les forêts ouvertes',
            image: '../img/oiseau-018.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée.',
            funFact: 'La perruche élégante a été décrite pour la première fois en 1838 par l\'ornithologiste anglais John Gould. Son nom scientifique "elegans" signifie "élégante" en latin, ce qui décrit parfaitement son apparence. Elle se déplace avec une grâce particulière, aussi bien au sol que dans les airs. Son plumage doux aux couleurs pastel (bleu turquoise, marron, jaune) lui donne un aspect délicat et raffiné. Contrairement à d\'autres perruches, elle est très calme et peu bruyante, ce qui en fait une compagne idéale pour les appartements. Elle peut être élevée en couple ou en petit groupe. Les jeunes sont indépendants très tôt.',
            advice: 'Budget initial : 100-250€ (volière, équipements, perruches). Budget mensuel : 15-30€ (nourriture : 10-15€, accessoires : 5€, entretien : 5-10€). Budget annuel vétérinaire : 50-100€. Choisir une volière adaptée à sa taille. Prévoir des sorties quotidiennes pour l\'exercice. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Garder en couple pour leur bien-être. Parfaite pour les appartements.'
        },
        {
            id: 'oiseau-019',
            name: 'Perruche turquoisine',
            scientific: 'Neophema pulchella',
            category: 'oiseau',
            icon: '🦜',
            description: 'Petite perruche aux couleurs vives de turquoise et orange, l\'une des plus belles perruches australiennes. Son plumage irisé change de couleur selon l\'angle de la lumière, donnant l\'impression qu\'elle est recouverte de pierres précieuses. Calme et sociable, c\'est une excellente compagne pour les amateurs d\'oiseaux colorés.',
            characteristics: {
                taille: '20-22 cm (dont 9-10 cm pour la queue)',
                envergure: '25-30 cm',
                poids: '40-50 g',
                esperanceVie: '8-12 ans (record : 15 ans en captivité)',
                maturation: '6-8 mois',
                taillePonte: '3-5 œufs (par série), 1-2 séries/an',
                incubation: '17-18 jours',
                dimorphisme: 'Mâle : turquoise vif sur les ailes, orange sur la poitrine et le ventre. Femelle : plumage plus terne (vert, marron).'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour petites perruches (30-35g/jour : millet, alpiste, niger, tournesol), millet en épi (20%), graines germées (15%), légumes frais (15% : épinard, pissenlit, carotte), fruits occasionnels (10% : pomme, poire), compléments minéraux (10% : os de seiche, grit), sable digestif (5%)',
                espace: 'Volière minimum 100x60x80 cm pour un couple, 150x80x100 cm pour 3-4 perruches. Espacement : 2-3 perruches/m². Longueur minimale : 80 cm pour permettre le vol.',
                exercice: 'Espace pour voler, sorties quotidiennes hors de la cage (2-3h/jour), perchoirs naturels, jouets simples (clochettes, miroirs, cordes)',
                socialisation: 'Très sociable avec son propriétaire, peut être apprivoisée. Très sociable avec d\'autres petites perruches.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 18-24°C (tolère 15-28°C), humidité : 50-70%. Éloigner des courants d\'air et de la cuisine. Éclairage naturel recommandé pour mettre en valeur ses couleurs irisées.'
            },
            health: {
                commonDiseases: ['Infections respiratoires', 'Problèmes de plumage', 'Carence en vitamine A', 'Parasites intestinaux', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2 fois par an',
                specific: 'Son plumage change de couleur selon l\'angle de la lumière (iridescence). Sensible aux courants d\'air et à la fumée. Peut souffrir de carences si l\'alimentation n\'est pas variée.'
            },
            behavior: {
                temperament: 'Calme, sociable, douce, élégante, peu bruyante',
                training: 'Peu éducable mais très facile à apprivoiser. Peut apprendre à venir manger dans la main.',
                noise: 'Faible (gazouillis doux et mélodieux)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (parfaite pour les enfants et les appartements)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres petites perruches)',
                    cats: '⭐⭐⭐ (selon le chat)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐⭐⭐ (supporte bien la solitude)'
                },
                activity: 'Diurne, modérée'
            },
            origin: 'Australie (sud-est : Victoria, Nouvelle-Galles du Sud, Queensland), dans les zones boisées et les forêts ouvertes près des cours d\'eau',
            image: '../img/oiseau-019.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée.',
            funFact: 'Le nom "pulchella" vient du latin et signifie "très belle" ou "jolie", ce qui décrit parfaitement cette perruche. Son plumage irisé change de couleur selon l\'angle de la lumière, donnant l\'impression qu\'elle est recouverte de turquoises et de saphirs. En liberté, elle vit en petits groupes et se nourrit de graines et de petits insectes. Elle a été introduite avec succès en captivité au XIXe siècle. Elle est souvent appelée "perruche turquoise" en raison de ses belles couleurs. Les mâles ont un plumage plus vif et plus coloré que les femelles. Elle peut être élevée en couple ou en petit groupe.',
            advice: 'Budget initial : 100-250€ (volière, équipements, perruches). Budget mensuel : 15-30€ (nourriture : 10-15€, accessoires : 5€, entretien : 5-10€). Budget annuel vétérinaire : 50-100€. Choisir une volière adaptée à sa taille. Prévoir des sorties quotidiennes pour l\'exercice. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Garder en couple pour leur bien-être. Éclairage naturel pour mettre en valeur ses couleurs irisées.'
        },
        {
            id: 'oiseau-020',
            name: 'Perruche splendide',
            scientific: 'Neophema splendida',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche colorée avec un mélange de vert, bleu, rouge et jaune, très appréciée pour sa beauté. Le mâle a une coloration plus vive avec du bleu sur les ailes, du rouge sur la poitrine et du vert sur le dos. La femelle est plus discrète avec des tons vert olive. C\'est une espèce calme et élégante, parfaite pour les amateurs d\'oiseaux peu bruyants.',
            characteristics: {
                taille: '19-21 cm (dont 8-9 cm pour la queue)',
                envergure: '25-30 cm',
                poids: '35-45 g',
                esperanceVie: '8-12 ans (record : 15 ans en captivité)',
                maturation: '6-8 mois',
                taillePonte: '4-6 œufs (par série), 1-2 séries/an',
                incubation: '17-18 jours',
                dimorphisme: 'Mâle : vert émeraude sur le dos, bleu turquoise sur les ailes, rouge écarlate sur la poitrine et le ventre. Femelle : plumage vert olive uniformément terne.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour petites perruches (30-35g/jour : millet, alpiste, niger, tournesol), millet en épi (20%), graines germées (15%), légumes frais (15% : épinard, pissenlit, carotte), fruits occasionnels (10% : pomme, poire), compléments minéraux (10% : os de seiche, grit), sable digestif (5%)',
                espace: 'Volière minimum 100x60x80 cm pour un couple, 150x80x100 cm pour 3-4 perruches. Espacement : 2-3 perruches/m². Longueur minimale : 80 cm pour permettre le vol.',
                exercice: 'Espace pour voler, sorties quotidiennes hors de la cage (2-3h/jour), perchoirs naturels, jouets simples (clochettes, miroirs, cordes)',
                socialisation: 'Très sociable avec son propriétaire, peut être apprivoisée. Très sociable avec d\'autres petites perruches.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 18-24°C (tolère 15-28°C), humidité : 50-70%. Éloigner des courants d\'air et de la cuisine. Éclairage naturel recommandé.'
            },
            health: {
                commonDiseases: ['Infections respiratoires', 'Problèmes de plumage', 'Carence en vitamine A', 'Parasites intestinaux', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2 fois par an',
                specific: 'Sensible aux courants d\'air et à la fumée. Peut souffrir de carences si l\'alimentation n\'est pas variée.'
            },
            behavior: {
                temperament: 'Calme, sociable, douce, élégante, peu bruyante',
                training: 'Peu éducable mais très facile à apprivoiser. Peut apprendre à venir manger dans la main.',
                noise: 'Faible (gazouillis doux et mélodieux)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (parfaite pour les enfants et les appartements)',
                    otherBirds: '⭐⭐⭐⭐⭐ (cohabitation excellente avec d\'autres petites perruches)',
                    cats: '⭐⭐⭐ (selon le chat)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐⭐⭐ (supporte bien la solitude)'
                },
                activity: 'Diurne, modérée'
            },
            origin: 'Australie (sud-est : Victoria, Nouvelle-Galles du Sud, Queensland), dans les zones boisées et les forêts ouvertes près des cours d\'eau',
            image: '../img/oiseau-020.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée.',
            funFact: 'Le nom "splendida" vient du latin et signifie "splendide" ou "magnifique", ce qui décrit parfaitement cette perruche. Mâle et femelle ont des plumages très différents, ce qui permet de les différencier facilement. En liberté, elle vit en petits groupes et se nourrit de graines et de petits insectes. Elle a été introduite avec succès en captivité au XIXe siècle. Elle est parfois appelée "perruche brillante" en raison de ses couleurs vives. Les mâles ont un plumage plus vif et plus coloré que les femelles. Elle peut être élevée en couple ou en petit groupe.',
            advice: 'Budget initial : 100-250€ (volière, équipements, perruches). Budget mensuel : 15-30€ (nourriture : 10-15€, accessoires : 5€, entretien : 5-10€). Budget annuel vétérinaire : 50-100€. Choisir une volière adaptée à sa taille. Prévoir des sorties quotidiennes pour l\'exercice. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Garder en couple pour leur bien-être.'
        },
        {
            id: 'oiseau-021',
            name: 'Inséparable à face rose',
            scientific: 'Agapornis roseicollis',
            category: 'oiseau',
            icon: '🦜',
            description: 'Petit perroquet très affectueux et joueur, connu pour ses liens monogames très forts avec son partenaire. Son nom "roseicollis" signifie "à cou rose" en latin. C\'est une espèce très sociable, intelligente et attachante, parfaite pour les débutants. Elle forme des couples inséparables, d\'où son nom commun. Très active et jouisse, elle adore interagir avec son propriétaire.',
            characteristics: {
                taille: '15-18 cm (dont 4-5 cm pour la queue)',
                envergure: '22-25 cm',
                poids: '45-60 g',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                maturation: '8-12 mois',
                taillePonte: '4-6 œufs (par série), 2-3 séries/an',
                incubation: '21-25 jours',
                dimorphisme: 'Difficile à distinguer visuellement. Le mâle a généralement une tête légèrement plus large et un bec plus épais. Test ADN recommandé pour une identification certaine.'
            },
            needs: {
                alimentation: 'Mélange de graines fines (25-30g/jour : millet, tournesol, sarrasin, chanvre), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard), fruits (15% : pomme, poire, banane), compléments minéraux (10% : os de seiche, grit), noix et amandes occasionnelles (5%), nourriture fraîche quotidienne (10%). Éviter avocat, chocolat, caféine.',
                espace: 'Cage minimum 80x50x50 cm pour un couple, 100x60x60 cm pour 2-3 couples. Espacement : 1 couple/2m². Bars horizontaux pour l\'escalade. Perchoirs naturels de différents diamètres.',
                exercice: 'Sorties quotidiennes hors de la cage (3-4h/jour), jouets variés (clochettes, cordes, miroirs, tunnels, cachettes), branches à ronger, bains réguliers',
                socialisation: 'Extrêmement sociable avec son partenaire et son propriétaire. Très affectueuse. Peut devenir déprimée si privée de son partenaire. Aime être au centre de l\'attention.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel si nécessaire',
                environment: 'Température : 20-25°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour (UVB recommandé). Éloigner des courants d\'air, de la cuisine, de la fumée et du bruit excessif.'
            },
            health: {
                commonDiseases: ['Problèmes hépatiques (lipidose hépatique)', 'Carence en vitamine A et D3', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes de plumage (picage)', 'Aspergillose'],
                vaccinations: ['Aucune vaccination obligatoire. Vaccination contre la polyomavirus recommandée en cas d\'épidémie'],
                vermifuge: '2-3 fois par an ou selon analyse de selles',
                specific: 'Sensible à la carence en vitamine D3 sans exposition UVB. Sensible aux courants d\'air et à la fumée. Peut développer des troubles du comportement si privé de son partenaire ou stimulé mentalement. Risque de picage en cas de stress ou d\'ennui.'
            },
            behavior: {
                temperament: 'Très affectueux, joueur, sociable, intelligent, espiègle, parfois bruyant, très attaché à son partenaire',
                training: 'Très éducable et intelligent. Peut apprendre des tours (faire le mort, tourner, ramasser des objets), imiter des sons simples, répondre à son nom. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Modéré à élevé (gazouillis, cris aiguës, sifflements, sons mélodieux). Volume : 60-70 dB. Périodes de silence : nuit et tôt le matin.',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellente si apprivoisée, mais peut mordre si stressée)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres inséparables ou perroquets de taille similaire)',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision requise)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en couple)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Afrique du Sud-Ouest (Namibie, Angola), dans les zones arides et semi-arides, les savanes et les forêts claires',
            image: '../img/oiseau-021.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce non menacée (CITES Annexe II).',
            funFact: 'Doit son nom "roseicollis" à son visage rose caractéristique, qui peut varier du rose pâle au rose vif selon l\'individu. En liberté, il vit en colonies de plusieurs centaines d\'individus. Il niche dans les cavités des arbres ou les termitières. Il est monogame et forme des couples pour la vie (d\'où son nom commun "inséparable"). Il peut apprendre à imiter la voix humaine et des sons simples. Il est capable de résoudre des problèmes simples pour obtenir de la nourriture. Il a été introduit en captivité au XIXe siècle. Il existe plusieurs mutations de couleurs (vert standard, bleu, lutino, albino, etc.).',
            advice: 'Budget initial : 200-400€ (cage, équipements, couple d\'inséparables). Budget mensuel : 40-80€ (nourriture : 20-30€, accessoires : 10€, entretien : 10-20€). Budget annuel vétérinaire : 100-200€. Acheter un couple (mâle + femelle) pour son bien-être. Prévoir un espace suffisamment grand pour l\'exercice. Nourriture variée et de qualité. Éviter les courants d\'air, la fumée et la cuisine. Stimulation mentale quotidienne (jouets, interactions). Éclairage UVB recommandé. Vérifier régulièrement son état de santé. Ne jamais séparer un couple sans raison valable.'
        },
        {
            id: 'oiseau-022',
            name: 'Inséparable de Fischer',
            scientific: 'Agapornis fischeri',
            category: 'oiseau',
            icon: '🦜',
            description: 'Petit perroquet coloré et très affectueux, connu pour son bec rouge vif et son plumage vert avec des touches de rouge, orange et jaune. Très sociable et joueur, il adore interagir avec les humains. C\'est une espèce très populaire en captivité en raison de son tempérament attachant et de ses couleurs vives. Il forme des couples très unis, d\'où son nom "inséparable".',
            characteristics: {
                taille: '14-15 cm (dont 4-5 cm pour la queue)',
                envergure: '20-23 cm',
                poids: '40-55 g',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                maturation: '8-12 mois',
                taillePonte: '4-6 œufs (par série), 2-3 séries/an',
                incubation: '21-23 jours',
                dimorphisme: 'Difficile à distinguer visuellement. Le mâle a généralement une tête légèrement plus large et un bec plus épais. La femelle a parfois une couleur orange plus prononcée sur la poitrine. Test ADN recommandé pour une identification certaine.'
            },
            needs: {
                alimentation: 'Mélange de graines fines (25-30g/jour : millet, tournesol, sarrasin, chanvre), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard), fruits (15% : pomme, poire, banane), compléments minéraux (10% : os de seiche, grit), noix et amandes occasionnelles (5%), nourriture fraîche quotidienne (10%). Éviter avocat, chocolat, caféine.',
                espace: 'Cage minimum 80x50x50 cm pour un couple, 100x60x60 cm pour 2-3 couples. Espacement : 1 couple/2m². Bars horizontaux pour l\'escalade. Perchoirs naturels de différents diamètres. Prévoir plusieurs cachettes.',
                exercice: 'Sorties quotidiennes hors de la cage (3-4h/jour), jouets variés (clochettes, cordes, miroirs, tunnels, échelles), branches à ronger, bains réguliers, stimulation mentale quotidienne (puzzles, apprentissage de tours)',
                socialisation: 'Extrêmement sociable avec son partenaire et son propriétaire. Très affectueuse et attachante. Peut devenir déprimée si privée de son partenaire. Aime être au centre de l\'attention. Très bonne interaction avec les enfants.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel si nécessaire',
                environment: 'Température : 20-25°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour (UVB recommandé). Éloigner des courants d\'air, de la cuisine, de la fumée et du bruit excessif. Espace calme recommandé.'
            },
            health: {
                commonDiseases: ['Problèmes hépatiques (lipidose hépatique)', 'Carence en vitamine A et D3', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes de plumage (picage)', 'Aspergillose', 'Candidose'],
                vaccinations: ['Aucune vaccination obligatoire. Vaccination contre la polyomavirus recommandée en cas d\'épidémie'],
                vermifuge: '2-3 fois par an ou selon analyse de selles',
                specific: 'Sensible à la carence en vitamine D3 sans exposition UVB. Sensible aux courants d\'air et à la fumée. Peut développer des troubles du comportement si privé de son partenaire ou stimulé mentalement. Risque de picage en cas de stress ou d\'ennui. Risque d\'obésité si l\'alimentation n\'est pas équilibrée.'
            },
            behavior: {
                temperament: 'Très affectueux, joueur, sociable, intelligent, espiègle, parfois bruyant, très attachant, extrêmement attaché à son partenaire',
                training: 'Très éducable et intelligent. Peut apprendre des tours (faire le mort, tourner, ramasser des objets, tirer une ficelle), imiter des sons simples et des mots, répondre à son nom. Apprentissage par renforcement positif (récompenses alimentaires). Très bonne mémoire.',
                noise: 'Modéré à élevé (gazouillis variés, sifflements, sons mélodieux, cris aiguës). Volume : 60-75 dB. Periode d\'activité vocale : matin et soir. Périodes de silence : nuit.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très patiente et affectueuse)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres inséparables ou perroquets)',
                    cats: '⭐⭐ (risque de prédation, supervision requise)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision requise)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en couple)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Afrique de l\'Est (Tanzanie), dans les savanes boisées et les forêts claires, près des sources d\'eau. Altitude : 1100-2000m',
            image: '../img/oiseau-022.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'L\'Inséparable de Fischer doit son nom au naturaliste allemand Gustav Fischer qui l\'a découvert au XIXe siècle. Son bec rouge vif est une caractéristique distinctive qui le différencie des autres inséparables. En liberté, il vit en petits groupes ou en grandes colonies selon la saison. Il niche dans les cavités des arbres. Il est monogame et forme des couples pour la vie. Il peut apprendre à imiter la voix humaine et des sons simples. Il est capable de résoudre des problèmes simples. Il a été introduit en captivité au XIXe siècle. Il existe plusieurs mutations de couleurs (vert standard, bleu, lutino, pastel, etc.).',
            advice: 'Budget initial : 200-400€ (cage, équipements, couple d\'inséparables). Budget mensuel : 40-80€ (nourriture : 20-30€, accessoires : 10€, entretien : 10-20€). Budget annuel vétérinaire : 100-200€. Acheter un couple (mâle + femelle) pour son bien-être. Prévoir un espace suffisamment grand pour l\'exercice et la stimulation mentale. Nourriture variée et de qualité. Éviter les courants d\'air, la fumée et la cuisine. Interaction quotidienne avec le propriétaire. Éclairage UVB recommandé. Vérifier régulièrement son état de santé. Ne jamais séparer un couple sans raison valable.'
        },
        {
            id: 'oiseau-023',
            name: 'Inséparable à tête noire',
            scientific: 'Agapornis personatus',
            category: 'oiseau',
            icon: '🦜',
            description: 'Petit perroquet élégant et affectueux, connu pour sa tête noire distinctive et son collier orange vif. C\'est une espèce calme et douce, très sociable avec son propriétaire et son partenaire. Son nom "personatus" signifie "masqué" en latin, en référence à son visage noir. Très attachant et peu bruyant, il est parfait pour les débutants.',
            characteristics: {
                taille: '14-15 cm (dont 4-5 cm pour la queue)',
                envergure: '22-24 cm',
                poids: '45-55 g',
                esperanceVie: '10-15 ans (record : 18 ans en captivité)',
                maturation: '8-10 mois',
                taillePonte: '4-6 œufs (par série), 2-3 séries/an',
                incubation: '21-24 jours',
                dimorphisme: 'Difficile à distinguer visuellement. Le mâle a généralement une tête légèrement plus large et un bec plus épais. La femelle a parfois un collier orange moins marqué. Test ADN recommandé pour une identification certaine.'
            },
            needs: {
                alimentation: 'Mélange de graines fines (25-30g/jour : millet, tournesol, sarrasin, chanvre), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard), fruits (15% : pomme, poire, banane), compléments minéraux (10% : os de seiche, grit), noix et amandes occasionnelles (5%), nourriture fraîche quotidienne (10%). Éviter avocat, chocolat, caféine. Besoin en calcium élevé pendant la reproduction.',
                espace: 'Cage minimum 80x50x50 cm pour un couple, 100x60x60 cm pour 2-3 couples. Espacement : 1 couple/2m². Bars horizontaux pour l\'escalade. Perchoirs naturels de différents diamètres. Prévoir des cachettes pour la nidification.',
                exercice: 'Sorties quotidiennes hors de la cage (3-4h/jour), jouets variés (clochettes, cordes, miroirs, tunnels, échelles), branches à ronger, bains réguliers, stimulation mentale quotidienne',
                socialisation: 'Extrêmement sociable avec son partenaire et son propriétaire. Très affectueuse et attachante. Peut devenir déprimée si privée de son partenaire. Aime être au centre de l\'attention. Très calme comparé aux autres inséparables.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel si nécessaire',
                environment: 'Température : 20-25°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour (UVB recommandé pour la reproduction). Éloigner des courants d\'air, de la cuisine, de la fumée et du bruit excessif.'
            },
            health: {
                commonDiseases: ['Problèmes hépatiques (lipidose hépatique)', 'Carence en vitamine A et D3', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes de plumage (picage)', 'Aspergillose'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2-3 fois par an ou selon analyse de selles',
                specific: 'Sensible à la carence en calcium pendant la reproduction (risque de paralysie). Sensible aux courants d\'air et à la fumée. Peut développer des troubles du comportement si privé de son partenaire. Risque de picage en cas de stress. Plus calme et moins bruyant que les autres inséparables.'
            },
            behavior: {
                temperament: 'Calme, affectueux, sociable, intelligent, doux, peu bruyant, très attaché à son partenaire, timide au début',
                training: 'Éducable et intelligent. Peut apprendre des tours (faire le mort, tourner, ramasser des objets), imiter des sons simples, répondre à son nom. Apprentissage par renforcement positif (récompenses alimentaires). Moins espiègle que les autres inséparables.',
                noise: 'Faible à modéré (gazouillis doux, sons mélodieux, peu criard). Volume : 55-65 dB. Periode d\'activité vocale : matin et soir. Très calme comparé aux autres inséparables.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très patiente et douce)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres inséparables ou perroquets)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision recommandée)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en couple)'
                },
                activity: 'Diurne, modérée'
            },
            origin: 'Afrique de l\'Est (Tanzanie, Kenya), dans les savanes boisées et les forêts claires, près des sources d\'eau. Altitude : 1000-1800m',
            image: '../img/oiseau-023.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'L\'Inséparable à tête noire doit son nom à sa tête noire distinctive qui ressemble à un masque. Son nom scientifique "personatus" signifie "masqué" en latin. En liberté, il vit en petits groupes familiaux et se nourrit de graines, de fruits et de bourgeons. Il niche dans les cavités des arbres ou les termitières abandonnées. Il est monogame et forme des couples pour la vie. Il peut apprendre à imiter des sons simples. Il est capable de reconnaître son propriétaire et de venir à son appel. Il a été introduit en captivité au XIXe siècle. Il existe plusieurs mutations de couleurs (standard, bleu, lutino, etc.). C\'est l\'une des espèces d\'inséparables les plus calmes et les plus faciles à apprivoiser.',
            advice: 'Budget initial : 200-400€ (cage, équipements, couple d\'inséparables). Budget mensuel : 40-80€ (nourriture : 20-30€, accessoires : 10€, entretien : 10-20€). Budget annuel vétérinaire : 100-200€. Acheter un couple (mâle + femelle) pour son bien-être. Prévoir un espace suffisamment grand avec des cachettes pour la nidification. Nourriture variée et de qualité, riche en calcium pendant la reproduction. Éviter les courants d\'air, la fumée et la cuisine. Interaction quotidienne avec le propriétaire. Éclairage UVB recommandé pour la reproduction. Vérifier régulièrement son état de santé. Ne jamais séparer un couple sans raison valable.'
        },
        {
            id: 'oiseau-024',
            name: 'Perruche à collier d\'âne',
            scientific: 'Psittacula krameri',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche verte élégante avec un collier noir distinctif, intelligente, sociable et très loquace. C\'est une espèce très populaire en captivité pour son tempérament affectueux et sa capacité à parler. Son nom "à collier" vient du collier noir qui apparaît chez les mâles adultes. Très attachante et sociable, elle peut devenir un compagnon très interactif.',
            characteristics: {
                taille: '40-42 cm (dont 20-25 cm pour la queue)',
                envergure: '45-50 cm',
                poids: '100-140 g',
                esperanceVie: '20-30 ans (record : 35 ans en captivité)',
                maturation: '2-3 ans (apparition du collier noir chez le mâle)',
                taillePonte: '3-6 œufs (par série), 1-2 séries/an',
                incubation: '22-28 jours',
                dimorphisme: 'Mâle : collier noir complet à partir de 2-3 ans, bec rouge avec base noire. Femelle : pas de collier noir (ou traces très légères), bec tout noir. Les jeunes (mâle et femelle) ont un bec rouge et pas de collier.'
            },
            needs: {
                alimentation: 'Mélange de graines variées (40-50g/jour : tournesol, arachide non salée, maïs, blé), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard, poivron), fruits (15% : pomme, poire, banane, kiwi), noix et amandes (10% : noix de cajou, amande), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine, alcool, oignon.',
                espace: 'Grande cage minimum 120x80x80 cm pour un individu, 150x100x100 cm pour un couple. Volière idéale : 200x100x100 cm. Espacement : 1 oiseau/3m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels de différents diamètres.',
                exercice: 'Sorties quotidiennes hors de la cage (4-6h/jour minimum), espace pour voler et battre des ailes, jouets intellectuels (puzzles, jouets à caches), jouets à détruire (bois à ronger, carton), perchoirs mobiles, bain quotidien',
                socialisation: 'Extrêmement sociable avec son propriétaire. Très affectueuse et attachante. A besoin d\'interaction sociale quotidienne. Peut être gardée seule si suffisamment stimulée. Sociable avec d\'autres perruches à collier.',
                toilettage: 'Bain ou douche quotidienne, brossage occasionnel des plumes',
                environment: 'Température : 18-26°C (tolère 15-30°C), humidité : 50-70%. Éclairage : 12-14h de lumière par jour (UVB recommandé). Éloigner des courants d\'air, de la cuisine, de la fumée, du bruit excessif. Espace calme pour le sommeil.'
            },
            health: {
                commonDiseases: ['Déformation du bec (comme tous les psittacidés)', 'Carence en vitamine A', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes hépatiques (lipidose hépatique)', 'Psittacose (maladie bactérienne contagieuse pour l\'homme)', 'Problèmes de plumage (picage, arrachage)'],
                vaccinations: ['Aucune vaccination obligatoire. Vaccination contre la psittacose recommandée en cas de risque'],
                vermifuge: '2-3 fois par an ou selon analyse de selles',
                specific: 'Sensible à la carence en calcium (risque de paralysie). Sensible aux courants d\'air, à la fumée et aux variations brutales de température. Risque de picage en cas de stress, d\'ennui ou de carence alimentaire. Peut développer des troubles du comportement (cri excessif, agressivité) si privée de stimulation mentale.'
            },
            behavior: {
                temperament: 'Intelligente, sociable, affectueuse, loquace, espiègle, parfois têtue, très attachante, curieuse',
                training: 'Très éducable et intelligente. Peut apprendre à parler (vocabulaire de 50-100 mots), imiter des sons et des mélodies, apprendre des tours (faire le mort, tourner, serrer la main, ramasser des objets). Apprentissage par renforcement positif (récompenses alimentaires). Capacité de raisonnement simple.',
                noise: 'Modéré à élevé (cris variés, sifflements, imitations, sons mélodieux). Volume : 70-80 dB. Période d\'activité vocale : matin, soir et tout au long de la journée. Peut parler avec une voix claire et distincte.',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellente si apprivoisée, mais peut mordre si stressée ou frustrée)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres perruches à collier ou psittacidés de taille similaire)',
                    cats: '⭐⭐ (risque de prédation, supervision requise)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision requise)',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude si suffisamment stimulée)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Afrique subsaharienne (Sénégal, Guinée, Ghana, Cameroon, Nigeria, République démocratique du Congo) et Asie du Sud (Inde, Sri Lanka, Bangladesh). Habitat : forêts, savanes, zones boisées, près des habitations humaines. Altitude : 0-2000m',
            image: '../img/oiseau-024.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage ou puce obligatoire. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce non menacée (CITES Annexe III pour la sous-espèce africaine, Annexe II pour la sous-espèce asiatique).',
            funFact: 'La perruche à collier d\'âne est l\'une des rares espèces de perroquets capables d\'imiter la parole humaine avec une grande clarté. Son nom "à collier" vient du collier noir qui apparaît chez les mâles adultes (à partir de 2-3 ans). En liberté, elle vit en grands groupes et peut causer des dégâts aux cultures. Elle a été introduite dans de nombreuses régions du monde (Europe, États-Unis) où elle s\'est naturalisée. Elle niche dans les cavités des arbres. Elle est capable de reconnaître son propriétaire et de venir à son appel. Elle a une mémoire exceptionnelle. Elle peut vivre très longtemps (jusqu\'à 35 ans en captivité).',
            advice: 'Budget initial : 300-600€ (cage, équipements, perruche). Budget mensuel : 50-100€ (nourriture : 30-40€, accessoires : 15€, entretien : 10-20€). Budget annuel vétérinaire : 150-300€. Choisir une perruche jeune et apprivoisée si possible. Prévoir un espace suffisamment grand pour le vol et l\'exercice. Nourriture variée et de qualité. Stimulation intellectuelle quotidienne (jouets, interactions). Éviter les courants d\'air, la fumée et la cuisine. Interaction quotidienne avec le propriétaire (2-3h/jour). Éclairage UVB recommandé. Vérifier régulièrement son état de santé. Apprivoisement patient et progressif.'
        },
        {
            id: 'oiseau-025',
            name: 'Perruche à collier d\'Asie',
            scientific: 'Psittacula krameri manillensis',
            category: 'oiseau',
            icon: '🦜',
            description: 'Sous-espèce asiatique de la perruche à collier, légèrement plus grande que la forme africaine, avec un bec rouge plus vif et un collier noir plus large. Très intelligente, sociable et loquace, elle est très appréciée pour sa capacité à parler et son tempérament affectueux. Son nom "manillensis" fait référence à Manille aux Philippines, bien qu\'elle ne s\'y trouve pas naturellement.',
            characteristics: {
                taille: '42-48 cm (dont 22-26 cm pour la queue)',
                envergure: '50-55 cm',
                poids: '120-180 g (plus lourde que la sous-espèce africaine)',
                esperanceVie: '20-30 ans (record : 35 ans en captivité)',
                maturation: '2-3 ans (apparition du collier noir chez le mâle)',
                taillePonte: '3-6 œufs (par série), 1-2 séries/an',
                incubation: '22-28 jours',
                dimorphisme: 'Mâle : collier noir complet et large (2-3 cm) à partir de 2-3 ans, bec rouge vif avec base noire. Femelle : pas de collier noir (ou traces très légères), bec rouge plus pâle. Les jeunes (mâle et femelle) ont un bec rouge et pas de collier.'
            },
            needs: {
                alimentation: 'Mélange de graines variées (50-60g/jour : tournesol, arachide non salée, maïs, blé, millet), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard, poivron, haricots verts), fruits (15% : pomme, poire, banane, kiwi, orange), noix et amandes (10% : noix de cajou, amande, noisette), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine, alcool, oignon, aubergine crue.',
                espace: 'Grande cage minimum 150x100x100 cm pour un individu, 180x120x120 cm pour un couple. Volière idéale : 250x120x120 cm. Espacement : 1 oiseau/4m². Bars horizontales et verticales pour l\'escalade. Plusieurs perchoirs naturels de différents diamètres et textures.',
                exercice: 'Sorties quotidiennes hors de la cage (4-6h/jour minimum), espace pour voler et battre des ailes, jouets intellectuels (puzzles, jouets à caches, jouets sonores), jouets à détruire (bois à ronger, carton, branches), perchoirs mobiles et balançoires, bain quotidien',
                socialisation: 'Extrêmement sociable avec son propriétaire. Très affectueuse et attachante. A besoin d\'interaction sociale quotidienne. Peut être gardée seule si suffisamment stimulée. Sociable avec d\'autres perruches à collier d\'Asie. Peut être agressive avec d\'autres espèces d\'oiseaux.',
                toilettage: 'Bain ou douche quotidienne, brossage occasionnel des plumes',
                environment: 'Température : 20-28°C (tolère 18-32°C), humidité : 60-70% (nécessite plus d\'humidité que la sous-espèce africaine). Éclairage : 12-14h de lumière par jour (UVB obligatoire). Éloigner des courants d\'air, de la cuisine, de la fumée, du bruit excessif. Espace calme pour le sommeil. Nécessite une pièce dédiée ou une volière extérieure sécurisée.'
            },
            health: {
                commonDiseases: ['Déformation du bec (comme tous les psittacidés)', 'Carence en vitamine A et D3', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes hépatiques (lipidose hépatique)', 'Psittacose (maladie bactérienne contagieuse pour l\'homme)', 'Problèmes de plumage (picage, arrachage)', 'Candidose', 'Aspergillose'],
                vaccinations: ['Aucune vaccination obligatoire. Vaccination contre la psittacose recommandée'],
                vermifuge: '3-4 fois par an ou selon analyse de selles',
                specific: 'Sensible à la carence en calcium et en vitamine D3 sans exposition UVB. Sensible aux courants d\'air, à la fumée et aux variations brutales de température. Risque de picage en cas de stress, d\'ennui ou de carence alimentaire. Peut développer des troubles du comportement (cri excessif, agressivité) si privée de stimulation mentale. Plus sensible aux maladies que la sous-espèce africaine.'
            },
            behavior: {
                temperament: 'Intelligente, sociable, affectueuse, très loquace, espiègle, parfois têtue, très attachante, curieuse, confiante',
                training: 'Très éducable et très intelligente. Peut apprendre à parler (vocabulaire de 100-200 mots), imiter des sons, des mélodies et même des rires, apprendre des tours complexes (faire le mort, tourner, serrer la main, ramasser des objets, ouvrir des boîtes). Apprentissage par renforcement positif (récompenses alimentaires). Capacité de raisonnement avancée. Peut compter et reconnaître des couleurs.',
                noise: 'Élevé (cris puissants, sifflements, imitations, sons mélodieux, parole). Volume : 80-90 dB (plus puissant que la sous-espèce africaine). Période d\'activité vocale : matin, soir et tout au long de la journée. Son cri est plus puissant que celui de la perruche à collier d\'âne. Peut parler avec une voix claire, distincte et parfois avec des intonations.',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellente si apprivoisée, mais peut mordre si stressée ou frustrée)',
                    otherBirds: '⭐⭐⭐⭐ (excellente avec d\'autres perruches à collier d\'Asie, bonne avec d\'autres psittacidés de taille similaire)',
                    cats: '⭐ (risque de prédation, éviter la cohabitation)',
                    dogs: '⭐⭐ (risque modéré, supervision requise)',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude si suffisamment stimulée)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Asie du Sud et Sud-Est (Inde, Sri Lanka, Bangladesh, Myanmar, Thaïlande, Cambodge, Vietnam, Laos, Chine du Sud, Philippines, Indonésie). Habitat : forêts tropicales, mangroves, zones boisées, parcs et jardins urbains. Altitude : 0-1500m',
            image: '../img/oiseau-025.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage ou puce obligatoire. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'La perruche à collier d\'Asie (Psittacula krameri manillensis) est la sous-espèce la plus grande et la plus colorée de la perruche à collier. Elle a été introduite dans de nombreuses régions du monde (Europe, États-Unis, Moyen-Orient) où elle s\'est naturalisée. En liberté, elle vit en grands groupes bruyants. Elle est capable de causer des dégâts importants aux cultures. Elle niche dans les cavités des arbres ou les buildings. Elle est monogame et forme des couples pour la vie. Elle a une mémoire exceptionnelle et peut se souvenir de mots et de situations pendant des années. Elle est considérée comme l\'une des meilleures parleuses parmi les perroquets de taille moyenne. Son cri est plus puissant et plus perçant que celui de la sous-espèce africaine.',
            advice: 'Budget initial : 400-800€ (cage, équipements, perruche). Budget mensuel : 60-120€ (nourriture : 40-50€, accessoires : 15-20€, entretien : 10-20€). Budget annuel vétérinaire : 200-400€. Choisir une perruche jeune, apprivoisée et issue d\'un éleveur sérieux. Prévoir un espace très grand pour le vol et l\'exercice. Nourriture variée, équilibrée et de qualité. Stimulation intellectuelle quotidienne intense (jouets, interactions, apprentissage). Éviter les courants d\'air, la fumée et la cuisine. Interaction quotidienne avec le propriétaire (3-4h/jour). Éclairage UVB obligatoire. Vérifier régulièrement son état de santé. Apprivoisement patient, progressif et basé sur la confiance.'
        },
        // LOT 3 - Oiseaux 026-035
        {
            id: 'oiseau-026',
            name: 'Perruche à tête de prune',
            scientific: 'Psittacula cyanocephala',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche élégante avec une tête rouge vif et un corps vert, dont le nom "tête de prune" vient de sa calotte rouge profonde qui rappelle la couleur d\'une prune mûre. Très intelligente et sociable, c\'est une espèce calmes comparées aux autres Psittacula. Son bec rouge vif est une autre caractéristique distinctive. C\'est une perruche moyenne, parfaite pour les amateurs d\'oiseaux colorés et peu bruyants.',
            characteristics: {
                taille: '23-25 cm (dont 10-12 cm pour la queue)',
                envergure: '28-30 cm',
                poids: '70-90 g',
                esperanceVie: '15-20 ans (record : 25 ans en captivité)',
                maturation: '2-3 ans',
                taillePonte: '3-4 œufs (par série), 1-2 séries/an',
                incubation: '22-24 jours',
                dimorphisme: 'Mâle : tête rouge vif, bec rouge, collier noir partiel. Femelle : tête rouge moins vive, bec noir, pas de collier. Les jeunes : tête verte, bec rouge, pas de rouge sur la tête avant la première mue.'
            },
            needs: {
                alimentation: 'Mélange de graines moyennes (30-40g/jour : tournesol, maïs, blé, millet, arachide non salée), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard, courgette), fruits (15% : pomme, poire, banane, kiwi), noix occasionnelles (10% : amande, noix de cajou), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine, oignon.',
                espace: 'Cage minimum 100x60x80 cm pour un individu, 120x80x100 cm pour un couple. Volière idéale : 150x100x100 cm. Espacement : 1 oiseau/3m². Bars horizontales pour l\'escalade. Perchoirs naturels de différents diamètres.',
                exercice: 'Sorties quotidiennes hors de la cage (3-4h/jour), espace pour voler et battre des ailes, jouets intellectuels (puzzles, jouets à caches), jouets à détruire (bois à ronger, branches), perchoirs mobiles, bain régulier',
                socialisation: 'Très sociable avec son propriétaire. Affectueuse et attachante. Peut être gardée seule si suffisamment stimulée. Sociable avec d\'autres perruches à tête de prune. Peut être timide au début mais s\'apprivoise bien.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel des plumes',
                environment: 'Température : 18-26°C (tolère 15-30°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour (UVB recommandé). Éloigner des courants d\'air, de la cuisine, de la fumée. Espace calme pour le sommeil.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes hépatiques', 'Psittacose', 'Problèmes de plumage'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2-3 fois par an',
                specific: 'Sensible aux courants d\'air et à la fumée. Risque de carence en vitamine A si l\'alimentation n\'est pas variée. Peut développer des troubles du comportement en cas de stress ou d\'ennui.'
            },
            behavior: {
                temperament: 'Calme, intelligente, sociable, affectueuse, peu bruyante, timide au début, apprivoisable, élégante',
                training: 'Éducable et intelligente. Peut apprendre à imiter des sons simples et quelques mots, apprendre des tours (tourner, ramasser des objets). Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible à modéré (gazouillis doux, sons mélodieux, peu criard). Volume : 60-70 dB. Période d\'activité vocale : matin et soir. L\'une des perruches les plus calmes du genre Psittacula.',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellente, très patiente et douce)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres perruches à tête de prune ou Psittacula)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision recommandée)',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude)'
                },
                activity: 'Diurne, modérée'
            },
            origin: 'Asie du Sud (Inde, Sri Lanka, Bangladesh, Myanmar, Thaïlande, Cambodge, Vietnam, Laos, Chine du Sud). Habitat : forêts tropicales, zones boisées, parcs et jardins. Altitude : 0-1500m',
            image: '../img/oiseau-026.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'Le nom "cyanocephala" vient du grec : "kyanos" (bleu) et "kephalos" (tête), mais ironiquement, sa tête est rouge, pas bleue. Ce nom a été donné par erreur par les premiers naturalistes. Elle est aussi appelée "Perruche à tête rouge" ou "Perruche à calotte rouge". En liberté, elle vit en petits groupes ou en couples. Elle se nourrit principalement de fruits, de graines et de bourgeons. Elle niche dans les cavités des arbres. Elle est capable de reconnaître son propriétaire et de venir à son appel. Elle est moins bruyante que les autres perruches du genre Psittacula. Elle a été introduite en captivité au XVIIIe siècle.',
            advice: 'Budget initial : 300-500€ (cage, équipements, perruche). Budget mensuel : 40-70€ (nourriture : 20-30€, accessoires : 10€, entretien : 10-15€). Budget annuel vétérinaire : 100-200€. Choisir une perruche jeune et apprivoisée si possible. Prévoir un espace suffisamment grand pour l\'exercice. Nourriture variée et de qualité. Stimulation intellectuelle quotidienne. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Éclairage UVB recommandé. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-027',
            name: 'Perruche grande alexandre',
            scientific: 'Psittacula eupatria alexandri',
            category: 'oiseau',
            icon: '🦜',
            description: 'La plus grande des perruches à collier, imposante avec son bec rouge massif et son collier noir épais. Très intelligente, sociable et impressionnante par sa taille, c\'est une espèce majestueuse qui peut apprendre à parler avec un vocabulaire étendu. Son nom "alexandri" fait référence à Alexandre le Grand, qui aurait ramené des perroquets d\'Inde. Très attachante malgré sa taille imposante.',
            characteristics: {
                taille: '58-62 cm (dont 28-32 cm pour la queue)',
                envergure: '60-70 cm',
                poids: '180-250 g',
                esperanceVie: '25-30 ans (record : 40 ans en captivité)',
                maturation: '3-4 ans (pleine maturité sexuelle et apparition complète du collier)',
                taillePonte: '2-4 œufs (par série), 1 série/an',
                incubation: '27-30 jours',
                dimorphisme: 'Mâle : taille plus grande, bec rouge massif, collier noir épais et complet (3-4 cm), tête plus large. Femelle : taille légèrement plus petite, bec rouge moins massif, collier noir plus fin ou absent, tête plus arrondie. Les jeunes : bec rouge, pas de collier avant 3-4 ans.'
            },
            needs: {
                alimentation: 'Mélange de graines grosses (60-80g/jour : tournesol, arachide non salée, maïs, noix de cajou, noisette, amande), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard, poivron, haricots verts), fruits (15% : pomme, poire, banane, kiwi, orange), noix (10% : toutes variétés), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine, alcool, oignon, aubergine crue. Besoin en calcium élevé.',
                espace: 'Très grande cage minimum 200x120x120 cm pour un individu, 250x150x150 cm pour un couple. Volière idéale : 300x150x150 cm ou plus. Espacement : 1 oiseau/5m². Bars très solides (épaisseur minimale : 2mm). Plusieurs perchoirs naturels épais (diamètre : 2-3 cm).',
                exercice: 'Sorties quotidiennes hors de la cage (4-6h/jour minimum), espace pour voler et battre des ailes librement, jouets intellectuels complexes (puzzles avancés, jouets à mécanisme), jouets à détruire robustes (gros morceaux de bois, troncs), perchoirs mobiles et balançoires, bain quotidien dans un grand bac',
                socialisation: 'Extrêmement sociable avec son propriétaire. Très affectueuse et attachante malgré sa taille. A besoin d\'interaction sociale quotidienne intense. Peut être gardée seule si suffisamment stimulée. Sociable avec d\'autres grandes perruches alexandre. Peut être territoriale avec d\'autres espèces.',
                toilettage: 'Bain ou douche quotidienne, brossage régulier des plumes pour enlever la poussière',
                environment: 'Température : 20-28°C (tolère 18-32°C), humidité : 60-70%. Éclairage : 12-14h de lumière par jour (UVB obligatoire). Éloigner des courants d\'air, de la cuisine, de la fumée, du bruit excessif. Nécessite une pièce dédiée ou une volière extérieure sécurisée. Espace calme pour le sommeil.'
            },
            health: {
                commonDiseases: ['Déformation du bec (surtout chez les grands psittacidés)', 'Carence en vitamine A et D3', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes hépatiques (lipidose hépatique)', 'Psittacose', 'Problèmes de plumage (picage)', 'Candidose', 'Aspergillose', 'Arthrite'],
                vaccinations: ['Aucune vaccination obligatoire. Vaccination contre la psittacose recommandée'],
                vermifuge: '3-4 fois par an ou selon analyse de selles',
                specific: 'Sensible à la carence en calcium et en vitamine D3 sans exposition UVB. Sensible aux problèmes articulaires en raison de sa grande taille. Risque de déformation du bec si l\'alimentation n\'est pas adaptée (trop de graines molles). Peut développer des troubles du comportement (cri excessif, agressivité) si privée de stimulation mentale. Plus sensible aux maladies en raison de sa longévité.'
            },
            behavior: {
                temperament: 'Majestueuse, intelligente, sociable, affectueuse, très loquace, confiante, espiègle, parfois têtue, très attachante',
                training: 'Très éducable et très intelligente. Peut apprendre à parler (vocabulaire de 200-300 mots), imiter des sons, des mélodies et des voix humaines avec une grande précision, apprendre des tours complexes (faire le mort, serrer la main, ramasser des objets, résoudre des énigmes). Apprentissage par renforcement positif (récompenses alimentaires). Capacité de raisonnement avancée. Peut compter, reconnaître des couleurs et des formes.',
                noise: 'Élevé (cris puissants, sifflements, imitations, sons mélodieux, parole claire). Volume : 85-95 dB. Période d\'activité vocale : matin, soir et tout au long de la journée. Son cri est très puissant et peut être entendu de loin. Peut parler avec une voix claire, distincte et parfois avec des intonations humaines.',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellente si apprivoisée, mais peut effrayer les jeunes enfants par sa taille)',
                    otherBirds: '⭐⭐⭐⭐ (excellente avec d\'autres grandes perruches alexandre, bonne avec d\'autres grands psittacidés)',
                    cats: '⭐ (risque de prédation, éviter la cohabitation)',
                    dogs: '⭐⭐ (risque modéré, supervision requise)',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude si suffisamment stimulée)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Asie du Sud (Inde, Sri Lanka, Bangladesh, Myanmar, Thaïlande). Habitat : forêts tropicales denses, forêts de mangroves, zones boisées humides. Altitude : 0-1000m',
            image: '../img/oiseau-027.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage ou puce obligatoire. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'La perruche grande alexandre (Psittacula eupatria alexandri) est la plus grande des perruches à collier et l\'une des plus grandes perruches du monde. Son nom "alexandri" fait référence à Alexandre le Grand, qui aurait ramené des perroquets d\'Inde lors de ses expéditions au IVe siècle av. J.-C. En liberté, elle vit en couples ou en petits groupes familiaux. Elle se nourrit principalement de fruits, de noix et de graines. Elle niche dans les grands arbres. Elle est monogame et forme des couples pour la vie. Elle a une mémoire exceptionnelle et peut se souvenir de mots et de situations pendant des décennies. Elle est considérée comme l\'une des meilleures parleuses parmi les perroquets. Son cri est si puissant qu\'il peut être entendu à plusieurs centaines de mètres. Elle a été introduite en captivité depuis l\'Antiquité.',
            advice: 'Budget initial : 500-1000€ (volière, équipements, perruche). Budget mensuel : 80-150€ (nourriture : 50-70€, accessoires : 20€, entretien : 10-20€). Budget annuel vétérinaire : 300-500€. Choisir une perruche jeune, apprivoisée et issue d\'un éleveur sérieux. Prévoir un espace très grand et robuste pour l\'exercice. Nourriture variée, équilibrée et de qualité. Stimulation intellectuelle quotidienne intense. Éviter les courants d\'air, la fumée et la cuisine. Interaction quotidienne avec le propriétaire (3-4h/jour). Éclairage UVB obligatoire. Vérifier régulièrement son état de santé. Apprivoisement patient, progressif et basé sur la confiance.'
        },
        {
            id: 'oiseau-028',
            name: 'Perruche souris',
            scientific: 'Myiopsitta monachus',
            category: 'oiseau',
            icon: '🦜',
            description: 'Toute petite perruche très active et sociable, surnommée "conure veuve" à cause de son plumage principalement vert avec une tête grise, donnant l\'impression de porter un voile. Son nom "souris" vient de sa petite taille et de son apparence discrète. Très joueuse et intelligente, elle adore grimper et explorer. C\'est une espèce très sociale qui doit absolument être gardée en groupe pour son épanouissement.',
            characteristics: {
                taille: '13-14 cm (dont 5-6 cm pour la queue)',
                envergure: '18-20 cm',
                poids: '25-30 g',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                maturation: '1 an',
                taillePonte: '4-6 œufs (par série), 2-3 séries/an',
                incubation: '21-24 jours',
                dimorphisme: 'Difficile à distinguer visuellement. Le mâle a parfois une tête légèrement plus grise. Test ADN recommandé pour une identification certaine.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour petites perruches (25-30g/jour : millet, alpiste, niger, tournesol), graines germées (20%), légumes frais (20% : épinard, pissenlit, carotte), fruits occasionnels (15% : pomme, poire), compléments minéraux (10% : os de seiche, grit), sable digestif (5%). Éviter avocat, chocolat, caféine.',
                espace: 'Cage spacieuse minimum 80x50x50 cm pour 2-3 perruches, 120x60x60 cm pour 4-6 perruches. Espacement : 3-4 perruches/m². Bars horizontaux pour l\'escalade (espèce très active). Perchoirs naturels de différents diamètres. Plusieurs niveaux de perchoirs pour l\'escalade.',
                exercice: 'Sorties quotidiennes hors de la cage (3-4h/jour), espace pour voler et grimper, jouets variés (clochettes, cordes, échelles, tunnels, miroirs), branches à ronger, jouets à cachettes, stimulation mentale quotidienne',
                socialisation: 'Extrêmement sociable avec son groupe et son propriétaire. Très affectueuse et attachante. Doit absolument être gardée en groupe (minimum 2-3 individus). Peut devenir déprimée ou agressive si isolée. Très joueuse et interactive.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel si nécessaire',
                environment: 'Température : 18-25°C (tolère 15-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace calme mais stimulant.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes de plumage (picage)', 'Aspergillose', 'Candidose'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2-3 fois par an',
                specific: 'Sensible aux courants d\'air et à la fumée. Peut développer des troubles du comportement (agressivité, picage) si isolée ou stressée. Risque d\'obésité si l\'alimentation n\'est pas équilibrée. Sensible aux carences si l\'alimentation n\'est pas variée.'
            },
            behavior: {
                temperament: 'Très active, sociable, joueuse, intelligente, espiègle, affectueuse, parfois bruyante, très attachante',
                training: 'Éducable et intelligente. Peut apprendre des tours simples (tourner, ramasser des objets), répondre à son nom. Apprentissage par renforcement positif (récompenses alimentaires). Très bonne mémoire.',
                noise: 'Modéré (gazouillis variés, sifflements, sons mélodieux, cris aiguës). Volume : 65-75 dB. Période d\'activité vocale : matin, soir et pendant les jeux. Moins bruyante que les conures.',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellente, très patiente et joueuse)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres perruches souris ou petites perruches)',
                    cats: '⭐⭐ (risque de prédation, supervision requise)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision requise)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en groupe)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Amérique du Sud (Colombie, Équateur, Pérou, Bolivie, Argentine, Brésil, Paraguay, Uruguay, Venezuela). Habitat : forêts tropicales, zones boisées, savanes, près des cours d\'eau. Altitude : 0-1500m',
            image: '../img/oiseau-028.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce non menacée (CITES Annexe II).',
            funFact: 'La perruche souris (Myiopsitta monachus) est aussi appelée "conure veuve" à cause de son plumage principalement vert avec une tête grise, donnant l\'impression de porter un voile noir. Son nom scientifique "monachus" signifie "moine" en latin, en référence à son plumage sobre. En liberté, elle vit en grands groupes bruyants et construit des nids communaux géants dans les arbres. Ces nids peuvent atteindre plusieurs mètres de diamètre et abriter des dizaines de couples. Elle se nourrit de graines, de fruits et de bourgeons. Elle est monogame et forme des couples pour la vie. Elle est très sociable et doit absolument être gardée en groupe en captivité. Elle est capable de reconnaître son propriétaire et de venir à son appel. Elle a une longue espérance de vie pour sa petite taille.',
            advice: 'Budget initial : 150-300€ (cage, équipements, groupe de perruches). Budget mensuel : 30-60€ (nourriture : 15-20€, accessoires : 10€, entretien : 5-10€). Budget annuel vétérinaire : 100-200€. Acheter un groupe d\'au moins 2-3 perruches pour leur bien-être. Prévoir un espace suffisamment grand pour l\'escalade et l\'exercice. Nourriture variée et de qualité. Stimulation intellectuelle quotidienne. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-029',
            name: 'Perruche Catherine',
            scientific: 'Bolborhynchus lineola',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche élégante et discrète aux couleurs douces de vert et bleu, avec des lignes fines sur le plumage qui lui donnent un aspect délicat rappelant une poupée de porcelaine. Très calme et peu bruyante, c\'est une espèce parfaite pour les débutants ou pour les personnes vivant en appartement. Son nom "Catherine" lui a été donné en l\'honneur de la tsarine Catherine II de Russie. Très sociable et affectueuse malgré son apparence discrète.',
            characteristics: {
                taille: '20-22 cm (dont 8-9 cm pour la queue)',
                envergure: '25-28 cm',
                poids: '40-55 g',
                esperanceVie: '8-12 ans (record : 15 ans en captivité)',
                maturation: '1 an',
                taillePonte: '4-6 œufs (par série), 1-2 séries/an',
                incubation: '18-21 jours',
                dimorphisme: 'Mâle : ligne bleue sur les ailes plus marquée, plumage légèrement plus vif. Femelle : plumage plus terne, ligne bleue moins visible. Test ADN recommandé pour une identification certaine.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour petites perruches (30-35g/jour : millet, alpiste, niger, tournesol), graines germées (20%), légumes frais (20% : épinard, pissenlit, carotte, courgette), fruits occasionnels (10% : pomme, poire), compléments minéraux (10% : os de seiche, grit), sable digestif (5%). Éviter avocat, chocolat, caféine.',
                espace: 'Volière minimum 100x60x80 cm pour un couple, 120x80x100 cm pour 3-4 perruches. Espacement : 2-3 perruches/m². Bars horizontaux pour l\'escalade. Perchoirs naturels de différents diamètres. Prévoir des cachettes.',
                exercice: 'Sorties quotidiennes hors de la cage (2-3h/jour), espace pour voler, jouets variés (clochettes, cordes, miroirs, tunnels), branches à ronger, stimulation mentale modérée',
                socialisation: 'Très sociable avec son propriétaire et son partenaire. Affectueuse et attachante. Peut être gardée seule ou en couple. Très calme et discrète comparée aux autres perruches.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 18-25°C (tolère 15-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace calme apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes de plumage', 'Aspergillose'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2-3 fois par an',
                specific: 'Sensible aux courants d\'air et à la fumée. Risque de carence en vitamine A si l\'alimentation n\'est pas variée. Peut développer des troubles du comportement en cas de stress. Moins sensible aux maladies que les autres perruches.'
            },
            behavior: {
                temperament: 'Calme, discrète, élégante, sociable, affectueuse, peu bruyante, timide au début, apprivoisable',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Peut apprendre des tours simples avec de la patience. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible (gazouillis très doux, sons mélodieux, presque silencieuse). Volume : 50-60 dB. L\'une des perruches les plus calmes et les plus discrètes. Période d\'activité vocale : rarement, principalement le matin.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très patiente et calme)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres perruches Catherine ou petites perruches calmes)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude)'
                },
                activity: 'Diurne, modérée'
            },
            origin: 'Australie (Nouvelle-Galles du Sud, Queensland, Victoria), dans les zones boisées ouvertes, les forêts de gommiers et les zones semi-arides. Altitude : 0-1000m',
            image: '../img/oiseau-029.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'La perruche Catherine (Bolborhynchus lineola) est aussi appelée "Toui Catherine" ou "Lineolated Parakeet" en anglais. Son nom "Catherine" lui a été donné en l\'honneur de la tsarine Catherine II de Russie par les naturalistes européens. Son plumage rappelle celui d\'une poupée de porcelaine avec ses lignes fines et ses couleurs douces. En liberté, elle vit en petits groupes et se nourrit principalement de graines d\'eucalyptus. Elle niche dans les cavités des arbres. Elle est monogame et forme des couples pour la vie. Elle est très calme et discrète en captivité. Elle a été introduite en Europe au XIXe siècle. Elle existe en plusieurs mutations de couleurs (vert standard, bleu, cobalt, mauve, lutino, etc.).',
            advice: 'Budget initial : 200-400€ (volière, équipements, couple de perruches). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5-10€). Budget annuel vétérinaire : 50-100€. Choisir un couple pour un meilleur épanouissement. Prévoir un espace suffisamment grand pour le vol. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Éclairage naturel recommandé. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-030',
            name: 'Perruche princesse de Galles',
            scientific: 'Polytelis alexandrae',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche majestueuse aux couleurs pastel de rose, bleu et vert, nommée en l\'honneur de la princesse Alexandra de Danemark. Très élégante et calme pour une perruche de cette taille, elle est très appréciée pour sa beauté et son tempérament paisible. Son plumage doux et ses longues rectrices en font une espèce très décorative. Très adaptable, elle s\'accommode bien de la vie en captivité.',
            characteristics: {
                taille: '40-45 cm (dont 20-22 cm pour la queue)',
                envergure: '50-55 cm',
                poids: '100-130 g',
                esperanceVie: '15-20 ans (record : 25 ans en captivité)',
                maturation: '2 ans',
                taillePonte: '4-6 œufs (par série), 1 série/an',
                incubation: '20-22 jours',
                dimorphisme: 'Mâle : couleurs plus vives (rose plus intense, bleu plus profond), queue plus longue. Femelle : couleurs plus ternes (rose pâle, vert olive), queue légèrement plus courte. Les jeunes : plumage plus terne, couleurs moins définies.'
            },
            needs: {
                alimentation: 'Mélange de graines moyennes (40-50g/jour : tournesol, maïs, millet, arachide non salée), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard, poivron), fruits (15% : pomme, poire, banane, kiwi), noix occasionnelles (10% : amande, noix de cajou), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine, oignon.',
                espace: 'Grande volière minimum 150x80x100 cm pour un individu, 200x100x120 cm pour un couple. Espacement : 1 oiseau/4m². Bars horizontales pour l\'escalade. Perchoirs naturels épais de différents diamètres. Prévoir des cachettes et des zones ombragées.',
                exercice: 'Sorties quotidiennes hors de la volière (3-4h/jour), espace pour voler librement, jouets variés (clochettes, cordes, miroirs), branches à ronger, perchoirs mobiles, stimulation mentale modérée',
                socialisation: 'Sociable avec son propriétaire. Affectueuse et attachante. Peut être gardée seule ou en couple. Très calme et peu bruyante. Préfère les environnements calmes.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage régulier des rectrices pour éviter qu\'elles ne s\'emmêlent',
                environment: 'Température : 18-26°C (tolère 15-30°C), humidité : 40-50% (nécessite un environnement sec). Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace calme et lumineux apprécié.'
            },
            health: {
                commonDiseases: ['Problèmes hépatiques (lipidose hépatique)', 'Carence en vitamine A', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes de plumage', 'Aspergillose'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2-3 fois par an',
                specific: 'Sensible aux courants d\'air et à la fumée. Risque de carence en vitamine A si l\'alimentation n\'est pas variée. Peut souffrir de problèmes hépatiques si l\'alimentation est trop riche en graisses. Ses longues rectrices peuvent s\'user ou s\'emmêler si l\'environnement n\'est pas adapté.'
            },
            behavior: {
                temperament: 'Calme, élégante, paisible, sociable, affectueuse, peu bruyante, discrète, timide au début',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Peut apprendre des tours simples avec de la patience. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible à modéré (gazouillis doux, sons mélodieux, très peu criarde). Volume : 55-65 dB. L\'une des perruches les plus calmes de sa taille. Période d\'activité vocale : matin et soir, principalement.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très patiente et calme)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres Polytelis ou perruches calmes)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude)'
                },
                activity: 'Diurne, modérée'
            },
            origin: 'Australie (centre et ouest : Nouvelle-Galles du Sud, Queensland, Australie-Méridionale, Australie-Occidentale), dans les zones arides et semi-arides, les savanes boisées et les forêts claires. Altitude : 0-1000m',
            image: '../img/oiseau-030.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage obligatoire. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'La perruche princesse de Galles (Polytelis alexandrae) a été nommée en l\'honneur de la princesse Alexandra de Danemark, épouse du roi Édouard VII d\'Angleterre, par l\'ornithologue australien John Gould en 1863. Son plumage pastel est unique parmi les perruches australiennes. En liberté, elle vit en petits groupes et se nourrit de graines, de fruits et de fleurs. Elle niche dans les cavités des arbres. Elle est monogame et forme des couples pour la vie. Elle est très calme et discrète en captivité. Elle a été introduite en Europe à la fin du XIXe siècle. Elle est aujourd\'hui très appréciée des aviculteurs pour sa beauté et son tempérament paisible.',
            advice: 'Budget initial : 400-800€ (volière, équipements, perruche). Budget mensuel : 50-90€ (nourriture : 30-40€, accessoires : 15€, entretien : 5-10€). Budget annuel vétérinaire : 100-200€. Choisir une perruche issue d\'un éleveur sérieux. Prévoir un espace suffisamment grand pour le vol. Nourriture variée, équilibrée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Éclairage naturel recommandé. Vérifier régulièrement son état de santé et l\'état de ses rectrices.'
        },
        {
            id: 'oiseau-031',
            name: 'Perruche céleste',
            scientific: 'Forpus coelestis',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche de petite taille mais au charisme impressionnant, avec un ventre jaune vif et un dos vert profond. Son nom "céleste" fait référence à sa beauté presque divine. Très active et sociable, c\'est une espèce peu courante en captivité mais très appréciée pour ses couleurs vives et son tempérament enjoué. Très attachante et joueuse, elle forme des liens forts avec son propriétaire.',
            characteristics: {
                taille: '20-22 cm (dont 7-8 cm pour la queue)',
                envergure: '25-28 cm',
                poids: '40-50 g',
                esperanceVie: '8-12 ans (record : 15 ans en captivité)',
                maturation: '1 an',
                taillePonte: '4-6 œufs (par série), 1-2 séries/an',
                incubation: '21-23 jours',
                dimorphisme: 'Mâle : ventre jaune plus vif, bec orange. Femelle : ventre jaune moins intense, bec orange pâle. Les jeunes : plumage plus terne, ventre vert olive.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour petites perruches (25-30g/jour : millet, alpiste, niger, tournesol), graines germées (20%), légumes frais (20% : épinard, pissenlit, carotte), fruits (15% : pomme, poire, banane), compléments minéraux (10% : os de seiche, grit). Éviter avocat, chocolat, caféine.',
                espace: 'Volière minimum 100x60x80 cm pour un couple, 120x80x100 cm pour 3-4 perruches. Espacement : 2 perruches/m². Bars horizontaux pour l\'escalade. Perchoirs naturels de différents diamètres.',
                exercice: 'Sorties quotidiennes hors de la volière (3-4h/jour), espace pour voler et grimper, jouets variés (clochettes, cordes, miroirs, tunnels), branches à ronger, stimulation mentale quotidienne',
                socialisation: 'Extrêmement sociable avec son propriétaire et son partenaire. Très affectueuse et attachante. Doit être gardée en couple pour son bien-être. Très interactive et joueuse.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 20-26°C (tolère 18-28°C), humidité : 60-70%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud et humide apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes de plumage', 'Aspergillose'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2-3 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en vitamine A si l\'alimentation n\'est pas variée. Peut développer des troubles du comportement en cas de stress ou d\'isolement.'
            },
            behavior: {
                temperament: 'Active, sociable, joueuse, intelligente, espiègle, affectueuse, parfois bruyante, très attachante',
                training: 'Éducable et intelligente. Peut apprendre des tours simples (tourner, ramasser des objets), imiter des sons, répondre à son nom. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Modéré (gazouillis variés, sifflements, sons mélodieux). Volume : 65-75 dB. Période d\'activité vocale : matin, soir et pendant les jeux.',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellente, très patiente et joueuse)',
                    otherBirds: '⭐⭐⭐⭐ (excellente avec d\'autres Forpus ou petites perruches)',
                    cats: '⭐⭐ (risque de prédation, supervision requise)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision requise)',
                    alone: '⭐⭐ (ne supporte pas bien la solitude, doit être en couple)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Amérique du Sud (Équateur, Pérou), dans les forêts tropicales humides, les zones boisées et les clairières. Altitude : 0-1500m',
            image: '../img/oiseau-031.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'La perruche céleste (Forpus coelestis) est une espèce rare en captivité. Son nom "coelestis" signifie "céleste" ou "du ciel" en latin, en référence à sa beauté. En liberté, elle vit en petits groupes dans la canopée des forêts tropicales. Elle se nourrit de fruits, de graines et de bourgeons. Elle niche dans les cavités des arbres. Elle est monogame et forme des couples pour la vie. Elle est très active et joueuse en captivité. Elle a été introduite en Europe au XIXe siècle. Elle est aujourd\'hui protégée dans certaines régions d\'Amérique du Sud en raison de la déforestation.',
            advice: 'Budget initial : 300-600€ (volière, équipements, couple de perruches). Budget mensuel : 40-70€ (nourriture : 20-30€, accessoires : 10€, entretien : 10-15€). Budget annuel vétérinaire : 100-200€. Acheter un couple pour son bien-être. Prévoir un espace suffisamment grand et stimulant. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une humidité élevée. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-032',
            name: 'Conure de Molina',
            scientific: 'Pyrrhura molinae',
            category: 'oiseau',
            icon: '🦜',
            description: 'Conure de taille moyenne, verte avec des touches de rouge, orange et bleu, très sociable et câline. Très affectueuse, elle adore les grattouilles et les interactions physiques avec son propriétaire. Son nom "molinae" rend hommage au naturaliste argentin Dr. Molina. Très intelligente et espiègle, elle peut apprendre des tours et a un tempérament très attachant.',
            characteristics: {
                taille: '25-28 cm (dont 10-12 cm pour la queue)',
                envergure: '30-35 cm',
                poids: '70-90 g',
                esperanceVie: '15-20 ans (record : 25 ans en captivité)',
                maturation: '1-2 ans',
                taillePonte: '4-6 œufs (par série), 1-2 séries/an',
                incubation: '22-24 jours',
                dimorphisme: 'Difficile à distinguer visuellement. Le mâle a parfois des couleurs légèrement plus vives. Test ADN recommandé pour une identification certaine.'
            },
            needs: {
                alimentation: 'Mélange de graines moyennes (35-40g/jour : tournesol, maïs, millet, arachide non salée), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard, poivron), fruits (15% : pomme, poire, banane, kiwi), noix occasionnelles (10% : amande, noix de cajou), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine, oignon.',
                espace: 'Volière minimum 120x80x100 cm pour un individu, 150x100x120 cm pour un couple. Espacement : 1 conure/3m². Bars solides pour l\'escalade. Perchoirs naturels de différents diamètres. Prévoir des jouets et des cachettes.',
                exercice: 'Sorties quotidiennes hors de la volière (3-4h/jour), espace pour voler et grimper, jouets intellectuels (puzzles, jouets à caches), jouets à détruire (bois à ronger, carton), perchoirs mobiles, stimulation mentale quotidienne',
                socialisation: 'Extrêmement sociable avec son propriétaire. Très câline et affectueuse. Adore les grattouilles sur la tête et le cou. A besoin d\'interaction sociale quotidienne. Peut être gardée seule si suffisamment stimulée. Sociable avec d\'autres conures.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 20-26°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour (UVB recommandé). Éloigner des courants d\'air, de la cuisine, de la fumée. Espace stimulant apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes de plumage (picage)', 'Aspergillose', 'Psittacose', 'Problèmes hépatiques'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2-3 fois par an',
                specific: 'Sensible aux courants d\'air et à la fumée. Risque de carence en vitamine A si l\'alimentation n\'est pas variée. Peut développer des troubles du comportement (cri excessif, picage) si privée de stimulation mentale ou d\'interaction sociale.'
            },
            behavior: {
                temperament: 'Très sociable, câline, intelligente, espiègle, affectueuse, joueuse, parfois bruyante, très attachante',
                training: 'Très éducable et intelligente. Peut apprendre des tours (tourner, faire le mort, serrer la main, ramasser des objets), imiter des sons simples, répondre à son nom. Apprentissage par renforcement positif (récompenses alimentaires). Très bonne mémoire.',
                noise: 'Modéré à élevé (cris variés, sifflements, sons mélodieux, imitations). Volume : 70-80 dB. Période d\'activité vocale : matin, soir et pendant les jeux. Peut être bruyante mais moins que les grands perroquets.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très patiente et câline)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres conures ou perruches de taille similaire)',
                    cats: '⭐⭐ (risque de prédation, supervision requise)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision requise)',
                    alone: '⭐⭐⭐ (supporte la solitude si stimulée, mais préfère la compagnie)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Amérique du Sud (Bolivie, Argentine, Brésil, Paraguay), dans les forêts tropicales et subtropicales, les zones boisées et les savanes. Altitude : 0-1500m',
            image: '../img/oiseau-032.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'La conure de Molina (Pyrrhura molinae) doit son nom au naturaliste argentin Dr. Molina. Son nom "Pyrrhura" vient du grec : "pyrrhos" (rouge) et "oura" (queue), en référence à sa queue rouge. En liberté, elle vit en grands groupes bruyants et se nourrit de fruits, de graines et de noix. Elle niche dans les cavités des arbres. Elle est monogame et forme des couples pour la vie. Elle est très sociable et câline en captivité. Elle peut apprendre à imiter des sons et des mots simples. Elle est très appréciée pour son tempérament affectueux. Elle a été introduite en captivité au XIXe siècle.',
            advice: 'Budget initial : 300-600€ (volière, équipements, conure). Budget mensuel : 40-70€ (nourriture : 20-30€, accessoires : 10€, entretien : 10-15€). Budget annuel vétérinaire : 100-200€. Choisir une conure jeune et apprivoisée si possible. Prévoir un espace suffisamment grand pour l\'exercice et l\'escalade. Nourriture variée et de qualité. Stimulation intellectuelle quotidienne. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire (2-3h/jour). Éclairage UVB recommandé. Vérifier régulièrement son état de santé. Apprivoisement basé sur la confiance.'
        },
        {
            id: 'oiseau-033',
            name: 'Perruche calopsitte',
            scientific: 'Nymphicus hollandicus',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perruche crêtée intelligente et affectueuse, avec une huppe distinctive qui lui donne un aspect royal. Son nom "calopsitte" vient du grec "kallos" (beauté) et "psittakos" (perroquet), signifiant "beauté de perroquet". Très sociable et attachante, elle peut apprendre à parler et à faire des tours. C\'est une espèce très populaire en captivité pour son tempérament doux et sa capacité d\'apprentissage.',
            characteristics: {
                taille: '30-33 cm (dont 15-17 cm pour la queue)',
                envergure: '35-40 cm',
                poids: '80-120 g',
                esperanceVie: '15-20 ans (record : 25-30 ans en captivité)',
                maturation: '1-2 ans',
                taillePonte: '4-6 œufs (par série), 1-2 séries/an',
                incubation: '18-21 jours',
                dimorphisme: 'Mâle : joues orange vif, huppe jaune plus intense, bec noir. Femelle : joues orange pâle ou grises, huppe grise, bec rose pâle avec pointe noire. Les jeunes : plumage plus terne, joues grisâtres, bec noir.'
            },
            needs: {
                alimentation: 'Mélange de graines moyennes (40-50g/jour : millet, tournesol, maïs, arachide non salée), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard, courgette), fruits (15% : pomme, poire, banane, kiwi), noix occasionnelles (10% : amande, noix de cajou), compléments minéraux (5% : os de seiche, grit), extrudés spécial calopsitte (10%). Éviter avocat, chocolat, caféine, oignon, laitue.',
                espace: 'Grande cage minimum 100x60x80 cm pour un individu, 120x80x100 cm pour un couple. Espacement : 1 calopsitte/2m². Bars horizontales pour l\'escalade. Perchoirs naturels de différents diamètres. Prévoir des cachettes et des jouets.',
                exercice: 'Sorties quotidiennes hors de la cage (3-4h/jour), espace pour voler et grimper, jouets intellectuels (puzzles, jouets à caches), jouets à détruire (bois à ronger, carton, clochettes), perchoirs mobiles et balançoires, stimulation mentale quotidienne',
                socialisation: 'Extrêmement sociable avec son propriétaire. Très affectueuse et attachante. A besoin d\'interaction sociale quotidienne. Peut être gardée seule si suffisamment stimulée. Sociable avec d\'autres calopsittes. Peut être territorial avec d\'autres espèces.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage régulier des plumes de la huppe',
                environment: 'Température : 18-25°C (tolère 15-28°C), humidité : 40-50%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace calme et lumineux apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes de plumage (picage)', 'Aspergillose', 'Psittacose', 'Problèmes hépatiques (lipidose hépatique)', 'Tumeurs'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '2-3 fois par an',
                specific: 'Sensible aux courants d\'air et à la fumée. Risque de carence en vitamine A si l\'alimentation n\'est pas variée. Peut développer des troubles du comportement (cri excessif, picage) si privée de stimulation mentale. Risque d\'obésité si l\'alimentation est trop riche en graisses. Sa huppe peut s\'user si l\'environnement est trop sec.'
            },
            behavior: {
                temperament: 'Intelligente, sociable, affectueuse, loquace, espiègle, joueuse, parfois bruyante, très attachante, confiante',
                training: 'Très éducable et très intelligente. Peut apprendre à parler (vocabulaire de 50-100 mots), imiter des sons et des mélodies, apprendre des tours (tourner, faire le mort, serrer la main, ramasser des objets, résoudre des énigmes). Apprentissage par renforcement positif (récompenses alimentaires). Capacité de raisonnement avancée. Peut compter et reconnaître des objets.',
                noise: 'Modéré à élevé (cris variés, sifflements, imitations, sons mélodieux, parole). Volume : 70-80 dB. Période d\'activité vocale : matin, soir et tout au long de la journée. Peut siffler des mélodies ou imiter des sons (téléphone, sonnette).',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très patiente et douce)',
                    otherBirds: '⭐⭐⭐⭐ (excellente avec d\'autres calopsittes, bonne avec d\'autres perruches)',
                    cats: '⭐⭐ (risque de prédation, supervision requise)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision requise)',
                    alone: '⭐⭐⭐⭐ (supporte bien la solitude si stimulée)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Australie (toutes les régions sauf la côte est), dans les zones boisées, les forêts claires, les savanes et les zones semi-arides. Altitude : 0-1000m',
            image: '../img/oiseau-033.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage ou puce recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'La perruche calopsitte (Nymphicus hollandicus) est la seule espèce du genre Nymphicus. Son nom "hollandicus" signifie "de Hollande" en latin, car les premiers spécimens ont été observés par les colons hollandais en Australie au XVIIe siècle. En liberté, elle vit en petits groupes et se nourrit de graines, de fruits et d\'insectes. Elle niche dans les cavités des arbres. Elle est monogame et forme des couples pour la vie. Elle a la particularité de pouvoir soulever sa huppe quand elle est excitée ou surprise. Elle est considérée comme l\'une des perruches les plus intelligentes. Elle peut apprendre à parler avec une voix claire et distincte. Elle est très affectueuse et attachante avec son propriétaire.',
            advice: 'Budget initial : 200-500€ (cage, équipements, calopsitte). Budget mensuel : 40-80€ (nourriture : 25-35€, accessoires : 10-15€, entretien : 5-10€). Budget annuel vétérinaire : 100-200€. Choisir une calopsitte jeune et apprivoisée si possible. Prévoir un espace suffisamment grand pour l\'exercice et l\'escalade. Nourriture variée, équilibrée et de qualité. Stimulation intellectuelle quotidienne. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire (2-3h/jour). Éclairage UVB recommandé. Vérifier régulièrement son état de santé et celui de sa huppe. Apprivoisement patient et basé sur la confiance.'
        },
        {
            id: 'oiseau-034',
            name: 'Moineau du Japon',
            scientific: 'Lonchura domestica',
            category: 'oiseau',
            icon: '🐦',
            description: 'Petit passereau domestique, sociable et facile à entretenir, très populaire comme oiseau de compagnie. Malgré son nom, il n\'est pas originaire du Japon mais d\'Asie du Sud-Est. Son nom "Lonchura" vient du grec "lonche" (lance) et "oura" (queue), en référence à sa queue pointue. Très actif et joueur, il est parfait pour les débutants en aviculture.',
            characteristics: {
                taille: '11-12 cm (dont 4-5 cm pour la queue)',
                envergure: '14-16 cm',
                poids: '12-15 g',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-8 œufs (par série), 3-4 séries/an',
                incubation: '13-16 jours',
                dimorphisme: 'Mâle : bec bleu pâle ou rose, chant mélodieux. Femelle : bec noir ou gris foncé, chant moins mélodieux. Les jeunes : bec noir, plumage plus terne.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour exotiques (15-20g/jour : alpiste, millet, niger, panic, graines de lin), graines germées (20%), légumes frais (20% : épinard, pissenlit, carotte râpée), fruits occasionnels (10% : pomme, poire), compléments minéraux (5% : os de seiche, grit), pâtée aux œufs occasionnelle (10%). Éviter avocat, chocolat, caféine.',
                espace: 'Cage spacieuse minimum 60x40x40 cm pour un couple, 80x50x50 cm pour 4-6 individus. Espacement : 3-4 moineaux/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels fins. Prévoir des cachettes et des jouets.',
                exercice: 'Espace pour sauter et voler, sorties quotidiennes hors de la cage (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Extrêmement sociable avec son groupe et son propriétaire. Très affectueux. Doit absolument être gardé en couple ou en groupe (minimum 2 individus). Peut devenir déprimé ou malade si isolé. Très interactif.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 20-25°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud et stimulant apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A et E', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose (acariens des plumes)', 'Coccidiose', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an ou selon analyse de selles',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en vitamine E si l\'alimentation n\'est pas variée. Peut souffrir de coccidiose en cas de stress ou de mauvaise hygiène. Risque d\'acariose (acariens rouges) si l\'environnement n\'est pas propre.'
            },
            behavior: {
                temperament: 'Très sociable, actif, joueur, affectueux, calme, peu bruyant, très prolifique, grégaires',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible à modéré (gazouillis doux, chant mélodieux, peu criard). Volume : 55-65 dB. Le mâle chante pour séduire la femelle. Période d\'activité vocale : matin et soir.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très patiente et calme)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres moineaux du Japon ou petits passereaux)',
                    cats: '⭐⭐ (risque de prédation, supervision requise)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision recommandée)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en groupe)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Asie du Sud-Est (Indonésie : Java, Bali, Sumatra, Bornéo, Sulawesi), domestiqué. Habitat naturel : savanes, zones boisées, rizières, près des habitations humaines. Altitude : 0-1500m',
            image: '../img/oiseau-034.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce domestiquée, non protégée.',
            funFact: 'Le moineau du Japon (Lonchura domestica) est aussi appelé "Lonchura domestique" ou "Bengali". Malgré son nom, il n\'est pas originaire du Japon mais d\'Asie du Sud-Est. Il a été domestiqué il y a plusieurs siècles et est aujourd\'hui très populaire comme oiseau de compagnie. Très prolifique, il peut se reproduire toute l\'année en captivité. Le mâle chante pour séduire la femelle et pour marquer son territoire. En liberté, il vit en grands groupes. Il se nourrit de graines et d\'insectes. Il niche dans les haies, les buissons ou les nids abandonnés. Il existe en plusieurs mutations de couleurs (brun standard, blanc, noir, isabelle, etc.).',
            advice: 'Budget initial : 100-200€ (cage, équipements, couple de moineaux). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5-10€). Budget annuel vétérinaire : 50-100€. Acheter un couple ou un groupe pour leur bien-être. Prévoir un espace suffisamment grand pour l\'exercice. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-035',
            name: 'Diamant mandarin',
            scientific: 'Taeniopygia guttata',
            category: 'oiseau',
            icon: '🐦',
            description: 'Petit passereau coloré très populaire en aviculture, aussi appelé "Zebra Finch" en anglais à cause de ses rayures sur les joues. Le mâle est particulièrement coloré avec un bec rouge vif, des joues orange et des rayures noires et blanches. Très actif, sociable et facile à reproduire, c\'est un oiseau idéal pour les débutants. Son chant mélodieux et son comportement dynamique en font un favori des amateurs.',
            characteristics: {
                taille: '10-11 cm (dont 3-4 cm pour la queue)',
                envergure: '13-15 cm',
                poids: '8-12 g',
                esperanceVie: '5-8 ans (record : 10-12 ans en captivité)',
                maturation: '2-3 mois',
                taillePonte: '4-6 œufs (par série), 3-5 séries/an',
                incubation: '12-15 jours',
                dimorphisme: 'Mâle : bec rouge vif, joues orange avec rayures noires et blanches, poitrine rayée, croupion rouge. Femelle : bec orange pâle ou rose, joues grises sans rayures, plumage plus terne, croupion orange pâle. Les jeunes : bec noir, plumage gris-beige.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour exotiques (15-20g/jour : alpiste, millet jaune, millet rouge, niger, panic, graines de lin), graines germées (20%), légumes frais (15% : épinard, pissenlit, carotte râpée), fruits occasionnels (10% : pomme, poire), compléments minéraux (5% : os de seiche, grit), pâtée aux œufs (10% : surtout en période de reproduction). Éviter avocat, chocolat, caféine. Besoin en calcium élevé pendant la reproduction.',
                espace: 'Volière spacieuse minimum 80x50x50 cm pour un couple, 100x60x60 cm pour 4-6 individus. Espacement : 3-4 diamants/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels fins. Prévoir des cachettes et des zones de nidification.',
                exercice: 'Espace pour voler librement, sorties quotidiennes hors de la volière (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Extrêmement sociable avec son groupe et son propriétaire. Très actif et dynamique. Doit absolument être gardé en couple ou en groupe (minimum 2 individus). Peut être gardé en colonie. Très interactif.',
                toilettage: 'Bain ou douche quotidienne (les diamants mandarins adorent l\'eau), brossage occasionnel',
                environment: 'Température : 20-26°C (tolère 18-30°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour (14-16h en période de reproduction). Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud, lumineux et stimulant apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A, D3 et E', 'Infections respiratoires', 'Parasites intestinaux (coccidiose)', 'Acariose (acariens rouges et plumes)', 'Obésité', 'Problèmes de reproduction (liés au calcium)', 'Candida'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an ou selon analyse de selles',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en calcium pendant la reproduction (risque de paralysie chez la femelle). Risque de coccidiose en cas de stress ou de mauvaise hygiène. Sensible aux acariens (acariens rouges la nuit). Peut souffrir de problèmes de plumage en cas de carence en vitamine E.'
            },
            behavior: {
                temperament: 'Très sociable, actif, joueur, affectueux, calme, peu bruyant, très prolifique, grégaires, dynamique',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires). Le mâle chante pour séduire la femelle.',
                noise: 'Faible à modéré (gazouillis doux, chant mélodieux et rapide, peu criard). Volume : 50-60 dB. Le mâle chante presque constamment pour séduire la femelle. Période d\'activité vocale : toute la journée.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très patiente et calme)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres diamants mandarins ou petits passereaux)',
                    cats: '⭐⭐ (risque de prédation, supervision requise)',
                    dogs: '⭐⭐⭐ (selon le chien, supervision recommandée)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en couple ou en groupe)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Australie (toutes les régions sauf les zones côtières très humides), Indonésie (Petites îles de la Sonde : Timor, Flores, Sumba). Habitat : savanes, zones semi-arides, plains herbueux, près des points d\'eau. Altitude : 0-1000m',
            image: '../img/oiseau-035.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce non menacée (CITES non listée).',
            funFact: 'Le diamant mandarin (Taeniopygia guttata) est l\'un des oiseaux les plus populaires en aviculture. Son nom "mandarin" vient de ses couleurs vives qui rappellent les habits des mandarins chinois. Le mâle chante pour séduire la femelle et pour marquer son territoire. En liberté, il vit en grands groupes et se reproduit très facilement. Il peut avoir plusieurs couvées par an. Il se nourrit principalement de graines d\'herbes. Il niche dans les buissons, les haies ou les nids abandonnés. Il existe en plusieurs mutations de couleurs (standard, blanc, noir, isabelle, pastel, etc.). Le diamant mandarin a été domestiqué depuis le XIXe siècle.',
            advice: 'Budget initial : 100-200€ (volière, équipements, couple de diamants). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5-10€). Budget annuel vétérinaire : 50-100€. Acheter un couple pour la reproduction ou un groupe pour une colonie. Prévoir un espace suffisamment grand pour le vol et la reproduction. Nourriture variée, équilibrée et de qualité, riche en calcium pendant la reproduction. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement l\'état de santé et les niveaux de calcium.'
        },
        // LOT 4 - Oiseaux 036-045
        {
            id: 'oiseau-036',
            name: 'Diamant modeste',
            scientific: 'Neochmia modesta',
            category: 'oiseau',
            icon: '🐦',
            description: 'Petit diamant discret et élégant avec un plumage principalement gris et brun, avec des nuances subtilement colorées. Malgré son apparence sobre, il a un chant particulièrement mélodieux pour un si petit oiseau. Son nom "modesta" signifie "modeste" en latin, reflétant son apparence discrète. Très sociable et facile à entretenir, il est parfait pour les amateurs d\'oiseaux calmes.',
            characteristics: {
                taille: '10-11 cm (dont 3-4 cm pour la queue)',
                envergure: '13-14 cm',
                poids: '8-12 g',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-6 œufs (par série), 2-3 séries/an',
                incubation: '13-15 jours',
                dimorphisme: 'Mâle : bec rouge pâle, plumage légèrement plus coloré avec des reflets verts sur le dos. Femelle : bec noir ou gris foncé, plumage plus terne. Les jeunes : bec noir, plumage gris-beige uniformément.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour exotiques (15-20g/jour : alpiste, millet jaune, millet rouge, niger, panic, graines de lin), graines germées (20%), légumes frais (15% : épinard, pissenlit, carotte râpée), fruits occasionnels (10% : pomme, poire), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine.',
                espace: 'Volière minimum 80x50x50 cm pour un couple, 100x60x60 cm pour 4-6 individus. Espacement : 3-4 diamants/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels fins. Prévoir des cachettes et des zones ombragées.',
                exercice: 'Espace pour voler librement, sorties quotidiennes hors de la volière (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Très sociable avec son groupe et son propriétaire. Très actif et discret. Doit absolument être gardé en couple ou en groupe (minimum 2 individus). Peut être gardé en colonie. Très calme comparé aux autres diamants.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 20-25°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace calme et lumineux apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A et E', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en vitamine E si l\'alimentation n\'est pas variée. Moins sujet aux maladies que les autres diamants. Très robuste malgré sa petite taille.'
            },
            behavior: {
                temperament: 'Discret, calme, sociable, actif, peu bruyant, élégant, grégaires',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible (gazouillis très doux, chant mélodieux et discret). Volume : 50-55 dB. Le mâle chante pour séduire la femelle. Période d\'activité vocale : matin et soir, très discrète.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très calme et discrète)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres diamants modestes ou petits passereaux calmes)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en couple ou en groupe)'
                },
                activity: 'Diurne, modérée'
            },
            origin: 'Australie (est : Nouvelle-Galles du Sud, Queensland), dans les zones boisées humides, les forêts claires et les zones côtières. Altitude : 0-800m',
            image: '../img/oiseau-036.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'Le diamant modeste (Neochmia modesta) est l\'une des espèces de diamants les plus discrètes mais aussi les plus mélodieuses. Son chant est particulièrement mélodieux et complexe pour un si petit oiseau. En liberté, il vit en petits groupes dans les zones boisées humides. Il se nourrit de graines d\'herbes et d\'insectes. Il niche dans les buissons ou les nids abandonnés. Il est monogame et forme des couples pour la vie. Il a été introduit en captivité au XIXe siècle. Il est aujourd\'hui apprécié pour son chant et son tempérament calme.',
            advice: 'Budget initial : 100-200€ (volière, équipements, couple de diamants). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5€). Budget annuel vétérinaire : 50-100€. Acheter un couple pour la reproduction ou un groupe pour une colonie. Prévoir un espace suffisamment grand pour le vol. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-037',
            name: 'Diamant à goutelettes',
            scientific: 'Emblema pictum',
            category: 'oiseau',
            icon: '🐦',
            description: 'Petit diamant australien reconnaissable à ses taches blanches en forme de goutelettes sur les flancs et le croupion, donnant l\'impression que son plumage est constellé de petites étoiles. Son nom "pictum" signifie "peint" en latin, en référence à son plumage coloré et tacheté. Très actif et sociable, il est apprécié pour son aspect original et son comportement dynamique.',
            characteristics: {
                taille: '10-11 cm (dont 3-4 cm pour la queue)',
                envergure: '13-14 cm',
                poids: '8-12 g',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-6 œufs (par série), 2-3 séries/an',
                incubation: '13-15 jours',
                dimorphisme: 'Mâle : taches blanches plus nombreuses et plus marquées, bec rouge vif, masques noir autour des yeux. Femelle : taches blanches moins nombreuses, bec orange pâle, masques gris. Les jeunes : plumage plus terne, bec noir, taches blanches absentes.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour exotiques (15-20g/jour : alpiste, millet jaune, millet rouge, niger, panic, graines de lin), graines germées (20%), légumes frais (15% : épinard, pissenlit, carotte râpée), fruits occasionnels (10% : pomme, poire), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine.',
                espace: 'Volière minimum 80x50x50 cm pour un couple, 100x60x60 cm pour 4-6 individus. Espacement : 3-4 diamants/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels fins. Prévoir des cachettes et des zones ombragées.',
                exercice: 'Espace pour voler librement, sorties quotidiennes hors de la volière (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Très sociable avec son groupe et son propriétaire. Très actif et dynamique. Doit absolument être gardé en couple ou en groupe (minimum 2 individus). Peut être gardé en colonie. Très interactif.',
                toilettage: 'Bain ou douche quotidienne, brossage occasionnel',
                environment: 'Température : 20-26°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud, lumineux et stimulant apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A et E', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose', 'Obésité', 'Problèmes de plumage'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en vitamine E si l\'alimentation n\'est pas variée. Peut souffrir de problèmes de plumage en cas de stress. Très robuste et peu sujet aux maladies.'
            },
            behavior: {
                temperament: 'Actif, sociable, joueur, dynamique, affectueux, peu bruyant, très original, grégaires',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible à modéré (gazouillis doux, chant mélodieux). Volume : 55-65 dB. Le mâle chante pour séduire la femelle. Période d\'activité vocale : matin et soir.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très patiente et calme)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres diamants à goutelettes ou petits passereaux)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en couple ou en groupe)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Australie (sud et ouest : Australie-Occidentale, Australie-Méridionale, Victoria, Nouvelle-Galles du Sud), dans les zones arides et semi-arides, les savanes boisées et les forêts claires. Altitude : 0-1000m',
            image: '../img/oiseau-037.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'Le diamant à goutelettes (Emblema pictum) est aussi appelé "Diamant peint" ou "Painted Finch" en anglais. Son plumage semble constellé de petites étoiles blanches, d\'où son nom. En liberté, il vit en petits groupes et se nourrit de graines d\'herbes et d\'insectes. Il niche dans les buissons ou les termitières. Il est monogame et forme des couples pour la vie. Son nom scientifique "Emblema pictum" signifie "emblème peint", en référence à son plumage coloré et tacheté. Il a été introduit en captivité au XIXe siècle. Il est aujourd\'hui très apprécié pour son aspect original et son comportement dynamique.',
            advice: 'Budget initial : 150-300€ (volière, équipements, couple de diamants). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5€). Budget annuel vétérinaire : 50-100€. Acheter un couple pour la reproduction ou un groupe pour une colonie. Prévoir un espace suffisamment grand pour le vol. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-038',
            name: 'Diamant à queue rousse',
            scientific: 'Neochmia ruficauda',
            category: 'oiseau',
            icon: '🐦',
            description: 'Diamant coloré et élégant avec une queue rousse caractéristique très visible en vol. Son nom "ruficauda" signifie "à queue rousse" en latin. Très actif et sociable, il vit en petits groupes dans la nature. Son plumage est principalement gris-beige avec des touches de rouge, noir et blanc, et sa queue rousse le distingue immédiatement des autres diamants.',
            characteristics: {
                taille: '11-12 cm (dont 4-5 cm pour la queue rousse)',
                envergure: '14-15 cm',
                poids: '10-14 g',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-6 œufs (par série), 2-3 séries/an',
                incubation: '13-15 jours',
                dimorphisme: 'Mâle : queue rousse plus vive, bec rouge vif, plumage légèrement plus coloré. Femelle : queue rousse moins intense, bec orange pâle, plumage plus terne. Les jeunes : queue brune, bec noir.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour exotiques (15-20g/jour : alpiste, millet jaune, millet rouge, niger, panic, graines de lin), graines germées (20%), légumes frais (15% : épinard, pissenlit, carotte râpée), fruits occasionnels (10% : pomme, poire), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine.',
                espace: 'Volière spacieuse minimum 80x50x50 cm pour un couple, 100x60x60 cm pour 4-6 individus. Espacement : 3-4 diamants/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels fins. Prévoir des cachettes.',
                exercice: 'Espace pour voler librement, sorties quotidiennes hors de la volière (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Très sociable avec son groupe et son propriétaire. Très actif et dynamique. Doit absolument être gardé en petit groupe (minimum 2-3 individus). Peut être gardé en colonie. Très interactif.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 20-26°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud et lumineux apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A et E', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en vitamine E si l\'alimentation n\'est pas variée. Très robuste et peu sujet aux maladies. Sa queue rousse peut s\'user avec le temps.'
            },
            behavior: {
                temperament: 'Actif, sociable, joueur, dynamique, affectueux, peu bruyant, élégant, grégaires',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible à modéré (gazouillis doux, chant mélodieux). Volume : 55-65 dB. Le mâle chante pour séduire la femelle. Période d\'activité vocale : matin et soir.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très patiente et calme)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres diamants à queue rousse ou petits passereaux)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en groupe)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Australie (est : Nouvelle-Galles du Sud, Queensland), dans les zones boisées humides, les forêts claires et les zones côtières. Altitude : 0-1000m',
            image: '../img/oiseau-038.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'Le diamant à queue rousse (Neochmia ruficauda) est facile à reconnaître grâce à sa queue rousse caractéristique, très visible en vol. Son nom scientifique "ruficauda" signifie "à queue rousse" en latin. En liberté, il vit en petits groupes dans les zones boisées humides. Il se nourrit de graines d\'herbes et d\'insectes. Il niche dans les buissons ou les nids abandonnés. Il est monogame et forme des couples pour la vie. Il a été introduit en captivité au XIXe siècle. Il est aujourd\'hui apprécié pour son élégance et son comportement actif.',
            advice: 'Budget initial : 100-200€ (volière, équipements, groupe de diamants). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5€). Budget annuel vétérinaire : 50-100€. Acheter un petit groupe pour leur bien-être. Prévoir un espace suffisamment grand pour le vol. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-039',
            name: 'Diamant à longue queue',
            scientific: 'Poephila acuticauda',
            category: 'oiseau',
            icon: '🐦',
            description: 'Diamant élancé et très élégant avec une longue queue pointue, dont le nom "acuticauda" signifie "à queue pointue" en latin. Sa longue queue représente près de la moitié de sa taille totale, lui donnant une silhouette distinctive et gracieuse. Très actif et agile en vol, il est apprécié pour son élégance et sa capacité à naviguer dans les espaces restreints.',
            characteristics: {
                taille: '15-18 cm (dont 7-9 cm pour la queue)',
                envergure: '18-20 cm',
                poids: '12-16 g',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-6 œufs (par série), 2 séries/an',
                incubation: '13-15 jours',
                dimorphisme: 'Mâle : queue plus longue et plus pointue, plumage légèrement plus coloré avec des reflets verts et bleus, bec rouge vif. Femelle : queue légèrement plus courte, plumage plus terne, bec orange pâle. Les jeunes : queue plus courte, bec noir.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour exotiques (15-20g/jour : alpiste, millet jaune, millet rouge, niger, panic, graines de lin), graines germées (20%), légumes frais (15% : épinard, pissenlit, carotte râpée), insectes occasionnels (5% : petits insectes vivants ou séchés), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine.',
                espace: 'Volière longue minimum 100x50x60 cm (la longueur est plus importante que la hauteur), 120x60x60 cm pour 4-6 individus. Espacement : 2-3 diamants/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels fins espacés pour permettre le vol. Prévoir des cachettes.',
                exercice: 'Espace pour voler librement (nécessite une volière longue), sorties quotidiennes hors de la volière (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Très sociable avec son groupe et son propriétaire. Très actif et agile. Doit absolument être gardé en petit groupe (minimum 2 individus). Peut être gardé en colonie. Très interactif.',
                toilettage: 'Bain ou douche quotidienne, brossage régulier des longues rectrices pour éviter qu\'elles ne s\'emmêlent',
                environment: 'Température : 20-26°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace long et lumineux apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A et E', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose', 'Problèmes de queue (usure, cassure)'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en vitamine E si l\'alimentation n\'est pas variée. Ses longues rectrices peuvent s\'user ou se casser si l\'environnement n\'est pas adapté. Peut souffrir de problèmes de queue en cas de stress.'
            },
            behavior: {
                temperament: 'Élégant, actif, agile, sociable, joueur, dynamique, affectueux, peu bruyant, grégaires',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible à modéré (gazouillis doux, chant mélodieux). Volume : 55-65 dB. Le mâle chante pour séduire la femelle. Période d\'activité vocale : matin et soir.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très calme et élégante)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres diamants à longue queue ou petits passereaux)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en groupe)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Australie (nord : Queensland, Territoire du Nord, Australie-Occidentale), dans les zones boisées, les forêts claires et les savanes. Altitude : 0-1000m',
            image: '../img/oiseau-039.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'Le diamant à longue queue (Poephila acuticauda) est aussi appelé "Long-tailed Finch" en anglais. Sa longue queue représente près de la moitié de sa taille totale, lui donnant une silhouette très distinctive. En liberté, il vit en petits groupes et se nourrit de graines d\'herbes et d\'insectes. Il est très agile en vol et peut naviguer dans les zones boisées denses. Il niche dans les buissons ou les nids abandonnés. Il est monogame et forme des couples pour la vie. Son nom scientifique "Poephila acuticauda" signifie "qui aime les poacees (graminées) à queue pointue".',
            advice: 'Budget initial : 150-300€ (volière longue, équipements, groupe de diamants). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5€). Budget annuel vétérinaire : 50-100€. Acheter un petit groupe pour leur bien-être. Prévoir une volière longue adaptée à sa morphologie. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Vérifier régulièrement l\'état de ses longues rectrices.'
        },
        {
            id: 'oiseau-040',
            name: 'Diamant de Kittlitz',
            scientific: 'Erythrura trichroa',
            category: 'oiseau',
            icon: '🐦',
            description: 'Diamant coloré et spectaculaire avec un plumage tri-coloré distinctive : vert émeraude sur le dos, rouge vif sur la tête et la queue, bleu turquoise sur les ailes et le croupion. Son nom "trichroa" signifie "à trois couleurs" en grec. Très rare en captivité, c\'est une espèce très prisée des collectionneurs pour sa beauté exceptionnelle. Très actif et sociable, il vit en petits groupes dans la nature.',
            characteristics: {
                taille: '10-12 cm (dont 3-4 cm pour la queue)',
                envergure: '14-15 cm',
                poids: '10-14 g',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-5 œufs (par série), 1-2 séries/an',
                incubation: '13-15 jours',
                dimorphisme: 'Mâle : couleurs plus vives (rouge plus intense, vert plus profond, bleu plus turquoise). Femelle : couleurs légèrement plus ternes. Les jeunes : plumage vert olive, rouge et bleu absents avant la première mue.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour exotiques (15-20g/jour : alpiste, millet jaune, millet rouge, niger, panic, graines de lin), graines germées (20%), légumes frais (15% : épinard, pissenlit, carotte râpée), fruits occasionnels (10% : pomme, poire, banane), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine. Besoin en calcium élevé.',
                espace: 'Volière minimum 80x50x50 cm pour un couple, 100x60x60 cm pour 4 individus. Espacement : 2 diamants/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels fins. Prévoir des cachettes et des zones ombragées. Volière extérieure recommandée en été.',
                exercice: 'Espace pour voler librement, sorties quotidiennes hors de la volière (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Très sociable avec son groupe et son propriétaire. Très actif et dynamique. Doit absolument être gardé en couple ou en petit groupe (minimum 2 individus). Très interactif.',
                toilettage: 'Bain ou douche quotidienne, brossage occasionnel',
                environment: 'Température : 22-26°C (tolère 20-28°C), humidité : 60-70% (préfère les environnements humides). Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud, humide et lumineux apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A et E', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose', 'Obésité', 'Problèmes de plumage'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en vitamine E si l\'alimentation n\'est pas variée. Préfère les environnements humides. Peut souffrir de problèmes de plumage en cas de stress.'
            },
            behavior: {
                temperament: 'Actif, sociable, joueur, dynamique, affectueux, timide, très coloré, grégaires',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible à modéré (gazouillis doux, chant mélodieux). Volume : 55-65 dB. Le mâle chante pour séduire la femelle. Période d\'activité vocale : matin et soir.',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellente, très calme et colorée)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres Erythrura ou petits passereaux calmes)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en couple)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Australie (nord-est : Queensland), Polynésie (Fidji, Samoa, Tonga), Nouvelle-Calédonie. Habitat : forêts tropicales humides, zones boisées, près des cours d\'eau. Altitude : 0-1000m',
            image: '../img/oiseau-040.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage obligatoire. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II).',
            funFact: 'Le diamant de Kittlitz (Erythrura trichroa) est nommé en l\'honneur du naturaliste allemand Heinrich von Kittlitz qui l\'a découvert au XIXe siècle. Son plumage tri-coloré est unique parmi les diamants. En liberté, il vit en petits groupes dans les forêts tropicales humides. Il se nourrit de graines, de fruits et d\'insectes. Il niche dans les cavités des arbres. Il est monogame et forme des couples pour la vie. Son nom scientifique "trichroa" signifie "à trois couleurs" en grec. Il a été introduit en captivité au XIXe siècle. Il est aujourd\'hui très prisé des collectionneurs pour sa rareté et sa beauté exceptionnelle.',
            advice: 'Budget initial : 200-400€ (volière, équipements, couple de diamants). Budget mensuel : 30-50€ (nourriture : 20-25€, accessoires : 5€, entretien : 5-10€). Budget annuel vétérinaire : 100-200€. Acheter un couple auprès d\'un éleveur sérieux. Prévoir un espace adapté avec une humidité élevée. Nourriture variée, équilibrée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-041',
            name: 'Pape de Nouméa',
            scientific: 'Erythrura psittacea',
            category: 'oiseau',
            icon: '🐦',
            description: 'Petit diamant spectaculaire avec un plumage bleu turquoise et vert vif, dont la tête rouge rappelle les couleurs des robes des cardinaux ou du pape, d\'où son nom "Pape de Nouméa". Son nom scientifique "psittacea" signifie "qui ressemble à un perroquet" en latin, en référence à sa coloration vive. Très rare en captivité, c\'est une espèce protégée et très prisée pour sa beauté exceptionnelle.',
            characteristics: {
                taille: '10-12 cm (dont 3-4 cm pour la queue)',
                envergure: '14-15 cm',
                poids: '10-14 g',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-5 œufs (par série), 1-2 séries/an',
                incubation: '13-15 jours',
                dimorphisme: 'Mâle : tête rouge vif, plumage bleu turquoise intense, vert émeraude profond. Femelle : tête rouge moins intense, plumage légèrement plus terne. Les jeunes : tête verte, plumage vert olive, rouge absent avant la première mue.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour exotiques (15-20g/jour : alpiste, millet jaune, millet rouge, niger, panic, graines de lin), graines germées (20%), légumes frais (15% : épinard, pissenlit, carotte râpée), fruits (15% : pomme, poire, banane, fruits tropicaux), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine. Besoin en calcium et en vitamines élevé.',
                espace: 'Volière minimum 80x50x50 cm pour un couple, 100x60x60 cm pour 4 individus. Espacement : 2 diamants/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels fins. Prévoir des cachettes et des zones ombragées. Volière extérieure sécurisée recommandée.',
                exercice: 'Espace pour voler librement, sorties quotidiennes hors de la volière (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Sociable avec son groupe et son propriétaire. Très actif et dynamique. Doit absolument être gardé en couple (minimum 2 individus). Peut être timide au début mais s\'apprivoise bien. Très interactif une fois en confiance.',
                toilettage: 'Bain ou douche quotidienne, brossage occasionnel',
                environment: 'Température : 22-26°C (tolère 20-28°C), humidité : 60-70% (préfère les environnements humides et chauds). Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud, humide et calme apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A, E et D3', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose', 'Obésité', 'Problèmes de plumage', 'Stress lié à la captivité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en vitamines si l\'alimentation n\'est pas variée et équilibrée. Préfère les environnements humides et chauds. Peut souffrir de stress lié à la captivité si les conditions ne sont pas optimales.'
            },
            behavior: {
                temperament: 'Actif, sociable, joueur, dynamique, timide au début, affectueux une fois apprivoisé, très coloré, grégaires',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel avec de la patience. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible à modéré (gazouillis doux, chant mélodieux). Volume : 55-65 dB. Le mâle chante pour séduire la femelle. Période d\'activité vocale : matin et soir.',
                compatibility: {
                    children: '⭐⭐⭐⭐ (excellente, très calme et colorée)',
                    otherBirds: '⭐⭐⭐⭐ (excellente avec d\'autres Erythrura ou petits passereaux calmes)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en couple)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Nouvelle-Calédonie (endémique), dans les forêts tropicales humides et les zones boisées montagneuses. Altitude : 0-1000m',
            image: '../img/oiseau-041.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Espèce protégée. Identification par baguage obligatoire. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe II). autorisation préfectorale de détention peut être requise selon les pays.',
            funFact: 'Le Pape de Nouméa (Erythrura psittacea) est endémique de la Nouvelle-Calédonie, ce qui signifie qu\'il n\'existe naturellement nulle part ailleurs dans le monde. Son nom "Pape" vient de la couleur de son plumage (rouge, bleu, vert) qui rappelle les couleurs des robes des cardinaux ou du pape. Son nom scientifique "psittacea" signifie "qui ressemble à un perroquet". En liberté, il vit en petits groupes dans les forêts tropicales humides. Il se nourrit de graines, de fruits et d\'insectes. Il niche dans les cavités des arbres. Il est monogame et forme des couples pour la vie. Il est aujourd\'hui très menacé dans la nature en raison de la déforestation et de la prédation par les espèces introduites (rats, chats).',
            advice: 'Budget initial : 300-600€ (volière, équipements, couple de pape). Budget mensuel : 40-70€ (nourriture : 25-30€, accessoires : 10€, entretien : 5-10€). Budget annuel vétérinaire : 150-300€. Acheter un couple auprès d\'un éleveur sérieux et agréé. Prévoir un espace adapté avec une humidité élevée. Nourriture variée, équilibrée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement son état de santé. Respecter la réglementation en vigueur.'
        },
        {
            id: 'oiseau-042',
            name: 'Bec de plomb',
            scientific: 'Euodice malabarica',
            category: 'oiseau',
            icon: '🐦',
            description: 'Petit passereau robuste avec un bec épais et puissant de couleur plomb (gris-bleuté), lui permettant de casser des graines très dures. Son nom "Bec de plomb" fait référence à la couleur et à la solidité de son bec. Très sociable et actif, il vit en grands groupes dans la nature. Son plumage est principalement brun-gris avec des touches de noir et de blanc. Très robuste et facile à entretenir.',
            characteristics: {
                taille: '11-12 cm (dont 4-5 cm pour la queue)',
                envergure: '14-16 cm',
                poids: '12-15 g',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-6 œufs (par série), 3-4 séries/an',
                incubation: '13-15 jours',
                dimorphisme: 'Mâle : bec légèrement plus épais, plumage légèrement plus contrasté. Femelle : bec légèrement plus fin, plumage plus uniforme. Les jeunes : bec noir, plumage plus terne.'
            },
            needs: {
                alimentation: 'Mélange de graines variées pour exotiques (15-20g/jour : alpiste, millet, niger, panic, graines de lin, graines de tournesol non décortiquées), graines dures (20% : graines de cardère, graines de chardon, millet non décortiqué), graines germées (15%), légumes frais (15% : épinard, pissenlit, carotte râpée), insectes occasionnels (5% : petits insectes séchés), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine. Besoin en calcium élevé.',
                espace: 'Volière minimum 80x50x50 cm pour 4-6 individus, 100x60x60 cm pour 8-10 individus. Espacement : 4-5 becs de plomb/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels épais. Prévoir des cachettes.',
                exercice: 'Espace pour sauter et voler, sorties quotidiennes hors de la volière (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Extrêmement sociable avec son groupe et son propriétaire. Très actif et robuste. Doit absolument être gardé en groupe (minimum 4 individus). Peut être gardé en colonie. Très interactif et robuste.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 20-28°C (tolère 18-32°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud et stimulant apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A et E', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en vitamine E si l\'alimentation n\'est pas variée. Très robuste et peu sujet aux maladies. Son bec puissant peut s\'user avec le temps.'
            },
            behavior: {
                temperament: 'Très sociable, actif, robuste, joueur, dynamique, bruyant, grégaires, très robuste',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Modéré à élevé (gazouillis variés, chant rapide et mélodieux, cris aiguës). Volume : 65-75 dB. Le mâle chante pour séduire la femelle. Période d\'activité vocale : toute la journée.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très robuste et sociable)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres becs de plomb ou petits passereaux robustes)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en groupe)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Asie du Sud (Inde, Sri Lanka, Bangladesh, Pakistan), Moyen-Orient (Qatar, Émirats Arabes Unis, Oman, Iran). Habitat : savanes, zones semi-arides, plaines herbueuses, près des habitations humaines. Altitude : 0-1500m',
            image: '../img/oiseau-042.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce non menacée (CITES non listée).',
            funFact: 'Le Bec de plomb (Euodice malabarica, anciennement Lonchura malabarica) doit son nom à son bec épais et puissant de couleur plomb (gris-bleuté), qui lui permet de casser des graines très dures que d\'autres oiseaux ne peuvent pas ouvrir. En liberté, il vit en grands groupes bruyants et se nourrit de graines d\'herbes, de céréales et d\'insectes. Il niche dans les buissons, les haies ou les nids abandonnés. Il est très prolifique et peut se reproduire toute l\'année. Il est monogame mais peut changer de partenaire. Il a été introduit en captivité au XIXe siècle. Il est aujourd\'hui très populaire comme oiseau d\'agrément pour sa robustesse et son tempérament sociable.',
            advice: 'Budget initial : 100-200€ (volière, équipements, groupe de becs de plomb). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5€). Budget annuel vétérinaire : 50-100€. Acheter un groupe d\'au moins 4 individus pour leur bien-être. Prévoir un espace suffisamment grand pour l\'exercice. Nourriture variée et de qualité, avec des graines dures pour l\'usure du bec. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement son état de santé et l\'usure de son bec.'
        },
        {
            id: 'oiseau-043',
            name: 'Bec d\'argent',
            scientific: 'Euodice cantans',
            category: 'oiseau',
            icon: '🐦',
            description: 'Petit passereau élégant au bec argenté métallique qui brille sous la lumière, et au plumage contrasté noir et blanc ou gris. Son nom "cantans" signifie "chantant" en latin, en référence à son chant mélodieux. Très sociable et facile à entretenir, c\'est une espèce idéale pour les débutants. Son bec argenté est une caractéristique distinctive qui le différencie des autres Lonchura.',
            characteristics: {
                taille: '10-11 cm (dont 3-4 cm pour la queue)',
                envergure: '13-14 cm',
                poids: '10-12 g',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-6 œufs (par série), 3-4 séries/an',
                incubation: '13-15 jours',
                dimorphisme: 'Mâle : bec argenté plus brillant, chant plus mélodieux et complexe. Femelle : bec légèrement moins brillant, chant plus simple. Les jeunes : bec noir, plumage plus terne.'
            },
            needs: {
                alimentation: 'Mélange de graines fines pour exotiques (15-20g/jour : alpiste, millet jaune, millet rouge, niger, panic, graines de lin), graines germées (20%), légumes frais (15% : épinard, pissenlit, carotte râpée), fruits occasionnels (10% : pomme, poire), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine.',
                espace: 'Volière minimum 60x40x40 cm pour un couple, 80x50x50 cm pour 4-6 individus. Espacement : 3-4 becs d\'argent/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels fins. Prévoir des cachettes.',
                exercice: 'Espace pour voler et sauter, sorties quotidiennes hors de la volière (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Extrêmement sociable avec son groupe et son propriétaire. Très actif et dynamique. Doit absolument être gardé en couple ou en groupe (minimum 2 individus). Peut être gardé en colonie. Très interactif.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 20-26°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud et lumineux apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A et E', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en vitamine E si l\'alimentation n\'est pas variée. Très robuste et peu sujet aux maladies. Son bec argenté peut s\'user avec le temps.'
            },
            behavior: {
                temperament: 'Sociable, actif, chantant, joueur, dynamique, affectueux, peu bruyant, élégant, grégaires',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible à modéré (gazouillis doux, chant mélodieux et rapide). Volume : 55-65 dB. Le mâle chante presque constamment pour séduire la femelle. Période d\'activité vocale : matin et soir, parfois toute la journée.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très calme et sociable)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres becs d\'argent ou petits passereaux)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en couple ou en groupe)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Afrique sub-saharienne (Sénégal, Gambie, Guinée, Côte d\'Ivoire, Ghana, Nigeria, Cameroon, République démocratique du Congo, Kenya, Tanzanie, Mozambique, Afrique du Sud). Habitat : savanes, zones boisées, plaines herbueuses. Altitude : 0-1500m',
            image: '../img/oiseau-043.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce non menacée (CITES non listée).',
            funFact: 'Le Bec d\'argent (Euodice cantans, anciennement Lonchura cantans) doit son nom à son bec argenté métallique qui brille sous la lumière. Son nom scientifique "cantans" signifie "chantant" en latin, en référence à son chant mélodieux. En liberté, il vit en petits groupes et se nourrit de graines d\'herbes et d\'insectes. Il niche dans les buissons ou les nids abandonnés. Il est monogame et forme des couples pour la vie. Il a un chant particulièrement mélodieux pour un si petit oiseau. Il a été introduit en captivité au XIXe siècle. Il existe en plusieurs mutations de couleurs (standard, blanc, isabelle, etc.).',
            advice: 'Budget initial : 100-200€ (volière, équipements, couple ou groupe de becs d\'argent). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5€). Budget annuel vétérinaire : 50-100€. Acheter un couple ou un groupe pour leur bien-être. Prévoir un espace suffisamment grand pour le vol. Nourriture variée et de qualité. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-044',
            name: 'Padda',
            scientific: 'Lonchura oryzivora',
            category: 'oiseau',
            icon: '🐦',
            description: 'Petit passereau trapu et robuste, très populaire comme oiseau de cage pour son tempérament sociable et sa facilité d\'élevage. Son nom "Padda" vient du nom local en Indonésie. Son bec épais et puissant lui permet de casser facilement les graines de riz. Très prolifique, il peut se reproduire toute l\'année en captivité. Son plumage est principalement gris-beige avec des touches de noir et de blanc. Très sociable et actif.',
            characteristics: {
                taille: '11-12 cm (dont 3-4 cm pour la queue)',
                envergure: '14-15 cm',
                poids: '12-16 g',
                esperanceVie: '5-8 ans (record : 10-12 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-8 œufs (par série), 4-6 séries/an',
                incubation: '13-16 jours',
                dimorphisme: 'Mâle : bec légèrement plus épais, plumage légèrement plus contrasté. Femelle : plumage plus uniforme. Les jeunes : bec noir, plumage plus terne.'
            },
            needs: {
                alimentation: 'Mélange de graines pour exotiques (15-20g/jour : riz non cuit, millet jaune, millet rouge, alpiste, panic, graines de lin), graines germées (20%), légumes frais (15% : épinard, pissenlit, carotte râpée), fruits occasionnels (10% : pomme, poire), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine. Besoin en calcium élevé pendant la reproduction.',
                espace: 'Cage spacieuse minimum 60x40x40 cm pour un couple, 80x50x50 cm pour 4-6 individus. Espacement : 3-4 paddas/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels épais. Prévoir des cachettes et des zones de nidification.',
                exercice: 'Espace pour sauter et voler, sorties quotidiennes hors de la cage (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Extrêmement sociable avec son groupe et son propriétaire. Très actif et robuste. Doit absolument être gardé en couple ou en groupe (minimum 2 individus). Peut être gardé en colonie. Très interactif et affectueux.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 20-26°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour (14-16h en période de reproduction). Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud et stimulant apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A, D3 et E', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose', 'Obésité', 'Problèmes de reproduction (liés au calcium)'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en calcium pendant la reproduction (risque de paralysie chez la femelle). Très robuste et peu sujet aux maladies. Peut souffrir de problèmes de plumage en cas de stress.'
            },
            behavior: {
                temperament: 'Très sociable, actif, robuste, joueur, dynamique, affectueux, bruyant, grégaires, très prolifique',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Modéré à élevé (gazouillis variés, chant rapide, cris aiguës). Volume : 65-75 dB. Le mâle chante pour séduire la femelle. Période d\'activité vocale : toute la journée.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très robuste et sociable)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres paddas ou petits passereaux robustes)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en groupe)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Indonésie (Java, Bali, Lombok, Sumbawa), dans les rizières, les zones agricoles, les savanes et les zones boisées. Altitude : 0-1000m',
            image: '../img/oiseau-044.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce non menacée (CITES non listée).',
            funFact: 'Le Padda (Lonchura oryzivora) est aussi appelé "Java Finch" ou "Ricebird" en anglais, en référence à son habitat naturel dans les rizières et à son régime alimentaire basé sur le riz. Très prolifique, il peut se reproduire toute l\'année en captivité, avec parfois 6-8 couvées par an. En liberté, il vit en grands groupes et se nourrit principalement de graines de riz et d\'autres céréales. Il niche dans les buissons, les haies ou les nids abandonnés. Il est monogame mais peut changer de partenaire. Il a été introduit en captivité au XVIIIe siècle. Il est aujourd\'hui très populaire comme oiseau de compagnie pour sa robustesse, son tempérament sociable et sa facilité d\'élevage.',
            advice: 'Budget initial : 100-200€ (cage, équipements, couple ou groupe de paddas). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5€). Budget annuel vétérinaire : 50-100€. Acheter un couple ou un groupe pour leur bien-être. Prévoir un espace suffisamment grand pour l\'exercice et la reproduction. Nourriture variée, équilibrée et de qualité, riche en calcium pendant la reproduction. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement son état de santé et les niveaux de calcium.'
        },
        {
            id: 'oiseau-045',
            name: 'Cou-coupé',
            scientific: 'Amadina fasciata',
            category: 'oiseau',
            icon: '🐦',
            description: 'Passereau africain avec une queue très courte, donnant l\'impression que son cou a été coupé, d\'où son nom français "Cou-coupé". Son nom scientifique "fasciata" signifie "bandé" ou "rayé" en latin, en référence aux rayures sur son plumage. Très robuste et sociable, il vit en grands groupes dans la nature. Son plumage est principalement brun-gris avec des rayures noires et blanches. Très actif et résistant.',
            characteristics: {
                taille: '11-12 cm (dont seulement 1-2 cm pour la queue très courte)',
                envergure: '14-15 cm',
                poids: '12-15 g',
                esperanceVie: '5-8 ans (record : 10 ans en captivité)',
                maturation: '3-4 mois',
                taillePonte: '4-6 œufs (par série), 2-3 séries/an',
                incubation: '13-15 jours',
                dimorphisme: 'Mâle : plumage légèrement plus contrasté, chant plus mélodieux. Femelle : plumage plus uniforme, chant plus simple. Les jeunes : plumage plus terne, queue légèrement plus longue.'
            },
            needs: {
                alimentation: 'Mélange de graines pour exotiques (15-20g/jour : millet, alpiste, niger, panic, graines de lin, graines de tournesol non décortiquées), graines germées (20%), légumes frais (15% : épinard, pissenlit, carotte râpée), fruits occasionnels (10% : pomme, poire), compléments minéraux (5% : os de seiche, grit). Éviter avocat, chocolat, caféine. Besoin en calcium élevé pendant la reproduction.',
                espace: 'Volière minimum 80x50x50 cm pour un couple, 100x60x60 cm pour 4-6 individus. Espacement : 3-4 cou-coupés/m². Bars horizontales pour l\'escalade. Plusieurs perchoirs naturels. Prévoir des cachettes et des zones de nidification.',
                exercice: 'Espace pour se déplacer et sauter, sorties quotidiennes hors de la volière (2-3h/jour), jouets simples (clochettes, miroirs, cordes), branches à ronger, bain régulier',
                socialisation: 'Très sociable avec ses congénères et son propriétaire. Très actif et robuste. Doit absolument être gardé en couple ou en groupe (minimum 2 individus). Peut être gardé en colonie. Très interactif.',
                toilettage: 'Bain ou douche 2-3 fois/semaine, brossage occasionnel',
                environment: 'Température : 20-28°C (tolère 18-32°C), humidité : 40-50% (préfère les environnements secs). Éclairage : 12-14h de lumière par jour. Éloigner des courants d\'air, de la cuisine, de la fumée. Espace chaud et sec apprécié.'
            },
            health: {
                commonDiseases: ['Carence en vitamine A, D3 et E', 'Infections respiratoires', 'Parasites intestinaux', 'Acariose', 'Obésité', 'Problèmes de reproduction (liés au calcium)'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: '3-4 fois par an',
                specific: 'Sensible aux courants d\'air et aux variations brutales de température. Risque de carence en calcium pendant la reproduction. Très robuste et peu sujet aux maladies. Peut souffrir de problèmes de plumage en cas de stress.'
            },
            behavior: {
                temperament: 'Très sociable, actif, robuste, joueur, dynamique, affectueux, peu bruyant, grégaires',
                training: 'Peu éducable mais peut apprendre à venir à l\'appel. Apprentissage par renforcement positif (récompenses alimentaires).',
                noise: 'Faible à modéré (gazouillis doux, chant mélodieux). Volume : 55-65 dB. Le mâle chante pour séduire la femelle. Période d\'activité vocale : matin et soir.',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellente, très calme et robuste)',
                    otherBirds: '⭐⭐⭐⭐⭐ (excellente avec d\'autres cou-coupés ou petits passereaux robustes)',
                    cats: '⭐⭐⭐ (risque modéré, supervision recommandée)',
                    dogs: '⭐⭐⭐⭐ (bonne, selon le chien)',
                    alone: '⭐ (ne supporte pas la solitude, doit être en groupe)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Afrique subsaharienne (Sénégal, Gambie, Guinée, Côte d\'Ivoire, Ghana, Nigeria, Cameroon, République centrafricaine, Soudan, Éthiopie, Kenya, Tanzanie, Mozambique, Afrique du Sud, Namibie, Botswana, Zimbabwe, Angola). Habitat : savanes, zones semi-arides, steppes, zones boisées claires. Altitude : 0-2000m',
            image: '../img/oiseau-045.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification par baguage recommandée. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce non menacée (CITES non listée).',
            funFact: 'Le Cou-coupé (Amadina fasciata) doit son nom français à sa queue très courte, donnant l\'impression que son cou a été coupé. Son nom scientifique "fasciata" signifie "bandé" ou "rayé" en latin. En liberté, il vit en grands groupes et se nourrit principalement de graines d\'herbes et de céréales. Il niche dans les cavités des arbres ou les termitières. Il est monogame et forme des couples pour la vie. Très résistant, il peut supporter des températures élevées et des périodes de sécheresse. Il a été introduit en captivité au XIXe siècle. Il est aujourd\'hui très apprécié pour sa robustesse, son tempérament sociable et son aspect original.',
            advice: 'Budget initial : 100-200€ (volière, équipements, couple ou groupe de cou-coupés). Budget mensuel : 20-40€ (nourriture : 15-20€, accessoires : 5€, entretien : 5€). Budget annuel vétérinaire : 50-100€. Acheter un couple ou un groupe pour leur bien-être. Prévoir un espace suffisamment grand pour l\'exercice et la reproduction. Nourriture variée, équilibrée et de qualité, riche en calcium pendant la reproduction. Éviter les courants d\'air et la fumée. Interaction quotidienne avec le propriétaire. Maintenir une bonne hygiène. Vérifier régulièrement son état de santé.'
        },
        {
            id: 'oiseau-046',
            name: 'Cacatoès',
            scientific: 'Cacatua spp.',
            category: 'oiseau',
            icon: '🦜',
            description: 'Perroquet majestueux blanc ou coloré avec une huppe impressionnante et érectile. Très intelligent, sociable et expressif, les cacatoès sont parmi les perroquets les plus impressionnants. Leur huppe, qu\'ils peuvent dresser ou abaisser selon leur humeur, est une caractéristique distinctive. Très attachants et affectueux, ils peuvent apprendre à parler et à faire des tours. Cependant, ils sont très bruyants et nécessitent beaucoup d\'attention et de stimulation intellectuelle.',
            characteristics: {
                taille: '30-60 cm (selon espèce : Cacatoès sulfuré 45-55 cm, Cacatoès noir brillant 55-65 cm, Cacatoès à huppe jaune 30-40 cm)',
                envergure: '60-100 cm',
                poids: '300-1200 g (selon espèce)',
                esperanceVie: '40-60 ans (record : 80-100 ans en captivité pour certaines espèces)',
                maturation: '3-5 ans (selon espèce)',
                taillePonte: '2-4 œufs (par série), 1 série/an ou tous les 2 ans',
                incubation: '25-30 jours',
                dimorphisme: 'Chez la plupart des espèces : difficile à distinguer visuellement. Le mâle a souvent les yeux plus foncés (noirs ou brun foncé) et la femelle a les yeux plus clairs (rouges ou brun clair). Test ADN recommandé pour une identification certaine. Certaines espèces ont un dimorphisme sexuel plus marqué (ex : Cacatoès noir brillant : mâle tout noir, femelle noire avec des taches rouges).'
            },
            needs: {
                alimentation: 'Mélange de graines grosses et variées (80-100g/jour : tournesol, arachide non salée, maïs, noix de cajou, amande, noisette), graines germées (20%), légumes frais (20% : carotte, brocoli, épinard, poivron, haricots verts), fruits (20% : pomme, poire, banane, kiwi, orange), noix et amandes (15% : toutes variétés), compléments minéraux (5% : os de seiche, grit), extrudés spécial cacatoès (10%). Éviter avocat, chocolat, caféine, alcool, oignon, aubergine crue, persil. Besoin en calcium et en vitamine A élevé.',
                espace: 'Très grande cage minimum 150x100x100 cm pour un individu, 200x120x120 cm pour un couple. Volière idéale : 300x150x150 cm ou plus. Espacement : 1 cacatoès/10m². Bars très solides (épaisseur minimale : 3-4mm, acier ou fer forgé). Plusieurs perchoirs naturels épais (diamètre : 3-4 cm) et variés. Prévoir des cachettes, des zones ombragées et des jouets.',
                exercice: 'Sorties quotidiennes hors de la cage (4-6h/jour minimum), espace pour voler librement et battre des ailes, jouets intellectuels complexes (puzzles avancés, jouets à mécanisme), jouets à détruire très robustes (gros morceaux de bois, troncs, branches, carton épais), perchoirs mobiles et balançoires, stimulation mentale quotidienne intense (3-4h/jour), bain quotidien dans un grand bac',
                socialisation: 'Extrêmement sociable avec son propriétaire. Très affectueux et attachant. A besoin d\'interaction sociale quotidienne intense. Peut être gardé seul si suffisamment stimulé. Sociable avec d\'autres cacatoès. Peut être territorial avec d\'autres espèces d\'oiseaux. Très câlin et demandeur d\'attention.',
                toilettage: 'Bain ou douche quotidienne, brossage régulier des plumes de la huppe, coupure des rémiges si nécessaire (pour éviter les vols non contrôlés)',
                environment: 'Température : 20-25°C (tolère 18-28°C), humidité : 50-60%. Éclairage : 12-14h de lumière par jour (UVB obligatoire). Éloigner des courants d\'air, de la cuisine, de la fumée, du bruit excessif. Nécessite une pièce dédiée ou une volière extérieure sécurisée. Espace très calme pour le sommeil.'
            },
            health: {
                commonDiseases: ['Déformation du bec (surtout chez les grands psittacidés)', 'Carence en vitamine A, D3, E et calcium', 'Infections respiratoires', 'Parasites intestinaux', 'Obésité', 'Problèmes hépatiques (lipidose hépatique)', 'Psittacose (maladie bactérienne contagieuse pour l\'homme)', 'Problèmes de plumage (picage, arrachage)', 'Candidose', 'Aspergillose', 'Tumeurs', 'Problèmes articulaires', 'Problèmes cardiaques'],
                vaccinations: ['Aucune vaccination obligatoire. Vaccination contre la psittacose recommandée'],
                vermifuge: '3-4 fois par an ou selon analyse de selles',
                specific: 'Sensible à la carence en calcium et en vitamine D3 sans exposition UVB (risque de paralysie, problèmes de plumage). Sensible aux courants d\'air, à la fumée et aux variations brutales de température. Risque de picage en cas de stress, d\'ennui ou de carence alimentaire. Peut développer des troubles du comportement (cri excessif, agressivité, automutilation) si privé de stimulation mentale ou d\'interaction sociale. Risque d\'obésité si l\'alimentation n\'est pas équilibrée. Prédisposition aux problèmes hépatiques. Peut vivre très longtemps (50-100 ans).'
            },
            behavior: {
                temperament: 'Très intelligent, sociable, affectueux, bruyant, espiègle, parfois têtu, très attachant, confiant, câlin, expressif, curieux',
                training: 'Très éducable et très intelligente. Peut apprendre à parler (vocabulaire de 100-300 mots), imiter des sons, des mélodies et des voix humaines avec une grande précision, apprendre des tours complexes (faire le mort, danser, serrer la main, ramasser des objets, résoudre des énigmes). Apprentissage par renforcement positif (récompenses alimentaires). Capacité de raisonnement avancée. Peut compter, reconnaître des couleurs et des formes. Excellent imitateur.',
                noise: 'Très élevé (cris puissants, sifflements, imitations, sons mélodieux, parole). Volume : 90-110 dB (l\'un des perroquets les plus bruyants). Période d\'activité vocale : matin, soir et tout au long de la journée. Peut crier très fort pour attirer l\'attention. Peut imiter des sons avec une grande précision (téléphone, sonnette, alarmes).',
                compatibility: {
                    children: '⭐⭐⭐ (bonne si apprivoisée, mais peut effrayer les jeunes enfants par son bruit et sa taille)',
                    otherBirds: '⭐⭐⭐⭐ (excellente avec d\'autres cacatoès, bonne avec d\'autres grands perroquets)',
                    cats: '⭐ (risque de prédation, éviter la cohabitation)',
                    dogs: '⭐⭐ (risque modéré, supervision requise)',
                    alone: '⭐⭐⭐ (supporte la solitude si suffisamment stimulé, mais préfère la compagnie)'
                },
                activity: 'Diurne, très élevée'
            },
            origin: 'Australie et îles voisines (Indonésie, Philippines, Papouasie-Nouvelle-Guinée, îles Salomon). Habitat : forêts tropicales, zones boisées, savanes, mangroves, près des cours d\'eau. Altitude : 0-1500m. Plusieurs espèces : Cacatoès sulfuré (Cacatua galerita), Cacatoès noir brillant (Cacatua pastinator), Cacatoès à huppe jaune (Cacatua galerita triton), Cacatoès des Tanimbar (Cacatua goffiniana), etc.',
            image: '../img/oiseau-046.png',
            bloc: ['BC01', 'BC02', 'BC06'],
            regulation: 'Certificat de capacité obligatoire pour la détention de certaines espèces de cacatoès en France (arrêté du 8 octobre 2018). Identification par puce ou baguage obligatoire. Déclaration obligatoire si plus de 10 individus (ICPE). Espèce protégée (CITES Annexe I ou II selon l\'espèce). autorisation préfectorale de détention requise pour certaines espèces. Vérifier la réglementation en vigueur selon l\'espèce.',
            funFact: 'Les cacatoès sont parmi les perroquets les plus intelligents et les plus bruyants. Leur huppe impressionnante, qu\'ils peuvent dresser ou abaisser selon leur humeur, est une caractéristique distinctive. Certains cacatoès peuvent vivre plus de 80-100 ans en captivité, ce qui en fait un engagement à très long terme. Le Cacatoès des Tanimbar (Cacatua goffiniana) est considéré comme l\'un des plus intelligents et peut résoudre des problèmes complexes. Les cacatoès sont capables de reconnaître leur propriétaire et de former des liens très forts avec lui. En liberté, ils vivent en couples ou en petits groupes familiaux. Ils se nourrissent de fruits, de noix, de graines, de bourgeons et d\'insectes. Ils nichent dans les cavités des grands arbres. Ils sont monogames et forment des couples pour la vie. Certains cacatoès sont capables d\'utiliser des outils pour obtenir de la nourriture.',
            advice: 'Budget initial : 1000-3000€ (cage ou volière très grande, équipements, cacatoès). Budget mensuel : 100-200€ (nourriture : 60-80€, accessoires : 30-40€, entretien : 10-20€). Budget annuel vétérinaire : 300-600€. Choisir un cacatoès jeune, apprivoisé et issu d\'un éleveur sérieux et agréé. Prévoir un espace très grand et très robuste pour l\'exercice et la stimulation mentale. Nourriture variée, équilibrée et de qualité. Stimulation intellectuelle quotidienne intense. Éviter les courants d\'air, la fumée et la cuisine. Interaction quotidienne avec le propriétaire (4-6h/jour). Éclairage UVB obligatoire. Vérifier régulièrement son état de santé. Apprivoisement patient, progressif et basé sur la confiance. Respecter la réglementation en vigueur. Prévoir un engagement à très long terme (50-100 ans).'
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
            bloc: ["BC01", "BC02", "BC06"]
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
            bloc: ["BC01", "BC02", "BC06"]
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
            icon: "🐰",
            image: '../img/NAC-001.png',
            origin: 'Europe (domestiqué il y a plus de 2000 ans, les races naines ont été développées au XIXe siècle)',
            description: 'Petit mammifère herbivore, doux, sociable et intelligent. Connu pour son allure mignonne et son tempérament affectueux. Excellente race pour les familles avec enfants. Très propre et facile à éduquer.',
            characteristics: {
                taille: '20-40 cm (selon la race)',
                poids: 'Mâle : 800g-1.5kg, Femelle : 800g-2kg',
                esperanceVie: '8-12 ans (record : 15 ans)',
                maturation: '4-6 mois',
                taillePortée: '4-12 lapereaux'
            },
            needs: {
                alimentation: 'Foin à volonté (80% de l\'alimentation). Granulés spécial lapin nain (30-50g/jour). Légumes frais quotidiennement (carottes, salade, chou, céleri - éviter la laitue iceberg). Fruits occasionnels (pomme, poire). Eau fraîche à volonté. Éviter : avocat, chocolat, oignon, ail, pomme de terre crue',
                espace: 'Grand enclos (minimum 120x60 cm pour 1 lapin, 180x90 cm pour 2). Plusieurs niveaux avec plateformes et cachettes. Litière végétale (chanvre, lin). Sorties quotidiennes dans un espace sécurisé',
                exercice: 'Sorties quotidiennes (2-4 heures/jour). Jeux avec des jouets à ronger (bois non traité, carton). Tunnel, cachettes, parc à lapin',
                socialisation: 'Excellente avec les enfants et autres animaux. Très sociable. Doit être gardé au moins par deux pour éviter la solitude',
                toilettage: 'Brossage 2-3 fois/semaine (plus pendant la mue). Nettoyage des oreilles et des yeux. Coupe des griffes tous les 2-3 mois',
                environment: 'Température : 15-25°C. Éloigner des courants d\'air. Cachettes indispensables'
            },
            health: {
                commonDiseases: ['Problèmes dentaires (poussée excessive des dents)', 'Troubles digestifs (stase gastrique, ballonnements)', 'Myxomatose et VHD (maladies virales mortelles)', 'Infections respiratoires', 'Problèmes urinaires (calculs vésicaux)', 'Parasites (puces, tiques, vers)', 'Coccidiose'],
                vaccinations: ['Myxomatose - recommandée (2 injections/an)', 'VHD (Virus de la maladie hémorragique virale) - recommandée (1 injection/an)'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée pour éviter les portées non désirées et réduire les risques de cancer',
                specific: 'Dents poussent continuellement (2-3 mm/semaine). Une alimentation riche en fibres est indispensable pour l\'usure des dents. Sensible aux variations brusques de température. Doit avoir accès à du foin à volonté pour éviter les problèmes digestifs.'
            },
            behavior: {
                temperament: 'Doux, sociable, intelligent, affectueux, joueur, curieux, propre, timide au début',
                training: 'Facile à éduquer. Peut apprendre à répondre à son nom, à faire ses besoins dans un bac à litière, à faire des petits tours. Très intelligent',
                vocalisation: 'Faible (ronronnements, grognements, petits cris). Communication discrète',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherRabbits: '⭐⭐⭐⭐⭐ (idéal en couple)',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐⭐ (préfère la compagnie)'
                },
                activity: 'Modérée à élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Aucune réglementation spécifique en France pour les lapins nains domestiques. Identification non obligatoire mais recommandée. Déclaration en mairie non obligatoire.',
            funFact: 'Les lapins nains peuvent apprendre à répondre à leur nom et à faire des petits tours. Ils ont une excellente mémoire et peuvent se souvenir de leur environnement. Ils communiquent entre eux par des grognements, des couinements et des mouvements de queue. Ils dorment les yeux ouverts. Ils ont un odorat très développé. Ils peuvent vivre en appartement ou à l\'extérieur (dans un clapier sécurisé).',
            advice: 'Budget mensuel estimé : 50-100€ (nourriture : 20-40€, litière : 15-20€, entretien : 15-40€). Budget annuel vétérinaire : 200-500€. Vaccination contre la myxomatose et la VHD recommandée (coût : 50-100€/an). Stérilisation recommandée (coût : 80-150€). Prévoir un grand enclos et des sorties quotidiennes. Éviter les courants d\'air.'
        },
        {
            id: 'NAC-002',
            name: 'Hamster Doré',
            scientific: 'Mesocricetus auratus',
            category: 'NAC',
            icon: "🐹",
            image: '../img/NAC-002.png',
            origin: 'Syrie (découvert en 1930, domestiqué en Europe dans les années 1940)',
            description: 'Petit rongeur nocturne, facile à entretenir et très populaire. Connu pour son comportement amusant et son allure mignonne. Excellente race pour les débutants en NAC. Très actif la nuit.',
            characteristics: {
                taille: '12-17 cm (corps), 5-7 cm (queue)',
                poids: 'Mâle : 85-120 g, Femelle : 95-150 g',
                esperanceVie: '2-3 ans (record : 4 ans)',
                maturation: '6-8 semaines',
                taillePortée: '4-12 petits'
            },
            needs: {
                alimentation: 'Mélange de graines spécial hamster (15-20g/jour). Légumes frais quotidiennement (carotte, concombre, courgette, épinards). Fruits occasionnels (pomme, poire, banane - éviter les agrumes). Protéines animales occasionnelles (œuf duri, insectes séchés). Eau fraîche à volonté. Éviter : avocat, chocolat, oignon, ail, pomme de terre crue',
                espace: 'Cage spacieuse (minimum 80x50x50 cm pour 1 hamster). Plusieurs niveaux avec plateformes et cachettes. Litière végétale (chanvre, lin, copeaux de bois non traité). Roue de course obligatoire (diamètre minimum 25 cm)',
                exercice: 'Roue de course (indispensable). Jouets à ronger (bois non traité, carton). Tunnel, cachettes, escalade. Sorties quotidiennes dans un parc sécurisé',
                socialisation: 'Peut être solitaire. Les hamsters dorés peuvent être agressifs entre eux. Doit être gardé seul',
                toilettage: 'Bain de sable 2-3 fois/semaine. Nettoyage des oreilles et des yeux si nécessaire. Coupe des griffes occasionnelle',
                environment: 'Température : 20-24°C. Éloigner des courants d\'air et des sources de chaleur. Cachettes indispensables pour le sommeil diurne'
            },
            health: {
                commonDiseases: ['Tumeurs (fréquentes chez les hamsters âgés)', 'Problèmes dentaires (poussée excessive)', 'Infections respiratoires', 'Diarrhée (souvent due à une alimentation inadaptée)', 'Abcès (dûs à des blessures)', 'Problèmes de peau (dermatite, acariens)', 'Obésité'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: 'Non nécessaire en général',
                stérilisation: 'Non recommandée (risque élevé sous anesthésie)',
                specific: 'Très sensible aux variations de température. Peut hiberner si la température descend en dessous de 15°C. Dents poussent continuellement. Sensible au stress. Espérance de vie courte.'
            },
            behavior: {
                temperament: 'Nocturne, actif, solitaire, parfois agressif avec ses congénères, joueur, curieux, peu sociable avec l\'homme',
                training: 'Peu adapté à l\'apprivoisement. Peut mordre si stressé. Difficile à éduquer',
                vocalisation: 'Faible (petits couinements, grincements)',
                compatibility: {
                    children: '⭐⭐⭐ (bon avec les enfants calmes)',
                    otherHamsters: '⭐ (doit être gardé seul)',
                    cats: '⭐⭐',
                    dogs: '⭐⭐',
                    alone: '⭐⭐⭐⭐⭐ (préfère vivre seul)'
                },
                activity: 'Nocturne (très actif la nuit)'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Aucune réglementation spécifique en France pour les hamsters dorés domestiques. Identification non obligatoire.',
            funFact: 'Le hamster doré a des abajoues extensibles qui lui permettent de transporter de la nourriture. Il peut stocker jusqu\'à 50% de son poids corporel dans ses abajoues. Il creuse des terriers dans la nature qui peuvent atteindre plusieurs mètres de profondeur. Il est capable de parcourir plusieurs kilomètres par nuit à la recherche de nourriture. Il hiberne en hiver dans la nature. Il a été découvert en 1930 par des archéologues en Syrie.',
            advice: 'Budget mensuel estimé : 20-50€ (nourriture : 10-20€, litière : 5-10€, entretien : 5-20€). Budget annuel vétérinaire : 100-300€. Ne pas réveiller pendant la journée (risque de morsure). Prévoir une roue de course et des cachettes. Nettoyer la cage régulièrement. Éviter les courants d\'air.'
        },
        {
            id: 'NAC-003',
            name: 'Cochon d\'Inde',
            scientific: 'Cavia porcellus',
            category: 'NAC',
            icon: "🐹",
            image: '../img/NAC-003.png',
            origin: 'Amérique du Sud (région des Andes : Pérou, Bolivie, Équateur, Colombie)',
            description: 'Petit mammifère sociable, vocal et très affectueux. Connu pour son allure mignonne, ses couinements caractéristiques et son tempérament docile. Excellente race pour les familles avec enfants. Très facile à apprivoiser.',
            characteristics: {
                taille: '20-30 cm (selon la race)',
                poids: 'Mâle : 700g-1.2kg, Femelle : 700g-1.1kg',
                esperanceVie: '5-8 ans (record : 10 ans)',
                maturation: '3-4 mois',
                taillePortée: '1-6 petits'
            },
            needs: {
                alimentation: 'Foin à volonté (80% de l\'alimentation, riche en fibres). Granulés spécial cochon d\'Inde (30-50g/jour, riches en vitamine C). Légumes riches en vitamine C quotidiennement (poivron, brocoli, chou, persil - éviter la laitue iceberg). Fruits occasionnels (fraise, kiwi, orange). Eau fraîche à volonté. Éviter : avocat, chocolat, oignon, ail, pomme de terre crue',
                espace: 'Grand enclos (minimum 120x60 cm pour 2 cochons d\'Inde, 180x90 cm pour 4). Plusieurs niveaux avec plateformes et cachettes. Litière végétale (chanvre, lin). Sorties quotidiennes dans un espace sécurisé (parc à cochon d\'Inde)',
                exercice: 'Sorties quotidiennes (2-4 heures/jour). Jeux avec des jouets à ronger (bois non traité, carton). Tunnel, cachettes, parcour',
                socialisation: 'Excellente avec les enfants et autres animaux. Très sociable. Doit être gardé au minimum par deux pour éviter la solitude',
                toilettage: 'Brossage 1-2 fois/semaine (plus pour les races à poils longs). Nettoyage des oreilles et des yeux. Coupe des griffes tous les 2-3 mois',
                environment: 'Température : 18-24°C. Éloigner des courants d\'air. Cachettes indispensables'
            },
            health: {
                commonDiseases: ['Scorbut (carence en vitamine C)', 'Problèmes dentaires (poussée excessive des dents)', 'Troubles digestifs (stase gastrique, ballonnements)', 'Infections respiratoires', 'Problèmes de peau (teigne, acariens)', 'Kystes ovariens (chez les femelles non stérilisées)', 'Parasites (puces, tiques, vers)'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée pour éviter les portées non désirées et réduire les risques de cancer',
                specific: 'Dents poussent continuellement (2-3 mm/semaine). Une alimentation riche en fibres et en vitamine C est indispensable. Sensible aux variations brusques de température. Doit avoir accès à du foin à volonté pour éviter les problèmes digestifs. Ne produit pas sa propre vitamine C.'
            },
            behavior: {
                temperament: 'Sociable, vocal, affectueux, docile, joueur, curieux, propre, timide au début',
                training: 'Facile à apprivoiser. Peut apprendre à répondre à son nom, à faire ses besoins dans un bac à litière. Très intelligent',
                vocalisation: 'Élevée (couinements variés : excitement, peur, faim, contentement). Communication très expressive',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherGuineaPigs: '⭐⭐⭐⭐⭐ (idéal en groupe)',
                    cats: '⭐⭐ (risque de prédation)',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐ (ne doit pas être gardé seul)'
                },
                activity: 'Modérée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Aucune réglementation spécifique en France pour les cochons d\'Inde domestiques. Identification non obligatoire mais recommandée. Déclaration en mairie non obligatoire.',
            funFact: 'Les cochons d\'Inde communiquent par une variété de sons : couinements aigus (excitement), grognements (contentement), sifflements (peur), cris stridents (douleur). Ils peuvent reconnaître leur maître et répondre à leur nom. Ils sont capables de faire des petits bonds de joie. Ils dorment les yeux ouverts. Ils ont une excellente mémoire. Ils peuvent vivre en appartement ou à l\'extérieur (dans un clapier sécurisé).',
            advice: 'Budget mensuel estimé : 50-100€ (nourriture : 20-40€, litière : 15-20€, entretien : 15-40€). Budget annuel vétérinaire : 200-500€. Doit être gardé en groupe (minimum 2). Stérilisation recommandée (coût : 80-150€). Prévoir un grand enclos et des sorties quotidiennes. Éviter les courants d\'air. Compléter l\'alimentation avec de la vitamine C.'
        },
        {
            id: 'NAC-004',
            name: 'Chinchilla',
            scientific: 'Chinchilla lanigera',
            category: 'NAC',
            icon: "🐭",
            image: '../img/NAC-004.png',
            origin: 'Amérique du Sud (Chili, Pérou, Bolivie, Argentine - Andes)',
            description: 'Petit rongeur au pelage dense et soyeux, considéré comme ayant l\'un des plus beaux pelages au monde. Connu pour son allure élégante, sa fourrure ultra-douce et son tempérament vif. Excellente race pour les propriétaires expérimentés en NAC.',
            characteristics: {
                taille: 'Mâle : 22-30 cm, Femelle : 25-38 cm',
                poids: 'Mâle : 400-500 g, Femelle : 400-600 g',
                esperanceVie: '10-20 ans (record : 25 ans en captivité)',
                maturation: '8-12 mois',
                taillePortée: '1-6 petits'
            },
            needs: {
                alimentation: 'Foin de graminées à volonté (80% de l\'alimentation). Granulés spécial chinchilla (30-50g/jour, sans sucres). Herbes séchées. Légumes frais occasionnels (carotte, concombre). Éviter : fruits, noix, graines, aliments humides',
                espace: 'Grande cage à étages (minimum 100x50x100 cm pour 1 chinchilla, 150x80x150 cm pour 2). Plusieurs plateformes et cachettes. Litière végétale (chanvre, lin). Éviter le plastique (risque de rongement)',
                exercice: 'Jouets à ronger (bois non traité, pumice). Cachettes, tunnels, rochers à escalader. Roue de course solide (diamètre minimum 35 cm). Sorties quotidiennes dans un espace sécurisé',
                socialisation: 'Peut être solitaire ou en couple. Les mâles peuvent être agressifs entre eux. Doit être socialisé dès le plus jeune âge',
                toilettage: 'Bain de poussière 2-3 fois/semaine (poudre spéciale pour chinchilla). Brossage doux occasionnel. Nettoyage des oreilles et des yeux si nécessaire. Coupe des griffes tous les 2-3 mois',
                environment: 'Température : 18-22°C MAXIMUM (sensible à la chaleur > 25°C). Humidité : 40-60%. Éloigner des courants d\'air, de la lumière directe du soleil et des sources de chaleur'
            },
            health: {
                commonDiseases: ['Coup de chaleur (très fréquent)', 'Problèmes dentaires (poussée excessive, malocclusion)', 'Troubles digestifs (ballonnements, stase gastrique)', 'Infections respiratoires', 'Problèmes de pelage (perte de poils, dermatite)', 'Infections parasitaires (vers, acariens)', 'Problèmes hépatiques (lipidose)'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: 'Tous les 6-12 mois ou selon les recommandations du vétérinaire',
                stérilisation: 'Recommandée pour éviter les portées non désirées (surtout pour les femelles)',
                specific: 'Possède l\'un des pelages les plus denses au monde (jusqu\'à 60 poils par follicule pileux). Dents poussent continuellement. Très sensible à la chaleur (température > 25°C peut être mortelle). Peut développer des problèmes de foie en cas d\'alimentation trop riche.'
            },
            behavior: {
                temperament: 'Vif, actif, nocturne, curieux, joueur, parfois timide, peu sociable au début',
                training: 'Peu adapté à l\'apprivoisement. Peut mordre si stressé. Nécessite beaucoup de patience',
                vocalisation: 'Faible (petits cris, grognements, couinements)',
                compatibility: {
                    children: '⭐⭐ (peu adapté aux jeunes enfants)',
                    otherChinchillas: '⭐⭐⭐ (possible en couple si bien socialisés)',
                    cats: '⭐⭐',
                    dogs: '⭐⭐',
                    alone: '⭐⭐⭐⭐ (peut vivre seul)'
                },
                activity: 'Nocturne (très actif la nuit)'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Aucune réglementation spécifique en France pour les chinchillas domestiques. Identification non obligatoire mais recommandée.',
            funFact: 'Possède l\'un des pelages les plus denses au monde, avec jusqu\'à 60 poils par follicule pileux. Dans la nature, les chinchillas vivent dans les montagnes des Andes à des altitudes de 3000-5000 mètres. Ils peuvent sauter jusqu\'à 1,5 mètre de haut. Ils sont capables de se tenir debout sur leurs pattes arrière pour observer leur environnement. Leur queue est préhensile et leur permet de se balancer. Ils communiquent par des cris aigus et des grognements.',
            advice: 'Budget mensuel estimé : 60-120€ (nourriture : 30-50€, litière : 15-20€, entretien : 15-50€). Budget annuel vétérinaire : 300-600€. Température idéale : 18-22°C MAXIMUM. Prévoir une cage à étages et des jouets à ronger. Nettoyer la cage régulièrement. Éviter les courants d\'air et la chaleur.'
        },
        {
            id: 'NAC-005',
            name: 'Furet',
            scientific: 'Mustela putorius furo',
            category: 'NAC',
            icon: "🦨",
            image: '../img/NAC-005.png',
            origin: 'Europe (domestiqué à partir du putois d\'Afrique du Nord il y a plus de 2500 ans)',
            description: 'Petit carnivore joueur, affectueux et très intelligent. Connu pour son allure élancée, sa curiosité insatiable et son tempérament espiègle. Excellente race pour les familles actives. Très sociable et attachant.',
            characteristics: {
                taille: 'Mâle : 38-50 cm, Femelle : 30-38 cm',
                poids: 'Mâle : 1-2 kg, Femelle : 0.5-1 kg',
                esperanceVie: '6-10 ans (record : 14 ans)',
                maturation: '8-12 mois',
                taillePortée: '4-12 petits'
            },
            needs: {
                alimentation: 'Viande crue ou proies entières (type BARF : 70% muscle, 10% os, 10% abats, 10% légumes). Granulés de qualité occasionnels. Insectes, œufs, poissons. Eau fraîche à volonté. Éviter : lait, sucreries, aliments pour chats/chiens industriels',
                espace: 'Grande cage multi-étages (minimum 120x60x100 cm pour 1 furet, 150x80x120 cm pour 2). Plusieurs hamacs, cachettes, tunnels. Litière dans un bac séparé',
                exercice: 'Sorties quotidiennes (4-6 heures/jour minimum). Jeux de cache-cache, parcours d\'agility, jouets interactifs.Doit pouvoir explorer librement dans un espace sécurisé',
                socialisation: 'Excellente avec les enfants et autres animaux. Très sociable. Doit être gardé au minimum par deux pour éviter la solitude',
                toilettage: 'Brossage 1-2 fois/semaine. Nettoyage des oreilles régulièrement. Coupe des griffes tous les 2-3 mois. Bain occasionnel',
                environment: 'Température : 15-25°C. Éloigner des courants d\'air. Sécuriser tous les câbles et petits objets (risque de mastication)'
            },
            health: {
                commonDiseases: ['Insulinome (tumeur du pancréas)', 'Lymphome (cancer du système lymphatique)', 'Maladie des glandes surrénales (hyperadrénocorticisme)', 'Cardiomyopathie', 'Grippe du furet (distemper)', 'Rage', 'Problèmes digestifs (ulcères, MEGA)', 'Dermatite (allergies cutanées)'],
                vaccinations: ['Rage - obligatoire (annuelle)', 'Grippe du furet (Distemper) - obligatoire (annuelle)'],
                vermifuge: 'Tous les 3-6 mois',
                stérilisation: 'Recommandée (réduit les risques de maladies hormonales et de cancer)',
                specific: 'Dort 14 à 18 heures par jour. Très sensible à la chaleur (température > 28°C peut être mortelle). Prédisposition génétique à certaines maladies hormonales et cancéreuses. Doit être vacciné contre la rage et la grippe du furet.'
            },
            behavior: {
                temperament: 'Joueur, affectueux, intelligent, curieux, espiègle, sociable, très attachant, peu destructeur',
                training: 'Très facile à éduquer. Peut apprendre à faire ses besoins dans une litière, à répondre à son nom, à faire des tours. Très intelligent',
                vocalisation: 'Faible (petits grognements, gazouillis, cris de joie). Communication expressive',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐ (excellent avec les enfants)',
                    otherFerrets: '⭐⭐⭐⭐⭐ (idéal en groupe)',
                    cats: '⭐⭐⭐⭐',
                    dogs: '⭐⭐⭐ (selon le chien)',
                    alone: '⭐ (ne doit pas être gardé seul)'
                },
                activity: 'Très élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Identification par puce ou tatouage obligatoire. Vaccinations (rage et grippe du furet) obligatoires. Déclaration en mairie non obligatoire. Passeport européen pour les voyages.',
            funFact: 'Dort 14 à 18 heures par jour. Dans la nature, les furets sont des prédateurs de petits mammifères, d\'oiseaux et de reptiles. Ils ont été domestiqués pour la chasse au lapin (fureter). Ils sont capables de danser pour exprimer leur joie. Ils communiquent par une danse spéciale appelée "dance of joy". Ils peuvent apprendre à ouvrir des portes et des tiroirs. Certains furets ont été dressés pour détecter des drogues ou des explosifs.',
            advice: 'Budget mensuel estimé : 100-200€ (nourriture : 60-100€, litière : 20-30€, entretien : 20-70€). Budget annuel vétérinaire : 500-1000€. Nécessite beaucoup d\'attention. Stérilisation recommandée (coût : 100-200€). Vaccinations obligatoires (coût : 50-100€/an). Prévoir une grande cage multi-étages et des sorties quotidiennes.'
        },
        {
            id: 'NAC-006',
            name: 'Souris',
            scientific: 'Mus musculus domesticus',
            category: 'NAC',
            icon: "🐭",
            image: '../img/NAC-006.png',
            origin: 'Monde entier (domestiquée il y a des milliers d\'années, les souris de compagnie sont des descendants de la souris sauvage)',
            description: 'Petit rongeur intelligent, sociable et idéal pour débuter. Connu pour son allure mignonne, sa curiosité et son tempérament joueur. Excellente race pour les familles avec enfants. Très facile à élever.',
            characteristics: {
                taille: '5-10 cm (corps), 7-10 cm (queue)',
                poids: 'Mâle : 25-40 g, Femelle : 20-30 g',
                esperanceVie: '2-3 ans (record : 5 ans)',
                maturation: '6-8 semaines',
                taillePortée: '5-14 petits'
            },
            needs: {
                alimentation: 'Mélange de graines spécial souris (15-20g/jour). Granulés de qualité. Légumes frais quotidiennement (carotte, concombre, courgette, épinards). Protéines animales occasionnelles (œuf duri, insectes séchés). Eau fraîche à volonté. Éviter : avocat, chocolat, oignon, ail, pomme de terre crue',
                espace: 'Cage spacieuse avec cachettes (minimum 60x40x40 cm pour 2-3 souris). Plusieurs niveaux avec plateformes et tubes. Litière végétale (chanvre, lin, copeaux de bois non traité). Roue de course obligatoire (diamètre minimum 20 cm)',
                exercice: 'Roue et jouets. Tunnel, cachettes, escalade. Sorties quotidiennes dans un parc sécurisé',
                socialisation: 'Excellente avec les enfants. Très sociable. Doit être gardée en groupe de même sexe (minimum 2-3 souris)',
                toilettage: 'Bain de poussière 2-3 fois/semaine (poudre spéciale pour souris). Nettoyage des oreilles et des yeux si nécessaire. Coupe des griffes occasionnelle',
                environment: 'Température : 20-24°C. Éloigner des courants d\'air et des sources de chaleur'
            },
            health: {
                commonDiseases: ['Infections respiratoires (mycoplasmose)', 'Tumeurs (fréquentes chez les souris âgées)', 'Problèmes dentaires (poussée excessive)', 'Diarrhée (souvent due à une alimentation inadaptée)', 'Problèmes de peau (dermatite, acariens)', 'Infections parasitaires (vers, poux)'],
                vaccinations: ['Aucune vaccination obligatoire'],
                vermifuge: 'Non nécessaire en général',
                stérilisation: 'Recommandée pour éviter les portées non désirées (surtout pour les femelles)',
                specific: 'Très intelligente, peut apprendre des tours. Très sensible aux courants d\'air et aux variations de température. Dents poussent continuellement. Espérance de vie courte.'
            },
            behavior: {
                temperament: 'Intelligente, sociable, active, curieuse, joueur, peu destructeur, peu vocal',
                training: 'Facile à apprivoiser. Peut apprendre des tours simples, à répondre à son nom. Très intelligent',
                vocalisation: 'Faible (petits couinements, gazouillis)',
                compatibility: {
                    children: '⭐⭐⭐⭐⭐',
                    otherMice: '⭐⭐⭐⭐⭐ (excellente en groupe)',
                    cats: '⭐⭐',
                    dogs: '⭐⭐',
                    alone: '⭐ (ne doit pas être gardée seule)'
                },
                activity: 'Élevée'
            },
            bloc: ["BC01", "BC02", "BC05", "BC06", "BC07"],
            regulation: 'Aucune réglementation spécifique en France pour les souris domestiques. Identification non obligatoire.',
            funFact: 'Très intelligente, peut apprendre des tours. Les souris peuvent se souvenir de chemins complexes dans des labyrinthes. Elles communiquent par des ultrasons inaudibles pour l\'homme. Elles ont un odorat très développé. Elles peuvent sauté jusqu\'à 20 cm de haut. Elles construisent des nids complexes avec des matériaux variés. Elles sont capables de reconnaître leur maître.',
            advice: 'Budget mensuel estimé : 20-50€ (nourriture : 10-20€, litière : 5-10€, entretien : 5-20€). Budget annuel vétérinaire : 100-300€. À garder en groupe de même sexe (minimum 2-3 souris). Prévoir une cage spacieuse avec une roue. Nettoyer la cage régulièrement. Éviter les courants d\'air.'
        },
        {
            id: 'NAC-007',
            name: 'Rat',
            scientific: 'Rattus norvegicus domesticus',
            category: 'NAC',
            icon: '🐀',
            description: 'Rongeur très intelligent et affectueux, excellent compagnon. Sociable, joueur et capable de créer des liens forts avec son propriétaire.',
            characteristics: {
                taille: '20-28 cm (corps + queue)',
                poids: '250-500 g',
                esperanceVie: '2-3 ans',
                taillePortée: '6-12 petits'
            },
            needs: {
                alimentation: 'Granulés spécifiques rats (10-20g/jour), légumes frais, fruits occasionnels, protéines (viande cuite, œuf)',
                exercise: 'Sorties quotidiennes hors cage (1-2h/jour), cage multi-niveaux avec cachettes et tunnels',
                espace: 'Cage minimale 80x50x50 cm pour 2 rats, barreaud espacés de 1 cm maximum',
                socialisation: 'Doit vivre en groupe (minimum 2 rats de même sexe), très sociable avec les humains',
                toilettage: 'Nettoyage complet de la cage 1 fois/semaine, litière à changer 2-3 fois/semaine'
            },
            health: {
                commonDiseases: ['Tumeurs (surtout mamelonnaires)', 'Problèmes respiratoires (mycoplasmose)', 'Infections cutanées', 'Malocclusion dentaire'],
                vaccinations: 'Aucun vaccin obligatoire',
                vermifuge: 'Non nécessaire pour les rats domestiques',
                specific: 'Sensible aux courants d\'air et aux températures extrêmes. Surveillance régulière des dents et griffes.'
            },
            behavior: {
                temperament: 'Intelligent, affectueux, joueur, sociable',
                training: 'Facile à apprivoiser, peut apprendre des tours simples',
                activity: 'Très active (nocturne)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (supervisé pour les jeunes enfants)',
                    otherNAC: '⭐⭐⭐⭐⭐ (avec d\'autres rats)',
                    alone: '⭐ (ne doit jamais être seul)'
                }
            },
            origin: 'Europe (domestiqué à partir du rat brun sauvage au XIXe siècle)',
            image: '../img/NAC-007.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC07'],
            regulation: 'Aucune réglementation spécifique en France. Identification non obligatoire.',
            funFact: 'Les rats domestiques sont parmi les rongeurs les plus intelligents. Ils peuvent apprendre leur nom, répondre à des commandes simples et résoudre des énigmes. Ils ont une mémoire exceptionnelle et peuvent se souvenir de chemins complexes. Les rats communiquent entre eux par des ultrasons et ont un répertoire vocal très varié. Ils sont propres et passent beaucoup de temps à se toiletter.',
            advice: 'Budget mensuel estimé : 30-60€ (nourriture : 10-20€, litière : 5-10€, entretien : 5-20€, jouets : 10-15€). Budget annuel vétérinaire : 100-300€. À adopter par paire minimum (même sexe). Éviter les cages en plastique (rongeable). Prévoir un substrat de copeaux de bois non toxiques ou papier recyclé. Stimulation mentale quotidienne indispensable (jouets, cachettes, parcours).'
        },
        {
            id: 'NAC-008',
            name: 'Gerbille',
            scientific: 'Meriones unguiculatus',
            category: 'NAC',
            icon: '🐹',
            description: 'Petit rongeur actif, sociable et très peu odorant. Idéal pour les débutants en NAC grâce à son tempérament docile et son entretien facile.',
            characteristics: {
                taille: '10-15 cm (corps + queue : 20-25 cm)',
                poids: '50-100 g',
                esperanceVie: '3-4 ans',
                taillePortée: '4-8 petits'
            },
            needs: {
                alimentation: 'Mélange de graines pour gerbilles (10-15g/jour), légumes frais (carotte, courgette), foin pour l\'usure des dents, protéines occasionnelles (insectes séchés)',
                exercise: 'Roue de course solide (diamètre minimum 25 cm), tunnels, cachettes, bac à sable pour creuser',
                espace: 'Bac en verre ou plastique (minimum 60x30x30 cm pour 2 gerbilles), substrat épais (30 cm) de copeaux de bois non toxiques ou papier',
                socialisation: 'Doit vivre en paire ou petit groupe (même sexe), sociable avec les humains une fois apprivoisée',
                toilettage: 'Nettoyage partiel quotidien (zones souillées), nettoyage complet hebdomadaire'
            },
            health: {
                commonDiseases: ['Tumeurs', 'Problèmes dentaires (malocclusion)', 'Infections respiratoires', 'Diabète', 'Problèmes de queue (dégénérescence)'],
                vaccinations: 'Aucun vaccin obligatoire',
                vermifuge: 'Non nécessaire pour les gerbilles domestiques',
                specific: 'Sensible à l\'humidité excessive. Queue fragile à manipuler avec précaution. Surveiller la longueur des dents.'
            },
            behavior: {
                temperament: 'Actif, sociable, joueur, peu agressif',
                training: 'Peut être apprivoisée avec de la patience, intelligente mais moins que le rat',
                activity: 'Très active (nocturne et crépusculaire)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (bon compagnon pour les enfants)',
                    otherNAC: '⭐⭐⭐⭐⭐ (avec d\'autres gerbilles)',
                    alone: '⭐⭐ (peut vivre seule mais préfère la compagnie)'
                }
            },
            origin: 'Afrique du Nord et Asie (Mongolie, Chine, Syrie)',
            image: '../img/NAC-008.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification non obligatoire.',
            funFact: 'Les gerbilles sont d\'excellentes creuseuses et peuvent construire des réseaux de tunnels complexes dans leur substrat. Elles communiquent en tapant des pattes arrière sur le sol (comportement appelé "drumming"). Elles ont une queue très longue et touffue qu\'elles utilisent pour équilibrer leur corps. Contrairement aux hamsters, elles ne sont pas solitaires et doivent vivre en groupe. Elles sont aussi très propres et font leurs besoins toujours au même endroit.',
            advice: 'Budget mensuel estimé : 20-40€ (nourriture : 5-10€, litière : 5-10€, substrat : 5-10€, jouets : 5-10€). Budget annuel vétérinaire : 50-150€. À adopter par paire minimum. Éviter les cages à barreaux (risque d\'évasion). Prévoir un substrat très épais pour le creusement. Températures idéales : 20-25°C. Éviter les courants d\'air.'
        },
        {
            id: 'NAC-009',
            name: 'Octodon (Dègue du Chili)',
            scientific: 'Octodon degus',
            category: 'NAC',
            icon: '🐿️',
            description: 'Petit rongeur social et très intelligent, proche parent du chinchilla. Actif, joueur et d\'une agilité remarquable. Excellente capacité à sauter.',
            characteristics: {
                taille: '25-30 cm (dont 10-15 cm pour la queue)',
                poids: '175-300 g',
                esperanceVie: '5-8 ans',
                taillePortée: '4-6 petits'
            },
            needs: {
                alimentation: 'Foin à volonté (80% de l\'alimentation), granulés spécifiques octodon (20g/jour), légumes frais (10% de la ration), fruits occasionnels (1-2 fois/semaine), graines en très petite quantité',
                exercise: 'Cage multi-étages avec plateformes, roue solide (diamètre minimum 30 cm), jouets à ronger, branches à escalader, sorties quotidiennes dans un espace sécurisé',
                espace: 'Cage minimale 100x50x80 cm pour 2 octodons, barreaud espacés de 1 cm maximum',
                socialisation: 'Doit vivre en groupe (minimum 2 octodons de même sexe), très sociable avec les humains une fois apprivoisé',
                toilettage: 'Nettoyage complet de la cage 1 fois/semaine, litière à changer 2 fois/semaine, bains de poussière 1 fois/semaine (mélange de terre à bain pour chinchilla)'
            },
            health: {
                commonDiseases: ['Diabète (très fréquent)', 'Problèmes dentaires (malocclusion)', 'Infections respiratoires', 'Problèmes rénaux', 'Tumeurs'],
                vaccinations: 'Aucun vaccin obligatoire',
                vermifuge: 'Non nécessaire pour les octodons domestiques',
                specific: 'Sensible à l\'humidité et aux températures extrêmes. Doit avoir accès à un bain de poussière pour l\'entretien de son pelage. Surveillance régulière des dents et des yeux.'
            },
            behavior: {
                temperament: 'Intelligent, actif, joueur, sociable, un peu timide au début',
                training: 'Facile à apprivoiser, peut apprendre des tours simples, excellente mémoire',
                activity: 'Très active (diurne et crépusculaire)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (supervisé pour les jeunes enfants)',
                    otherNAC: '⭐⭐⭐⭐⭐ (avec d\'autres octodons)',
                    alone: '⭐ (ne doit jamais être seul)'
                }
            },
            origin: 'Chili (Amérique du Sud), dans les zones semi-arides et rocheuses',
            image: '../img/NAC-009.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC07'],
            regulation: 'Aucune réglementation spécifique en France. Identification non obligatoire. Non soumis à CDC.',
            funFact: 'Le nom "Octodon" signifie "dents en forme de 8" en grec, en référence à la forme caractéristique de ses molaires. Les octodons sont capables de sauter jusqu\'à 1 mètre de haut ! Ils communiquent entre eux par une grande variété de sons (couinements, grognements, sifflements). Ils ont une queue préhensile qu\'ils utilisent pour équilibrer leur corps lors de leurs sauts. Ils sont très propres et font leurs besoins toujours au même endroit.',
            advice: 'Budget mensuel estimé : 40-80€ (nourriture : 15-25€, foin : 10-15€, litière : 5-10€, entretien : 10-20€, jouets : 10-15€). Budget annuel vétérinaire : 100-300€. À adopter par paire minimum (même sexe). Éviter les cages avec un fond en plastique (rongeable). Prévoir une température stable entre 18-24°C. Éviter les courants d\'air. Fournir du foin en quantité illimitée pour l\'usure des dents.'
        },
        {
            id: 'NAC-010',
            name: 'Campbell (Dègue de Campbell)',
            scientific: 'Phodopus campbelli',
            category: 'NAC',
            icon: '🐹',
            description: 'Petit rongeur sociable et actif, très populaire comme animal de compagnie. Plus petit que le hamster syrien mais beaucoup plus sociable, il adore interagir avec son propriétaire.',
            characteristics: {
                taille: '8-10 cm (corps), 10-15 cm (avec queue)',
                poids: '20-40 g',
                esperanceVie: '2-3 ans',
                taillePortée: '4-12 petits'
            },
            needs: {
                alimentation: 'Mélange de graines pour hamsters nains (10-15g/jour), légumes frais (petites quantités), protéines animales (insectes séchés, viande cuite occasionnelle), foin pour l\'usure des dents',
                exercise: 'Roue de course solide (diamètre minimum 20 cm), tunnels, cachettes, branches à grimper, sorties quotidiennes dans une boule ou espace sécurisé',
                espace: 'Cage minimale 60x30x30 cm pour 2-3 campbells, substrat épais (10-15 cm) de copeaux de bois non toxiques ou papier',
                socialisation: 'Doit vivre en groupe de même sexe (2-4 individus), sociable avec les humains, peut être apprivoisé',
                toilettage: 'Nettoyage partiel 2-3 fois/semaine, nettoyage complet hebdomadaire'
            },
            health: {
                commonDiseases: ['Tumeurs (surtout chez les femelles)', 'Problèmes dentaires', 'Infections respiratoires', 'Diarrhée (souvent due à une alimentation inadaptée)', 'Problèmes cutanés'],
                vaccinations: 'Aucun vaccin obligatoire',
                vermifuge: 'Non nécessaire pour les campbells domestiques',
                specific: 'Sensible aux variations brutales de température. Risque de diabète si alimentation trop riche en sucres. Surveillance régulière des dents.'
            },
            behavior: {
                temperament: 'Sociable, actif, joueur, peu agressif, nocturne',
                training: 'Facile à apprivoiser, intelligente, peut apprendre à reconnaître son nom',
                activity: 'Très active (nocturne et crépusculaire)',
                compatibility: {
                    children: '⭐⭐⭐⭐ (bon compagnon pour les enfants)',
                    otherNAC: '⭐⭐⭐⭐⭐ (avec d\'autres campbells)',
                    alone: '⭐⭐ (peut vivre seule mais préfère la compagnie)'
                }
            },
            origin: 'Mongolie, Chine, Russie (steppes et semi-déserts d\'Asie centrale)',
            image: '../img/NAC-010.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06'],
            regulation: 'Aucune réglementation spécifique en France. Identification non obligatoire. Non soumis à CDC.',
            funFact: 'Le hamster Campbell est aussi appelé "hamster nain de Campbell" ou "hamster russe". Il a été découvert en 1905 par W.C. Campbell. Contrairement à la plupart des hamsters, il est vraiment sociable et peut vivre en groupe. Il a une particularité : il peut changer de couleur en fonction de la température et de la saison (plus foncé en hiver). Il communique par une variété de sons dont des couinements aigus. Il peut stocker de la nourriture dans ses abajoues (jusqu\'à l\'équivalent de 50% de son poids !).',
            advice: 'Budget mensuel estimé : 20-40€ (nourriture : 5-10€, litière : 5-10€, substrat : 5€, jouets : 5-10€). Budget annuel vétérinaire : 50-150€. À adopter par paire ou petit groupe. Éviter de mélanger les sexes (risque de reproduction rapide). Prévoir une température stable entre 18-22°C. Éviter les courants d\'air. Ne pas utiliser de litière de pin ou de cèdre (toxique).'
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
            icon: '🐟',
            description: 'Poisson d\'aquarium résistant, coloré et emblématique. Existe en de nombreuses variétés (Comète, Tête-de-lion, Voile de Chine, Oranda, etc.). C\'est l\'un des poissons d\'ornement les plus populaires au monde.',
            characteristics: {
                taille: '25-35 cm (selon variété, jusqu\'à 45 cm pour les Comètes)',
                temperature: '18-24°C (tolère 15-28°C)',
                esperanceVie: '10-25 ans (record : 40 ans en captivité)',
                ph: '6.5-7.5',
                durete: '10-20°GH'
            },
            needs: {
                espace: 'Minimum 200L pour 1 poisson, 300-400L pour un groupe de 4-5. Longueur minimale : 100 cm pour les variétés à nageoire longue, 150 cm pour les Comètes.',
                alimentation: 'Granulés spécial poisson rouge (30-40% de la ration), flocons de qualité (20%), légumes (20% : pois, courgette, épinard, laitue), protéines animales (10% : artémias, vers de vase), compléments vitaminés (10%)',
                filtration: 'Filtre puissant (2-3 fois le volume de l\'aquarium par heure), aération obligatoire',
                decoration: 'Plantes robustes (Anubias, Vallisneria), racines, substrat sombre pour mettre en valeur les couleurs',
                entretien: 'Changement d\'eau : 20-30% par semaine, test d\'eau régulier'
            },
            health: {
                commonDiseases: ['Pou du poisson (Argulus)', 'Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Ulcères bactériens', 'Tumeurs (surtout chez les variétés sélectives)'],
                prevention: 'Eau propre, quarantaine pour les nouveaux poissons, alimentation variée',
                specific: 'Sensible à la mauvaise qualité de l\'eau. Les variétés à nageoires longues sont plus fragiles. Attention à la constipation (nourriture riche en protéines).'
            },
            behavior: {
                temperament: 'Paisible, sociable, peu agressif',
                activity: 'Diurne',
                social: 'Groupe de 4-6 individus minimum',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐ (éviter les poissons trop petits ou agressifs)',
                    plants: '⭐⭐ (peut grignoter les plantes tendres)'
                }
            },
            origin: 'Asie (Chine, domestiqué il y a plus de 1000 ans à partir de la carpe prussienne)',
            image: '../img/poisson-001.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Les poissons rouges ont une mémoire de plusieurs mois et peuvent reconnaître leur propriétaire. Ils peuvent apprendre à manger dans la main et répondre à des stimuli sonores. La variété "Tête-de-lion" a une croissance tumorale bénigne sur la tête qui lui donne son aspect caractéristique. En Chine, ils sont considérés comme porte-bonheur et sont souvent offerts lors du Nouvel An chinois. Les poissons rouges peuvent voir dans l\'ultraviolet, ce qui signifie qu\'ils perçoivent des couleurs que nous ne voyons pas.',
            advice: 'Budget initial : 150-400€ (aquarium, filtration, décoration). Budget mensuel : 20-40€ (nourriture : 10-20€, électricité : 10-15€, entretien : 5-10€). Éviter les petits bocaux et aquariums sphériques (mauvaise oxygénation, déformation de la vision). Prévoir un aquarium rectangulaire pour une bonne nage. Températures stables : éviter les variations brutales. Nourriture à donner 1-2 fois par jour en petite quantité (ce qu\'ils peuvent manger en 2-3 minutes).'
        },
        {
            id: 'poisson-002',
            name: 'Guppy',
            scientific: 'Poecilia reticulata',
            category: 'poisson',
            icon: '🐠',
            description: 'Petit poisson d\'aquarium coloré, vif et prolifique. Existe en de nombreuses variétés de couleurs et de formes de nageoires. C\'est l\'un des poissons les plus populaires pour les débutants en aquariophilie.',
            characteristics: {
                taille: 'Mâle : 3-4 cm, Femelle : 4-6 cm (les femelles sont plus grandes et plus rondes)',
                temperature: '22-28°C (optimal : 24-26°C)',
                esperanceVie: '2-3 ans (jusqu\'à 5 ans dans des conditions optimales)',
                ph: '6.5-7.5 (tolère 6.0-8.0)',
                durete: '8-15°GH'
            },
            needs: {
                espace: 'Minimum 50L pour un groupe de 6-8 guppys. 80-100L recommandé pour une reproduction contrôlée.',
                alimentation: 'Flocons de qualité (40%), micro-granulés (30%), nourriture vivante ou congelée (20% : artémias, daphnies), légumes finement hachés (10% : épinard, courgette)',
                filtration: 'Filtre adapté au volume (1-2 fois le volume de l\'aquarium par heure)',
                decoration: 'Plantes naturelles (Java moss, Anubias, Vallisneria) pour les cachettes des alevins, racines, graviers fins',
                entretien: 'Changement d\'eau : 20-25% par semaine, siphonnage du substrat régulier'
            },
            health: {
                commonDiseases: ['Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Columnariose', 'Infections bactériennes', 'Parasites (Gyrodactylus)'],
                prevention: 'Eau propre, quarantaine pour les nouveaux poissons, alimentation variée, éviter la surpopulation',
                specific: 'Sensible à la mauvaise qualité de l\'eau. Les nageoires longues des variétés sélectives sont plus fragiles. Les femelles peuvent souffrir d\'épuisement si la reproduction est trop fréquente.'
            },
            behavior: {
                temperament: 'Paisible, actif, sociable',
                activity: 'Diurne',
                social: 'Groupe de 6-8 individus minimum (ratio : 1 mâle pour 2-3 femelles)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐⭐ (compatible avec la plupart des poissons paisibles de même taille)',
                    plants: '⭐⭐⭐ (ne détruit pas les plantes)'
                },
                reproduction: 'Vivipare : les femelles donnent naissance à des alevins déjà formés (10-50 par portée, toutes les 3-4 semaines)'
            },
            origin: 'Amérique du Sud (Brésil, Guyana, Venezuela, Trinité-et-Tobago), dans les eaux douces des rivières et lacs',
            image: '../img/poisson-002.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Le guppy est aussi appelé "Poisson million" ou "Poisson arc-en-ciel" en raison de ses couleurs variées. Les mâles ont des nageoires caudales colorées et élaborées qu\'ils utilisent pour séduire les femelles. Le guppy a été le premier poisson à être envoyé dans l\'espace (en 2012) pour étudier les effets de l\'apesanteur sur les vertébrés. Il existe plus de 300 variétés différentes de guppys. Les femelles peuvent stocker le sperme pendant plusieurs mois et donner naissance à plusieurs portées à partir d\'une seule fécondation.',
            advice: 'Budget initial : 100-250€ (aquarium, filtration, chauffage, décoration). Budget mensuel : 15-30€ (nourriture : 5-10€, électricité : 10-15€, entretien : 5€). Pour éviter la surpopulation, séparer les mâles et femelles ou prévoir un aquarium de reproduction séparé. Les alevins doivent être isolés des adultes (risque de prédation). Éviter les aquariums avec des poissons agressifs ou trop grands. Températures stables : utiliser un chauffage avec thermostat.'
        },
        {
            id: 'poisson-003',
            name: 'Discus',
            scientific: 'Symphysodon spp.',
            category: 'poisson',
            icon: '🐟',
            description: 'Poisson plat coloré et majestueux, considéré comme le "roi de l\'aquarium" pour sa beauté, son élégance et sa difficulté de maintien. Exigeant en termes de qualité d\'eau et de conditions de vie.',
            characteristics: {
                taille: '12-15 cm (jusqu\'à 20 cm pour certains spécimens)',
                temperature: '26-30°C (optimal : 28-29°C)',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                ph: '5.5-6.5 (idéal : 6.0-6.2, très sensible aux variations)',
                durete: '1-5°GH (eau très douce)',
                conductivity: '50-200 µS/cm'
            },
            needs: {
                espace: 'Minimum 400L pour un groupe de 6 discus adultes. Hauteur minimale : 50 cm. Aquarium long et profond pour une bonne nage.',
                alimentation: 'Nourriture spécialisée discus (40% : granulés, flocons, pâtes), nourriture congelée ou vivante (30% : artémias, vers de vase, tubifex), nourriture végétale (20% : épinard, courgette, pois), compléments vitaminés (10%)',
                filtration: 'Filtre puissant (3-4 fois le volume de l\'aquarium par heure), filtration sur tourbe recommandée pour baisser le pH',
                decoration: 'Plantes naturelles (Amazon sword, Java fern, Anubias), racines, sol nutritif (type AquaSoil), cachettes',
                entretien: 'Changement d\'eau : 25-50% toutes les 2-3 jours, tests d\'eau quotidiens, siphonnage régulier'
            },
            health: {
                commonDiseases: ['Point blanc (Ichthyophthiriose)', 'Hexamita (troubles digestifs)', 'Infections bactériennes ( Columnaris, ulcères)', 'Troubles de la vessie natatoire', 'Stress chronique (dû à la mauvaise qualité de l\'eau)'],
                prevention: 'Eau extrêmement propre, quarantaine stricte pour les nouveaux poissons, alimentation variée et de qualité, éviter les variations brutales de paramètres',
                specific: 'Très sensible au stress et à la mauvaise qualité de l\'eau. Nécessite une adaptation lente aux nouveaux aquariums. Peut souffrir de troubles digestifs si nourri avec une alimentation de mauvaise qualité.'
            },
            behavior: {
                temperament: 'Calme, paisible, un peu timide au début',
                activity: 'Diurne, peu actif',
                social: 'Groupe de 6 individus minimum (hiérarchie sociale complexe)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐⭐ (poissons paisibles de l\'Amazonie : néons, cardinaux, cichlidés nains)',
                    plants: '⭐⭐⭐⭐ (respecte les plantes)'
                }
            },
            origin: 'Amazonie (Brésil, Colombie, Pérou), dans les eaux calmes et acides des rivières et lacs de la forêt tropicale',
            image: '../img/poisson-003.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Le discus est surnommé "le roi de l\'aquarium" en raison de sa beauté et de sa majesté. Il existe plus de 200 variétés différentes de discus (couleurs, motifs, tailles). Les discus sauvages sont très différents des discus d\'élevage (couleurs plus ternes, forme plus allongée). Les discus ont un comportement parental très développé : les deux parents s\'occupent des œufs et des alevins. Ils produisent un mucus spécial pour nourrir leurs petits. Les discus peuvent changer de couleur en fonction de leur humeur et de leur environnement.',
            advice: 'Budget initial : 1000-2000€ (aquarium, filtration, chauffage, décoration, groupe de 6 discus). Budget mensuel : 50-100€ (nourriture : 20-40€, électricité : 20-30€, entretien : 10-20€, tests d\'eau : 10€). Aquarium dédié uniquement aux discus recommandé pour les débutants. Températures et paramètres d\'eau doivent être extrêmement stables. Éviter les aquariums neufs (risque de pic de nitrites). Utiliser de l\'eau osmosée mélangée avec de l\'eau du robinet pour obtenir les bons paramètres.'
        },
        {
            id: 'poisson-004',
            name: 'Scalaire',
            scientific: 'Pterophyllum scalare',
            category: 'poisson',
            icon: '🐟',
            description: 'Poisson élégant en forme de triangle, reconnaissable à sa nageoire dorsale et anale très développées qui lui donnent une silhouette caractéristique. C\'est un cichlidé paisible et majestueux, très populaire en aquariophilie.',
            characteristics: {
                taille: '12-15 cm (hauteur : 20-25 cm avec les nageoires)',
                temperature: '24-28°C (optimal : 25-27°C)',
                esperanceVie: '8-10 ans (jusqu\'à 15 ans dans des conditions optimales)',
                ph: '6.0-7.5 (idéal : 6.5-7.0)',
                durete: '5-12°GH'
            },
            needs: {
                espace: 'Minimum 200L pour un couple, 300-400L pour un groupe. Hauteur minimale : 50 cm (les scalaires ont besoin de hauteur pour nager verticalement).',
                alimentation: 'Flocons de qualité (30%), granulés (20%), nourriture vivante ou congelée (30% : artémias, vers de vase, tubifex), nourriture végétale (20% : épinard, courgette, pois)',
                filtration: 'Filtre adapté au volume (2-3 fois le volume de l\'aquarium par heure), aération recommandée',
                decoration: 'Plantes hautes (Vallisneria, Amazon sword), racines, pierres plates, substrat sombre, cachettes',
                entretien: 'Changement d\'eau : 20-30% par semaine, siphonnage régulier, tests d\'eau hebdomadaires'
            },
            health: {
                commonDiseases: ['Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Infections bactériennes', 'Hexamita (troubles digestifs)', 'Problèmes liés à une mauvaise qualité de l\'eau'],
                prevention: 'Eau propre, quarantaine pour les nouveaux poissons, alimentation variée, éviter la surpopulation',
                specific: 'Sensible aux nitrites et nitrates élevés. Les nageoires longues sont fragiles et peuvent être endommagées par des poissons agressifs. Peut souffrir de troubles de la vessie natatoire en cas de mauvaise alimentation.'
            },
            behavior: {
                temperament: 'Paisible, calme, un peu timide',
                activity: 'Diurne, lent et élégant',
                social: 'Couple ou groupe de 4-6 individus',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐⭐ (poissons paisibles de taille similaire : discus, néons, corydoras)',
                    plants: '⭐⭐⭐⭐ (ne détruit pas les plantes)'
                }
            },
            origin: 'Amazonie (Brésil, Colombie, Pérou), dans les rivières à courant lent et les lacs de la forêt tropicale',
            image: '../img/poisson-004.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Le scalaire pond ses œufs sur des feuilles larges ou des surfaces plates (pierre, vitre). Les deux parents s\'occupent des œufs et des alevins. Il existe plusieurs variétés de scalaires : Scalaire commun, Scalaire Altum (plus grand), Scalaire Koi, Scalaire noir. Les scalaires peuvent changer de couleur en fonction de leur humeur et de leur environnement. Ils ont une vision très développée et peuvent voir dans l\'ultraviolet. En liberté, ils vivent en groupes hiérarchisés.',
            advice: 'Budget initial : 200-500€ (aquarium, filtration, chauffage, décoration, couple de scalaires). Budget mensuel : 20-40€ (nourriture : 10-15€, électricité : 10-15€, entretien : 5-10€). Éviter les poissons trop petits (risque de prédation) ou trop agressifs (risque de damage aux nageoires). Prévoir un aquarium haut pour une bonne nage verticale. Températures et paramètres d\'eau stables. Éviter les variations brutales de température.'
        },
        {
            id: 'poisson-005',
            name: 'Poisson-Clown',
            scientific: 'Amphiprion spp.',
            category: 'poisson',
            icon: '🐠',
            description: 'Poisson marin coloré emblématique, connu pour sa relation symbiotique avec les anémones. Rendu célèbre par le film "Le Monde de Nemo", ce poisson est très populaire en aquariophilie marine malgré sa difficulté de maintien.',
            characteristics: {
                taille: '8-11 cm (selon espèce, Amphiprion ocellaris : 8-10 cm, Amphiprion percula : 8-11 cm)',
                temperature: '24-27°C (optimal : 25-26°C)',
                esperanceVie: '5-10 ans (record : 15 ans en captivité)',
                ph: '8.0-8.4',
                salinite: '1.024-1.026 sg',
                durete: '8-12°KH'
            },
            needs: {
                espace: 'Minimum 200L pour un couple, 300-400L pour un groupe avec anémone. Aquarium spécial eau de mer.',
                alimentation: 'Nourriture pour poissons marins (40% : granulés, flocons), nourriture vivante ou congelée (30% : artémias, mysis, krill), nourriture végétale (20% : algues, épinard), compléments vitaminés (10%)',
                filtration: 'Filtre puissant adapté à l\'eau de mer, écumeur de protéines recommandé, chauffage avec thermostat',
                decoration: 'Anémone (optionnelle : Heteractis magnifica, Stoichactis haddoni), roches vivantes, coraux, cachettes, substrat de sable corallien',
                eau: 'Eau de mer naturelle ou sel marin de qualité, changements d\'eau : 10-20% toutes les 2 semaines'
            },
            health: {
                commonDiseases: ['Point blanc marin (Cryptocaryon irritans)', 'Vélours (Amyloodinium ocellatum)', 'Infections bactériennes (vibriose)', 'Problèmes liés au stress', 'Nutritionnels (manque de vitamines)'],
                prevention: 'Eau de qualité irréprochable, quarantaine stricte pour les nouveaux poissons, alimentation variée et de qualité, éviter les variations brutales de paramètres',
                specific: 'Très sensible à la qualité de l\'eau. Doit être maintenu dans un aquarium cyclé et stable. Les poissons-clowns peuvent souffrir de stress si maintenus sans anémone (selon l\'espèce).'
            },
            behavior: {
                temperament: 'Paisible, territorial (autour de son anémone), sociable avec les autres poissons',
                activity: 'Diurne, actif',
                social: 'Couple ou petit groupe (1 mâle pour 2-3 femelles)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐ (en couple)',
                    otherFish: '⭐⭐⭐⭐ (poissons marins paisibles : demoiselles, blennies, gobies)',
                    corals: '⭐⭐⭐⭐⭐ (respecte les coraux)'
                }
            },
            origin: 'Océan Pacifique et Indien (région Indo-Pacifique), dans les récifs coralliens peu profonds, souvent associés aux anémones',
            image: '../img/poisson-005.png',
            bloc: ['BC05', 'BC06', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France pour les espèces d\'élevage. Certaines espèces sauvages peuvent être soumises à CITES. Non soumis à CDC pour les espèces courantes.',
            funFact: 'Le poisson-clown est immunisé contre les toxines des anémones grâce à une couche de mucus spécial qui le protège. Cette relation symbiotique est unique dans le monde marin. Les poissons-clowns peuvent changer de sexe (protérogyne : mâle puis femelle). Ils communiquent entre eux par des sons (cliquetis, grognements). Dans la nature, ils vivent en couple monogame toute leur vie. Il existe plus de 30 espèces différentes de poissons-clowns. Le poisson-clown peut nager dans les tentacules de l\'anémone sans être piqué.',
            advice: 'Budget initial : 1000-2000€ (aquarium eau de mer, filtration, éclairage, chauffage, couple de poissons-clowns). Budget mensuel : 50-100€ (nourriture : 20-40€, électricité : 20-30€, entretien : 10-20€, sel marin : 10-15€). Aquarium dédié uniquement aux poissons-clowns recommandé pour les débutants. Températures, salinité et paramètres d\'eau doivent être extrêmement stables. Utiliser du sel marin de qualité et de l\'eau osmosée. L\'anémone n\'est pas indispensable mais recommandée pour le bien-être des poissons.'
        },
        {
            id: 'poisson-006',
            name: 'Betta (Poisson combattant)',
            scientific: 'Betta splendens',
            category: 'poisson',
            icon: '🐟',
            description: 'Poisson tropical aux longues nageoires colorées et élégantes. Le mâle est solitaire et territorial, connu pour ses combats spectaculaires. Existe en de nombreuses variétés de couleurs et de formes de nageoires (Queue de voiles, Crowntail, Halfmoon, etc.).',
            characteristics: {
                taille: 'Mâle : 5-7 cm (nageoires comprises), Femelle : 4-6 cm (nageoires plus courtes)',
                temperature: '24-28°C (optimal : 26°C)',
                esperanceVie: '2-5 ans (jusqu\'à 7 ans dans des conditions optimales)',
                ph: '6.5-7.5 (tolère 6.0-8.0)',
                durete: '5-15°GH'
            },
            needs: {
                espace: 'Minimum 20L pour 1 mâle, 30-40L idéal. 50-60L pour un couple ou un harem (1 mâle + 2-3 femelles).',
                alimentation: 'Granulés spécifiques betta (40%), proies vivantes ou congelées (30% : artémias, daphnies, vers de vase), flocons de qualité (20%), compléments végétaux (10%)',
                filtration: 'Filtre doux (éviter les courants forts), chauffage avec thermostat obligatoire, aération optionnelle',
                decoration: 'Plantes naturelles (Anubias, Java fern, moss), cachettes (grottes, demi-noix de coco), miroitin pour éviter l\'agressivité envers son reflet, surface libre pour respirer',
                entretien: 'Changement d\'eau : 20-30% par semaine, siphonnage du substrat, nettoyage du filtre régulier'
            },
            health: {
                commonDiseases: ['Pourriture des nageoires', 'Point blanc (Ichthyophthiriose)', 'Columnariose (bouche en coton)', 'Infections bactériennes', 'Troubles de la vessie natatoire', 'Constipation'],
                prevention: 'Eau propre et stable, quarantaine pour les nouveaux poissons, alimentation variée, éviter le stress',
                specific: 'Sensible aux nitrites et nitrates élevés. Les longues nageoires des variétés sélectives sont fragiles. Peut souffrir de stress en présence d\'autres poissons agressifs ou colorés. L\'organe labyrinthe peut être endommagé par une mauvaise qualité de l\'air.'
            },
            behavior: {
                temperament: 'Territorial (mâle), paisible (femelle), solitaire ou en harem',
                activity: 'Diurne, peu actif',
                social: '1 mâle seul OU 1 mâle + 2-3 femelles (harem). Ne jamais mettre 2 mâles ensemble (risque de combat mortel).',
                compatibility: {
                    sameSpecies: '⭐⭐ (uniquement en harem bien structuré)',
                    otherFish: '⭐⭐⭐ (poissons paisibles et non colorés : corydoras, otocinclus, tetra tranquilles)',
                    plants: '⭐⭐⭐ (ne détruit pas les plantes)'
                }
            },
            origin: 'Asie du Sud-Est (Thaïlande, Cambodge, Vietnam, Malaisie), dans les rizières, fossés et eaux stagnantes peu oxygénées',
            image: '../img/poisson-006.png',
            bloc: ['BC05', 'BC06', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Le betta possède un organe labyrinthe qui lui permet de respirer l\'air atmosphérique directement à la surface. C\'est une adaptation à son habitat naturel (eaux pauvres en oxygène). Les bettas sauvages (Betta splendens) ont des nageoires beaucoup plus courtes et des couleurs moins vives que les bettas d\'élevage. Les mâles construisent des nids de bulles à la surface pour y déposer les œufs pendant la reproduction. Ils peuvent reconnaître leur propriétaire et répondre à des stimuli visuels. Il existe plus de 70 variétés différentes de bettas d\'élevage. Les bettas peuvent changer de couleur en fonction de leur humeur, de leur santé et de leur environnement.',
            advice: 'Budget initial : 50-150€ (aquarium, chauffage, filtration, décoration, betta). Budget mensuel : 10-20€ (nourriture : 5-10€, électricité : 5-10€). Éviter les aquariums ronds ou les petits bocaux (mauvaise oxygénation, stress). Prévoir un couvercle ou un filet (risque de saut). Températures stables : utiliser un chauffage avec thermostat. Eau très propre : les bettas sont sensibles à la mauvaise qualité de l\'eau. Éviter les poissons agressifs, trop grands ou aux nageoires ressemblantes (risque de stress ou d\'agressivité).'
        },
        {
            id: 'poisson-007',
            name: 'Comète',
            scientific: 'Carassius auratus',
            category: 'poisson',
            icon: '🐟',
            description: 'Variété de poisson rouge avec une longue queue en forme de voilure élégante. Sélectionnée en Chine pour sa beauté et sa robustesse. C\'est l\'une des variétés les plus populaires de poissons rouges, très appréciée pour sa nage gracieuse.',
            characteristics: {
                taille: '20-30 cm (corps : 8-12 cm, queue : 12-18 cm)',
                temperature: '18-24°C (tolère 15-28°C)',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                ph: '6.5-7.5',
                durete: '10-20°GH'
            },
            needs: {
                espace: 'Minimum 100L pour 1 comète, 200-300L pour un groupe de 4-5. Longueur minimale : 120 cm pour une bonne nage (la queue longue nécessite beaucoup d\'espace).',
                alimentation: 'Granulés spécial poisson rouge (30-40%), flocons de qualité (20%), légumes (20% : pois, courgette, épinard, laitue), protéines animales (10% : artémias, vers de vase), compléments vitaminés (10%)',
                filtration: 'Filtre puissant (3-4 fois le volume de l\'aquarium par heure) pour gérer les déchets, aération obligatoire',
                decoration: 'Plantes robustes (Anubias, Vallisneria), racines, substrat sombre, éviter les éléments pointus qui pourraient abîmer la queue',
                entretien: 'Changement d\'eau : 25-30% par semaine, siphonnage du substrat régulier, tests d\'eau hebdomadaires'
            },
            health: {
                commonDiseases: ['Pourriture des nageoires (surtout la queue)', 'Pou du poisson (Argulus)', 'Point blanc (Ichthyophthiriose)', 'Ulcères bactériens', 'Tumeurs'],
                prevention: 'Eau propre, quarantaine pour les nouveaux poissons, alimentation variée, éviter la surpopulation',
                specific: 'La queue longue est très fragile et peut être endommagée par des objets pointus ou des poissons agressifs. Sensible à la constipation (nourriture riche en fibres végétales recommandée).'
            },
            behavior: {
                temperament: 'Paisible, sociable, élégant',
                activity: 'Diurne, nage lente et gracieuse',
                social: 'Groupe de 4-6 individus minimum',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐⭐ (poissons paisibles de même taille)',
                    plants: '⭐⭐ (peut grignoter les plantes tendres)'
                }
            },
            origin: 'Chine (variété sélectionnée à partir du poisson rouge commun au XIXe siècle)',
            image: '../img/poisson-007.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'La queue de la comète peut mesurer jusqu\'à 3 fois la longueur de son corps. Cette variété a été créée en Chine en croisant des poissons rouges sauvages avec des variétés à queue longue. Les comètes sont très appréciées en aquariophilie pour leur beauté et leur facilité de maintien. Elles peuvent reconnaître leur propriétaire et venir manger dans la main. En Chine, les comètes sont souvent élevées dans des bassins extérieurs et sont considérées comme porte-bonheur. La couleur rouge vif est un signe de bonne santé et de qualité chez cette variété.',
            advice: 'Budget initial : 150-400€ (aquarium, filtration, décoration, groupe de comètes). Budget mensuel : 20-40€ (nourriture : 10-20€, électricité : 10-15€, entretien : 5-10€). Éviter les petits bocaux et aquariums sphériques (mauvaise oxygénation, déformation de la vision, risque de blessure de la queue). Prévoir un aquarium rectangulaire et long pour une bonne nage. Températures stables : éviter les variations brutales. Nourriture à donner 1-2 fois par jour en petite quantité. Éviter les poissons agressifs ou trop vifs (risque de damage à la queue).'
        },
        {
            id: 'poisson-008',
            name: 'Shubunkin',
            scientific: 'Carassius auratus',
            category: 'poisson',
            icon: '🐟',
            description: 'Poisson rouge calico aux écailles nacrées et colorées. Variété japonaise sélectionnée pour son motif unique de couleurs (blanc nacré avec des taches rouges, noires et orange). C\'est l\'une des variétés les plus robustes de poissons rouges, très appréciée pour sa beauté et sa facilité de maintien.',
            characteristics: {
                taille: '20-30 cm (corps allongé et fuselage)',
                temperature: '18-24°C (tolère 15-28°C)',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                ph: '6.5-7.5',
                durete: '10-20°GH'
            },
            needs: {
                espace: 'Minimum 100L pour 1 shubunkin, 200-300L pour un groupe de 4-5. Longueur minimale : 100 cm pour une bonne nage.',
                alimentation: 'Granulés spécial poisson rouge (40%), flocons de qualité (20%), légumes (20% : pois, courgette, épinard, laitue), protéines animales (10% : artémias, vers de vase), compléments vitaminés (10%)',
                filtration: 'Filtre puissant (2-3 fois le volume de l\'aquarium par heure), aération obligatoire',
                decoration: 'Plantes robustes (Anubias, Vallisneria), racines, substrat sombre, décoration naturelle',
                entretien: 'Changement d\'eau : 20-30% par semaine, siphonnage du substrat régulier, tests d\'eau hebdomadaires'
            },
            health: {
                commonDiseases: ['Pou du poisson (Argulus)', 'Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Ulcères bactériens', 'Carence vitaminique'],
                prevention: 'Eau propre, quarantaine pour les nouveaux poissons, alimentation variée, éviter la surpopulation',
                specific: 'Variété robuste et peu sensible aux maladies. Peut souffrir de carences si l\'alimentation n\'est pas variée. Les écailles nacrées sont sensibles aux blessures.'
            },
            behavior: {
                temperament: 'Paisible, actif, sociable, robuste',
                activity: 'Diurne, nage rapide',
                social: 'Groupe de 4-6 individus minimum',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐⭐ (poissons paisibles de même taille)',
                    plants: '⭐⭐ (peut grignoter les plantes tendres)'
                }
            },
            origin: 'Japon (variété sélectionnée à partir du poisson rouge commun au début du XXe siècle)',
            image: '../img/poisson-008.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Le shubunkin est souvent appelé "poisson rouge calico" en raison de son motif de couleurs unique qui rappelle le tissu calico. Chaque individu a un motif différent, comme une empreinte digitale. Cette variété a été créée au Japon par le croisateur Yoshigoro Akiyama. Les shubunkins sont très appréciés pour leur robustesse et leur capacité à s\'adapter à différentes conditions d\'eau. Ils peuvent vivre dans des bassins extérieurs dans les régions tempérées. Les shubunkins sont souvent utilisés dans les bassins de jardins pour leur beauté et leur résistance.',
            advice: 'Budget initial : 150-400€ (aquarium, filtration, décoration, groupe de shubunkins). Budget mensuel : 20-40€ (nourriture : 10-20€, électricité : 10-15€, entretien : 5-10€). Variété idéale pour les débutants grâce à sa robustesse. Éviter les petits bocaux et aquariums sphériques. Prévoir un aquarium rectangulaire pour une bonne nage. Températures stables : éviter les variations brutales. Nourriture variée pour éviter les carences. Peut être maintenu en bassins extérieurs dans les régions au climat tempéré.'
        },
        {
            id: 'poisson-009',
            name: 'Télescope',
            scientific: 'Carassius auratus',
            category: 'poisson',
            icon: '🐟',
            description: 'Poisson rouge avec des yeux proéminents en forme de télescope. Variété chinoise sélectionnée pour ses yeux globuleux caractéristiques. C\'est l\'une des variétés les plus populaires de poissons rouges, très appréciée pour son aspect unique, mais plus fragile que les autres variétés.',
            characteristics: {
                taille: '15-20 cm (corps rond et trapu)',
                temperature: '18-24°C (tolère 15-26°C)',
                esperanceVie: '8-12 ans (jusqu\'à 15 ans dans des conditions optimales)',
                ph: '6.5-7.5',
                durete: '10-20°GH',
                vision: 'Champ visuel très limité en raison des yeux proéminents'
            },
            needs: {
                espace: 'Minimum 100L pour 1 télescope, 200-300L pour un groupe de 4-5. Longueur minimale : 100 cm pour une bonne nage.',
                alimentation: 'Granulés spécial poisson rouge (40%), flocons de qualité (20%), légumes (20% : pois, courgette, épinard, laitue), protéines animales (10% : artémias, vers de vase), compléments vitaminés (10%)',
                filtration: 'Filtre puissant (2-3 fois le volume de l\'aquarium par heure) pour gérer les déchets, aération obligatoire',
                decoration: 'Substrat lisse et sans aspérités, plantes robustes (Anubias, Java moss), racines lisses, éviter les éléments pointus ou tranchants qui pourraient blesser les yeux',
                entretien: 'Changement d\'eau : 25-30% par semaine, siphonnage du substrat régulier, tests d\'eau hebdomadaires'
            },
            health: {
                commonDiseases: ['Infections oculaires (dû à la fragilité des yeux)', 'Pou du poisson (Argulus)', 'Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Ulcères bactériens', 'Troubles de la vessie natatoire'],
                prevention: 'Eau très propre, quarantaine pour les nouveaux poissons, alimentation variée, éviter les objets pointus, éviter la surpopulation',
                specific: 'Yeux très fragiles et sensibles aux blessures. Vision limitée : peut avoir du mal à trouver sa nourriture. Sensible à la mauvaise qualité de l\'eau. Peut souffrir de troubles de l\'équilibre en raison de la forme de son corps.'
            },
            behavior: {
                temperament: 'Paisible, calme, un peu maladroit',
                activity: 'Diurne, nage lente',
                social: 'Groupe de 4-6 individus minimum (les yeux proéminents ne permettent pas une bonne détection des prédateurs)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐ (poissons paisibles et non agressifs)',
                    plants: '⭐⭐⭐ (ne détruit pas les plantes)'
                }
            },
            origin: 'Chine (variété sélectionnée à partir du poisson rouge commun au XVIIIe siècle)',
            image: '../img/poisson-009.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Les yeux du télescope se développent progressivement au cours des 6 premiers mois de sa vie. À la naissance, les alevins ont des yeux normaux qui grossissent progressivement. Cette variété a été créée en Chine par sélection artificielle pour obtenir des yeux de plus en plus proéminents. Les télescopes peuvent voir dans presque toutes les directions grâce à leurs yeux globuleux, mais leur champ visuel est très limité. En Chine, les télescopes sont considérés comme porte-bonheur et sont souvent élevés dans des bassins de jardins. La couleur la plus courante est le rouge, mais il existe aussi des télescopes noirs, calico et dorés.',
            advice: 'Budget initial : 150-400€ (aquarium, filtration, décoration, groupe de télescopes). Budget mensuel : 20-40€ (nourriture : 10-20€, électricité : 10-15€, entretien : 5-10€). Variété fragile : à réserver aux aquariophiles expérimentés. Éviter les petits bocaux et aquariums sphériques. Prévoir un aquarium rectangulaire avec des éléments lisses et sans danger pour les yeux. Températures stables : éviter les variations brutales. Nourriture variée pour éviter les carences. Éviter les poissons agressifs ou trop vifs (risque de blessure des yeux).'
        },
        {
            id: 'poisson-010',
            name: 'Tétra amande',
            scientific: 'Hyphessobrycon amandae',
            category: 'poisson',
            icon: '🐠',
            description: 'Petit poisson d\'eau douce coloré, paisible et très populaire en aquariophilie. Decrit par Géry en 1961, ce characidé est apprécié pour sa petite taille, ses couleurs vives (rose, rouge, orange) et son comportement sociable. Idéal pour les aquariums communautaires.',
            characteristics: {
                taille: 'Mâle : 2-2.5 cm, Femelle : 2.5-3 cm',
                temperature: '22-26°C (optimal : 24-25°C)',
                esperanceVie: '3-5 ans (jusqu\'à 6 ans dans des conditions optimales)',
                ph: '5.5-7.0 (idéal : 6.0-6.5)',
                durete: '2-10°GH'
            },
            needs: {
                espace: 'Minimum 50L pour un groupe de 6-8 individus, 80-100L pour un groupe de 10-12. Aquarium planté avec beaucoup de cachettes.',
                alimentation: 'Flocons de qualité pour petits poissons (40%), micro-granulés (30%), nourriture vivante ou congelée (20% : micro-vers, artémias, daphnies), compléments végétaux (10% : algues en poudre)',
                filtration: 'Filtre doux (éviter les courants forts), chauffage avec thermostat, aération optionnelle',
                decoration: 'Plantes naturelles denses (Java moss, Anubias nana, Cryptocoryne), racines, feuilles mortes (type chêne ou noyer), cachettes',
                entretien: 'Changement d\'eau : 20-25% par semaine, siphonnage du substrat, tests d\'eau réguliers'
            },
            health: {
                commonDiseases: ['Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Infections bactériennes', 'Columnariose', 'Parasites (Gyrodactylus)'],
                prevention: 'Eau propre et stable, quarantaine pour les nouveaux poissons, alimentation variée, éviter la surpopulation',
                specific: 'Sensible aux nitrites et nitrates élevés. Très petit : doit être maintenu avec des poissons de taille similaire. Peut souffrir de stress en présence de poissons trop grands ou agressifs.'
            },
            behavior: {
                temperament: 'Paisible, timide, sociable',
                activity: 'Diurne, actif en groupe',
                social: 'Groupe de 6-12 individus minimum (plus le groupe est grand, plus ils sont en confiance)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐⭐ (poissons paisibles de petite taille : corydoras, otocinclus, autres tétras)',
                    plants: '⭐⭐⭐⭐⭐ (excellent pour les aquariums plantés)'
                }
            },
            origin: 'Amérique du Sud (Brésil, bassin de l\'Amazone, Rio Negro, Rio Purus)',
            image: '../img/poisson-010.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Le tétra amande a été découvert dans le Rio Negro au Brésil. Son nom scientifique "amandae" vient du prénom Amanda, en l\'honneur de l\'épouse de l\'ichtyologiste qui l\'a décrit. Les mâles sont légèrement plus petits et plus colorés que les femelles. Ils peuvent changer de couleur en fonction de leur humeur et de leur environnement. En groupe, ils forment une "banque" très serrée qui se déplace ensemble dans l\'aquarium. Ils sont capables de sautiller hors de l\'aquarium, il est donc important de prévoir un couvercle. Leur couleur rose est due à leur régime alimentaire naturel riche en crustacés.',
            advice: 'Budget initial : 100-250€ (aquarium, filtration, chauffage, décoration, groupe de tétra amande). Budget mensuel : 15-30€ (nourriture : 5-10€, électricité : 10-15€, entretien : 5€). Idéal pour les aquariums communautaires paisibles. Doit être maintenu en groupe d\'au moins 6 individus pour éviter le stress. Températures stables : utiliser un chauffage avec thermostat. Éviter les poissons trop grands ou agressifs. Prévoir un couvercle (risque de saut). Eau douce et bien filtrée : sensible à la mauvaise qualité de l\'eau.'
        },
        {
            id: 'poisson-011',
            name: 'Molly',
            scientific: 'Poecilia sphenops',
            category: 'poisson',
            icon: '🐠',
            description: 'Poisson vivipare résistant, idéal pour les débutants. Existe en de nombreuses couleurs et variétés (noir, blanc, orange, dalmatien, lyretail, balloon, etc.). Très populaire en aquariophilie pour sa facilité de maintien et sa reproduction aisée.',
            characteristics: {
                taille: '5-8 cm (selon variété)',
                temperature: '22-28°C (optimal : 24-26°C)',
                esperanceVie: '3-5 ans (jusqu\'à 6 ans dans des conditions optimales)',
                ph: '7.0-8.5 (tolère un large éventail, idéal : 7.5-8.0)',
                durete: '10-25°GH'
            },
            needs: {
                espace: 'Minimum 60L pour un couple, 100-120L pour un groupe de 4-6. Longueur minimale : 80 cm pour une bonne nage.',
                alimentation: 'Flocons de qualité (40%), granulés (20%), nourriture vivante ou congelée (20% : artémias, daphnies), légumes (20% : algues, épinard, courgette)',
                filtration: 'Filtre adapté au volume (2-3 fois le volume de l\'aquarium par heure), chauffage avec thermostat, aération recommandée',
                decoration: 'Plantes naturelles (Vallisneria, Anubias, Java fern), racines, cachettes, substrat clair ou foncé selon les préférences',
                eau: 'Préfère une eau légèrement alcaline et dure. Tolère une eau légèrement saumâtre (1.002-1.005 sg).',
                entretien: 'Changement d\'eau : 20-30% par semaine, siphonnage du substrat, tests d\'eau réguliers'
            },
            health: {
                commonDiseases: ['Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Columnariose (bouche en coton)', 'Infections bactériennes', 'Troubles digestifs (constipation)'],
                prevention: 'Eau propre, quarantaine pour les nouveaux poissons, alimentation variée, éviter la surpopulation',
                specific: 'Sensible aux nitrites et nitrates élevés. Peut souffrir de carences si l\'alimentation n\'est pas variée. Les variétés "balloon" sont plus fragiles. Peut développer des tumeurs.'
            },
            behavior: {
                temperament: 'Paisible, actif, sociable',
                activity: 'Diurne, très actif',
                social: 'Groupe de 4-6 individus (ratio : 1 mâle pour 2-3 femelles pour éviter le harcèlement)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐⭐ (poissons paisibles de taille similaire : platy, guppy, corydoras)',
                    plants: '⭐⭐⭐ (peut grignoter les plantes tendres)'
                },
                reproduction: 'Vivipare : les femelles donnent naissance à des alevins déjà formés (10-50 par portée, toutes les 4-6 semaines)'
            },
            origin: 'Amérique du Sud (Mexique, Colombie, Venezuela, États-Unis), dans les eaux douces et saumâtres des rivières et lagunes',
            image: '../img/poisson-011.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Le Molly noir (Poecilia sphenops var. melanisticus) est l\'une des variétés les plus populaires. Les mollies peuvent s\'adapter à l\'eau légèrement saumâtre, ce qui les rend adaptés aux aquariums d\'eau de mer à faible salinité. Les mâles ont un gonopode (nageoire anale modifiée) utilisé pour la reproduction. Les femelles peuvent stocker le sperme pendant plusieurs mois et donner naissance à plusieurs portées à partir d\'une seule fécondation. Les alevins sont relativement grands à la naissance (6-8 mm) et peuvent être nourris avec de la nourriture fine pour alevins. Il existe une variété "sailfin" (nageoire dorsale très développée) qui est très recherchée.',
            advice: 'Budget initial : 100-300€ (aquarium, filtration, chauffage, décoration, groupe de mollies). Budget mensuel : 15-30€ (nourriture : 10-15€, électricité : 10-15€). Idéal pour les débutants grâce à sa robustesse. Éviter les petits aquariums (moins de 60L). Prévoir un couvercle (risque de saut). Températures stables : utiliser un chauffage avec thermostat. Éviter les poissons agressifs ou trop grands. Pour contrôler la reproduction, isoler les mâles et femelles ou prévoir un aquarium de reproduction séparé.'
        },
        {
            id: 'poisson-012',
            name: 'Platy',
            scientific: 'Xiphophorus maculatus',
            category: 'poisson',
            icon: '🐠',
            description: 'Poisson vivipare coloré, très populaire auprès des débutants. Existe en de nombreuses variétés de couleurs (rouge, orange, bleu, jaune, noir, etc.) et de formes (queue simple, queue en éventail, hi-fin). Très résistant et facile à reproduire.',
            characteristics: {
                taille: 'Mâle : 4-5 cm, Femelle : 5-6 cm',
                temperature: '22-26°C (optimal : 24-25°C)',
                esperanceVie: '3-5 ans (jusqu\'à 6 ans dans des conditions optimales)',
                ph: '6.5-8.0 (tolère un large éventail, idéal : 7.0-7.5)',
                durete: '10-20°GH'
            },
            needs: {
                espace: 'Minimum 60L pour un couple, 100-120L pour un groupe de 4-6. Longueur minimale : 80 cm.',
                alimentation: 'Flocons de qualité (40%), granulés (20%), nourriture vivante ou congelée (20% : artémias, daphnies, vers de vase), légumes (20% : algues, épinard, courgette, pois)',
                filtration: 'Filtre adapté au volume (2-3 fois le volume de l\'aquarium par heure), chauffage avec thermostat, aération recommandée',
                decoration: 'Plantes naturelles (Anubias, Java fern, Vallisneria), racines, cachettes, substrat clair ou foncé',
                eau: 'Préfère une eau neutre à légèrement alcaline. Tolère une eau légèrement dure.',
                entretien: 'Changement d\'eau : 20-25% par semaine, siphonnage du substrat, tests d\'eau réguliers'
            },
            health: {
                commonDiseases: ['Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Columnariose (bouche en coton)', 'Infections bactériennes', 'Troubles digestifs'],
                prevention: 'Eau propre, quarantaine pour les nouveaux poissons, alimentation variée, éviter la surpopulation',
                specific: 'Sensible aux nitrites et nitrates élevés. Peut souffrir de carences si l\'alimentation n\'est pas variée. Les variétés "hi-fin" (nageoires développées) sont plus sensibles aux infections.'
            },
            behavior: {
                temperament: 'Paisible, actif, sociable, très robuste',
                activity: 'Diurne, très actif',
                social: 'Groupe de 4-6 individus (ratio : 1 mâle pour 2-3 femelles pour éviter le harcèlement)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐⭐⭐ (poissons paisibles de taille similaire : molly, guppy, corydoras, tétras)',
                    plants: '⭐⭐⭐ (peut grignoter les plantes tendres)'
                },
                reproduction: 'Vivipare : les femelles donnent naissance à des alevins déjà formés (10-40 par portée, toutes les 4-6 semaines)'
            },
            origin: 'Amérique Centrale (Mexique, Guatemala, Belize, Honduras), dans les rivières et lacs d\'eau douce',
            image: '../img/poisson-012.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Le platy existe en de nombreuses variétés de couleurs : rouge (variété la plus courante), orange, bleu, jaune, noir, vert, et même des combinaisons bicolores. Les mâles ont un gonopode (nageoire anale modifiée) utilisé pour la reproduction. Les platys peuvent se reproduire avec des Xiphophorus helleri (Portée-swordtail), créant des hybrides. Les alevins sont relativement grands à la naissance (7-9 mm) et peuvent être nourris avec de la nourriture fine pour alevins. Il existe une variété "mickey mouse" avec une tache noire en forme de tête de Mickey Mouse sur la queue. Les platys sont capables de reconnaître leur propriétaire.',
            advice: 'Budget initial : 100-300€ (aquarium, filtration, chauffage, décoration, groupe de platys). Budget mensuel : 15-30€ (nourriture : 10-15€, électricité : 10-15€). Idéal pour les débutants grâce à sa robustesse. Éviter les petits aquariums (moins de 60L). Prévoir un couvercle (risque de saut). Températures stables : utiliser un chauffage avec thermostat. Éviter les poissons agressifs ou trop grands. Pour contrôler la reproduction, isoler les mâles et femelles ou prévoir un aquarium de reproduction séparé.'
        },
        {
            id: 'poisson-013',
            name: 'Gourami',
            scientific: 'Trichogaster spp.',
            category: 'poisson',
            icon: '🐟',
            description: 'Poisson labyrinthe capable de respirer l\'air atmosphérique. Calme, sociable et élégant. Existe en plusieurs espèces (Gourami perlée, Gourami Bleu, Gourami Miel, Gourami Kissing) et de nombreuses variétés de couleurs. Très populaire en aquariophilie pour sa beauté et son tempérament paisible.',
            characteristics: {
                taille: '8-15 cm (selon espèce : Trichogaster leeri 12-15 cm, Trichogaster trichopterus 10-12 cm, Colisa chuna 8-10 cm)',
                temperature: '24-28°C (optimal : 25-27°C)',
                esperanceVie: '4-6 ans (jusqu\'à 8 ans dans des conditions optimales)',
                ph: '6.0-7.5 (idéal : 6.5-7.0)',
                durete: '5-15°GH'
            },
            needs: {
                espace: 'Minimum 80L pour un couple, 120-150L pour un groupe de 4-6. Hauteur minimale : 40 cm (les gouramis ont besoin d\'espace pour respirer à la surface).',
                alimentation: 'Flocons de qualité (40%), granulés (20%), nourriture vivante ou congelée (20% : artémias, daphnies, vers de vase, tubifex), légumes (20% : algues, épinard, courgette)',
                filtration: 'Filtre doux (éviter les courants forts), chauffage avec thermostat, aération optionnelle (les gouramis préfèrent les eaux calmes)',
                decoration: 'Plantes naturelles hautes (Vallisneria, Amazon sword), plantes flottantes (pour créer des zones ombragées), racines, cachettes, miroitin',
                eau: 'Eau calme avec peu de courant. Surface libre pour respirer. Températures stables.',
                entretien: 'Changement d\'eau : 20-25% par semaine, siphonnage du substrat, tests d\'eau réguliers'
            },
            health: {
                commonDiseases: ['Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Infections bactériennes', 'Troubles du labyrinthe (dû à une mauvaise qualité de l\'air)', 'Iridovirus (maladie du gourami)'],
                prevention: 'Eau propre, quarantaine pour les nouveaux poissons, alimentation variée, couverture de l\'aquarium pour éviter les sauts, bonne qualité de l\'air',
                specific: 'Sensible aux nitrites et nitrates élevés. L\'organe labyrinthe peut être endommagé par une mauvaise qualité de l\'air ou une pollution de l\'eau. Peut souffrir de stress en présence de poissons trop vifs ou agressifs.'
            },
            behavior: {
                temperament: 'Paisible, calme, sociable, un peu timide',
                activity: 'Diurne, nage lente et élégante',
                social: 'Couple ou groupe de 4-6 individus. Certaines espèces (comme le Kissing Gourami) peuvent être territoriales.',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐⭐ (poissons paisibles de taille similaire : corydoras, tetra, loches)',
                    plants: '⭐⭐⭐⭐ (ne détruit pas les plantes)'
                }
            },
            origin: 'Asie du Sud-Est (Thaïlande, Cambodge, Vietnam, Indonésie, Inde), dans les rizières, fossés et lacs peu profonds aux eaux calmes et riches en végétation',
            image: '../img/poisson-013.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Les gouramis possèdent un organe labyrinthe qui leur permet de respirer l\'air atmosphérique directement à la surface. C\'est une adaptation à leur habitat naturel (eaux pauvres en oxygène). Le Gourami Kissing (Helostoma temminkii) est connu pour son comportement de "baiser" où les mâles se poussent avec leur bouche en signe de rivalité ou de parade nuptiale. Le Gourami Perlée (Trichogaster leeri) est l\'un des plus beaux avec ses écailles nacrées. Le Gourami Bleu (Trichogaster trichopterus) change de couleur en fonction de son humeur. Certains gouramis construisent des nids de bulles pour la reproduction. Les alevins sont soignés par le mâle jusqu\'à ce qu\'ils soient capables de nager librement.',
            advice: 'Budget initial : 150-400€ (aquarium, filtration, chauffage, décoration, groupe de gouramis). Budget mensuel : 20-40€ (nourriture : 10-15€, électricité : 10-15€, entretien : 5-10€). Couverture de l\'aquarium obligatoire (risque de saut). Eau calme avec peu de courant. Températures stables : utiliser un chauffage avec thermostat. Éviter les poissons trop vifs ou agressifs. Prévoir des plantes naturelles pour les cachettes. Éviter les variations brutales de température et de paramètres d\'eau.'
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
            icon: '🐠',
            description: 'Petit poisson coloré aux bandes bleu électrique et rouge vif. Très populaire en aquariophilie pour ses couleurs vives et son comportement sociable. Appelé "néon bleu" ou "tétra néon", c\'est l\'un des poissons d\'aquarium les plus vendus au monde.',
            characteristics: {
                taille: '3-4 cm',
                temperature: '22-26°C (optimal : 24-25°C)',
                esperanceVie: '3-5 ans (jusqu\'à 8 ans dans des conditions optimales)',
                ph: '5.5-6.5 (idéal : 6.0, très sensible aux variations)',
                durete: '1-8°GH (eau très douce préférée)'
            },
            needs: {
                espace: 'Minimum 50L pour un groupe de 6, 80-100L pour un groupe de 10-12. Aquarium long et planté avec beaucoup de cachettes.',
                alimentation: 'Flocons de qualité pour petits poissons (40%), micro-granulés (30%), nourriture vivante ou congelée (20% : micro-vers, artémias, daphnies), compléments végétaux (10% : algues en poudre)',
                filtration: 'Filtre doux (éviter les courants forts), chauffage avec thermostat, aération optionnelle',
                decoration: 'Plantes naturelles denses (Java moss, Anubias nana, Cryptocoryne, Vallisneria), racines, feuilles mortes (type chêne ou noyer), cachettes, substrat sombre',
                eau: 'Eau douce, très propre et stable. Sensible aux nitrites et nitrates. Températures stables.',
                entretien: 'Changement d\'eau : 20-25% toutes les 2 semaines, siphonnage du substrat régulier, tests d\'eau fréquents'
            },
            health: {
                commonDiseases: ['Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Maladie du néon (Plistophora hypselebryo)', 'Infections bactériennes', 'Troubles digestifs'],
                prevention: 'Eau très propre et stable, quarantaine pour les nouveaux poissons, alimentation variée, éviter la surpopulation',
                specific: 'Très sensible à la mauvaise qualité de l\'eau et aux variations de paramètres. La "maladie du néon" est spécifique à cette espèce et est souvent mortelle. Peut souffrir de stress en cas de lumière trop forte ou de courant trop puissant.'
            },
            behavior: {
                temperament: 'Paisible, timide, sociable',
                activity: 'Diurne, nage rapide en groupe',
                social: 'Groupe de 6-12 individus minimum (plus le groupe est grand, plus ils sont en confiance et moins ils sont stressés)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐⭐ (poissons paisibles de petite taille : corydoras, otocinclus, autres tétras)',
                    plants: '⭐⭐⭐⭐⭐ (excellent pour les aquariums plantés)'
                }
            },
            origin: 'Amérique du Sud (Brésil, Colombie, Pérou), dans les tributaires du Rio Negro et du Rio Solimões en Amazonie',
            image: '../img/poisson-014.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France. Non soumis à CDC.',
            funFact: 'Le néon a été découvert dans les années 1930 par l\'ichtyologiste français Georges Innes. Son nom scientifique "Paracheirodon innesi" lui a été donné en l\'honneur de son découvreur. Les néons ont une bande bleu électrique qui brille sous certaines lumières (bioluminescence). Ils communiquent entre eux par des signaux chimiques et visuels. En groupe, ils forment une "banque" très serrée qui se déplace ensemble. Ils sont capables de nager à contre-courant dans leur habitat naturel. Les néons sont souvent utilisés comme "poissons indicateurs" : s\'ils sont stressés ou malades, c\'est souvent le signe d\'un problème dans l\'aquarium.',
            advice: 'Budget initial : 100-250€ (aquarium, filtration, chauffage, décoration, groupe de néons). Budget mensuel : 15-30€ (nourriture : 5-10€, électricité : 10-15€, entretien : 5€). Doit être maintenu en groupe d\'au moins 6 individus pour éviter le stress. Températures et paramètres d\'eau doivent être extrêmement stables. Éviter les poissons trop grands ou agressifs. Prévoir un aquarium long et planté avec beaucoup de cachettes. Sensible aux variations de température : utiliser un chauffage avec thermostat. Eau douce et très propre : sensible à la mauvaise qualité de l\'eau.'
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
            icon: '🐟',
            description: 'Poisson d\'ornement coloré et majestueux pour les bassins de jardin. Sélectionnée en Chine et au Japon pour ses couleurs variées (rouge, blanc, orange, noir, bleu, etc.). Symbole de chance et de prospérité dans la culture asiatique.',
            characteristics: {
                taille: '30-90 cm (jusqu\'à 1,5 m dans les grands bassins)',
                temperature: '10-25°C (tolère 5-30°C)',
                esperanceVie: '25-50 ans (record : 200 ans pour la carpe "Hanako" au Japon)',
                ph: '6.5-8.5',
                croissance: 'Rapide les premières années'
            },
            needs: {
                espace: 'Bassin minimum 1000L pour 2-3 carpes, 5000-10000L pour un groupe de 10. Profondeur minimale : 1,2 m (pour éviter le gel en hiver)',
                alimentation: 'Granulés spécifiques koï (30-40g/jour/10cm de poisson), nourriture végétale (20% : légumes, fruits), protéines animales (10% : vers, artémias), compléments vitaminés (10%)',
                filtration: 'Filtre puissant (pompé à débit élevé), aération nécessaire, UV pour contrôler les algues',
                eau: 'Changements d\'eau : 10-20% par semaine, tests d\'eau réguliers',
                decoration: 'Plantes aquatiques (nénuphars, jacinthes d\'eau), rochers, cachettes, zone ombragée'
            },
            health: {
                commonDiseases: ['Point blanc (Ichthyophthiriose)', 'Pourriture des nageoires', 'Ulcères bactériens', 'Parasites (Gyrodactylus)', 'Infections fongiques'],
                prevention: 'Eau propre, quarantaine pour les nouveaux poissons, alimentation variée, éviter la surpopulation',
                specific: 'Sensible à la mauvaise qualité de l\'eau. Peut souffrir de troubles digestifs si nourri avec une alimentation de mauvaise qualité. Les koï de grande taille sont plus résistants.'
            },
            behavior: {
                temperament: 'Paisible, sociable, peu craintif',
                activity: 'Diurne, nage lente et gracieuse',
                social: 'Groupe de 4-10 individus minimum',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherFish: '⭐⭐⭐ (poissons paisibles et non agressifs)',
                    plants: '⭐⭐ (peut grignoter les plantes)'
                }
            },
            origin: 'Asie de l\'Est (domestiquée en Chine il y a plus de 2000 ans, développée au Japon au XIXe siècle)',
            image: '../img/jardin-001.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08'],
            regulation: 'Aucune réglementation spécifique en France pour les carpes koï d\'élevage. Non soumis à CDC.',
            funFact: 'La carpe koï est l\'un des poissons d\'ornement les plus chers au monde. Certains spécimens champions peuvent coûter plusieurs milliers d\'euros. Il existe plus de 100 variétés différentes de koï (Kohaku, Taisho Sanke, Showa Sanshoku, Ogon, etc.). Les koï peuvent reconnaître leur propriétaire et venir manger dans la main. En Asie, elles sont considérées comme porte-bonheur et symbolisent la chance, la prospérité et la longévité. La légende japonaise raconte qu\'une carpe qui réussit à remonter une cascade devient un dragon.',
            advice: 'Budget initial : 1000-5000€ (bassin, filtration, décoration, groupe de koï). Budget mensuel : 50-100€ (nourriture : 30-50€, électricité : 20-30€, entretien : 10-20€). Prévoir un bassin suffisamment grand pour la croissance des koï. Éviter les bassins trop petits qui limitent la croissance. Températures stables : éviter les variations brutales. Nourriture à donner 2-3 fois par jour en petite quantité. Protéger le bassin contre les prédateurs (hérons, chats, rats) avec un filet.'
        },
        {
            id: 'jardin-002',
            name: 'Tortue d\'eau',
            scientific: 'Trachemys scripta',
            category: 'jardin',
            icon: '🐢',
            description: 'Tortue aquatique populaire et longévive, souvent appelée tortue de Floride. Très répandue comme animal de compagnie, mais de nombreuses espèces sont maintenant réglementées en raison de leur impact sur l\'environnement. Adaptée à la vie en bassin ou en aquarium.',
            characteristics: {
                taille: '15-30 cm (carapace), jusqu\'à 40 cm pour certaines espèces',
                poids: '1-3 kg (selon espèce et taille)',
                temperature: '20-30°C (eau), 25-35°C (zone de basking)',
                esperanceVie: '30-50 ans (record : 80 ans en captivité)',
                maturation: '2-5 ans (selon espèce)',
                taillePortée: '5-20 œufs (selon espèce)'
            },
            needs: {
                espace: 'Aquarium minimum 200-300L pour les juvéniles, 600-1000L pour les adultes. Bassin extérieur possible dans les régions chaudes. Profondeur : 50-100 cm.',
                alimentation: 'Granulés spécifiques tortues aquatiques (40%), légumes verts (30% : laitue, pissenlit, épinard), protéines animales (20% : crevettes, poissons, vers), compléments en calcium (10%)',
                filtration: 'Filtre puissant (3-4 fois le volume par heure), chauffage de l\'eau, lampe UVB 10% (10-12h/jour), zone de basking (30-35°C)',
                eau: 'Changements d\'eau : 20-30% par semaine, température stable',
                decoration: 'Plantes aquatiques, rochers, cachettes, zone de ponte (substrat sableux pour les femelles)'
            },
            health: {
                commonDiseases: ['Carence en calcium (MBD)', 'Infections respiratoires', 'Problèmes de carapace (pyramiding, nécrose)', 'Parasites intestinaux', 'Abcès', 'Infections oculaires'],
                prevention: 'Eau propre, chauffage et UVB adaptés, alimentation variée riche en calcium, quarantaine pour les nouveaux spécimens',
                vermifuge: '2 fois par an',
                specific: 'Sensible aux carences en vitamine D3 et calcium. La carapace peut devenir molle ou déformée en cas de carence. Sensible aux infections si la qualité de l\'eau n\'est pas bonne.'
            },
            behavior: {
                temperament: 'Calme, sociable, peut être timide au début',
                activity: 'Diurne, basking fréquent (se chauffer au soleil)',
                social: 'Solitaires ou en groupe (selon espèce, éviter de mélanger les espèces)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐ (en grand espace)',
                    otherReptiles: '⭐⭐ (avec précaution)',
                    fish: '⭐ (risque de prédation des petits poissons)'
                }
            },
            origin: 'Amérique du Nord (Floride, États-Unis), mais maintenant répandue dans le monde en raison des relâchers dans la nature',
            image: '../img/jardin-002.png',
            bloc: ['BC01', 'BC02', 'BC05', 'BC06', 'BC07', 'BC10'],
            regulation: 'Certificat de capacité obligatoire (CDC) en France pour certaines espèces (Trachemys scripta elegans est interdite à la détention depuis 1997). Déclaration en mairie. Interdiction de relâcher dans la nature (amende jusqu\'à 1500€). Réglementation européenne pour la protection des espèces indigènes.',
            funFact: 'Les tortues d\'eau peuvent retenir leur respiration pendant plusieurs heures sous l\'eau. Elles hibernent en hiver en s\'enterrant dans la boue au fond de l\'eau. Certaines espèces peuvent vivre jusqu\'à 50 ans en captivité. Elles communiquent entre elles par des sons et des mouvements de tête. Les femelles peuvent pondre des œufs fertiles plusieurs années après un seul accouplement. Il existe plus de 300 espèces de tortues d\'eau douce dans le monde.',
            advice: 'Budget initial : 300-800€ (aquarium, filtration, chauffage, éclairage, tortue). Budget mensuel : 30-60€ (nourriture : 15-25€, électricité : 15-25€, entretien : 5-10€). Choisir une espèce adaptée à son niveau (certaines espèces sont plus difficiles à maintenir). Prévoir un espace suffisamment grand pour la croissance. Températures stables : utiliser un thermostat pour l\'eau et un thermomètre. Éviter les variations brutales de température. Nourriture variée pour éviter les carences. Vérifier régulièrement la qualité de l\'eau.'
        },
        {
            id: 'jardin-003',
            name: 'Écrevisse Américaine',
            scientific: 'Procambarus clarkii',
            category: 'jardin',
            icon: '🦐',
            description: 'Crustacé d\'eau douce, très résistant et adaptable. Espèce invasive en Europe, souvent utilisée pour nettoyer les bassins et les étangs. Omnivore et opportuniste, elle peut se nourrir de presque tout ce qu\'elle trouve.',
            characteristics: {
                taille: '10-15 cm (jusqu\'à 18 cm pour les femelles)',
                poids: '50-100 g',
                temperature: '15-25°C (tolère 5-30°C)',
                esperanceVie: '3-6 ans (jusqu\'à 10 ans en captivité)',
                croissance: 'Rapide (atteint la maturité en 5-6 mois)',
                taillePortée: '100-500 œufs (2-3 fois par an)'
            },
            needs: {
                espace: 'Bassin ou aquarium minimum 100L pour 10-20 individus. Profondeur : 30-50 cm. Doit avoir des cachettes (rochers, plantes, tubes)',
                alimentation: 'Omnivore : granulés pour poissons (30%), légumes (20% : carotte, courgette, salade), protéines animales (30% : viande, poisson, vers, insectes), restes de cuisine (20% : riz, pâtes, pain)',
                filtration: 'Filtre léger (les écrevisses aident à nettoyer l\'eau), aération recommandée',
                eau: 'Changements d\'eau : 10-20% par semaine, qualité de l\'eau : pH 6.5-8.0, dureté moyenne',
                decoration: 'Cachettes nombreuses (tubes en PVC, pots en terre cuite, rochers), plantes robustes, substrat (sable ou graviers)'
            },
            health: {
                commonDiseases: ['Maladie de la carapace (fongique ou bactérienne)', 'Parasites (branchiures, copépodes)', 'Infections bactériennes', 'Mue difficile (blocage)', 'Carence en calcium'],
                prevention: 'Eau propre, alimentation variée riche en calcium, éviter la surpopulation, quarantaine pour les nouveaux spécimens',
                specific: 'Sensible aux nitrites et nitrates élevés. Peut muer plusieurs fois par an (surtout les jeunes). La carapace devient molle avant la mue.'
            },
            behavior: {
                temperament: 'Actif, opportuniste, territorial (surtout les mâles)',
                activity: 'Nocturne et crépusculaire (plus actif la nuit)',
                social: 'Groupe de 10-20 individus minimum (meilleure reproduction et moins de stress)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherCrustaceans: '⭐⭐⭐⭐',
                    fish: '⭐⭐ (peut chasser les petits poissons)',
                    plants: '⭐⭐ (peut grignoter les plantes)'
                }
            },
            origin: 'Amérique du Nord (Louisiane, États-Unis), introduite dans de nombreux pays pour l\'aquaculture et le nettoyage des plans d\'eau',
            image: '../img/jardin-003.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08', 'BC10'],
            regulation: 'Espèce invasive en Europe, réglementée. Interdiction de relâcher dans la nature en France (amende jusqu\'à 1500€). Déclaration obligatoire dans certaines régions. En aquaculture, autorisation préfectorale nécessaire.',
            funFact: 'L\'écrevisse américaine peut régénérer ses pinces, ses pattes et même une partie de son corps. Elle creuse des terriers dans les berges des étangs. Elle est capable de survivre hors de l\'eau pendant plusieurs jours si le taux d\'humidité est élevé. Elle communique avec ses congénères par des signaux chimiques et des mouvements de pinces. Elle peut se reproduire parthénogénétiquement (sans mâle) dans certaines conditions. Elle est utilisée dans la cuisineLouisianaise (gumbo, étouffée). En France, elle est souvent appelée "écrevisse de Louisiane".',
            advice: 'Budget initial : 100-300€ (bassin, filtration, décoration, groupe d\'écrevisses). Budget mensuel : 10-20€ (nourriture : 5-10€, entretien : 5-10€). Très résistante et facile à maintenir. Idéale pour les débutants. Peut être maintenue en bassin extérieur dans les régions au climat tempéré. Températures stables : éviter les variations brutales. Nourriture variée pour éviter les carences. Éviter la surpopulation (1 écrevisse/10L d\'eau). Protéger le bassin contre les prédateurs (rats, hérons, chats).'
        },
        {
            id: 'jardin-004',
            name: 'Grenouille Verte',
            scientific: 'Pelophylax spp.',
            category: 'jardin',
            icon: '🐸',
            description: 'Amphibien commun très répandu, utile pour l\'écosystème. Excellente chasseuse d\'insectes, elle participe à la régulation naturelle des populations de moustiques et d\'autres insectes. Son chant caractéristique anime les soirées d\'été près des points d\'eau.',
            characteristics: {
                taille: '5-10 cm (jusqu\'à 15 cm pour certaines espèces)',
                poids: '10-50 g',
                temperature: '15-25°C (eau), tolère 5-30°C',
                esperanceVie: '5-10 ans (jusqu\'à 15 ans en captivité)',
                metamorphose: 'Têtard à grenouille : 6-12 semaines',
                taillePonte: '1000-2000 œufs (par ponte, plusieurs fois par an)'
            },
            needs: {
                espace: 'Étang ou mare naturelle minimum 1m x 2m, profondeur : 0,5-1m. Zone ensoleillée et zone ombragée. Berges végétalisées.',
                alimentation: 'Insectes (80% : moustiques, mouches, sauterelles), petits invertébrés (10% : vers, limaces, escargots), araignées (5%), matière végétale (5% : algues, plantes aquatiques)',
                eau: 'Eau douce, propre et bien oxygénée. pH : 6.5-8.0. Éviter les produits chimiques (pesticides, engrais).',
                decoration: 'Plantes aquatiques (nénuphars, jacinthes d\'eau), plantes émergentes (joncs, massettes), cachettes (rochers, souches)',
                reproduction: 'Zone de ponte peu profonde avec végétation dense'
            },
            health: {
                commonDiseases: ['Chytridiomycose (infection fongique)', 'Infections bactériennes', 'Parasites (vers, sangsues)', 'Malformations (dûes à la pollution)', 'Déséquilibres hormonaux (hermaphrodisme)'],
                prevention: 'Eau propre, éviter les produits chimiques, environnement naturel, éviter la surpopulation',
                specific: 'Sensible à la pollution de l\'eau. Peut absorber les polluants par la peau. Les têtards sont très sensibles aux changements de paramètres d\'eau.'
            },
            behavior: {
                temperament: 'Calme, discrète, active la nuit',
                activity: 'Nocturne et crépusculaire (plus active au coucher du soleil)',
                social: 'Solitaires ou en petit groupe',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐⭐',
                    otherAmphibians: '⭐⭐⭐⭐',
                    fish: '⭐⭐⭐ (peut cohabiter avec des poissons paisibles)'
                },
                communication: 'Chant puissant et caractéristique ("coâââ")'
            },
            origin: 'Europe (Pelophylax kl. esculentus), Afrique, Asie (nombreuses espèces du genre Pelophylax)',
            image: '../img/jardin-004.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08', 'BC10'],
            regulation: 'Protection de certaines espèces indigènes en Europe. Interdiction de prélèvement dans la nature pour certaines espèces. Déclaration obligatoire pour la détention en grand nombre.',
            funFact: 'Les grenouilles vertes peuvent sauter jusqu\'à 2 mètres de haut grâce à leurs pattes arrière puissantes. Elles peuvent retenir leur respiration pendant plusieurs heures sous l\'eau. Certaines espèces peuvent changer de couleur pour se camoufler. Elles hibernent en hiver en s\'enfonçant dans la boue au fond de l\'eau. Leur peau est perméable : elles peuvent respirer à travers leur peau (respiration cutanée). Les mâles chantent pour attirer les femelles et délimiter leur territoire. Une seule grenouille peut manger jusqu\'à 100 moustiques par nuit !',
            advice: 'Budget initial : 50-200€ (étang, plantes, groupe de grenouilles). Budget mensuel : 0-10€ (entretien minimal). Idéale pour les étangs naturels et les jardins écologiques. Ne nécessite pas de nourriture supplémentaire si l\'étang est riche en insectes. Éviter les produits chimiques (pesticides, engrais) qui peuvent tuer les grenouilles. Protéger les têtards contre les prédateurs (poissons, oiseaux, insectes). Prévoir des zones de sortie de l\'eau pour que les grenouilles puissent se reposer. En captivité, prévoir un terrarium semi-aquatique avec une zone terrestre et une zone aquatique.'
        },
        {
            id: 'jardin-005',
            name: 'Axolotl',
            scientific: 'Ambystoma mexicanum',
            category: 'jardin',
            icon: '🦎',
            description: 'Amphibien mexicain fascinant, capable de régénération. Surnommé "le monstre de l\'eau" par les Aztèques, l\'axolotl est une salamandre néoténique, c\'est-à-dire qu\'elle conserve ses caractéristiques larvaires (branchies externes) toute sa vie. C\'est un animal de laboratoire très étudié pour ses capacités de régénération exceptionnelles.',
            characteristics: {
                taille: '15-30 cm (jusqu\'à 45 cm pour les spécimens exceptionnels)',
                poids: '50-200 g',
                temperature: '14-18°C (optimal : 16-17°C)',
                esperanceVie: '10-15 ans (record : 20 ans en captivité)',
                maturation: '12-18 mois',
                taillePonte: '100-300 œufs (2-3 fois par an)',
                metamorphose: 'Néoténie : reste à l\'état larvaire toute sa vie (ne subit pas de métamorphose)'
            },
            needs: {
                espace: 'Aquarium minimum 60-80L pour 1 adulte, 120-150L pour 2-3. Longueur minimale : 80 cm. Profondeur : 30-40 cm.',
                alimentation: 'Vers de terre (80% : vers de terreau, vers rouges), granulés pour axolotls (15%), chair de poisson ou crevettes (5%), complément en calcium',
                filtration: 'Filtre doux avec débit modéré (éviter les courants forts), aération légère, chauffage uniquement si nécessaire (éviter les températures > 20°C)',
                eau: 'Eau douce, très propre et bien oxygénée. pH : 6.5-8.0 (idéal : 7.0-7.5), dureté : 5-15°GH, nitrites : 0, nitrates < 20 ppm',
                decoration: 'Cachettes nombreuses (tubes en PVC, pots en terre cuite, plantes artificielles), substrat lisse (sable fin ou graviers ronds), plantes résistantes (Java fern, Anubias)',
                changementEau: '20-30% par semaine, tests d\'eau réguliers'
            },
            health: {
                commonDiseases: ['Infections fongiques (Saprolegnia)', 'Infections bactériennes (aéromonose)', 'Problèmes de branchies (rougissement, gonflement)', 'Impaction (occlusion intestinale)', 'Stress dû à la mauvaise qualité de l\'eau'],
                prevention: 'Eau très propre et fraîche, quarantaine pour les nouveaux spécimens, alimentation variée, éviter les substrats tranchants',
                vermifuge: 'Non nécessaire en captivité contrôlée',
                specific: 'Sensible aux températures élevées (> 20°C). Peut absorber l\'oxygène par les branchies, la peau et les poumons. Les branchies externes sont très sensibles à la pollution.'
            },
            behavior: {
                temperament: 'Calme, lent, peu actif, curieux',
                activity: 'Nocturne et crépusculaire (plus actif la nuit)',
                social: 'Solitaires ou en petit groupe (2-3 individus maximum)',
                compatibility: {
                    sameSpecies: '⭐⭐⭐⭐ (attention à la différence de taille)',
                    otherAmphibians: '⭐⭐ (éviter les espèces agressives)',
                    fish: '⭐ (risque de prédation)'
                },
                communication: 'Peu vocal, communique par des mouvements et des postures'
            },
            origin: 'Mexique (lac Xochimilco et lac Chalco, maintenant presque disparus à l\'état sauvage)',
            image: '../img/jardin-005.png',
            bloc: ['BC01', 'BC02', 'BC04', 'BC08', 'BC10'],
            regulation: 'Espèce protégée, certificat de capacité obligatoire (CDC) en France pour la détention. Déclaration en mairie. CITES Annexe II. Interdiction de prélèvement dans la nature. Réglementation stricte pour la protection de l\'espèce.',
            funFact: 'L\'axolotl peut régénérer des membres entiers, des parties de son cœur, de son foie, de ses yeux, et même des parties de son cerveau et de sa moelle épinière ! C\'est l\'un des rares vertébrés capables de le faire. Il conserve ses branchies externes toute sa vie, lui donnant un aspect de "dragon aquatique". Il peut aussi changer de couleur selon son environnement et son humeur. Les axolotls sont utilisés en recherche médicale pour étudier la régénération des tissus et la guérison des blessures. Dans la mythologie aztèque, l\'axolotl était associé au dieu Xolotl, frère jumel de Quetzalcoatl. Il existe des axolotls albinos, dorés, gris et même chimères (avec des parties de différentes couleurs).',
            advice: 'Budget initial : 200-500€ (aquarium, filtration, chauffage, décoration, axolotl). Budget mensuel : 30-60€ (nourriture : 20-30€, électricité : 5-10€, entretien : 5-10€). Températures fraîches : éviter les aquariums trop chauds. Utiliser un réfrigérateur pour aquarium si nécessaire. Eau très propre : les axolotls sont sensibles à la pollution. Éviter les substrats tranchants (risque de blessure). Ne pas manipuler l\'axolotl trop souvent (stress). Prévoir un couvercle (risque de saut). Éviter les poissons agressifs ou trop grands. Alimentation quotidienne en petite quantité.'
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