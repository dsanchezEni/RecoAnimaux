# 📋 Reste À Faire - Module Animaux Bac Pro TCVA

*Dernière mise à jour : 2026/11/15*
*Statut : Phase 3 en cours*

---

## 🎯 OBJECTIF PRINCIPAL
Créer une application complète de reconnaissance des animaux pour le Bac Pro TCVA (Technicien Conseil-Vente en Animalerie) avec système de progression, récompenses et export des données.

---

## ✅ PHASE 1 - FONDATIONS (COMPLÉTÉE)

### Base de données initiale
- [x] **20 animaux de base** répartis en 6 catégories
  - **Chiens** (5) : Labrador, Berger Allemand, Caniche, Bulldog, Jack Russell
  - **Chats** (5) : Européen, Siamois, Persan, Maine Coon, Bengal
  - **Oiseaux** (5) : Perroquet Gris, Canari, Perruche Ondulée, Calao, Diamant de Gould
  - **NAC** (5) : Lapin Nain, Hamster Doré, Cochon d'Inde, Furet, Rat

- [x] Structure des données avec :
  - ID unique, nom scientifique, catégorie
  - Caractéristiques (taille, poids, espérance de vie)
  - Besoins (alimentation, espace, exercice)
  - Origine, image, anecdote, réglementation, conseils

### Fonctionnalités de base
- [x] Affichage des animaux par catégorie
- [x] Système de filtres par catégorie
- [x] Recherche d'animaux
- [x] Affichage des détails des animaux

---

## ✅ PHASE 2 - EXPANSION (COMPLÉTÉE)

### Extension de la base de données
- [x] **24 animaux supplémentaires** 
  - **Chiens** (3) : Golden Retriever, Chihuahua, Border Collie
  - **Chats** (3) : Sphynx, Chartreux, Ragdoll
  - **Oiseaux** (5) : Inséparable, Ara, Cacatoès, Conure, Perruche Calopsitte
  - **NAC** (3) : Chinchilla, Octodon, Souris
  - **Poissons** (5) : Poisson Rouge, Guppy, Scalaire, Discus, Poisson-clown
  - **Jardin** (5) : Carpe Koï, Truite, Écrevisse, Grenouille verte, Axolotl

### Améliorations fonctionnelles
- [x] Système de statistiques par bloc de compétences
- [x] Quiz d'identification des animaux
- [x] Système de comparaison des espèces
- [x] Section "Groupes d'animaux"

---

## ✅ PHASE 3 - REPTILES & NOUVELLES ESPÈCES (EN COURS - 50% COMPLÉTÉ)

### Ajout de la catégorie Reptiles
- [x] **9 reptiles ajoutés** :
  - [x] Tortue d'Hermann (reptile-001)
  - [x] Tortue sulcata (reptile-002)
  - [x] Gecko Léopard (reptile-003)
  - [x] Pogona (reptile-004)
  - [x] Lézard à collerette (reptile-005)
  - [x] Dragon d'eau chinois (reptile-006)
  - [x] Serpent des blés (reptile-007)
  - [x] Python royal (reptile-008)
  - [x] Couleuvre (reptile-009)

### Poissons marins
- [x] **5 poissons marins ajoutés** :
  - [x] Poisson-chirurgien (poisson-015)
  - [x] Poisson-perroquet (poisson-016)
  - [x] Demoiselle (poisson-017)
  - [x] Gobie (poisson-018)
  - [x] Blennie (poisson-019)

### Oiseaux exotiques
- [x] **4 oiseaux exotiques ajoutés** :
  - [x] Toucan (oiseau-049)
  - [x] Mainate (oiseau-050)
  - [x] Amazone (oiseau-051)
  - [x] Lori (oiseau-052)

### NAC supplémentaires
- [x] **4 NAC ajoutés** :
  - [x] Dègue du Chili (NAC-011)
  - [x] Hermine (NAC-012)
  - [x] Escargot de Bourgogne (NAC-013)
  - [x] Achatine (NAC-014)

### Jardin - Insectes et proies vivantes
- [x] **5 animaux de jardin ajoutés** :
  - [x] Criquet (jardin-006)
  - [x] Grillon domestique (jardin-007)
  - [x] Ver de farine (jardin-008)
  - [x] Ver grillon (jardin-009)
  - [x] Abeille solitaire (jardin-010)

---

## 📋 PHASE 4 - SYSTÈME DE RÉCOMPENSES & SAUVEGARDE (EN COURS)

### Système de progression
- [x] Système de points et niveaux (Débutant, Intermédiaire, Avancé, Expert, Maître)
- [x] **Badges et récompenses** (20+ définis dans animals-db.js)
  - Badges de catégorie (Chien, Chat, Oiseau, etc.)
  - Badges de bloc de compétences (BC01-BC11)
  - Badges de progression (Premier animal, 10 animaux, 25 animaux, etc.)
  - Badges de quiz (Premier quiz, 5 quiz, 10 quiz, score parfait)

### Fonctionnalités d'export
- [x] Export des statistiques par bloc en PDF (`exportBlocStatsPDF()`)
- [x] Export des récompenses en PDF (`exportRewardsPDF()`)
- [x] Bouton d'export PDF dans la section récompenses
- [ ] **À faire** : Styliser le PDF des récompenses (mise en page, couleurs)
- [ ] **À faire** : Ajouter le logo de l'application dans les PDF

### Système de sauvegarde/import
- [x] Fonction `exportAllData()` pour sauvegarder la progression
- [x] Fonction `importAllData()` pour restaurer les données
- [x] Fonction `triggerImport()` pour déclencher l'import via fichier
- [x] Boutons "Sauvegarder" et "Importer" dans l'interface
- [ ] **À faire** : Tester le système d'import/export avec des données réelles
- [ ] **À faire** : Ajouter un message de confirmation après sauvegarde/import
- [ ] **À faire** : Gérer les erreurs lors de l'import (fichier corrompu, format invalide)
- [ ] **À faire** : Ajouter une option de sauvegarde automatique

### Système de déverrouillage des récompenses
- [x] Système `rewardUnlockDates` pour suivre les dates de déverrouillage
- [x] Fonction `getRewardUnlockDate()` pour récupérer les dates
- [x] Affichage des récompenses par onglets (Mes récompenses, À débloquer, Toutes)
- [ ] **À faire** : Implémenter la logique de déverrouillage automatique lors de la réalisation d'actions
- [ ] **À faire** : Ajouter des notifications lorsque de nouvelles récompenses sont débloquées

---

## 🐛 CORRECTIONS & AMÉLIORATIONS EN COURS

### Bugs corrigés
- [x] **Bug reward-locked-overlay** : Changé `reward.id` en `reward.key` dans `displayRewards()` pour correspondre à l'ID du DOM
- [x] Vérifié que toutes les nouvelles espèces utilisent `blocs` et non `blocks`

### Améliorations nécessaires
- [ ] **À faire** : Vérifier que toutes les images des nouveaux animaux existent (img/reptile-001.png à reptile-009.png, etc.)
- [ ] **À faire** : Mettre à jour le sélecteur de catégorie dans le quiz pour inclure "reptile"
- [ ] **À faire** : Vérifier que les filtres par bloc fonctionnent avec les nouveaux animaux
- [ ] **À faire** : Tester la comparaison des reptiles et poissons marins

---

## 📊 PHASE 5 - STATISTIQUES & ANALYTIQUE

### Statistiques par bloc
- [x] Affichage des statistiques par bloc de compétences
- [x] Calcul du pourcentage de maîtrise par bloc
- [ ] **À faire** : Ajouter des graphiques pour visualiser la progression
- [ ] **À faire** : Ajouter un résumé global des compétences

### Tableau de bord
- [ ] **À faire** : Créer un tableau de bord principal avec :
  - Nombre total d'espèces répertoriées
  - Nombre d'espèces étudiées
  - Pourcentage global de maîtrise
  - Répartition par catégorie
  - Progression par bloc

---

## 🎓 PHASE 6 - RÉVISION PAR BLOC DE COMPÉTENCES

### Contenu par bloc
- [x] Structure de la section "Révision par Bloc"
- [x] Filtres par bloc de compétences
- [ ] **À faire** : Créer des quiz spécifiques par bloc
- [ ] **À faire** : Ajouter des défis par bloc
- [ ] **À faire** : Lier les animaux à leurs blocs respectifs dans l'interface

### Défis
- [x] Structure des défis dans animals-db.js
- [ ] **À faire** : Implémenter le suivi de la progression des défis
- [ ] **À faire** : Afficher les défis complétés vs total
- [ ] **À faire** : Ajouter des récompenses spécifiques pour les défis

---

## 🎯 PHASE 7 - AMÉLIORATIONS FONCTIONNELLES

### Quiz
- [x] Configuration du quiz (nombre de questions, temps, catégorie)
- [x] Système de timer pour le quiz
- [x] Barre de progression du quiz
- [ ] **À faire** : Ajouter un mode "Quiz par bloc de compétences"
- [ ] **À faire** : Sauvegarder les scores des quiz
- [ ] **À faire** : Historique des quiz avec statistiques

### Comparaison
- [x] Comparaison des animaux par catégorie
- [ ] **À faire** : Comparaison personnalisée (sélection manuelle des animaux)
- [ ] **À faire** : Export de la comparaison en PDF
- [ ] **À faire** : Tableau comparatif complet avec toutes les caractéristiques

### Recherche
- [x] Recherche textuelle des animaux
- [ ] **À faire** : Recherche avancée (filtres multiples)
- [ ] **À faire** : Historique de recherche
- [ ] **À faire** : Suggestions de recherche

---

## 🎨 PHASE 8 - AMÉLIORATIONS UI/UX

### Interface
- [ ] **À faire** : Améliorer le design des cartes d'animaux
- [ ] **À faire** : Ajouter des animations pour les récompenses débloquées
- [ ] **À faire** : Mode sombre complet (vérifier tous les éléments)
- [ ] **À faire** : Responsive design pour mobile
- [ ] **À faire** : Accessibilité (contrastes, tailles de texte)

### Expérience utilisateur
- [ ] **À faire** : Ajouter un tutoriel pour les nouveaux utilisateurs
- [ ] **À faire** : Système d'aide contextuelle
- [ ] **À faire** : Messages de confirmation pour les actions importantes
- [ ] **À faire** : Indicateurs de chargement

---

## 🌍 PHASE 9 - INTERNATIONALISATION & ACCESSIBILITÉ

- [ ] **À faire** : Traduction en anglais (optionnelle)
- [ ] **À faire** : Vérifier l'accessibilité WCAG
- [ ] **À faire** : Ajouter des descriptions alt pour toutes les images

---

## 📁 STRUCTURE DES FICHIERS

```
tcva-app/modules/
├── animaux.html          # Page principale - ✅ Complète (v2.1)
├── animaux.js            # Logique principale - ✅ En cours (corrections bugs)
├── animals-db.js         # Base de données - ✅ Phase 3 en cours
├── resteAFaire.md        # Ce fichier
└── css/
    ├── style.css         # Styles principaux
    └── animals.css       # Styles spécifiques aux animaux
```

---

## 📊 STATISTIQUES ACTUELLES

| Catégorie | Nombre d'animaux | Statut |
|-----------|------------------|--------|
| Chien     | 8                | ✅ Complète |
| Chat      | 8                | ✅ Complète |
| Oiseau    | 52               | ✅ Phase 3 complète |
| NAC       | 14               | ✅ Phase 3 complète |
| Poisson   | 19               | ✅ Phase 3 complète |
| Jardin    | 10               | ✅ Phase 3 complète |
| Reptile   | 9                | ✅ Phase 3 complète |
| **Total** | **120**          | **🎉** |

---

## 🎯 PROCHAINES ÉTAPES (PRIORITÉ)

1. **🔴 URGENT** : Tester le système de sauvegarde/import avec des données réelles
2. **🟡 HAUTE PRIORITÉ** : Vérifier que toutes les images des nouveaux animaux existent
3. **🟡 HAUTE PRIORITÉ** : Mettre à jour les sélecteurs de catégorie pour inclure "reptile"
4. **🟡 MOYENNE PRIORITÉ** : Implémenter les notifications de déverrouillage des récompenses
5. **🟢 BASSE PRIORITÉ** : Ajouter des graphiques pour les statistiques

---

## 📌 NOTES & RECOMMANDATIONS

### Animaux recommandés pour compléter la base
Voici des suggestions d'animaux à ajouter pour améliorer la couverture :

#### Reptiles supplémentaires
- Tortue d'eau jaune (Trachemys scripta)
- Caméléon
- Anaconda vert (si autorisé)
- Boa constrictor
- Tortue léopard

#### Poissons
- Poisson-ange
- Poisson-papillon
- Murène
- Raie
- requin de récif

#### Oiseaux
- cacatoès à huppe jaune
- Perruche à collier
- Inséparable de Fischer
- Martin-pêcheur (si autorisé)

#### NAC
- Gerbille
- cobaye (déjà présent sous Cochon d'Inde)
- Écureuil de Corée (Tamias)
- Kangourou rat

#### Invertébrés
- Mante religieuse
- Phasme
- Araignée (pour terrariophilie)
- Scorpion (si autorisé)

### Conseils pour l'application

1. **Images** : S'assurer que toutes les images ont un format cohérent (taille, qualité)
2. **Réglementation** : Vérifier que les informations de réglementation sont à jour (2026)
3. **Pédagogie** : Ajouter des quiz spécifiques par bloc de compétences
4. **Gamification** : Ajouter plus de badges et de défis pour motiver les élèves
5. **Partage** : Permettre l'export des statistiques pour les enseignants

---

## 🏆 OBJECTIF FINAL

Atteindre **150-200 espèces** réparties dans toutes les catégories pertinentes pour le Bac Pro TCVA, avec :
- Un système de progression complet
- Des statistiques détaillées par bloc de compétences
- Un système de sauvegarde/import fonctionnel
- Des exports PDF professionnels
- Une interface intuitive et pédagogique

---

*Document généré par l'assistant IA - 2026/11/15*