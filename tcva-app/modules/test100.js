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
    }
