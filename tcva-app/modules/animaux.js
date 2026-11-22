// ============================================
// MODULE RECONNAISSANCE ANIMAUX - LOGIQUE
// ============================================

// ============================================
// VARIABLES GLOBALES
// ============================================

let currentAnimalCategory = 'all';
let currentAnimalBloc = 'all';
let currentAnimalSearch = '';
let currentAnimalQuizQuestions = [];
let currentAnimalQuizIndex = 0;
let animalQuizScore = 0;
let animalTimer = null;
let timeLeftAnimal = 0;
let currentQuizCategory = 'all';
let currentQuizBloc = 'all';
let quizStats = {};
let selectedAnimalsForComparison = new Set();
let allAnimalsForComparison = [];
let viewedAnimals = new Set();
let favoriteAnimals = new Set();
let viewedAnimalsByBloc = {};
let selectedRevisionBloc = null;
let completedChallenges = new Set();
let challengeProgress = {};
let unlockedRewards = new Set();
let rewardUnlockDates = {};
let totalPoints = 0;
// Utiliser window.quizHistory pour partager entre les modules
if (typeof window.quizHistory === 'undefined') {
    window.quizHistory = [];
}
let quizHistory = window.quizHistory;

// ============================================
// INITIALISATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initAnimalsModule();
    
    // Close burger menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.burger-menu-btn') && !e.target.closest('.burger-menu')) {
            closeBurgerMenu();
        }
    });
    
    // Close burger menu when window is resized to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            closeBurgerMenu();
        }
    });
});

function initAnimalsModule() {
    loadAnimalProgress();
    loadFavoriteAnimals();
    loadBlocStats();
    loadChallengeProgress();
    loadRewardProgress();
    loadQuizHistory();
    initDarkMode();
    initAnimalSelectOptions();
    displayAnimalCategories();
    displayAnimalGroups();
    displayComparisonCategories();
    
    // Initialiser les onglets de comparaison
    if (!document.querySelector('.comparison-tab-btn.active')) {
        document.querySelector('.comparison-tab-btn')?.classList.add('active');
        document.querySelector('.comparison-tab-content')?.classList.add('active');
    }
    
    updateAnimalStats();
    displayBlocStats();
    displayBlocFilters();
    initDashboard();
}

// ============================================
// DARK MODE
// ============================================

function toggleDarkMode() {
    const body = document.body;
    const isDark = body.classList.toggle('dark-mode');
    
    // Sauvegarder la préférence
    localStorage.setItem('tcvaDarkMode', isDark ? 'true' : 'false');
    
    // Mettre à jour l'icône du bouton
    const toggleBtn = document.querySelector('.dark-mode-toggle');
    if (toggleBtn) {
        toggleBtn.textContent = isDark ? '☀️' : '🌙';
        toggleBtn.title = isDark ? 'Mode clair' : 'Mode sombre';
    }
    
    // Recréer les graphiques et les stats avec les nouvelles couleurs
    if (typeof Chart !== 'undefined') {
        if (typeof createCategoryChart === 'function') {
            createCategoryChart();
        }
        if (typeof createBlocChart === 'function') {
            createBlocChart();
        }
    }
    if (typeof displayBlocStats === 'function') {
        displayBlocStats();
    }
}

// Charger le dark mode au démarrage
function initDarkMode() {
    const savedMode = localStorage.getItem('tcvaDarkMode');
    const isDark = savedMode === 'true';
    
    if (isDark) {
        document.body.classList.add('dark-mode');
        const toggleBtn = document.querySelector('.dark-mode-toggle');
        if (toggleBtn) {
            toggleBtn.textContent = '☀️';
            toggleBtn.title = 'Mode clair';
        }
        // Rafraîchir les stats par bloc avec les couleurs sombres
        if (typeof displayBlocStats === 'function') {
            displayBlocStats();
        }
    }
}

// ============================================
// BURGER MENU FUNCTIONS
// ============================================

// Toggle burger menu
function toggleBurgerMenu() {
    const burgerMenu = document.getElementById('burger-menu');
    const burgerOverlay = document.getElementById('burger-overlay');
    
    if (burgerMenu && burgerOverlay) {
        burgerMenu.classList.toggle('active');
        burgerOverlay.classList.toggle('active');
        
        // Close all submenus when opening/closing main menu
        if (burgerMenu.classList.contains('active')) {
            closeAllBurgerSubmenus();
        }
    }
}

// Toggle burger submenu
function toggleBurgerSubmenu(submenuId) {
    const submenu = document.getElementById(submenuId + '-submenu');
    const parentItem = document.querySelector(`#${submenuId}-submenu`).parentElement;
    
    if (submenu && parentItem) {
        // Close all other submenus
        closeAllBurgerSubmenus();
        
        // Toggle current submenu
        submenu.classList.toggle('active');
        parentItem.classList.toggle('open');
    }
}

// Close all burger submenus
function closeAllBurgerSubmenus() {
    const submenus = document.querySelectorAll('.burger-submenu');
    const parentItems = document.querySelectorAll('.burger-parent');
    
    submenus.forEach(submenu => {
        submenu.classList.remove('active');
    });
    
    parentItems.forEach(item => {
        item.classList.remove('open');
    });
}

// Close burger menu when clicking outside
function closeBurgerMenu() {
    const burgerMenu = document.getElementById('burger-menu');
    const burgerOverlay = document.getElementById('burger-overlay');
    
    if (burgerMenu && burgerOverlay) {
        burgerMenu.classList.remove('active');
        burgerOverlay.classList.remove('active');
        closeAllBurgerSubmenus();
    }
}

// Mettre à jour l'état actif du menu
function updateNavActiveState(sectionName) {
    // No longer needed with burger menu, but keep for compatibility
}

// ============================================
// GESTION DES SECTIONS
// ============================================

function showAnimalSection(sectionName) {
    const sections = document.querySelectorAll('.animal-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Fermer le menu burger après sélection
    closeBurgerMenu();
    
    // Mettre à jour les liens de navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const onclick = link.getAttribute('onclick');
        const href = link.getAttribute('href');
        
        // Retirer la classe active de tous les liens
        link.classList.remove('active');
        
        // Ajouter active si le lien correspond à la section
        if ((onclick && onclick.includes(sectionName)) || 
            (href && href.includes(sectionName)) ||
            (onclick && onclick.includes('showBlocQuizSection') && sectionName === 'bloc-quiz') ||
            (onclick && onclick.includes('showQuizHistory') && sectionName === 'quiz-history')) {
            link.classList.add('active');
        }
    });
    
    // Actions spécifiques
    if (sectionName === 'learning') {
        displayAnimalCategories();
        updateAnimalStats();
        displayBlocStats();
        displayBlocFilters();
    } else if (sectionName === 'quiz') {
        showAnimalQuizSetup();
    } else if (sectionName === 'comparison') {
        displayComparisonCategories();
    } else if (sectionName === 'groups') {
        displayAnimalGroups();
    } else if (sectionName === 'bloc-revision') {
        displayBlocRevisionSelector();
    } else if (sectionName === 'challenges') {
        checkAllChallenges();
        displayChallenges();
    } else if (sectionName === 'rewards') {
        checkAndAwardRewards();
        displayRewards('earned');
        updateUserLevelDisplay();
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// INITIALISATION DES OPTIONS DE SÉLECTION
// ============================================

function initAnimalSelectOptions() {
    const animalQuizCategory = document.getElementById('animal-quiz-category');
    
    if (animalQuizCategory) {
        window.ANIMAL_CATEGORIES.filter(category => category.id !== "all").forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = `${category.icon} ${category.name}`;
            animalQuizCategory.appendChild(option);
        });
    }
    
    // Initialiser les options de bloc pour le quiz
    const animalQuizBloc = document.getElementById('animal-quiz-bloc');
    if (animalQuizBloc && window.BLOCS) {
        window.BLOCS.filter(bloc => bloc.id !== "all").forEach(bloc => {
            const option = document.createElement('option');
            option.value = bloc.id;
            option.textContent = `${bloc.icon} ${bloc.name}`;
            animalQuizBloc.appendChild(option);
        });
    }
}

// ============================================
// FAVORITES
// ============================================

function toggleFavorite(animalId) {
    if (favoriteAnimals.has(animalId)) {
        favoriteAnimals.delete(animalId);
    } else {
        favoriteAnimals.add(animalId);
    }
    saveFavoriteAnimals();
    updateAnimalStats();
}

function isFavorite(animalId) {
    return favoriteAnimals.has(animalId);
}

function saveFavoriteAnimals() {
    const favorites = Array.from(favoriteAnimals);
    localStorage.setItem('tcvaFavoriteAnimals', JSON.stringify(favorites));
}

function loadFavoriteAnimals() {
    const favorites = localStorage.getItem('tcvaFavoriteAnimals');
    if (favorites) {
        favoriteAnimals = new Set(JSON.parse(favorites));
    }
}

// ============================================
// SECTION APPRENTISSAGE
// ============================================

function filterAnimals(button) {
    const filters = document.querySelectorAll('.animal-filter-btn');
    filters.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    currentAnimalCategory = button.getAttribute('data-category');
    displayAnimalCategories();
}

function searchAnimals() {
    const input = document.getElementById('animal-search-input');
    currentAnimalSearch = input ? input.value.toLowerCase() : '';
    displayAnimalCategories();
}

// Filtrer par bloc
function filterByBloc(button) {
    const filters = document.querySelectorAll('.bloc-filter-btn');
    filters.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    currentAnimalBloc = button.getAttribute('data-bloc');
    displayAnimalCategories();
    updateAnimalStats();
}

// Afficher les filtres par bloc
function displayBlocFilters() {
    const container = document.getElementById('bloc-filters');
    if (!container || !window.BLOCS) return;
    
    // Garder le bouton "Tous les blocs"
    const existingButtons = container.querySelectorAll('.bloc-filter-btn');
    if (existingButtons.length <= 1) {
        // Ajouter les boutons pour chaque bloc
        window.BLOCS.forEach(bloc => {
            if (bloc.id !== 'all') {
                const btn = document.createElement('button');
                btn.className = 'bloc-filter-btn';
                btn.setAttribute('data-bloc', bloc.id);
                btn.innerHTML = `${bloc.icon} ${bloc.name}`;
                btn.onclick = () => filterByBloc(btn);
                container.appendChild(btn);
            }
        });
    }
}

// Réinitialiser les filtres du quiz
function resetQuizFilters() {
    document.getElementById('animal-quiz-category').value = 'all';
    document.getElementById('animal-quiz-bloc').value = 'all';
    document.getElementById('animal-quiz-count').value = '10';
    document.getElementById('animal-quiz-time').value = '20';
    
    // Réinitialiser les filtres visuels
    const categorySelect = document.getElementById('animal-quiz-category');
    const blocSelect = document.getElementById('animal-quiz-bloc');
    
    // Mettre à jour l'affichage
    updateAnimalQuizSetup();
}

// Mettre à jour les options du quiz (catégories et blocs)
function updateAnimalQuizSetup() {
    const categorySelect = document.getElementById('animal-quiz-category');
    const blocSelect = document.getElementById('animal-quiz-bloc');
    
    if (!categorySelect || !blocSelect || !window.ANIMALS_DB || !window.BLOCS) return;
    
    // Peupler les catégories
    const currentCategory = categorySelect.value;
    categorySelect.innerHTML = '<option value="all">Tous les animaux</option>';
    Object.keys(window.ANIMALS_DB).forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = getCategoryDisplayName(category);
        categorySelect.appendChild(option);
    });
    categorySelect.value = currentCategory;
    
    // Peupler les blocs
    const currentBloc = blocSelect.value;
    blocSelect.innerHTML = '<option value="all">Tous les blocs</option>';
    window.BLOCS.forEach(bloc => {
        const option = document.createElement('option');
        option.value = bloc.id;
        option.textContent = `${bloc.icon} ${bloc.name}`;
        blocSelect.appendChild(option);
    });
    blocSelect.value = currentBloc;
}

function displayAnimalCategories() {
    const container = document.getElementById('animal-categories');
    if (!container) return;
    
    container.innerHTML = '';
    
    const filteredAnimals = {};
    Object.keys(window.ANIMALS_DB).forEach(category => {
        if (currentAnimalCategory === 'all' || category === currentAnimalCategory) {
            filteredAnimals[category] = window.ANIMALS_DB[category].filter(animal => {
                // Filtre par recherche
                const matchesSearch = animal.name.toLowerCase().includes(currentAnimalSearch) ||
                                     animal.scientific.toLowerCase().includes(currentAnimalSearch) ||
                                     animal.description.toLowerCase().includes(currentAnimalSearch);
                
                // Filtre par bloc
                if (currentAnimalBloc !== 'all') {
                    const animalBlocs = getAnimalBlocs(animal);
                    const matchesBloc = animalBlocs.includes(currentAnimalBloc);
                    return matchesSearch && matchesBloc;
                }
                
                return matchesSearch;
            });
        }
    });
    
    Object.entries(filteredAnimals).forEach(([category, animals]) => {
        if (animals.length > 0) {
            const categoryDiv = createAnimalCategoryDiv(category, animals);
            container.appendChild(categoryDiv);
        }
    });
    
    if (container.innerHTML === '') {
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Aucun animal ne correspond à vos critères de recherche et de filtre.</p>';
    }
    
    updateAnimalStats();
}

function createAnimalCategoryDiv(category, animals) {
    const categoryDiv = document.createElement('div');
    categoryDiv.className = 'animal-category';
    
    const categoryInfo = window.ANIMAL_CATEGORIES.find(c => c.id === category);
    const icon = categoryInfo ? categoryInfo.icon : '🐾';
    const name = categoryInfo ? categoryInfo.name : category;
    
    const header = document.createElement('h3');
    header.innerHTML = `${icon} ${name}`;
    categoryDiv.appendChild(header);
    
    const grid = document.createElement('div');
    grid.className = 'animal-grid';
    
    animals.forEach(animal => {
        const animalCard = createAnimalCard(animal);
        grid.appendChild(animalCard);
    });
    
    categoryDiv.appendChild(grid);
    return categoryDiv;
}

function createAnimalCard(animal) {
    const card = document.createElement('div');
    card.className = 'animal-card';
    card.dataset.animalId = animal.id;
    card.onclick = () => showAnimalModal(animal);
    
    // Conteneur pour l'image et le bouton favoris
    const imgContainer = document.createElement('div');
    imgContainer.className = 'animal-image-container';
    
    const img = document.createElement('img');
    img.src = animal.image || 'https://via.placeholder.com/300x200';
    img.alt = animal.name;
    img.className = 'animal-image';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onerror = () => {
        img.src = 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(animal.name);
    };
    imgContainer.appendChild(img);
    
    // Bouton favoris
    const favoriteBtn = document.createElement('button');
    favoriteBtn.className = 'animal-favorite-btn';
    favoriteBtn.innerHTML = isFavorite(animal.id) ? '⭐' : '☆';
    favoriteBtn.onclick = (e) => {
        e.stopPropagation();
        toggleFavorite(animal.id);
        favoriteBtn.innerHTML = isFavorite(animal.id) ? '⭐' : '☆';
    };
    favoriteBtn.title = isFavorite(animal.id) ? 'Retirer des favoris' : 'Ajouter aux favoris';
    imgContainer.appendChild(favoriteBtn);
    
    card.appendChild(imgContainer);
    
    const name = document.createElement('div');
    name.className = 'animal-name';
    name.textContent = animal.name;
    card.appendChild(name);
    
    const scientific = document.createElement('div');
    scientific.className = 'animal-scientific';
    scientific.textContent = animal.scientific;
    card.appendChild(scientific);
    
    const origin = document.createElement('div');
    origin.className = 'animal-origin';
    origin.textContent = animal.origin || '';
    card.appendChild(origin);
    
    return card;
}

function showAnimalModal(animal) {
    let modal = document.getElementById('animal-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'animal-modal';
        modal.className = 'animal-modal';
        document.body.appendChild(modal);
    }
    
    // Marquer l'animal comme vu et mettre à jour les stats par bloc
    viewedAnimals.add(animal.id);
    saveAnimalProgress();
    updateBlocStatsForAnimal(animal.id);
    
    // Vérifier et attribuer les récompenses
    checkAndAwardRewards();
    
    const categoryInfo = window.ANIMAL_CATEGORIES.find(c => c.id === animal.category);
    const icon = categoryInfo ? categoryInfo.icon : '🐾';
    
    modal.innerHTML = `
        <div class="animal-modal-content">
            <div class="animal-modal-header">
                <h2>${icon} ${animal.name}</h2>
                <button class="close-modal" onclick="closeAnimalModal()">&times;</button>
            </div>
            <div class="animal-modal-body">
                <img src="${animal.image || 'https://via.placeholder.com/400x300'}" 
                     alt="${animal.name}" 
                     class="animal-modal-image"
                     loading="lazy"
                     decoding="async"
                     onerror="this.src='https://via.placeholder.com/400x300?text=${encodeURIComponent(animal.name)}';">
                <div class="animal-modal-info">
                    <div class="info-section">
                        <h4>📝 Description</h4>
                        <p>${animal.description}</p>
                    </div>
                    <div class="info-section">
                        <h4>📊 Caractéristiques</h4>
                        <p><strong>Nom scientifique:</strong> ${animal.scientific}</p>
                        <p><strong>Origine:</strong> ${animal.origin || 'N/A'}</p>
                        <p><strong>Catégorie:</strong> ${categoryInfo ? categoryInfo.name : animal.category}</p>
                        ${animal.characteristics ? `
                            <p><strong>Taille:</strong> ${animal.characteristics.taille || 'N/A'}</p>
                            <p><strong>Poids:</strong> ${animal.characteristics.poids || 'N/A'}</p>
                            <p><strong>Espérance de vie:</strong> ${animal.characteristics.esperanceVie || 'N/A'}</p>
                        ` : ''}
                        ${animal.characteristics && animal.characteristics.temperature ? `
                            <p><strong>Température:</strong> ${animal.characteristics.temperature}</p>
                        ` : ''}
                    </div>
                    <div class="info-section">
                        <h4>🏠 Besoins</h4>
                        ${animal.needs ? `
                            <p><strong>Habitat:</strong> ${animal.needs.aquarium || animal.needs.habitat || animal.needs.espace || 'N/A'}</p>
                            <p><strong>Alimentation:</strong> ${animal.needs.alimentation || 'N/A'}</p>
                            <p><strong>Compatibilité:</strong> ${animal.needs.compatible || 'N/A'}</p>
                        ` : ''}
                    </div>
                    ${animal.funFact ? `
                        <div class="info-section">
                            <h4>💡 Le saviez-vous ?</h4>
                            <p>${animal.funFact}</p>
                        </div>
                    ` : ''}
                    ${animal.advice ? `
                        <div class="info-section">
                            <h4>💬 Conseil</h4>
                            <p>${animal.advice}</p>
                        </div>
                    ` : ''}
                    ${animal.regulation ? `
                        <div class="info-section">
                            <h4>⚖️ Réglementation</h4>
                            <p>${animal.regulation}</p>
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

function closeAnimalModal() {
    const modal = document.getElementById('animal-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    }
}

// ============================================
// SECTION QUIZ
// ============================================

function showAnimalQuizSetup() {
    const setupDiv = document.getElementById('animal-quiz-setup');
    const questionDiv = document.getElementById('animal-question');
    
    if (setupDiv) setupDiv.style.display = 'block';
    if (questionDiv) questionDiv.style.display = 'none';
}

function startAnimalQuiz() {
    const category = document.getElementById('animal-quiz-category').value;
    const bloc = document.getElementById('animal-quiz-bloc').value;
    const count = parseInt(document.getElementById('animal-quiz-count').value);
    const timeLimit = parseInt(document.getElementById('animal-quiz-time').value);
    
    // Sauvegarder les paramètres du quiz pour l'historique
    currentQuizCategory = category;
    currentQuizBloc = bloc;
    
    currentAnimalQuizQuestions = generateAnimalQuizQuestions(category, bloc, count);
    
    if (currentAnimalQuizQuestions.length === 0) {
        alert('Aucun animal disponible pour cette catégorie.');
        return;
    }
    
    currentAnimalQuizIndex = 0;
    animalQuizScore = 0;
    
    const setupDiv = document.getElementById('animal-quiz-setup');
    const questionDiv = document.getElementById('animal-question');
    
    if (setupDiv) setupDiv.style.display = 'none';
    if (questionDiv) questionDiv.style.display = 'block';
    
    displayAnimalQuestion(timeLimit);
}

function generateAnimalQuizQuestions(category, bloc, count) {
    let animals = [];
    
    if (category === 'all') {
        Object.values(window.ANIMALS_DB).forEach(catAnimals => {
            animals = animals.concat(catAnimals);
        });
    } else {
        animals = window.ANIMALS_DB[category] || [];
    }
    
    // Filtrer par bloc si sélectionné
    if (bloc !== 'all' && window.BLOCS) {
        animals = animals.filter(animal => {
            const animalBlocs = getAnimalBlocs(animal);
            return animalBlocs.includes(bloc);
        });
    }
    
    return shuffleArray(animals).slice(0, Math.min(count, animals.length));
}

function displayAnimalQuestion(timeLimit) {
    const animal = currentAnimalQuizQuestions[currentAnimalQuizIndex];
    
    document.getElementById('quiz-current').textContent = currentAnimalQuizIndex + 1;
    document.getElementById('quiz-total').textContent = currentAnimalQuizQuestions.length;
    
    const progress = ((currentAnimalQuizIndex) / currentAnimalQuizQuestions.length) * 100;
    const progressBar = document.getElementById('animal-quiz-progress');
    progressBar.style.width = `${progress}%`;
    
    // Appliquer la couleur selon le pourcentage
    progressBar.className = 'progress-bar-fill';
    if (progress < 33) {
        progressBar.classList.add('progress-low');
    } else if (progress < 66) {
        progressBar.classList.add('progress-medium');
    } else {
        progressBar.classList.add('progress-high');
    }
    
    timeLeftAnimal = timeLimit;
    document.getElementById('animal-timer').textContent = timeLeftAnimal;
    startAnimalTimer();
    
    const img = document.getElementById('quiz-animal-image');
    img.src = animal.image || 'https://via.placeholder.com/400x300';
    img.alt = animal.name;
    img.loading = 'lazy';
    img.decoding = 'async';
    
    displayAnimalOptions(animal);
    
    document.getElementById('animal-feedback').classList.remove('show');
    document.getElementById('animal-next-btn').classList.add('hidden');
}

function displayAnimalOptions(correctAnimal) {
    const optionsContainer = document.getElementById('animal-options');
    optionsContainer.innerHTML = '';
    
    const allAnimals = [];
    Object.values(window.ANIMALS_DB).forEach(catAnimals => {
        allAnimals.push(...catAnimals);
    });
    
    const sameCategoryAnimals = allAnimals.filter(a => a.category === correctAnimal.category && a.id !== correctAnimal.id);
    const wrongOptions = shuffleArray(sameCategoryAnimals).slice(0, 3).map(a => a.name);
    
    // Créer toutes les options et les mélanger VRAIMENT aléatoirement
    const allOptions = [correctAnimal.name, ...wrongOptions];
    // Méthode alternative de mélange pour garantir l'aléatoire
    const shuffledOptions = [...allOptions].sort(() => Math.random() - 0.5);
    
    shuffledOptions.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'animal-option';
        optionElement.textContent = option;
        optionElement.onclick = () => selectAnimalOption(option, correctAnimal);
        optionsContainer.appendChild(optionElement);
    });
}

function selectAnimalOption(selectedOption, correctAnimal) {
    const options = document.querySelectorAll('.animal-option');
    options.forEach(opt => opt.classList.add('disabled'));
    
    const isCorrect = selectedOption === correctAnimal.name;
    
    if (isCorrect) {
        animalQuizScore++;
        options.forEach(opt => {
            if (opt.textContent === correctAnimal.name) {
                opt.classList.add('correct');
            }
        });
    } else {
        options.forEach(opt => {
            if (opt.textContent === selectedOption) {
                opt.classList.add('incorrect');
            }
            if (opt.textContent === correctAnimal.name) {
                opt.classList.add('correct');
            }
        });
    }
    
    stopAnimalTimer();
    
    const feedback = document.getElementById('animal-feedback');
    feedback.innerHTML = `
        <strong>${isCorrect ? '✅ Bonne réponse !' : '❌ Mauvaise réponse'}</strong>
        <p><strong>C'est un(e) ${correctAnimal.name} (${correctAnimal.scientific})</strong></p>
        <div class="animal-explanation">
            <h4>📝 Description:</h4>
            <p>${correctAnimal.description}</p>
        </div>
    `;
    feedback.className = `animal-quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedback.classList.add('show');
    
    document.getElementById('animal-next-btn').classList.remove('hidden');
    
    viewedAnimals.add(correctAnimal.id);
    saveAnimalProgress();
}

function nextAnimalQuestion() {
    currentAnimalQuizIndex++;
    
    if (currentAnimalQuizIndex < currentAnimalQuizQuestions.length) {
        displayAnimalQuestion(parseInt(document.getElementById('animal-quiz-time').value));
    } else {
        showAnimalQuizResults();
    }
}

function showAnimalQuizResults() {
    stopAnimalTimer();
    
    const scorePercent = Math.round((animalQuizScore / currentAnimalQuizQuestions.length) * 100);
    
    // Ajouter le quiz à l'historique pour les récompenses
    addQuizToHistory(animalQuizScore, currentAnimalQuizQuestions.length);
    
    const quizDiv = document.getElementById('quiz');
    quizDiv.innerHTML = `
        <h2>🎉 Résultats du Quiz</h2>
        <div class="results-container" style="max-width: 600px; margin: 0 auto;">
            <div class="score-circle" style="--score-percent: ${scorePercent}%">
                <div class="score-text">${scorePercent}%</div>
            </div>
            <div class="results-summary">
                <div class="stat-card">
                    <div class="stat-number">${animalQuizScore}</div>
                    <div class="stat-label">Bonnes réponses</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${currentAnimalQuizQuestions.length - animalQuizScore}</div>
                    <div class="stat-label">Mauvaises réponses</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${currentAnimalQuizQuestions.length}</div>
                    <div class="stat-label">Questions</div>
                </div>
            </div>
            ${scorePercent === 100 ? '<div class="perfect-score-badge" style="text-align: center; margin: 1rem 0;">🌟 Score Parfait ! 🌟</div>' : ''}
            <div class="text-center" style="margin-top: 2rem;">
                <button class="btn" onclick="showAnimalQuizSetup()">Nouveau Quiz</button>
                <button class="btn btn-secondary" onclick="showAnimalSection('learning')" style="margin-left: 1rem;">Retour</button>
            </div>
        </div>
    `;
    
    updateAnimalStats();
}

function startAnimalTimer() {
    stopAnimalTimer();
    
    const timeLimit = parseInt(document.getElementById('animal-quiz-time').value);
    timeLeftAnimal = timeLimit;
    
    animalTimer = setInterval(() => {
        timeLeftAnimal--;
        document.getElementById('animal-timer').textContent = timeLeftAnimal;
        
        if (timeLeftAnimal <= 0) {
            stopAnimalTimer();
            const options = document.querySelectorAll('.animal-option');
            if (options.length > 0) {
                const randomOption = options[Math.floor(Math.random() * options.length)];
                randomOption.click();
            }
        }
    }, 1000);
}

function stopAnimalTimer() {
    if (animalTimer) {
        clearInterval(animalTimer);
        animalTimer = null;
    }
}

// ============================================
// SECTION COMPARAISON
// ============================================

function displayComparisonCategories() {
    const container = document.getElementById('comparison-categories');
    if (!container) return;
    
    if (!window.ANIMAL_CATEGORIES) {
        container.innerHTML = '<p style="text-align: center; color: #f00;">Erreur : données non chargées</p>';
        return;
    }
    
    container.innerHTML = '';
    
    window.ANIMAL_CATEGORIES.forEach(category => {
        if (category.id !== 'all') {
            const card = document.createElement('div');
            card.className = 'group-card';
            card.onclick = () => displayComparisonTable(category.id);
            
            const icon = document.createElement('div');
            icon.className = 'group-icon';
            icon.textContent = category.icon;
            card.appendChild(icon);
            
            const title = document.createElement('h4');
            title.textContent = category.name;
            card.appendChild(title);
            
            const description = document.createElement('p');
            description.textContent = category.description || 'Comparer les espèces';
            card.appendChild(description);
            
            const animalCount = window.ANIMALS_DB[category.id] ? window.ANIMALS_DB[category.id].length : 0;
            const stat = document.createElement('div');
            stat.className = 'group-stat';
            stat.textContent = `${animalCount} espèces`;
            card.appendChild(stat);
            
            container.appendChild(card);
        }
    });
}

function displayComparisonTable(categoryId) {
    const container = document.getElementById('comparison-table-container');
    if (!container) return;
    
    container.innerHTML = '';
    const animals = window.ANIMALS_DB[categoryId] || [];
    
    if (animals.length === 0) {
        container.innerHTML = '<p>Pas d\'animaux dans cette catégorie.</p>';
        return;
    }
    
    const categoryInfo = window.ANIMAL_CATEGORIES.find(c => c.id === categoryId);
    const title = document.createElement('h3');
    title.textContent = `Comparaison: ${categoryInfo ? categoryInfo.name : categoryId}`;
    container.appendChild(title);
    
    const table = document.createElement('table');
    table.className = 'comparison-table';
    
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    headerRow.innerHTML = '<th class="sticky-col">Caractéristiques</th>' + animals.map(a => `<th>${a.name}</th>`).join('');
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    const tbody = document.createElement('tbody');
    
    // Caracteristiques
    const charMap = {
        'Taille': 'taille',
        'Poids': 'poids',
        'Espérance de vie': 'esperanceVie',
        'Tempérament': 'temperament'
    };
    ['Taille', 'Poids', 'Espérance de vie', 'Tempérament'].forEach(char => {
        const row = document.createElement('tr');
        const key = charMap[char] || char.toLowerCase().replace(/\s+/g, '').replace('é', 'e');
        row.innerHTML = `<td class="sticky-col">${char}</td>` + animals.map(a => {
            const value = a.characteristics && a.characteristics[key] ? a.characteristics[key] : 'N/A';
            return `<td>${value || 'N/A'}</td>`;
        }).join('');
        tbody.appendChild(row);
    });
    
    // Origine
    const originRow = document.createElement('tr');
    originRow.innerHTML = `<td class="sticky-col">Origine</td>` + animals.map(a => {
        return `<td>${a.origin || 'N/A'}</td>`;
    }).join('');
    tbody.appendChild(originRow);
    
    // Besoins
    ['Alimentation', 'Espace', 'Exercice'].forEach(need => {
        const row = document.createElement('tr');
        row.innerHTML = `<td class="sticky-col">${need}</td>` + animals.map(a => {
            const value = a.needs ? a.needs[need.toLowerCase()] : 'N/A';
            return `<td>${value || 'N/A'}</td>`;
        }).join('');
        tbody.appendChild(row);
    });
    
    table.appendChild(tbody);
    container.appendChild(table);
}

// ============================================
// SECTION GROUPES
// ============================================

function displayAnimalGroups() {
    const container = document.getElementById('animal-groups');
    if (!container) return;
    
    if (!window.ANIMAL_CATEGORIES) {
        container.innerHTML = '<p style="text-align: center; color: #f00;">Erreur : données non chargées</p>';
        return;
    }
    
    container.innerHTML = '';
    
    window.ANIMAL_CATEGORIES.forEach(category => {
        if (category.id !== 'all') {
            const card = document.createElement('div');
            card.className = 'group-card';
            card.onclick = () => {
                currentAnimalCategory = category.id;
                showAnimalSection('learning');
            };
            
            const icon = document.createElement('div');
            icon.className = 'group-icon';
            icon.textContent = category.icon;
            card.appendChild(icon);
            
            const title = document.createElement('h4');
            title.textContent = category.name;
            card.appendChild(title);
            
            const description = document.createElement('p');
            description.textContent = category.description || 'Découvrir les espèces';
            card.appendChild(description);
            
            const animalCount = window.ANIMALS_DB[category.id] ? window.ANIMALS_DB[category.id].length : 0;
            const stat = document.createElement('div');
            stat.className = 'group-stat';
            stat.textContent = `${animalCount} espèces`;
            card.appendChild(stat);
            
            container.appendChild(card);
        }
    });
}

// ============================================
// STATISTIQUES
// ============================================

function updateAnimalStats() {
    const totalAnimals = Object.values(window.ANIMALS_DB).reduce((sum, animals) => sum + animals.length, 0);
    const viewedCount = viewedAnimals.size;
    const masteryPercent = totalAnimals > 0 ? Math.round((viewedCount / totalAnimals) * 100) : 0;
    
    const totalEl = document.getElementById('total-animals');
    const viewedEl = document.getElementById('animals-viewed');
    const masteryEl = document.getElementById('mastery-percent');
    
    if (totalEl) totalEl.textContent = totalAnimals;
    if (viewedEl) viewedEl.textContent = viewedCount;
    if (masteryEl) masteryEl.textContent = `${masteryPercent}%`;
    
    // Mettre à jour le tableau de bord
    if (typeof displayDashboard === 'function') {
        displayDashboard();
    }
}

// ============================================
// STATISTIQUES PAR BLOC
// ============================================

// Initialiser les statistiques par bloc
function initBlocStats() {
    if (!window.BLOCS) return;
    
    window.BLOCS.forEach(bloc => {
        if (!viewedAnimalsByBloc[bloc.id]) {
            viewedAnimalsByBloc[bloc.id] = {
                viewed: new Set(),
                total: 0
            };
        }
    });
    
    // Compter le nombre total d'animaux par bloc
    Object.values(window.ANIMALS_DB).forEach(categoryAnimals => {
        categoryAnimals.forEach(animal => {
            const animalBlocs = getAnimalBlocs(animal);
            animalBlocs.forEach(blocId => {
                if (viewedAnimalsByBloc[blocId]) {
                    viewedAnimalsByBloc[blocId].total++;
                }
            });
        });
    });
}

// Obtenir les blocs d'un animal
function getAnimalBlocs(animal) {
    // Vérifier d'abord si l'animal a des blocs définis directement
    if (animal.blocs && Array.isArray(animal.blocs)) {
        return animal.blocs;
    }
    
    // Vérifier si l'animal a des blocs spécifiques dans SPECIFIC_ANIMAL_BLOCS
    if (SPECIFIC_ANIMAL_BLOCS && SPECIFIC_ANIMAL_BLOCS[animal.id]) {
        return SPECIFIC_ANIMAL_BLOCS[animal.id];
    }
    
    // Si pas de blocs définis, utiliser les blocs par défaut de la catégorie
    if (CATEGORY_BLOCS && CATEGORY_BLOCS[animal.category]) {
        return CATEGORY_BLOCS[animal.category];
    }
    
    // Bloc par défaut
    return ["BC06"];
}

// Charger les statistiques par bloc depuis le localStorage
function loadBlocStats() {
    const savedStats = localStorage.getItem('tcvaBlocStats');
    if (savedStats) {
        try {
            const stats = JSON.parse(savedStats);
            viewedAnimalsByBloc = {};
            Object.keys(stats).forEach(blocId => {
                viewedAnimalsByBloc[blocId] = {
                    viewed: new Set(stats[blocId].viewed || []),
                    total: stats[blocId].total || 0
                };
            });
        } catch (e) {
            console.error('Erreur de chargement des stats par bloc:', e);
            viewedAnimalsByBloc = {};
        }
    } else {
        viewedAnimalsByBloc = {};
    }
    
    initBlocStats();
}

// Sauvegarder les statistiques par bloc
function saveBlocStats() {
    const stats = {};
    Object.keys(viewedAnimalsByBloc).forEach(blocId => {
        stats[blocId] = {
            viewed: Array.from(viewedAnimalsByBloc[blocId].viewed),
            total: viewedAnimalsByBloc[blocId].total
        };
    });
    localStorage.setItem('tcvaBlocStats', JSON.stringify(stats));
}

// Mettre à jour les statistiques par bloc pour un animal
function updateBlocStatsForAnimal(animalId) {
    const animal = findAnimalById(animalId);
    if (!animal) return;
    
    const animalBlocs = getAnimalBlocs(animal);
    animalBlocs.forEach(blocId => {
        if (viewedAnimalsByBloc[blocId]) {
            viewedAnimalsByBloc[blocId].viewed.add(animalId);
        }
    });
    
    saveBlocStats();
    displayBlocStats();
}

// Trouver un animal par son ID
function findAnimalById(animalId) {
    for (const category of Object.keys(window.ANIMALS_DB)) {
        const animal = window.ANIMALS_DB[category].find(a => a.id === animalId);
        if (animal) return animal;
    }
    return null;
}

// Afficher les statistiques par bloc
function displayBlocStats() {
    const container = document.getElementById('bloc-stats-grid');
    if (!container || !window.BLOCS) return;
    
    container.innerHTML = '';
    
    window.BLOCS.forEach(bloc => {
        const blocData = viewedAnimalsByBloc[bloc.id] || { viewed: new Set(), total: 0 };
        const viewedCount = blocData.viewed.size;
        const total = blocData.total;
        const percent = total > 0 ? Math.round((viewedCount / total) * 100) : 0;
        
        const card = document.createElement('div');
        card.className = 'bloc-stat-card';
        
        card.innerHTML = `
            <div class="bloc-stat-header">
                <span class="bloc-icon">${bloc.icon}</span>
                <h4>${bloc.name}</h4>
            </div>
            <div class="bloc-stat-info">
                <div class="bloc-stat-progress">
                    <div class="bloc-progress-bar" style="width: ${percent}%" data-percent="${percent}"></div>
                </div>
                <div class="bloc-stat-numbers">
                    <span class="bloc-viewed">${viewedCount}/${total}</span>
                    <span class="bloc-percent">${percent}%</span>
                </div>
            </div>
            <div class="bloc-stat-description">${bloc.description}</div>
        `;
        
        container.appendChild(card);
    });
    
    // Mettre à jour le tableau de bord
    if (typeof displayDashboard === 'function') {
        displayDashboard();
    }
}

// ============================================
// TABLEAU DE BORD
// ============================================

// Variables pour les graphiques
let categoryChart = null;
let blocChart = null;

// Variable pour stocker les animaux actuellement comparés
let currentComparisonAnimals = [];

// Initialiser le tableau de bord
function initDashboard() {
    // Vérifier que Chart.js est chargé
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js non chargé. Les graphiques ne seront pas affichés.');
        return;
    }
    
    // Initialiser les graphiques
    createCategoryChart();
    createBlocChart();
    displayDashboard();
}

// Obtenir les options Chart.js avec couleurs adaptées au mode sombre
function getChartOptions(type = 'bar') {
    const isDarkMode = document.body.classList.contains('dark-mode');
    const textColor = isDarkMode ? '#f0f0f0' : '#666';
    const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    const tooltipBg = isDarkMode ? '#1a1a1a' : 'rgba(0, 0, 0, 0.8)';
    const tooltipBorder = isDarkMode ? '#444' : '#ddd';
    
    return {
        responsive: true,
        maintainAspectRatio: false,
        color: textColor,
        font: {
            size: 12
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    color: textColor
                },
                grid: {
                    color: gridColor
                }
            },
            x: {
                ticks: {
                    color: textColor
                },
                grid: {
                    color: gridColor
                }
            }
        },
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            },
            tooltip: {
                backgroundColor: tooltipBg,
                titleColor: textColor,
                bodyColor: textColor,
                borderColor: tooltipBorder,
                borderWidth: 1
            }
        }
    };
}

// Créer le graphique de répartition par catégorie
function createCategoryChart() {
    if (typeof Chart === 'undefined' || !window.ANIMALS_DB) return;
    
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;
    
    // Compter les animaux par catégorie
    const categories = Object.keys(window.ANIMALS_DB);
    const viewedByCategory = {};
    const totalByCategory = {};
    
    categories.forEach(category => {
        const animals = window.ANIMALS_DB[category];
        totalByCategory[category] = animals.length;
        viewedByCategory[category] = animals.filter(a => viewedAnimals.has(a.id)).length;
    });
    
    const labels = categories.map(cat => {
        const catObj = window.ANIMAL_CATEGORIES.find(c => c.id === cat);
        return catObj ? catObj.name : cat;
    });
    
    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Animaux étudiés',
                data: categories.map(cat => viewedByCategory[cat]),
                backgroundColor: 'rgba(76, 175, 80, 0.7)',
                borderColor: 'rgba(76, 175, 80, 1)',
                borderWidth: 1
            },
            {
                label: 'Animaux restants',
                data: categories.map(cat => totalByCategory[cat] - viewedByCategory[cat]),
                backgroundColor: 'rgba(244, 67, 54, 0.7)',
                borderColor: 'rgba(244, 67, 54, 1)',
                borderWidth: 1
            }
        ]
    };
    
    // Obtenir les options de base adaptées au mode sombre
    const baseOptions = getChartOptions('bar');
    
    const config = {
        type: 'bar',
        data: data,
        options: {
            ...baseOptions,
            scales: {
                ...baseOptions.scales,
                y: {
                    ...baseOptions.scales.y,
                    beginAtZero: true,
                    ticks: {
                        ...baseOptions.scales.y.ticks,
                        stepSize: 1
                    }
                }
            },
            plugins: {
                ...baseOptions.plugins,
                legend: {
                    ...baseOptions.plugins.legend,
                    position: 'top'
                },
                tooltip: {
                    ...baseOptions.plugins.tooltip,
                    callbacks: {
                        afterBody: function(context) {
                            const category = context[0].label;
                            const total = totalByCategory[category.toLowerCase()] || 0;
                            const viewed = viewedByCategory[category.toLowerCase()] || 0;
                            const percent = total > 0 ? Math.round((viewed / total) * 100) : 0;
                            return `Total: ${total} | Étudiés: ${viewed} | ${percent}%`;
                        }
                    }
                }
            }
        }
    };
    
    // Détruire l'ancien graphique s'il existe
    if (categoryChart) {
        categoryChart.destroy();
    }
    
    categoryChart = new Chart(ctx, config);
}

// Créer le graphique de progression par bloc
function createBlocChart() {
    if (typeof Chart === 'undefined' || !window.BLOCS) return;
    
    const ctx = document.getElementById('blocChart');
    if (!ctx) return;
    
    const labels = window.BLOCS.map(bloc => bloc.name);
    const data = window.BLOCS.map(bloc => {
        const blocData = viewedAnimalsByBloc[bloc.id] || { viewed: new Set(), total: 0 };
        const percent = blocData.total > 0 ? Math.round((blocData.viewed.size / blocData.total) * 100) : 0;
        return percent;
    });
    
    const backgroundColors = data.map(percent => {
        if (percent >= 75) return 'rgba(76, 175, 80, 0.7)';
        if (percent >= 50) return 'rgba(255, 193, 7, 0.7)';
        if (percent >= 25) return 'rgba(255, 152, 0, 0.7)';
        return 'rgba(244, 67, 54, 0.7)';
    });
    
    const borderColors = data.map(percent => {
        if (percent >= 75) return 'rgba(76, 175, 80, 1)';
        if (percent >= 50) return 'rgba(255, 193, 7, 1)';
        if (percent >= 25) return 'rgba(255, 152, 0, 1)';
        return 'rgba(244, 67, 54, 1)';
    });
    
    // Obtenir les options de base adaptées au mode sombre
    const baseOptions = getChartOptions('bar');
    
    const config = {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Progression (%)',
                data: data,
                backgroundColor: backgroundColors,
                borderColor: borderColors,
                borderWidth: 1
            }]
        },
        options: {
            ...baseOptions,
            scales: {
                ...baseOptions.scales,
                y: {
                    ...baseOptions.scales.y,
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        ...baseOptions.scales.y.ticks,
                        stepSize: 25
                    }
                }
            },
            plugins: {
                ...baseOptions.plugins,
                legend: {
                    ...baseOptions.plugins.legend,
                    display: false
                },
                tooltip: {
                    ...baseOptions.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            return `${context.parsed.y}% de maîtrise`;
                        },
                        afterBody: function(context) {
                            const blocId = window.BLOCS[context[0].dataIndex].id;
                            const blocData = viewedAnimalsByBloc[blocId] || { viewed: new Set(), total: 0 };
                            return `Animaux: ${blocData.viewed.size}/${blocData.total}`;
                        }
                    }
                }
            }
        }
    };
    
    // Détruire l'ancien graphique s'il existe
    if (blocChart) {
        blocChart.destroy();
    }
    
    blocChart = new Chart(ctx, config);
}

// Afficher le Quiz par Bloc
function showBlocQuizSection() {
    // Masquer toutes les sections d'animaux
    const sections = document.querySelectorAll('.animal-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Afficher la section bloc-quiz
    const blocQuizSection = document.getElementById('bloc-quiz');
    if (blocQuizSection) {
        blocQuizSection.classList.add('active');
    }
    
    // Fermer le menu burger
    closeBurgerMenu();
    
    // Mettre à jour l'état actif du menu
    updateNavActiveState('bloc-quiz');
    
    displayBlocQuizGrid();
    displayBlocQuizStats();
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Afficher la grille de sélection des blocs pour le quiz
function displayBlocQuizGrid() {
    const container = document.getElementById('bloc-quiz-grid');
    if (!container || !window.BLOCS) return;
    
    container.innerHTML = '';
    
    window.BLOCS.forEach(bloc => {
        const card = document.createElement('div');
        card.className = 'quiz-bloc-card';
        card.onclick = () => startBlocQuiz(bloc.id);
        
        // Obtenir les statistiques pour ce bloc
        const stats = quizStats[bloc.id] || { count: 0, totalScore: 0, perfectCount: 0 };
        const avgScore = stats.count > 0 ? Math.round(stats.totalScore / stats.count) : 0;
        
        card.innerHTML = `
            <div class="bloc-icon">${bloc.icon}</div>
            <h4>${bloc.name}</h4>
            <div class="quiz-bloc-stats">
                <small>${stats.count} quiz</small>
                ${stats.perfectCount > 0 ? '<span style="color: #FFD700; margin-left: 0.5rem;">⭐ ' + stats.perfectCount + ' parfait</span>' : ''}
                ${stats.count > 0 ? '<br><small>Moyenne: ' + avgScore + '%</small>' : ''}
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Démarrer un quiz pour un bloc spécifique
function startBlocQuiz(blocId) {
    currentQuizBloc = blocId;
    currentQuizCategory = 'all';
    
    // Remplir les champs du quiz
    document.getElementById('animal-quiz-category').value = 'all';
    document.getElementById('animal-quiz-bloc').value = blocId;
    
    // Démarrer le quiz
    showAnimalSection('quiz');
    startAnimalQuiz();
}

// Afficher l'historique des quiz
function showQuizHistory() {
    // Masquer toutes les sections d'animaux
    const sections = document.querySelectorAll('.animal-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Afficher la section quiz-history
    const quizHistorySection = document.getElementById('quiz-history');
    if (quizHistorySection) {
        quizHistorySection.classList.add('active');
    }
    
    // Fermer le menu burger
    closeBurgerMenu();
    
    // Mettre à jour l'état actif du menu
    updateNavActiveState('quiz-history');
    
    displayQuizHistory();
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Afficher la liste des quiz de l'historique
function displayQuizHistory() {
    const container = document.getElementById('quiz-history-list');
    const summaryContainer = document.getElementById('quiz-history-summary');
    const filter = document.getElementById('quiz-history-filter')?.value || 'all';
    
    if (!container) return;
    
    container.innerHTML = '';
    
    // Filtrer l'historique
    let filteredHistory = [...quizHistory];
    
    switch (filter) {
        case 'perfect':
            filteredHistory = filteredHistory.filter(q => q.isPerfect);
            break;
        case 'recent':
            filteredHistory = filteredHistory.slice(-10);
            break;
    }
    
    // Calculer les statistiques pour le résumé
    const totalQuiz = filteredHistory.length;
    const perfectQuiz = filteredHistory.filter(q => q.isPerfect).length;
    const avgScore = totalQuiz > 0 ? 
        Math.round(filteredHistory.reduce((sum, q) => sum + q.percent, 0) / totalQuiz) : 0;
    
    // Afficher le résumé
    if (summaryContainer) {
        summaryContainer.innerHTML = `
            <div class="quiz-history-stats">
                <div class="quiz-stat-item">
                    <div class="quiz-stat-number">${totalQuiz}</div>
                    <div class="quiz-stat-label">Quiz totaux</div>
                </div>
                <div class="quiz-stat-item">
                    <div class="quiz-stat-number">${perfectQuiz}</div>
                    <div class="quiz-stat-label">Parfaits ⭐</div>
                </div>
                <div class="quiz-stat-item">
                    <div class="quiz-stat-number">${avgScore}%</div>
                    <div class="quiz-stat-label">Moyenne</div>
                </div>
            </div>
        `;
    }
    
    if (filteredHistory.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Aucun quiz trouvé. Passez un quiz pour commencer !</p>';
        return;
    }
    
    // Trier par date (plus récent en premier)
    filteredHistory.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Afficher chaque quiz
    filteredHistory.forEach((quiz, index) => {
        const quizCard = document.createElement('div');
        quizCard.className = `quiz-history-card ${quiz.isPerfect ? 'perfect' : ''}`;
        
        const date = new Date(quiz.date);
        const dateStr = date.toLocaleDateString('fr-FR') + ' ' + date.toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'});
        
        quizCard.innerHTML = `
            <div class="quiz-history-header-card">
                <div class="quiz-history-info">
                    <strong>Quiz #${totalQuiz - index}</strong>
                    <span style="color: #666; margin-left: 1rem;">${dateStr}</span>
                </div>
                <div class="quiz-history-category">
                    ${quiz.category !== 'all' ? getCategoryDisplayName(quiz.category) + ' ' : ''}
                    ${quiz.bloc !== 'all' ? window.BLOCS.find(b => b.id === quiz.bloc)?.icon + ' ' + window.BLOCS.find(b => b.id === quiz.bloc)?.name : 'Tous les blocs'}
                </div>
            </div>
            <div class="quiz-history-body">
                <div class="quiz-history-score">
                    <div class="score-display">${quiz.score}/${quiz.total}</div>
                    <div class="score-percent">${quiz.percent}%</div>
                </div>
                <div class="quiz-history-progress">
                    <div class="quiz-progress-bar" style="width: ${quiz.percent}%; background: ${quiz.percent >= 80 ? '#4CAF50' : quiz.percent >= 60 ? '#FFD700' : quiz.percent >= 40 ? '#FF9800' : '#F44336'};"></div>
                </div>
                ${quiz.isPerfect ? '<div class="perfect-badge">⭐ Score Parfait !</div>' : ''}
            </div>
        `;
        
        container.appendChild(quizCard);
    });
}

// ============================================
// COMPARAISON PERSONNALISÉE
// ============================================

// Basculer entre les onglets de comparaison
function switchComparisonTab(tab) {
    document.querySelectorAll('.comparison-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    document.querySelectorAll('.comparison-tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`comparison-${tab}-tab`).classList.add('active');
    
    if (tab === 'custom') {
        prepareCustomComparison();
    }
}

// Préparer la comparaison personnalisée
function prepareCustomComparison() {
    selectedAnimalsForComparison.clear();
    
    allAnimalsForComparison = [];
    Object.values(window.ANIMALS_DB).forEach(categoryAnimals => {
        allAnimalsForComparison.push(...categoryAnimals);
    });
    
    displayAnimalSelectionGrid();
    updateSelectedAnimalsPreview();
}

// Afficher la grille de sélection des animaux
function displayAnimalSelectionGrid(searchTerm = '') {
    const container = document.getElementById('animal-selection-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    let filteredAnimals = [...allAnimalsForComparison];
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredAnimals = filteredAnimals.filter(animal => 
            animal.name.toLowerCase().includes(term) ||
            animal.scientific.toLowerCase().includes(term) ||
            animal.id.toLowerCase().includes(term)
        );
    }
    
    const categories = {};
    filteredAnimals.forEach(animal => {
        if (!categories[animal.category]) {
            categories[animal.category] = [];
        }
        categories[animal.category].push(animal);
    });
    
    Object.entries(categories).forEach(([category, animals]) => {
        const categoryHeader = document.createElement('div');
        categoryHeader.className = 'animal-selection-category-header';
        categoryHeader.innerHTML = `<h4>${getCategoryDisplayName(category)}</h4>`;
        container.appendChild(categoryHeader);
        
        const categoryGrid = document.createElement('div');
        categoryGrid.className = 'animal-selection-category-grid';
        
        animals.forEach(animal => {
            const card = createAnimalSelectionCard(animal);
            categoryGrid.appendChild(card);
        });
        
        container.appendChild(categoryGrid);
    });
    
    if (filteredAnimals.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Aucun animal trouvé.</p>';
    }
}

// Créer une carte de sélection d'animal
function createAnimalSelectionCard(animal) {
    const card = document.createElement('div');
    card.className = 'animal-selection-card';
    card.id = `selection-${animal.id}`;
    
    const isSelected = selectedAnimalsForComparison.has(animal.id);
    const isDisabled = selectedAnimalsForComparison.size >= 4 && !isSelected;
    
    card.innerHTML = `
        <div class="animal-selection-image">
            <img src="${animal.image || 'https://via.placeholder.com/100x100'}" 
                 alt="${animal.name}" 
                 loading="lazy"
                 decoding="async">
        </div>
        <div class="animal-selection-info">
            <div class="animal-selection-name">${animal.icon} ${animal.name}</div>
            <div class="animal-selection-category">${getCategoryDisplayName(animal.category)}</div>
        </div>
        <div class="animal-selection-checkbox">
            <input type="checkbox" 
                   id="select-${animal.id}" 
                   ${isSelected ? 'checked' : ''}
                   ${isDisabled ? 'disabled' : ''}
                   onchange="toggleAnimalSelection('${animal.id}')">
            <label for="select-${animal.id}"></label>
        </div>
    `;
    
    if (isSelected) {
        card.classList.add('selected');
    }
    if (isDisabled) {
        card.classList.add('disabled');
    }
    
    return card;
}

// Basculer la sélection d'un animal
function toggleAnimalSelection(animalId) {
    if (selectedAnimalsForComparison.has(animalId)) {
        selectedAnimalsForComparison.delete(animalId);
    } else {
        if (selectedAnimalsForComparison.size < 4) {
            selectedAnimalsForComparison.add(animalId);
        }
    }
    
    displayAnimalSelectionGrid(document.getElementById('custom-comparison-search')?.value || '');
    updateSelectedAnimalsPreview();
}

// Filtrer les animaux pour la comparaison personnalisée
function filterAnimalsForCustomComparison() {
    const searchTerm = document.getElementById('custom-comparison-search')?.value || '';
    displayAnimalSelectionGrid(searchTerm);
}

// Mettre à jour l'aperçu des animaux sélectionnés
function updateSelectedAnimalsPreview() {
    const container = document.getElementById('selected-animals-preview');
    const btn = document.getElementById('custom-comparison-btn');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    if (selectedAnimalsForComparison.size === 0) {
        container.innerHTML = '<p style="color: #999; font-style: italic;">Aucun animal sélectionné (max 4)</p>';
        if (btn) btn.disabled = true;
        return;
    }
    
    const selectedAnimals = [];
    allAnimalsForComparison.forEach(animal => {
        if (selectedAnimalsForComparison.has(animal.id)) {
            selectedAnimals.push(animal);
        }
    });
    
    const chipsContainer = document.createElement('div');
    chipsContainer.className = 'selected-animals-chips';
    
    selectedAnimals.forEach(animal => {
        const chip = document.createElement('div');
        chip.className = 'animal-chip';
        chip.innerHTML = `
            ${animal.icon} ${animal.name}
            <span class="remove-chip" onclick="selectedAnimalsForComparison.delete('${animal.id}'); updateSelectedAnimalsPreview(); displayAnimalSelectionGrid(document.getElementById('custom-comparison-search')?.value || '');">✕</span>
        `;
        chipsContainer.appendChild(chip);
    });
    
    container.appendChild(chipsContainer);
    
    if (btn) {
        btn.disabled = selectedAnimalsForComparison.size < 2;
    }
}

// Générer la comparaison personnalisée
function generateCustomComparison() {
    console.log('generateCustomComparison called');
    console.log('selectedAnimalsForComparison:', selectedAnimalsForComparison);
    console.log('selectedAnimalsForComparison.size:', selectedAnimalsForComparison.size);
    
    if (selectedAnimalsForComparison.size < 2) {
        alert('Veuillez sélectionner au moins 2 animaux à comparer.');
        return;
    }
    
    const selectedAnimals = [];
    allAnimalsForComparison.forEach(animal => {
        if (selectedAnimalsForComparison.has(animal.id)) {
            selectedAnimals.push(animal);
        }
    });
    
    console.log('Selected animals for comparison:', selectedAnimals);
    
    displayCustomComparisonResult(selectedAnimals);
}

// Afficher le résultat de la comparaison personnalisée
function displayCustomComparisonResult(animals) {
    console.log('displayCustomComparisonResult called with animals:', animals);
    
    const container = document.getElementById('custom-comparison-result');
    if (!container) {
        console.error('Container custom-comparison-result not found!');
        return;
    }
    
    // Stocker les animaux actuellement comparés
    currentComparisonAnimals = animals;
    console.log('currentComparisonAnimals set to:', currentComparisonAnimals);
    
    container.innerHTML = '';
    
    const tableContainer = document.createElement('div');
    tableContainer.className = 'custom-comparison-table-container';
    
    const table = document.createElement('table');
    table.className = 'comparison-table custom-comparison-table';
    
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    headerRow.innerHTML = `<th>Caractéristique</th>${animals.map(animal => `<th>${animal.icon} ${animal.name}</th>`).join('')}`;
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    const tbody = document.createElement('tbody');
    addComparisonRow(tbody, 'Catégorie', animals, a => getCategoryDisplayName(a.category));
    addComparisonRow(tbody, 'Nom scientifique', animals, a => a.scientific);
    addComparisonRow(tbody, 'Origine', animals, a => a.origin);
    addComparisonRow(tbody, 'Taille', animals, a => a.characteristics.taille);
    addComparisonRow(tbody, 'Poids', animals, a => a.characteristics.poids);
    addComparisonRow(tbody, 'Espérance de vie', animals, a => a.characteristics.esperanceVie);
    addComparisonRow(tbody, 'Alimentation', animals, a => a.needs.alimentation);
    addComparisonRow(tbody, 'Espace requis', animals, a => a.needs.espace);
    addComparisonRow(tbody, 'Exercice', animals, a => a.needs.exercice);
    addComparisonRow(tbody, 'Tempérament', animals, a => a.behavior.temperament);
    addComparisonRow(tbody, 'Enfants', animals, a => a.behavior.compatibility.children);
    addComparisonRow(tbody, 'Autres chiens', animals, a => a.behavior.compatibility.otherDogs);
    addComparisonRow(tbody, 'Réglementation', animals, a => a.regulation);
    addComparisonRow(tbody, 'Blocs', animals, a => a.bloc.join(', '));
    
    table.appendChild(tbody);
    tableContainer.appendChild(table);
    container.appendChild(tableContainer);
    
    const exportBtn = document.createElement('div');
    exportBtn.style.cssText = 'text-align: center; margin-top: 1.5rem;';
    exportBtn.innerHTML = '<button class="btn btn-secondary" onclick="exportCustomComparisonPDF()">📄 Exporter la Comparaison</button>';
    container.appendChild(exportBtn);
}

// Ajouter une ligne au tableau de comparaison
function addComparisonRow(tbody, label, animals, valueFn) {
    const row = document.createElement('tr');
    const labelCell = document.createElement('td');
    labelCell.textContent = label;
    labelCell.style.fontWeight = 'bold';
    row.appendChild(labelCell);
    
    animals.forEach(animal => {
        const valueCell = document.createElement('td');
        const value = valueFn(animal);
        
        if (Array.isArray(value)) {
            valueCell.innerHTML = value.map(v => `• ${v}`).join('<br>');
        } else if (value && value.length > 50) {
            valueCell.textContent = value.substring(0, 50) + '...';
            valueCell.title = value;
        } else {
            valueCell.textContent = value || '-';
        }
        
        row.appendChild(valueCell);
    });
    
    tbody.appendChild(row);
}

// Export de la comparaison personnalisée en PDF
async function exportCustomComparisonPDF() {
    const selectedAnimals = currentComparisonAnimals;
    if (!selectedAnimals || selectedAnimals.length < 2) {
        alert('Veuillez sélectionner au moins 2 animaux à comparer.');
        return;
    }

    const JsPDF = window.jspdf && window.jspdf.jsPDF;
    if (!JsPDF) {
        alert('La librairie PDF n\'est pas chargée. Vérifiez votre connexion internet.');
        return;
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR').replace(/\//g, '-');
    const comparisonContainer = document.getElementById('custom-comparison-result');
    const comparisonTable = comparisonContainer ? comparisonContainer.querySelector('.custom-comparison-table') : null;
    if (!comparisonContainer || !comparisonTable) {
        alert('Erreur: Tableau de comparaison non trouvé. Veuillez d\'abord générer une comparaison.');
        return;
    }

    const headers = ['Caractéristique', ...selectedAnimals.map(animal => animal.name)];
    const rows = Array.from(comparisonTable.querySelectorAll('tbody tr'), row =>
        Array.from(row.cells, cell => cell.innerText.trim() || '-')
    );
    if (rows.length === 0) {
        alert('Le tableau de comparaison ne contient aucune donnée à exporter.');
        return;
    }

    try {
        const pdf = new JsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape' });
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const margin = 10;
        const tableWidth = pageWidth - margin * 2;
        const labelWidth = 40;
        const animalWidth = (tableWidth - labelWidth) / selectedAnimals.length;
        const lineHeight = 3.4;
        let y = 25;

        const drawTableHeader = () => {
            const headerLines = headers.map((header, index) =>
                pdf.splitTextToSize(header, (index === 0 ? labelWidth : animalWidth) - 4)
            );
            const headerHeight = Math.max(...headerLines.map(lines => lines.length)) * lineHeight + 4;

            pdf.setFillColor(232, 245, 233);
            pdf.rect(margin, y, tableWidth, headerHeight, 'F');
            pdf.setFont('helvetica', 'bold');
            pdf.setFontSize(8);
            pdf.setTextColor(46, 125, 50);
            let x = margin + 2;
            headerLines.forEach((lines, index) => {
                pdf.text(lines, x, y + lineHeight);
                x += index === 0 ? labelWidth : animalWidth;
            });
            y += headerHeight;
            pdf.setDrawColor(76, 175, 80);
            pdf.setLineWidth(0.4);
            pdf.line(margin, y, pageWidth - margin, y);
        };

        const drawPageTitle = () => {
            pdf.setFont('helvetica', 'bold');
            pdf.setFontSize(15);
            pdf.setTextColor(44, 62, 80);
            pdf.text('Comparaison personnalisée - TCVA', pageWidth / 2, 12, { align: 'center' });
            pdf.setFont('helvetica', 'normal');
            pdf.setFontSize(8);
            pdf.setTextColor(100, 100, 100);
            pdf.text(`Bac Pro Animalerie - ${dateStr}`, pageWidth / 2, 18, { align: 'center' });
        };

        drawPageTitle();
        drawTableHeader();

        rows.forEach(row => {
            const cellLines = headers.map((header, index) =>
                pdf.splitTextToSize(row[index] || '-', (index === 0 ? labelWidth : animalWidth) - 4)
            );
            const rowHeight = Math.max(...cellLines.map(lines => lines.length)) * lineHeight + 4;

            if (y + rowHeight > pageHeight - 14) {
                pdf.addPage();
                y = 25;
                drawPageTitle();
                drawTableHeader();
            }

            let x = margin + 2;
            cellLines.forEach((lines, index) => {
                pdf.setFont('helvetica', index === 0 ? 'bold' : 'normal');
                pdf.setFontSize(7.5);
                pdf.setTextColor(45, 45, 45);
                pdf.text(lines, x, y + lineHeight);
                x += index === 0 ? labelWidth : animalWidth;
            });

            y += rowHeight;
            pdf.setDrawColor(220, 220, 220);
            pdf.setLineWidth(0.2);
            pdf.line(margin, y, pageWidth - margin, y);
        });

        const pageCount = pdf.getNumberOfPages();
        for (let page = 1; page <= pageCount; page++) {
            pdf.setPage(page);
            pdf.setFont('helvetica', 'normal');
            pdf.setFontSize(7);
            pdf.setTextColor(100, 100, 100);
            pdf.text(`TCVA - ${page}/${pageCount}`, pageWidth - margin, pageHeight - 5, { align: 'right' });
        }

        await pdf.save(`comparaison-tcva-${dateStr}.pdf`);
    } catch (error) {
        console.error('Erreur lors de l\'export PDF de la comparaison:', error);
        alert('Échec de l\'export PDF: ' + (error.message || String(error)));
    }
}

// Fallback export function
async function fallbackExport(selectedAnimals) {
    console.log('Fallback export called');
    
    const pdfDiv = document.createElement('div');
    pdfDiv.id = 'fallback-pdf';
    pdfDiv.style.cssText = 'width: 1000px; background: white; padding: 20px; font-family: Arial; font-size: 10px; color: #2C3E50;';
    
    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR');
    const timeStr = now.toLocaleTimeString('fr-FR');
    
    // Simple table without emojis
    const headers = ['Caractéristique', ...selectedAnimals.map(a => a.name)];
    const rows = [
        ['Catégorie', ...selectedAnimals.map(a => getCategoryDisplayName(a.category))],
        ['Nom scientifique', ...selectedAnimals.map(a => a.scientific || '-')],
        ['Origine', ...selectedAnimals.map(a => a.origin || '-')],
        ['Taille', ...selectedAnimals.map(a => a.characteristics.taille || '-')],
        ['Poids', ...selectedAnimals.map(a => a.characteristics.poids || '-')],
        ['Espérance de vie', ...selectedAnimals.map(a => a.characteristics.esperanceVie || '-')],
        ['Alimentation', ...selectedAnimals.map(a => a.needs.alimentation || '-')]
    ];
    
    let tableHTML = '<table style="width: 100%; border-collapse: collapse;">';
    tableHTML += '<thead><tr>' + headers.map(h => `<th style="padding: 5px; border: 1px solid #ccc;">${h}</th>`).join('') + '</tr></thead>';
    tableHTML += '<tbody>' + rows.map(row => '<tr>' + row.map(cell => `<td style="padding: 5px; border: 1px solid #ccc;">${cell || '-'}</td>`).join('') + '</tr>').join('') + '</tbody></table>';
    
    pdfDiv.innerHTML = `
        <h2 style="text-align: center;">Comparaison TCVA - ${dateStr}</h2>
        ${tableHTML}
        <p style="text-align: center; margin-top: 10px;">Bac Pro Animalerie | 2026</p>
    `;
    
    try {
        await generatePDF(pdfDiv, 'comparaison-tcva-fallback-' + new Date().toISOString().split('T')[0] + '.pdf', 'landscape');
        console.log('Fallback PDF generated');
    } catch (error) {
        console.error('Fallback also failed:', error);
        alert('❌ Échec de toutes les méthodes d\'export. Vérifiez que vous avez bien généré une comparaison et que votre navigateur est à jour.');
    }
}

// Afficher les statistiques des quiz par bloc
function displayBlocQuizStats() {
    const container = document.getElementById('bloc-quiz-stats');
    if (!container) return;
    
    const statsContainer = document.getElementById('bloc-quiz-history');
    if (!statsContainer) return;
    
    // Vérifier s'il y a des statistiques
    const hasStats = Object.keys(quizStats).length > 0;
    statsContainer.style.display = hasStats ? 'block' : 'none';
    
    if (!hasStats) return;
    
    container.innerHTML = '';
    
    window.BLOCS.forEach(bloc => {
        const stats = quizStats[bloc.id];
        if (!stats || stats.count === 0) return;
        
        const avgScore = Math.round(stats.totalScore / stats.count);
        
        const statCard = document.createElement('div');
        statCard.className = 'stat-card';
        statCard.innerHTML = `
            <div style="font-size: 2rem; text-align: center;">${bloc.icon}</div>
            <div style="text-align: center; margin-top: 0.5rem;"><strong>${bloc.name}</strong></div>
            <div style="text-align: center; margin-top: 0.5rem; font-size: 0.9rem;">
                <div>${stats.count} quiz</div>
                <div>Moyenne: ${avgScore}%</div>
                <div>${stats.perfectCount} ⭐ parfaits</div>
            </div>
        `;
        
        container.appendChild(statCard);
    });
}

// Afficher le tableau de bord
function displayDashboard() {
    // Le tableau de bord est affiché via le HTML
    // Les graphiques sont mis à jour automatiquement
    // On peut ajouter des détails supplémentaires ici si besoin
    
    // Mettre à jour les détails du tableau de bord
    updateDashboardDetails();
}

// Mettre à jour les détails du tableau de bord
function updateDashboardDetails() {
    const container = document.getElementById('dashboard-details');
    if (!container || !window.ANIMALS_DB) return;
    
    const categories = Object.keys(window.ANIMALS_DB);
    let html = '<div class="dashboard-details-grid">';
    
    categories.forEach(category => {
        const animals = window.ANIMALS_DB[category];
        const total = animals.length;
        const viewed = animals.filter(a => viewedAnimals.has(a.id)).length;
        const percent = total > 0 ? Math.round((viewed / total) * 100) : 0;
        const catObj = window.ANIMAL_CATEGORIES.find(c => c.id === category);
        const catName = catObj ? catObj.name : category;
        const catIcon = catObj ? catObj.icon : '📊';
        
        html += `
            <div class="dashboard-detail-card">
                <div class="detail-header">
                    <span class="detail-icon">${catIcon}</span>
                    <span class="detail-name">${catName}</span>
                </div>
                <div class="detail-progress">
                    <div class="detail-progress-bar" style="width: ${percent}%; background: ${percent >= 75 ? '#4CAF50' : percent >= 50 ? '#FFC107' : percent >= 25 ? '#FF9800' : '#F44336'};"></div>
                </div>
                <div class="detail-stats">
                    <span>${viewed}/${total}</span>
                    <span>${percent}%</span>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

// Exporter le tableau de bord en PDF
async function exportDashboardPDF() {
    const container = document.getElementById('dashboard');
    if (!container) {
        alert('Impossible d\'exporter: le tableau de bord n\'est pas disponible.');
        return;
    }
    
    // Créer un élément temporaire avec le tableau de bord
    const tempElement = document.createElement('div');
    tempElement.className = 'pdf-export-container';
    
    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR');
    const timeStr = now.toLocaleTimeString('fr-FR');
    
    // Exporter la liste de progression plutôt que les graphiques, qui repoussent
    // les catégories sur des pages suivantes et peuvent être coupés à l'impression.
    const categoryDetails = container.querySelector('#dashboard-details');
    tempElement.innerHTML = categoryDetails ? categoryDetails.innerHTML : '';
    
    // Ajouter un en-tête personnalisé
    const header = document.createElement('div');
    header.className = 'pdf-header';
    header.innerHTML = `
        <div style="text-align: center; margin-bottom: 10px;">
            <div style="font-size: 48px; line-height: 1.2;">🐾</div>
        </div>
        <h1 style="color: #2C3E50; margin-bottom: 8px; font-size: 28px; font-weight: bold;">📊 Tableau de Bord - Bac Pro TCVA</h1>
        <h2 style="color: #3498DB; margin-bottom: 8px; font-size: 20px;">Reconnaissance Animaux</h2>
        <p style="color: #7F8C8D; font-size: 14px; margin-top: 5px;">Généré le ${dateStr} à ${timeStr}</p>
    `;
    tempElement.insertBefore(header, tempElement.firstChild);
    
    // Ajouter un pied de page
    const footer = document.createElement('div');
    footer.className = 'pdf-footer';
    footer.style.cssText = 'margin-top: 2rem; text-align: center; padding: 1rem; border-top: 1px solid #ECF0F1;';
    footer.innerHTML = `
        <p style="color: #7F8C8D; font-size: 12px; margin: 5px 0;">Application de révision - Bac Pro TCVA</p>
        <p style="color: #7F8C8D; font-size: 12px; margin: 5px 0;">Denis Sanchez - 2026 | v1.0</p>
    `;
    tempElement.appendChild(footer);

    const chartSection = document.createElement('div');
    chartSection.className = 'pdf-charts';
    chartSection.innerHTML = '<h2>Graphiques du tableau de bord</h2>';
    [
        ['categoryChart', 'Répartition par catégorie'],
        ['blocChart', 'Progression par bloc de compétences']
    ].forEach(([canvasId, title]) => {
        const canvas = container.querySelector(`#${canvasId}`);
        if (!canvas) return;

        const card = document.createElement('div');
        card.className = 'pdf-chart-card';
        const heading = document.createElement('h3');
        heading.textContent = title;
        const chartImage = document.createElement('img');
        chartImage.src = canvas.toDataURL('image/png');
        chartImage.width = canvas.width;
        chartImage.height = canvas.height;
        card.append(heading, chartImage);
        chartSection.appendChild(card);
    });
    if (chartSection.querySelector('.pdf-chart-card')) {
        tempElement.insertBefore(chartSection, footer);
    }
    
    // Ajouter les styles pour le PDF
    const styleElement = document.createElement('style');
    styleElement.textContent = `
        .pdf-export-container {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            box-sizing: border-box;
            width: 720px;
            max-width: none;
            margin: 0 auto;
            padding: 20px;
            color: #2C3E50;
            background: white;
        }
        .pdf-header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 3px solid #3498DB;
            padding-bottom: 20px;
        }
        .pdf-header h1 {
            color: #2C3E50;
            margin-bottom: 8px;
            font-size: 28px;
            font-weight: bold;
        }
        .pdf-header h2 {
            color: #3498DB;
            margin-bottom: 8px;
            font-size: 20px;
        }
        .pdf-header p {
            color: #7F8C8D;
            font-size: 14px;
        }
        .dashboard-details-grid {
            display: block;
            margin-top: 0;
        }
        .dashboard-detail-card {
            border: 1px solid #ECF0F1;
            border-radius: 8px;
            padding: 15px;
            background: white;
            margin-bottom: 12px;
            page-break-inside: avoid;
            break-inside: avoid;
        }
        .pdf-charts {
            margin-top: 24px;
            page-break-before: auto;
        }
        .pdf-chart-card {
            border: 1px solid #ECF0F1;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 16px;
            page-break-inside: avoid;
            break-inside: avoid;
        }
        .pdf-chart-card img {
            display: block;
            max-width: 100%;
            height: auto;
            margin: 0 auto;
        }
        .detail-header {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
            font-weight: bold;
            color: #2C3E50;
        }
        .detail-icon {
            font-size: 20px;
        }
        .detail-progress {
            height: 8px;
            border-radius: 4px;
            background: #ECF0F1;
            margin: 8px 0;
            overflow: hidden;
        }
        .detail-progress-bar {
            height: 100%;
            border-radius: 4px;
            transition: width 0.3s;
        }
        .detail-stats {
            display: flex;
            justify-content: space-between;
            font-size: 14px;
            color: #7F8C8D;
        }
        .pdf-footer {
            font-size: 12px;
            color: #7F8C8D;
            margin-top: 30px;
        }
        .pdf-footer p {
            margin: 5px 0;
        }
    `;
    tempElement.appendChild(styleElement);
    
    try {
        await generatePDF(tempElement, `tableau-de-bord-TCVA-${dateStr}.pdf`);
    } catch (error) {
        console.error('Erreur lors de l\'export PDF:', error);
        alert('❌ Erreur lors de l\'export du tableau de bord: ' + error.message);
    }
}

// Export de l'historique des quiz en PDF
async function exportQuizHistoryPDF() {
    // Créer un élément temporaire pour le PDF
    const tempDiv = document.createElement('div');
    tempDiv.className = 'pdf-export-container';
    
    const filter = document.getElementById('quiz-history-filter')?.value || 'all';
    let filteredHistory = [...quizHistory];
    
    switch (filter) {
        case 'perfect':
            filteredHistory = filteredHistory.filter(q => q.isPerfect);
            break;
        case 'recent':
            filteredHistory = filteredHistory.slice(-10);
            break;
    }
    
    filteredHistory.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Calculer les statistiques
    const totalQuiz = filteredHistory.length;
    const perfectQuiz = filteredHistory.filter(q => q.isPerfect).length;
    const avgScore = totalQuiz > 0 ? 
        Math.round(filteredHistory.reduce((sum, q) => sum + q.percent, 0) / totalQuiz) : 0;
    
    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR');
    const timeStr = now.toLocaleTimeString('fr-FR');
    
    tempDiv.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 3px solid #4CAF50;">
            <div style="font-size: 48px; line-height: 1.2;">🐾</div>
            <h1 style="color: #2C3E50; margin-bottom: 8px; font-size: 28px; font-weight: bold;">📊 Historique des Quiz</h1>
            <h2 style="color: #3498DB; margin-bottom: 8px; font-size: 20px;">Bac Pro TCVA - Animalerie</h2>
            <p style="color: #7F8C8D; font-size: 14px; margin-top: 5px;">Généré le ${dateStr} à ${timeStr}</p>
        </div>
        
        <div style="display: flex; justify-content: space-around; margin-bottom: 20px; padding: 15px; background: #F5F5F5; border-radius: 8px;">
            <div style="text-align: center;">
                <div style="font-size: 2rem; font-weight: bold; color: #4CAF50;">${totalQuiz}</div>
                <div style="color: #666;">Quiz totaux</div>
            </div>
            <div style="text-align: center;">
                <div style="font-size: 2rem; font-weight: bold; color: #FFD700;">${perfectQuiz}</div>
                <div style="color: #666;">Parfaits ⭐</div>
            </div>
            <div style="text-align: center;">
                <div style="font-size: 2rem; font-weight: bold; color: #2196F3;">${avgScore}%</div>
                <div style="color: #666;">Moyenne</div>
            </div>
        </div>
        
        <div style="margin-top: 10px;">
            ${filteredHistory.map((quiz, index) => {
                const date = new Date(quiz.date);
                const dateStr = date.toLocaleDateString('fr-FR') + ' ' + date.toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'});
                const categoryName = quiz.category !== 'all' ? getCategoryDisplayName(quiz.category) : 'Tous';
                const blocName = quiz.bloc !== 'all' ? window.BLOCS.find(b => b.id === quiz.bloc)?.name : 'Tous les blocs';
                const blocIcon = quiz.bloc !== 'all' ? window.BLOCS.find(b => b.id === quiz.bloc)?.icon : '';
                
                return `
                    <div style="background: ${index % 2 === 0 ? '#FFFFFF' : '#F9F9F9'}; padding: 15px; margin-bottom: 8px; border-radius: 4px; border: 1px solid #EEE;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                            <strong>Quiz #${totalQuiz - index}</strong>
                            <span style="color: #666; font-size: 0.9rem;">${dateStr}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span style="color: #666;">${categoryName} - ${blocIcon} ${blocName}</span>
                            <span style="font-weight: bold; font-size: 1.1rem;">${quiz.score}/${quiz.total} (${quiz.percent}%)</span>
                        </div>
                        <div style="height: 8px; background: #EEE; border-radius: 4px; overflow: hidden;">
                            <div style="width: ${quiz.percent}%; height: 100%; background: ${quiz.percent >= 80 ? '#4CAF50' : quiz.percent >= 60 ? '#FFD700' : quiz.percent >= 40 ? '#FF9800' : '#F44336'}; border-radius: 4px;"></div>
                        </div>
                        ${quiz.isPerfect ? '<div style="text-align: right; margin-top: 8px; color: #FFD700; font-weight: bold;">⭐ Score Parfait !</div>' : ''}
                    </div>
                `;
            }).join('')}
        </div>
        
        <div style="text-align: center; margin-top: 20px; padding-top: 15px; border-top: 1px solid #CCC; color: #666; font-size: 0.8rem;">
            Application TCVA - Bac Pro Technicien Conseil-Vente en Animalerie | V1.0 | 2026
        </div>
    `;
    
    try {
        await generatePDF(tempDiv, 'historique-quiz-tcva-' + new Date().toISOString().split('T')[0] + '.pdf');
    } catch (error) {
        console.error('Erreur lors de l\'export PDF:', error);
        alert('❌ Erreur lors de l\'export: ' + error.message);
    }
}

// ============================================
// RÉVISION PAR BLOC
// ============================================

// Afficher le sélecteur de bloc pour la révision
function displayBlocRevisionSelector() {
    const container = document.getElementById('bloc-revision-grid');
    if (!container || !window.BLOCS) return;
    
    container.innerHTML = '';
    
    window.BLOCS.forEach(bloc => {
        const card = document.createElement('div');
        card.className = 'bloc-revision-card';
        card.onclick = () => selectBlocForRevision(bloc.id);
        
        const blocData = viewedAnimalsByBloc[bloc.id] || { viewed: new Set(), total: 0 };
        const viewedCount = blocData.viewed.size;
        const total = blocData.total;
        const percent = total > 0 ? Math.round((viewedCount / total) * 100) : 0;
        
        card.innerHTML = `
            <div class="bloc-icon">${bloc.icon}</div>
            <h4>${bloc.name}</h4>
            <p>${bloc.description}</p>
            <div class="bloc-revision-progress" style="margin-top: 0.5rem;">
                <div class="bloc-progress-bar" style="width: ${percent}%" data-percent="${percent}"></div>
            </div>
            <div style="margin-top: 0.5rem; font-size: 0.85rem; color: #666;">
                ${viewedCount}/${total} (${percent}%)
            </div>
        `;
        
        if (selectedRevisionBloc === bloc.id) {
            card.classList.add('selected');
        }
        
        container.appendChild(card);
    });
    
    // Si un bloc est sélectionné, afficher son contenu
    if (selectedRevisionBloc) {
        displayBlocRevisionContent(selectedRevisionBloc);
    }
}

// Sélectionner un bloc pour la révision
function selectBlocForRevision(blocId) {
    selectedRevisionBloc = blocId;
    displayBlocRevisionSelector();
    displayBlocRevisionContent(blocId);
}

// Afficher le contenu de révision pour un bloc
function displayBlocRevisionContent(blocId) {
    const container = document.getElementById('bloc-revision-content');
    if (!container) return;
    
    const bloc = window.BLOCS.find(b => b.id === blocId);
    if (!bloc) return;
    
    const blocData = viewedAnimalsByBloc[blocId] || { viewed: new Set(), total: 0 };
    const viewedCount = blocData.viewed.size;
    const total = blocData.total;
    const percent = total > 0 ? Math.round((viewedCount / total) * 100) : 0;
    
    // Obtenir tous les animaux de ce bloc
    const blocAnimals = [];
    Object.values(window.ANIMALS_DB).forEach(categoryAnimals => {
        categoryAnimals.forEach(animal => {
            const animalBlocs = getAnimalBlocs(animal);
            if (animalBlocs.includes(blocId)) {
                blocAnimals.push(animal);
            }
        });
    });
    
    // Séparer les animaux vus et non vus
    const viewedAnimalsList = blocAnimals.filter(a => viewedAnimals.has(a.id));
    const notViewedAnimalsList = blocAnimals.filter(a => !viewedAnimals.has(a.id));
    
    container.classList.add('active');
    container.innerHTML = `
        <div class="bloc-revision-info">
            <h3>📚 Révision: ${bloc.icon} ${bloc.name}</h3>
            <p>${bloc.description}</p>
        </div>
        
        <div class="bloc-revision-stats">
            <div class="revision-stat-item">
                <div class="revision-stat-number">${viewedCount}</div>
                <div class="revision-stat-label">Animaux étudiés</div>
            </div>
            <div class="revision-stat-item">
                <div class="revision-stat-number">${notViewedAnimalsList.length}</div>
                <div class="revision-stat-label">À réviser</div>
            </div>
            <div class="revision-stat-item">
                <div class="revision-stat-number">${total}</div>
                <div class="revision-stat-label">Total</div>
            </div>
            <div class="revision-stat-item">
                <div class="revision-stat-number">${percent}%</div>
                <div class="revision-stat-label">Maîtrise</div>
            </div>
        </div>
        
        <div class="bloc-revision-lists">
            ${notViewedAnimalsList.length > 0 ? `
                <div class="revision-list">
                    <h4>🔴 À réviser en priorité (${notViewedAnimalsList.length})</h4>
                    <div class="animal-grid" style="margin-top: 1rem;">
                        ${notViewedAnimalsList.map(a => createAnimalCard(a).outerHTML).join('')}
                    </div>
                </div>
            ` : ''}
            
            ${viewedAnimalsList.length > 0 ? `
                <div class="revision-list" style="margin-top: 2rem;">
                    <h4>✅ Déjà étudiés (${viewedAnimalsList.length})</h4>
                    <div class="animal-grid" style="margin-top: 1rem;">
                        ${viewedAnimalsList.map(a => createAnimalCard(a).outerHTML).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
    
    // Réattacher les gestionnaires de clic (perdus lors du innerHTML via outerHTML)
    container.querySelectorAll('.animal-card').forEach(card => {
        const animal = findAnimalById(card.dataset.animalId);
        if (!animal) return;
        card.onclick = () => showAnimalModal(animal);
        const favBtn = card.querySelector('.animal-favorite-btn');
        if (favBtn) {
            favBtn.onclick = (e) => {
                e.stopPropagation();
                toggleFavorite(animal.id);
                favBtn.innerHTML = isFavorite(animal.id) ? '⭐' : '☆';
                favBtn.title = isFavorite(animal.id) ? 'Retirer des favoris' : 'Ajouter aux favoris';
            };
        }
    });
}

// ============================================
// SAUVEGARDE
// ============================================

function saveAnimalProgress() {
    const progress = {
        viewedAnimals: Array.from(viewedAnimals),
        lastUpdated: Date.now()
    };
    localStorage.setItem('tcvaAnimalsProgress', JSON.stringify(progress));
    
    // Mettre à jour les stats par bloc quand on sauvegarde le progrès
    viewedAnimals.forEach(animalId => {
        updateBlocStatsForAnimal(animalId);
    });
}

function loadAnimalProgress() {
    const progress = localStorage.getItem('tcvaAnimalsProgress');
    if (progress) {
        try {
            const progressData = JSON.parse(progress);
            viewedAnimals = new Set(progressData.viewedAnimals);
        } catch (e) {
            console.error('Erreur:', e);
        }
    }
}

// ============================================
// EXPORT PDF
// ============================================

// Helper commun d'export PDF (pattern gamification) :
// on ajoute l'élément au body, on génère le PDF avec html2pdf, puis on nettoie.
async function generatePDF(element, filename, orientation = 'portrait') {
    if (typeof html2pdf === 'undefined') {
        alert('La librairie d\'export PDF n\'est pas chargée. Vérifiez votre connexion internet.');
        throw new Error('html2pdf non chargé');
    }
    if (!element.parentNode) {
        document.body.appendChild(element);
    }
    try {
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

        const { width, height } = element.getBoundingClientRect();
        if (width === 0 || height === 0) {
            throw new Error('Le contenu à exporter est vide ou masqué.');
        }

        const opt = {
            margin: 10,
            filename: filename,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false },
            jsPDF: { unit: 'mm', format: 'a4', orientation: orientation }
        };
        await html2pdf().from(element).set(opt).save();
    } finally {
        element.remove();
    }
}

// Exporter les statistiques par bloc en PDF
async function exportBlocStatsPDF() {
    const blocStatsSection = document.getElementById('bloc-stats');
    if (!blocStatsSection || !window.BLOCS) {
        alert('Impossible d\'exporter: les statistiques ne sont pas disponibles.');
        return;
    }

    const JsPDF = window.jspdf && window.jspdf.jsPDF;
    if (!JsPDF) {
        alert('La librairie PDF n\'est pas chargée. Vérifiez votre connexion internet.');
        return;
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR');
    const timeStr = now.toLocaleTimeString('fr-FR');
    const fileDate = dateStr.replace(/\//g, '-');

    try {
        const pdf = new JsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const margin = 12;
        const tableWidth = pageWidth - margin * 2;
        const nameX = margin;
        const descriptionX = margin + 48;
        const progressX = margin + 133;
        const progressWidth = tableWidth - 133;
        let y = 16;

        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(16);
        pdf.setTextColor(46, 125, 50);
        pdf.text('Statistiques par bloc de compétences', margin, y);
        y += 6;

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(9);
        pdf.setTextColor(90, 90, 90);
        pdf.text(`Bac Pro TCVA - Généré le ${dateStr} à ${timeStr}`, margin, y);
        y += 7;

        const drawTableHeader = () => {
            pdf.setFont('helvetica', 'bold');
            pdf.setFontSize(8);
            pdf.setTextColor(46, 125, 50);
            pdf.text('Bloc', nameX, y);
            pdf.text('Compétences', descriptionX, y);
            pdf.text('Progression', progressX, y);
            y += 2;
            pdf.setDrawColor(76, 175, 80);
            pdf.setLineWidth(0.5);
            pdf.line(margin, y, pageWidth - margin, y);
            y += 4;
        };

        drawTableHeader();

        window.BLOCS.forEach(bloc => {
            const blocData = viewedAnimalsByBloc[bloc.id] || { viewed: new Set(), total: 0 };
            const viewedCount = blocData.viewed.size;
            const total = blocData.total;
            const percent = total > 0 ? Math.round((viewedCount / total) * 100) : 0;
            const nameLines = pdf.splitTextToSize(`${bloc.id} - ${bloc.name}`, 44);
            const descriptionLines = pdf.splitTextToSize(bloc.description || '', 80);
            const lineHeight = 3.8;
            const rowHeight = Math.max(nameLines.length, descriptionLines.length, 2) * lineHeight + 5;

            if (y + rowHeight > pageHeight - margin) {
                pdf.addPage();
                y = margin;
                drawTableHeader();
            }

            pdf.setFont('helvetica', 'bold');
            pdf.setFontSize(8);
            pdf.setTextColor(45, 45, 45);
            pdf.text(nameLines, nameX, y + lineHeight);

            pdf.setFont('helvetica', 'normal');
            pdf.setFontSize(7.5);
            pdf.setTextColor(60, 60, 60);
            pdf.text(descriptionLines, descriptionX, y + lineHeight);

            pdf.setFont('helvetica', 'bold');
            pdf.setFontSize(8);
            pdf.setTextColor(45, 45, 45);
            pdf.text(`${viewedCount}/${total} (${percent}%)`, progressX, y + lineHeight);

            const barY = y + rowHeight - 2;
            pdf.setFillColor(238, 238, 238);
            pdf.rect(progressX, barY, progressWidth, 1.5, 'F');
            if (percent > 0) {
                const color = percent >= 75 ? [76, 175, 80] : percent >= 50 ? [255, 193, 7] : percent >= 25 ? [255, 152, 0] : [244, 67, 54];
                pdf.setFillColor(color[0], color[1], color[2]);
                pdf.rect(progressX, barY, progressWidth * percent / 100, 1.5, 'F');
            }

            y += rowHeight;
            pdf.setDrawColor(220, 220, 220);
            pdf.setLineWidth(0.2);
            pdf.line(margin, y, pageWidth - margin, y);
            y += 2;
        });

        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(7);
        pdf.setTextColor(100, 100, 100);
        pdf.text('Application de révision - Bac Pro TCVA | Denis Sanchez - 2026', pageWidth / 2, pageHeight - 6, { align: 'center' });
        await pdf.save(`statistiques-blocs-TCVA-${fileDate}.pdf`);
    } catch (error) {
        console.error('Erreur lors de l\'export PDF:', error);
        alert('Erreur lors de la génération du PDF des statistiques: ' + (error.message || String(error)));
    }
}

// Exporter les récompenses en PDF
async function exportRewardsPDF() {
    const REWARDS_LOCAL = window.REWARDS;
    if (!REWARDS_LOCAL) {
        alert('Impossible d\'exporter: les données des récompenses ne sont pas disponibles.');
        return;
    }
    
    // Créer un élément temporaire avec les récompenses
    const tempElement = document.createElement('div');
    tempElement.className = 'pdf-export-container';
    
    // Ajouter le titre et la date
    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR');
    const timeStr = now.toLocaleTimeString('fr-FR');
    
    // Compter les récompenses
    const earnedCount = unlockedRewards.size;
    const totalCount = Object.keys(REWARDS_LOCAL).length;
    
    tempElement.innerHTML = `
        <div class="pdf-header">
            <div style="text-align: center; margin-bottom: 10px;">
                <div style="font-size: 48px; line-height: 1.2;">🐾</div>
            </div>
            <h1>🎖️ Mes Récompenses & Badges</h1>
            <h2>Bac Pro TCVA - Reconnaissances Animaux</h2>
            <p>Généré le ${dateStr} à ${timeStr}</p>
            <p><strong>Niveau actuel:</strong> ${getGlobalLevel().name} (${totalPoints} pts)</p>
            <p><strong>Progression:</strong> ${earnedCount}/${totalCount} récompenses débloquées</p>
        </div>
        
        <div class="pdf-rewards-grid">
            ${Object.entries(REWARDS_LOCAL).map(([rewardKey, reward]) => {
                const isUnlocked = unlockedRewards.has(rewardKey);
                const unlockDate = isUnlocked ? (rewardUnlockDates[rewardKey] || '...') : 'À débloquer';
                const levelInfo = getRewardLevelInfo(reward.points);
                
                return `
                    <div class="pdf-reward-card ${isUnlocked ? 'unlocked' : 'locked'}">
                        <h3>${reward.icon} ${reward.name}</h3>
                        <p><strong>Type:</strong> ${REWARD_TYPES[reward.type]?.name || reward.type}</p>
                        <p><strong>Description:</strong> ${reward.description}</p>
                        <p><strong>Points:</strong> ${reward.points} pts</p>
                        <p><strong>Date de débloquage:</strong> ${unlockDate}</p>
                        <p><strong>Statut:</strong> <span style="color: ${isUnlocked ? '#4CAF50' : '#F44336'}; font-weight: bold;">${isUnlocked ? '✅ Débloqué' : '🔒 Verrouillé'}</span></p>
                    </div>
                `;
            }).join('')}
        </div>
        
        <div class="pdf-footer" style="margin-top: 2rem; text-align: center; padding: 1rem; border-top: 1px solid #ddd;">
            <p>Application de révision - Bac Pro TCVA</p>
            <p>Denis Sanchez - 2026</p>
        </div>
    `;
    
    // Ajouter les styles pour le PDF
    const styleElement = document.createElement('style');
    styleElement.textContent = `
        .pdf-export-container {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            color: #333;
        }
        .pdf-header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #9C27B0;
            padding-bottom: 20px;
        }
        .pdf-header h1 {
            color: #7B1FA2;
            margin-bottom: 10px;
        }
        .pdf-header h2 {
            color: #9C27B0;
            margin-bottom: 10px;
        }
        .pdf-header p {
            color: #666;
            font-size: 14px;
            margin: 5px 0;
        }
        .pdf-rewards-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
        }
        .pdf-reward-card {
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 15px;
            page-break-inside: avoid;
        }
        .pdf-reward-card.unlocked {
            background-color: #F8F9FA;
            border-left: 4px solid #4CAF50;
        }
        .pdf-reward-card.locked {
            background-color: #FFF8F8;
            border-left: 4px solid #F44336;
        }
        .pdf-reward-card h3 {
            color: #7B1FA2;
            margin-bottom: 8px;
        }
        .pdf-reward-card p {
            margin: 5px 0;
            font-size: 13px;
        }
        .pdf-footer {
            font-size: 12px;
            color: #666;
        }
        @media print {
            .pdf-rewards-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
    `;
    tempElement.appendChild(styleElement);
    
    try {
        await generatePDF(tempElement, `recompenses-TCVA-${dateStr}.pdf`);
    } catch (error) {
        console.error('Erreur lors de l\'export PDF des récompenses:', error);
        alert('Une erreur est survenue lors de l\'export PDF. Vérifiez que vous avez une connexion internet.');
    }
}

// ============================================
// DÉFIS
// ============================================

// Charger la progression des défis
function loadChallengeProgress() {
    const savedCompleted = localStorage.getItem('tcvaCompletedChallenges');
    const savedProgress = localStorage.getItem('tcvaChallengeProgress');
    
    if (savedCompleted) {
        try {
            completedChallenges = new Set(JSON.parse(savedCompleted));
        } catch (e) {
            completedChallenges = new Set();
        }
    }
    
    if (savedProgress) {
        try {
            challengeProgress = JSON.parse(savedProgress);
        } catch (e) {
            challengeProgress = {};
        }
    }
}

// Sauvegarder la progression des défis
function saveChallengeProgress() {
    localStorage.setItem('tcvaCompletedChallenges', JSON.stringify(Array.from(completedChallenges)));
    localStorage.setItem('tcvaChallengeProgress', JSON.stringify(challengeProgress));
}

// Mettre à jour la progression d'un défi
function updateChallengeProgress(challengeId, value) {
    challengeProgress[challengeId] = value;
    saveChallengeProgress();
    checkChallengeCompletion(challengeId);
}

// Vérifier si un défi est complété
function checkChallengeCompletion(challengeId) {
    const challenge = CHALLENGES.find(c => c.id === challengeId);
    if (!challenge) return false;
    
    let isCompleted = false;
    
    if (challenge.blocId === 'all') {
        // Défis globaux
        const totalAnimals = Object.values(window.ANIMALS_DB).reduce((sum, animals) => sum + animals.length, 0);
        const viewedCount = viewedAnimals.size;
        const percent = totalAnimals > 0 ? Math.round((viewedCount / totalAnimals) * 100) : 0;
        isCompleted = percent >= challenge.targetCount;
    } else {
        // Défis par bloc
        const blocData = viewedAnimalsByBloc[challenge.blocId] || { viewed: new Set(), total: 0 };
        const viewedCount = blocData.viewed.size;
        const total = blocData.total;
        
        if (challenge.targetCount === 'all') {
            isCompleted = viewedCount === total && total > 0;
        } else {
            const percent = total > 0 ? Math.round((viewedCount / total) * 100) : 0;
            isCompleted = percent >= challenge.targetCount;
        }
    }
    
    if (isCompleted && !completedChallenges.has(challengeId)) {
        completedChallenges.add(challengeId);
        saveChallengeProgress();
    } else if (!isCompleted && completedChallenges.has(challengeId)) {
        completedChallenges.delete(challengeId);
        saveChallengeProgress();
    }
    
    return isCompleted;
}

// Vérifier tous les défis
function checkAllChallenges() {
    if (CHALLENGES) {
        CHALLENGES.forEach(challenge => {
            checkChallengeCompletion(challenge.id);
        });
    }
}

// Afficher les défis
function displayChallenges() {
    const container = document.getElementById('challenges-grid');
    if (!container || !CHALLENGES) return;
    
    container.innerHTML = '';
    
    // Ajouter un résumé global des défis
    const summaryCard = document.createElement('div');
    summaryCard.className = 'challenge-summary-card';
    const totalChallenges = CHALLENGES.length;
    const completedCount = completedChallenges.size;
    const completionPercent = totalChallenges > 0 ? Math.round((completedCount / totalChallenges) * 100) : 0;
    
    summaryCard.innerHTML = `
        <div class="challenge-summary-header">
            <h3>📊 Progression Globale des Défis</h3>
            <div class="challenge-summary-stats">
                <div class="challenge-stat-item">
                    <div class="challenge-stat-number">${completedCount}</div>
                    <div class="challenge-stat-label">Défis complétés</div>
                </div>
                <div class="challenge-stat-item">
                    <div class="challenge-stat-number">${totalChallenges}</div>
                    <div class="challenge-stat-label">Défis totaux</div>
                </div>
                <div class="challenge-stat-item">
                    <div class="challenge-stat-number">${completionPercent}%</div>
                    <div class="challenge-stat-label">Achèvement</div>
                </div>
            </div>
            <div class="challenge-progress-bar-container">
                <div class="challenge-progress-bar" style="width: ${completionPercent}%; background: ${completionPercent >= 75 ? '#4CAF50' : completionPercent >= 50 ? '#FFD700' : completionPercent >= 25 ? '#FF9800' : '#F44336'};"></div>
            </div>
        </div>
    `;
    container.appendChild(summaryCard);
    
    // Afficher les défis par bloc
    window.BLOCS.forEach(bloc => {
        const blocChallenges = CHALLENGES.filter(c => c.blocId === bloc.id);
        if (blocChallenges.length === 0) return;
        
        // Calculer la progression pour ce bloc
        const blocCompleted = blocChallenges.filter(c => completedChallenges.has(c.id)).length;
        const blocPercent = blocChallenges.length > 0 ? Math.round((blocCompleted / blocChallenges.length) * 100) : 0;
        
        const blocHeader = document.createElement('div');
        blocHeader.className = 'challenge-bloc-header';
        blocHeader.innerHTML = `
            <h3>${bloc.icon} ${bloc.name}</h3>
            <div class="bloc-challenge-progress">
                <span>${blocCompleted}/${blocChallenges.length} défis</span>
                <div class="mini-progress-bar" style="width: 100px; height: 8px; background: #ddd; border-radius: 4px; margin-left: 10px;">
                    <div style="width: ${blocPercent}%; height: 100%; background: ${blocPercent >= 75 ? '#4CAF50' : blocPercent >= 50 ? '#FFD700' : blocPercent >= 25 ? '#FF9800' : '#F44336'}; border-radius: 4px;"></div>
                </div>
                <span style="margin-left: 10px;">${blocPercent}%</span>
            </div>
        `;
        container.appendChild(blocHeader);
        
        blocChallenges.forEach(challenge => {
            const card = createChallengeCard(challenge);
            container.appendChild(card);
        });
    });
    
    // Afficher les défis globaux
    const globalChallenges = CHALLENGES.filter(c => c.blocId === 'all');
    if (globalChallenges.length > 0) {
        const globalHeader = document.createElement('div');
        globalHeader.className = 'challenge-bloc-header';
        globalHeader.innerHTML = '<h3>🌍 Défis Globaux</h3>';
        container.appendChild(globalHeader);
        
        globalChallenges.forEach(challenge => {
            const card = createChallengeCard(challenge);
            container.appendChild(card);
        });
    }
    
    // Mettre à jour le résumé
    updateChallengeSummary();
}

// Créer une carte de défi
function createChallengeCard(challenge) {
    const card = document.createElement('div');
    card.className = 'challenge-card';
    card.id = `challenge-${challenge.id}`;
    
    // Vérifier si le défi est complété
    const isCompleted = completedChallenges.has(challenge.id);
    
    // Calculer la progression
    let progress = 0;
    let progressText = '';
    
    if (challenge.blocId === 'all') {
        const totalAnimals = Object.values(window.ANIMALS_DB).reduce((sum, animals) => sum + animals.length, 0);
        const viewedCount = viewedAnimals.size;
        progress = totalAnimals > 0 ? Math.round((viewedCount / totalAnimals) * 100) : 0;
        progressText = `${viewedAnimals.size}/${totalAnimals}`;
    } else {
        const blocData = viewedAnimalsByBloc[challenge.blocId] || { viewed: new Set(), total: 0 };
        const viewedCount = blocData.viewed.size;
        const total = blocData.total;
        
        if (challenge.targetCount === 'all') {
            progress = total > 0 ? Math.round((viewedCount / total) * 100) : 0;
            progressText = `${viewedCount}/${total}`;
        } else {
            progress = total > 0 ? Math.round((viewedCount / total) * 100) : 0;
            progressText = `${viewedCount}/${total} (${progress}%)`;
        }
    }
    
    // Déterminer le niveau
    const level = getChallengeLevel(progress, challenge.targetCount);
    
    card.innerHTML = `
        <div class="challenge-header">
            <span class="challenge-icon">${challenge.icon}</span>
            <div class="challenge-info">
                <h4>${challenge.name}</h4>
                <p class="challenge-difficulty">${challenge.difficulty}</p>
            </div>
            ${isCompleted ? '<span class="challenge-completed-badge">✅ Complété</span>' : ''}
        </div>
        <div class="challenge-body">
            <p>${challenge.description}</p>
            <div class="challenge-objective">
                <strong>Objectif:</strong> ${challenge.objective}
            </div>
        </div>
        <div class="challenge-footer">
            <div class="challenge-progress">
                <div class="challenge-progress-bar" style="width: ${Math.min(progress, 100)}%; background: ${level.color};"></div>
            </div>
            <div class="challenge-stats">
                <span>${progressText}</span>
                <span class="challenge-reward">${level.icon} ${level.name}</span>
            </div>
        </div>
    `;
    
    if (isCompleted) {
        card.classList.add('completed');
    }
    
    return card;
}

// Obtenir le niveau d'un défi
function getChallengeLevel(currentProgress, target) {
    if (target === 'all') {
        if (currentProgress >= 100) return CHALLENGE_LEVELS.PLATINUM;
        if (currentProgress >= 75) return CHALLENGE_LEVELS.GOLD;
        if (currentProgress >= 50) return CHALLENGE_LEVELS.SILVER;
        return CHALLENGE_LEVELS.BRONZE;
    } else {
        if (currentProgress >= target) return CHALLENGE_LEVELS.PLATINUM;
        if (currentProgress >= target * 0.75) return CHALLENGE_LEVELS.GOLD;
        if (currentProgress >= target * 0.5) return CHALLENGE_LEVELS.SILVER;
        return CHALLENGE_LEVELS.BRONZE;
    }
}

// Mettre à jour le résumé des défis
function updateChallengeSummary() {
    const completedEl = document.getElementById('challenges-completed');
    const totalEl = document.getElementById('challenges-total');
    
    if (completedEl && totalEl && CHALLENGES) {
        completedEl.textContent = completedChallenges.size;
        totalEl.textContent = CHALLENGES.length;
    }
}

// Afficher les statistiques de quiz par bloc
function displayQuizStats() {
    const container = document.getElementById('challenges-grid');
    if (!container) return;
    
    // Si on est dans la section défis, ne pas afficher les stats de quiz
    const section = document.querySelector('.animal-section.active');
    if (section && section.id === 'challenges') {
        return;
    }
}

// Afficher les quiz par bloc de compétences
function displayBlocQuizzes() {
    const container = document.getElementById('bloc-revision-content');
    if (!container || !window.BLOCS) return;
    
    // Ne pas afficher si on est dans la révision par bloc
    const section = document.querySelector('.animal-section.active');
    if (section && section.id === 'bloc-revision') {
        return;
    }
}

// ============================================
// RÉCOMPENSES
// ============================================

// Charger l'historique et statistiques des quiz
function loadQuizHistory() {
    const savedHistory = localStorage.getItem('tcvaQuizHistory');
    const savedStats = localStorage.getItem('tcvaQuizStats');
    
    if (savedHistory) {
        try {
            quizHistory = JSON.parse(savedHistory);
            window.quizHistory = quizHistory;
        } catch (e) {
            quizHistory = [];
            window.quizHistory = [];
        }
    }
    
    if (savedStats) {
        try {
            quizStats = JSON.parse(savedStats);
        } catch (e) {
            quizStats = {};
        }
    }
}

// Charger la progression des récompenses
function loadRewardProgress() {
    const savedRewards = localStorage.getItem('tcvaUnlockedRewards');
    const savedPoints = localStorage.getItem('tcvaTotalPoints');
    const savedQuizHistory = localStorage.getItem('tcvaQuizHistory');
    const savedUnlockDates = localStorage.getItem('tcvaRewardUnlockDates');
    
    if (savedRewards) {
        try {
            unlockedRewards = new Set(JSON.parse(savedRewards));
        } catch (e) {
            unlockedRewards = new Set();
        }
    }
    
    if (savedPoints) {
        try {
            totalPoints = parseInt(savedPoints);
        } catch (e) {
            totalPoints = 0;
        }
    }
    
    if (savedUnlockDates) {
        try {
            rewardUnlockDates = JSON.parse(savedUnlockDates);
        } catch (e) {
            rewardUnlockDates = {};
        }
    }
    
    if (savedQuizHistory) {
        try {
            window.quizHistory = JSON.parse(savedQuizHistory);
            if (!Array.isArray(window.quizHistory)) {
                window.quizHistory = [];
            }
        } catch (e) {
            window.quizHistory = [];
        }
    }
    quizHistory = window.quizHistory;
}

// Sauvegarder la progression des récompenses
function saveRewardProgress() {
    localStorage.setItem('tcvaUnlockedRewards', JSON.stringify(Array.from(unlockedRewards)));
    localStorage.setItem('tcvaTotalPoints', totalPoints.toString());
    localStorage.setItem('tcvaQuizHistory', JSON.stringify(quizHistory));
    localStorage.setItem('tcvaRewardUnlockDates', JSON.stringify(rewardUnlockDates));
}

// Vérifier et attribuer les récompenses
function checkAndAwardRewards() {
    const REWARDS_LOCAL = window.REWARDS;
    if (!REWARDS_LOCAL) {
        // Essayer de charger animals-db.js si ce n'est pas encore fait
        console.warn('window.REWARDS non chargé. Tentative de rechargement...');
        return;
    }
    
    Object.keys(REWARDS_LOCAL).forEach(rewardId => {
        const reward = REWARDS_LOCAL[rewardId];
        if (!reward) {
            console.warn(`Récompense ${rewardId} non trouvée dans REWARDS`);
            return;
        }
        
        if (unlockedRewards.has(rewardId)) return;
        
        if (checkRewardUnlock(reward)) {
            unlockReward(rewardId);
        }
    });
    
    updateGlobalLevel();
    saveRewardProgress();
}

// Vérifier si une récompense peut être débloquée
function checkRewardUnlock(reward) {
    const condition = reward.unlockCondition;
    
    if (condition.viewedAnimals) {
        return viewedAnimals.size >= condition.viewedAnimals;
    }
    
    if (condition.category) {
        const categoryAnimals = window.ANIMALS_DB[condition.category] || [];
        const viewedInCategory = categoryAnimals.filter(a => viewedAnimals.has(a.id)).length;
        const percent = categoryAnimals.length > 0 ? Math.round((viewedInCategory / categoryAnimals.length) * 100) : 0;
        return percent >= condition.percent;
    }
    
    if (condition.bloc) {
        const blocData = viewedAnimalsByBloc[condition.bloc] || { viewed: new Set(), total: 0 };
        const viewedCount = blocData.viewed.size;
        const total = blocData.total;
        const percent = total > 0 ? Math.round((viewedCount / total) * 100) : 0;
        return percent >= condition.percent;
    }
    
    if (condition.allCategories) {
        const categoriesViewed = new Set();
        Object.values(window.ANIMALS_DB).forEach(categoryAnimals => {
            const viewedInCategory = categoryAnimals.filter(a => viewedAnimals.has(a.id)).length;
            if (viewedInCategory > 0) {
                categoriesViewed.add(categoryAnimals[0].category);
            }
        });
        return categoriesViewed.size >= Object.keys(window.ANIMALS_DB).length;
    }
    
    if (condition.allBlocs) {
        if (condition.allBlocs === 'all') {
            return true;
        }
        for (const blocId of Object.keys(viewedAnimalsByBloc)) {
            const blocData = viewedAnimalsByBloc[blocId];
            const viewedCount = blocData.viewed.size;
            const total = blocData.total;
            const percent = total > 0 ? Math.round((viewedCount / total) * 100) : 0;
            if (percent < condition.allBlocs) {
                return false;
            }
        }
        return true;
    }
    
    if (condition.quizPerfect) {
        return quizHistory.some(q => q.score === q.total && q.total > 0);
    }
    
    if (condition.quizCount) {
        const highScoreQuizzes = quizHistory.filter(q => q.score >= condition.quizScore).length;
        return highScoreQuizzes >= condition.quizCount;
    }
    
    return false;
}

// Débloquer une récompense
function unlockReward(rewardId) {
    const REWARDS_LOCAL = window.REWARDS;
    if (!REWARDS_LOCAL) {
        console.error('window.REWARDS non défini dans unlockReward');
        return;
    }
    
    const reward = REWARDS_LOCAL[rewardId];
    if (!reward || unlockedRewards.has(rewardId)) return;
    
    unlockedRewards.add(rewardId);
    rewardUnlockDates[rewardId] = new Date().toLocaleDateString('fr-FR');
    totalPoints += reward.points;
    
    // Afficher une notification
    showRewardNotification(reward);
    
    saveRewardProgress();
    displayRewards();
    updateUserLevelDisplay();
}

// Afficher une notification de récompense
function showRewardNotification(reward) {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = 'reward-notification';
    notification.innerHTML = `
        <div class="reward-notification-icon">${reward.icon}</div>
        <div class="reward-notification-content">
            <strong>Nouvelle récompense !</strong>
            <p>${reward.name}</p>
            <small>${reward.description}</small>
        </div>
        <div class="reward-notification-points">+${reward.points} pts</div>
    `;
    
    document.body.appendChild(notification);
    
    // Animer
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Retirer après 5 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Afficher les récompenses
function displayRewards(filter = 'earned') {
    const container = document.getElementById('rewards-grid');
    if (!container) return;
    
    // Vérifier que REWARDS est bien chargé (via window.REWARDS)
    const REWARDS_LOCAL = window.REWARDS || REWARDS;
    if (!REWARDS_LOCAL) {
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: #F44336;">⚠️ Erreur : données des récompenses non chargées. Veuillez recharger la page.</p>';
        console.error('window.REWARDS non défini. Vérifiez que animals-db.js est chargé.');
        return;
    }
    
    container.innerHTML = '';
    
    const rewardsToShow = Object.entries(REWARDS_LOCAL)
        .filter(([rewardKey, reward]) => {
            if (filter === 'earned') {
                return unlockedRewards.has(rewardKey);
            } else if (filter === 'available') {
                return !unlockedRewards.has(rewardKey) && !checkRewardUnlock(reward);
            } else {
                return true;
            }
        });
    
    if (rewardsToShow.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Aucune récompense à afficher.</p>';
        return;
    }
    
    rewardsToShow.forEach(([rewardKey, reward]) => {
        const isUnlocked = unlockedRewards.has(rewardKey);
        const card = createRewardCard(reward, isUnlocked, rewardKey);
        container.appendChild(card);
    });
    
    updateRewardsSummary();
}

// Créer une carte de récompense
function createRewardCard(reward, isUnlocked, rewardKey) {
    // Sécurité : vérifier que reward est défini
    if (!reward) {
        console.warn('Reward is undefined in createRewardCard');
        return null;
    }
    
    const card = document.createElement('div');
    card.className = 'reward-card';
    card.id = `reward-${reward.id}`;
    
    if (isUnlocked) {
        card.classList.add('unlocked');
    }
    
    const levelInfo = getRewardLevelInfo(reward.points);
    
    card.innerHTML = `
        <div class="reward-header">
            <div class="reward-icon">${reward.icon}</div>
            <div class="reward-info">
                <h4>${reward.name}</h4>
                <p class="reward-type">${REWARD_TYPES[reward.type].name}</p>
            </div>
            ${isUnlocked ? '<span class="reward-unlocked-badge">✅</span>' : '<span class="reward-locked-badge">🔒</span>'}
        </div>
        <div class="reward-body">
            <p>${reward.description}</p>
        </div>
        <div class="reward-footer">
            <div class="reward-points">${reward.points} pts</div>
            ${isUnlocked ? `<div class="reward-date">Débloqué le ${getRewardUnlockDate(rewardKey)}</div>` : ''}
        </div>
        ${!isUnlocked ? `<div class="reward-locked-overlay"></div>` : ''}
    `;
    
    return card;
}

// Obtenir la date de débloquage d'une récompense
function getRewardUnlockDate(rewardId) {
    return rewardUnlockDates[rewardId] || '...';
}

// Obtenir les infos de niveau pour une récompense
function getRewardLevelInfo(points) {
    for (const [levelName, levelInfo] of Object.entries(GLOBAL_LEVELS)) {
        if (points >= levelInfo.threshold) {
            return levelInfo;
        }
    }
    return GLOBAL_LEVELS.BEGINNER;
}

// Changer l'onglet des récompenses
function showRewardTab(event, tab) {
    const buttons = document.querySelectorAll('.reward-tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Activer le bouton cliqué
    if (event && event.target) {
        event.target.classList.add('active');
    } else {
        // Fallback : activer le bouton correspondant au tab
        const activeBtn = Array.from(buttons).find(btn => btn.dataset.tab === tab);
        if (activeBtn) {
            activeBtn.classList.add('active');
        } else {
            buttons[0].classList.add('active');
        }
    }
    checkAndAwardRewards();
    displayRewards(tab);
}

// Mettre à jour le résumé des récompenses
function updateRewardsSummary() {
    const earnedEl = document.getElementById('rewards-earned');
    const totalEl = document.getElementById('rewards-total');
    
    if (earnedEl && totalEl && window.REWARDS) {
        earnedEl.textContent = unlockedRewards.size;
        totalEl.textContent = Object.keys(window.REWARDS).length;
    }
}

// Mettre à jour l'affichage du niveau de l'utilisateur
function updateUserLevelDisplay() {
    const levelDisplay = document.getElementById('user-level-display');
    if (!levelDisplay) return;
    
    const level = getGlobalLevel();
    levelDisplay.innerHTML = `
        <span class="level-icon">${level.icon}</span>
        <span class="level-name">${level.name}</span>
        <span class="level-points">${totalPoints} pts</span>
    `;
}

// Obtenir le niveau global de l'utilisateur
function getGlobalLevel() {
    for (const [levelName, levelInfo] of Object.entries(GLOBAL_LEVELS)) {
        if (totalPoints >= levelInfo.threshold) {
            return levelInfo;
        }
    }
    return GLOBAL_LEVELS.BEGINNER;
}

// Mettre à jour le niveau global
function updateGlobalLevel() {
    const newLevel = getGlobalLevel();
    // Sauvegarder si nécessaire
}

// Ajouter un résultat de quiz à l'historique
function addQuizToHistory(score, total) {
    const percent = total > 0 ? Math.round((score / total) * 100) : 0;
    
    quizHistory.push({
        date: new Date().toISOString(),
        category: currentQuizCategory,
        bloc: currentQuizBloc,
        score: score,
        total: total,
        percent: percent,
        isPerfect: percent === 100
    });
    
    // Mettre à jour les statistiques par bloc
    if (currentQuizBloc !== 'all') {
        quizStats[currentQuizBloc] = quizStats[currentQuizBloc] || {
            count: 0,
            totalScore: 0,
            perfectCount: 0
        };
        quizStats[currentQuizBloc].count++;
        quizStats[currentQuizBloc].totalScore += score;
        if (percent === 100) {
            quizStats[currentQuizBloc].perfectCount++;
        }
    }
    
    // Garder seulement les 50 derniers quiz
    if (quizHistory.length > 50) {
        quizHistory.shift();
    }
    
    // Sauvegarder l'historique
    window.quizHistory = quizHistory;
    localStorage.setItem('tcvaQuizHistory', JSON.stringify(quizHistory));
    localStorage.setItem('tcvaQuizStats', JSON.stringify(quizStats));
    
    saveRewardProgress();
    checkAndAwardRewards();
}

// ============================================
// SAUVEGARDE / IMPORT
// ============================================

// Exporter toutes les données en fichier JSON
function exportAllData() {
    const data = {
        // Progression animaux
        viewedAnimals: Array.from(viewedAnimals),
        favoriteAnimals: Array.from(favoriteAnimals),
        blocStats: viewedAnimalsByBloc,
        
        // Récompenses
        unlockedRewards: Array.from(unlockedRewards),
        rewardUnlockDates: rewardUnlockDates,
        totalPoints: totalPoints,
        
        // Défis
        completedChallenges: Array.from(completedChallenges),
        challengeProgress: challengeProgress,
        
        // Quiz
        quizHistory: quizHistory,
        
        // Préférences
        darkMode: localStorage.getItem('tcvaDarkMode'),
        
        // Métadonnées
        exportDate: new Date().toISOString(),
        version: '1.0',
        app: 'TCVA-Animaux'
    };
    
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `tcva-sauvegarde-${new Date().toLocaleDateString('fr-FR')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('✅ Sauvegarde exportée avec succès !');
}

// Importer les données depuis un fichier JSON
function importAllData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (file.type !== 'application/json') {
        alert('❌ Veuillez sélectionner un fichier JSON valide.');
        event.target.value = '';
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            // Vérifier la structure du fichier
            if (!data || typeof data !== 'object') {
                throw new Error('Fichier invalide');
            }
            
            // Importer les données
            if (data.viewedAnimals) {
                viewedAnimals = new Set(data.viewedAnimals);
                localStorage.setItem('tcvaAnimalsProgress', JSON.stringify({ viewedAnimals: Array.from(viewedAnimals), lastUpdated: Date.now() }));
            }
            
            if (data.favoriteAnimals) {
                favoriteAnimals = new Set(data.favoriteAnimals);
                localStorage.setItem('tcvaFavoriteAnimals', JSON.stringify(Array.from(favoriteAnimals)));
            }
            
            if (data.blocStats) {
                viewedAnimalsByBloc = data.blocStats;
                localStorage.setItem('tcvaBlocStats', JSON.stringify(viewedAnimalsByBloc));
            }
            
            if (data.unlockedRewards) {
                unlockedRewards = new Set(data.unlockedRewards);
                localStorage.setItem('tcvaUnlockedRewards', JSON.stringify(Array.from(unlockedRewards)));
            }
            
            if (data.rewardUnlockDates) {
                rewardUnlockDates = data.rewardUnlockDates;
                localStorage.setItem('tcvaRewardUnlockDates', JSON.stringify(rewardUnlockDates));
            }
            
            if (data.totalPoints !== undefined) {
                totalPoints = data.totalPoints;
                localStorage.setItem('tcvaTotalPoints', totalPoints.toString());
            }
            
            if (data.completedChallenges) {
                completedChallenges = new Set(data.completedChallenges);
                localStorage.setItem('tcvaCompletedChallenges', JSON.stringify(Array.from(completedChallenges)));
            }
            
            if (data.challengeProgress) {
                challengeProgress = data.challengeProgress;
                localStorage.setItem('tcvaChallengeProgress', JSON.stringify(challengeProgress));
            }
            
            if (data.quizHistory) {
                window.quizHistory = data.quizHistory;
                quizHistory = window.quizHistory;
                localStorage.setItem('tcvaQuizHistory', JSON.stringify(quizHistory));
            }
            
            if (data.darkMode) {
                localStorage.setItem('tcvaDarkMode', data.darkMode);
                if (data.darkMode === 'true') {
                    document.body.classList.add('dark-mode');
                } else {
                    document.body.classList.remove('dark-mode');
                }
            }
            
            // Recharger l'interface
            loadAnimalProgress();
            loadFavoriteAnimals();
            loadBlocStats();
            loadChallengeProgress();
            loadRewardProgress();
            initDarkMode();
            
            // Mettre à jour l'affichage
            if (typeof displayRewards === 'function') displayRewards('earned');
            if (typeof updateAnimalStats === 'function') updateAnimalStats();
            if (typeof displayBlocStats === 'function') displayBlocStats();
            if (typeof updateUserLevelDisplay === 'function') updateUserLevelDisplay();
            
            alert('✅ Données importées avec succès ! La page va se recharger.');
            location.reload();
            
        } catch (error) {
            console.error('Erreur lors de l\'import:', error);
            alert('❌ Erreur lors de l\'import: ' + error.message);
        } finally {
            event.target.value = '';
        }
    };
    
    reader.readAsText(file);
}

// Créer un input file caché pour l'import
function triggerImport() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.style.display = 'none';
    input.onchange = importAllData;
    document.body.appendChild(input);
    input.click();
    document.body.removeChild(input);
}

// ============================================
// UTILITAIRES
// ============================================

// Obtenir le nom affichable d'une catégorie
function getCategoryDisplayName(categoryId) {
    const categoryMap = {
        'chien': 'Chiens',
        'chat': 'Chats',
        'oiseau': 'Oiseaux',
        'NAC': 'NAC',
        'poisson': 'Poissons',
        'jardin': 'Jardin',
        'reptile': 'Reptiles'
    };
    return categoryMap[categoryId] || categoryId;
}

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}
