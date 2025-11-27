// Flags Quiz - Main JavaScript

// Game state
let countries = [];
let availableCountries = []; // Pool of countries not yet used in current round
let currentQuestion = null;
let score = 0;
let timer = null;
let timeLeft = 10;
let isAnswered = false;
let gameStartTime = null;
let isSoundEnabled = true;
let currentLanguage = 'en';

// DOM elements
let startScreen, quizScreen, startButton;
let scoreDisplay, timerDisplay, flagImage;
let answerButtons;
let gameOverModal, gameOverButton, finalScoreDisplay, gameDurationDisplay;
let soundToggleButton;
let languageButtons;
let languageSelectorContainer;

// Audio elements
let correctSound;
let wrongSound;

// Translations
const translations = {
    en: {
        welcome: "Welcome to the Flags Quiz!",
        subtitle: "Test your knowledge about the flags of the world.",
        startButton: "Start Quiz",
        question: "Which country does this flag belong to?",
        score: "Score",
        time: "Time",
        gameOver: "Game Over",
        finalScore: "Final Score",
        points: "Points",
        duration: "Duration",
        betterLuck: "Better luck next time!",
        tryAgain: "Try Again"
    },
    de: {
        welcome: "Willkommen zum Flaggen-Quiz!",
        subtitle: "Teste dein Wissen über die Flaggen der Welt.",
        startButton: "Quiz starten",
        question: "Zu welchem Land gehört diese Flagge?",
        score: "Punkte",
        time: "Zeit",
        gameOver: "Spiel vorbei",
        finalScore: "Endergebnis",
        points: "Punkte",
        duration: "Dauer",
        betterLuck: "Viel Glück beim nächsten Mal!",
        tryAgain: "Nochmal versuchen"
    }
};

// Modal functionality
document.addEventListener('DOMContentLoaded', async () => {
    // Initialize DOM elements
    startScreen = document.getElementById('startScreen');
    quizScreen = document.getElementById('quizScreen');
    startButton = document.getElementById('startButton');
    scoreDisplay = document.getElementById('scoreDisplay');
    timerDisplay = document.getElementById('timerDisplay');
    flagImage = document.getElementById('flagImage');
    answerButtons = document.querySelectorAll('.answer-button');
    gameOverModal = document.getElementById('gameOverModal');
    gameOverButton = document.getElementById('gameOverButton');
    finalScoreDisplay = document.getElementById('finalScore');
    gameDurationDisplay = document.getElementById('gameDuration');
    soundToggleButton = document.getElementById('soundToggle');
    languageButtons = document.querySelectorAll('.language-option');
    languageSelectorContainer = document.getElementById('languageSelectorContainer');

    // Initialize audio
    correctSound = new Audio('assets/audio/answercorrect.mp3');
    wrongSound = new Audio('assets/audio/answerwrong.mp3');

    // Detect browser language
    detectBrowserLanguage();

    // Load countries data
    await loadCountries();

    // Start button event
    startButton.addEventListener('click', startQuiz);

    // Answer button events
    answerButtons.forEach(button => {
        button.addEventListener('click', () => handleAnswer(button));
    });

    // Game Over button event
    gameOverButton.addEventListener('click', resetGame);

    // Sound toggle button event
    soundToggleButton.addEventListener('click', toggleSound);

    // Language selector events
    languageButtons.forEach(button => {
        button.addEventListener('click', () => changeLanguage(button.dataset.lang));
    });

    // Modal functionality
    setupModal();
});

// Detect browser language
function detectBrowserLanguage() {
    // Check if language is saved in localStorage
    const savedLanguage = localStorage.getItem('flagsquiz-language');
    
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'de')) {
        currentLanguage = savedLanguage;
    } else {
        // Use browser language as default
        const browserLang = navigator.language.toLowerCase();
        if (browserLang.startsWith('de')) {
            currentLanguage = 'de';
        } else {
            currentLanguage = 'en';
        }
        // Save the initial language
        localStorage.setItem('flagsquiz-language', currentLanguage);
    }
    
    updateLanguageUI();
}

// Change language
function changeLanguage(lang) {
    currentLanguage = lang;
    // Save language preference to localStorage
    localStorage.setItem('flagsquiz-language', lang);
    updateLanguageUI();
}

// Update language in UI
function updateLanguageUI() {
    // Update dropdown display
    const currentLangDisplay = document.getElementById('currentLanguage');
    currentLangDisplay.textContent = currentLanguage.toUpperCase();

    // Update checkmarks
    document.getElementById('check-en').classList.toggle('is-hidden', currentLanguage !== 'en');
    document.getElementById('check-de').classList.toggle('is-hidden', currentLanguage !== 'de');

    // Update all text elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
}

// Toggle sound on/off
function toggleSound() {
    isSoundEnabled = !isSoundEnabled;
    
    const icon = soundToggleButton.querySelector('i');
    if (isSoundEnabled) {
        icon.classList.remove('fa-volume-mute');
        icon.classList.add('fa-volume-up');
        soundToggleButton.title = 'Disable Sound';
    } else {
        icon.classList.remove('fa-volume-up');
        icon.classList.add('fa-volume-mute');
        soundToggleButton.title = 'Enable Sound';
    }
}

// Play sound (only if enabled)
function playSound(sound) {
    if (isSoundEnabled) {
        sound.currentTime = 0;
        sound.play().catch(err => console.log('Audio play failed:', err));
    }
}

// Setup modal
function setupModal() {
    const infoModal = document.getElementById('infoModal');
    const infoButton = document.getElementById('infoButton');
    const closeModalButton = document.getElementById('closeModalButton');
    const closeModalFooterButton = document.getElementById('closeModalFooterButton');
    const modalBackground = infoModal.querySelector('.modal-background');

    const openModal = () => infoModal.classList.add('is-active');
    const closeModal = () => infoModal.classList.remove('is-active');

    infoButton.addEventListener('click', openModal);
    closeModalButton.addEventListener('click', closeModal);
    closeModalFooterButton.addEventListener('click', closeModal);
    modalBackground.addEventListener('click', closeModal);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && infoModal.classList.contains('is-active')) {
            closeModal();
        }
    });
}

// Load countries from JSON
async function loadCountries() {
    try {
        const response = await fetch('assets/data/countries.json');
        countries = await response.json();
        console.log(`Loaded ${countries.length} countries`);
    } catch (error) {
        console.error('Error loading countries:', error);
        alert('Failed to load countries data. Please refresh the page.');
    }
}

// Start the quiz
function startQuiz() {
    score = 0;
    scoreDisplay.textContent = score;
    gameStartTime = Date.now();
    
    // Reset available countries pool with all countries
    availableCountries = [...countries];
    
    // Hide language selector during quiz
    languageSelectorContainer.classList.add('is-hidden');
    
    // Hide start screen, show quiz screen
    startScreen.classList.add('is-hidden');
    quizScreen.classList.remove('is-hidden');
    
    // Load first question
    loadQuestion();
}

// Load a new question
function loadQuestion() {
    if (countries.length === 0) {
        alert('No countries loaded!');
        return;
    }

    // Check if there are enough countries left to create a question
    if (availableCountries.length < 4) {
        // Not enough countries left - end game
        setTimeout(() => {
            showGameOver();
        }, 100);
        return;
    }

    isAnswered = false;
    timeLeft = 10;
    timerDisplay.textContent = timeLeft;

    // Select random correct answer from available countries
    const correctIndex = Math.floor(Math.random() * availableCountries.length);
    const correctCountry = availableCountries[correctIndex];
    
    // Remove correct country from available pool
    availableCountries.splice(correctIndex, 1);
    
    // Select 3 random wrong answers from available countries
    const wrongAnswers = [];
    const tempAvailable = [...availableCountries];
    
    for (let i = 0; i < 3 && tempAvailable.length > 0; i++) {
        const randomIndex = Math.floor(Math.random() * tempAvailable.length);
        wrongAnswers.push(tempAvailable[randomIndex]);
        tempAvailable.splice(randomIndex, 1);
    }

    // Combine and shuffle answers
    const allAnswers = [correctCountry, ...wrongAnswers];
    shuffleArray(allAnswers);

    // Store current question
    currentQuestion = {
        correctCountry: correctCountry,
        answers: allAnswers
    };

    // Display flag
    flagImage.src = `https://flagcdn.com/256x192/${correctCountry.code}.png`;
    flagImage.alt = `Flag of ${correctCountry.countryEN}`;

    // Display answer options (use correct language)
    answerButtons.forEach((button, index) => {
        button.classList.remove('is-success', 'is-danger', 'is-focused', 'is-hovered', 'is-active');
        button.disabled = false;
        button.blur(); // Remove any lingering focus
        button.style.outline = 'none';
        button.style.boxShadow = 'none';
        const countryName = currentLanguage === 'de' ? allAnswers[index].countryDE : allAnswers[index].countryEN;
        button.querySelector('.answer-text').textContent = countryName;
        button.dataset.code = allAnswers[index].code;
    });

    // Start timer
    startTimer();
}

// Handle answer selection
function handleAnswer(button) {
    if (isAnswered) return;

    // Immediately remove focus to prevent "stuck" state on mobile
    button.blur();
    
    // Force remove any focus-related classes
    document.querySelectorAll('.answer-button').forEach(btn => {
        btn.classList.remove('is-focused', 'is-hovered', 'is-active');
        btn.style.outline = 'none';
        btn.style.boxShadow = 'none';
    });

    isAnswered = true;
    clearInterval(timer);

    const selectedCode = button.dataset.code;
    const correctCode = currentQuestion.correctCountry.code;
    const isCorrect = selectedCode === correctCode;

    if (isCorrect) {
        // Correct answer
        button.classList.add('is-success');
        score += 5;
        scoreDisplay.textContent = score;
        
        // Play correct sound
        playSound(correctSound);

        // Disable all buttons
        answerButtons.forEach(btn => btn.disabled = true);

        // Load next question after 3 seconds
        setTimeout(() => {
            loadQuestion();
        }, 3000);
    } else {
        // Wrong answer - Game Over
        button.classList.add('is-danger');
        
        // Play wrong sound
        playSound(wrongSound);
        
        // Highlight correct answer
        answerButtons.forEach(btn => {
            if (btn.dataset.code === correctCode) {
                btn.classList.add('is-success');
            }
            btn.disabled = true;
        });

        // Show game over after 2 seconds
        setTimeout(() => {
            showGameOver();
        }, 2000);
    }
}

// Start countdown timer
function startTimer() {
    timerDisplay.textContent = timeLeft;
    
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeout();
        }
    }, 1000);
}

// Handle timeout
function handleTimeout() {
    if (isAnswered) return;

    isAnswered = true;

    // Play wrong sound for timeout
    playSound(wrongSound);

    // Highlight correct answer
    answerButtons.forEach(btn => {
        if (btn.dataset.code === currentQuestion.correctCountry.code) {
            btn.classList.add('is-success');
        }
        btn.disabled = true;
    });

    // Show game over after 2 seconds
    setTimeout(() => {
        showGameOver();
    }, 2000);
}

// Show game over modal
function showGameOver() {
    // Calculate game duration
    const duration = Math.floor((Date.now() - gameStartTime) / 1000);
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    const durationText = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    // Update modal content
    finalScoreDisplay.textContent = score;
    gameDurationDisplay.textContent = durationText;

    // Show modal
    gameOverModal.classList.add('is-active');
}

// Reset game
function resetGame() {
    // Hide game over modal
    gameOverModal.classList.remove('is-active');

    // Hide quiz screen, show start screen
    quizScreen.classList.add('is-hidden');
    startScreen.classList.remove('is-hidden');

    // Show language selector again
    languageSelectorContainer.classList.remove('is-hidden');

    // Clear timer if running
    if (timer) {
        clearInterval(timer);
        timer = null;
    }

    // Reset game state
    score = 0;
    gameStartTime = null;
    isAnswered = false;
}

// Shuffle array (Fisher-Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
