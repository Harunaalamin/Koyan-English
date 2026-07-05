// ==========================================
// KOYON ENGLISH - CIKAKKEN JAVASCRIPT
// Komai yana aiki - Sound & Back Button Fixed
// ==========================================

// ========== App State ==========
var APP = {
    darkMode: localStorage.getItem('koyon_english_dark') === 'true',
    currentTip: 0,
    tipInterval: null,
    quizScore: 0,
    quizCurrent: 0,
    quizAnswered: false,
    voicesLoaded: false
};

// ========== Daily Words ==========
var dailyWords = [
    { english: 'Hello', hausa: 'Sannu / Barka', example: 'Hello, how are you? - Sannu, ya ya kake?' },
    { english: 'Thank you', hausa: 'Na gode', example: 'Thank you very much! - Na gode sosai!' },
    { english: 'Good morning', hausa: 'Barka da safiya', example: 'Good morning, sir! - Barka da safiya, yallabai!' },
    { english: 'Please', hausa: 'Don Allah', example: 'Please, help me. - Don Allah, taimake ni.' },
    { english: 'Sorry', hausa: 'Yi hakuri', example: "I'm sorry for the mistake. - Yi hakuri da kuskuren." },
    { english: 'Beautiful', hausa: 'Kyakkyawa', example: 'You look beautiful! - Kin yi kyau!' },
    { english: 'Delicious', hausa: 'Mai dadi', example: 'This food is delicious! - Wannan abincin yana da dadi!' }
];

// ========== Featured Lessons Data ==========
var featuredLessonsData = [
    { num: 1, title: 'Greetings - Gaisuwa', desc: 'Koyi yadda ake gaisuwa cikin English', level: 'beginner', levelText: 'Beginner' },
    { num: 2, title: 'Introducing Yourself - Gabatar da Kai', desc: 'Koyi yadda ake gabatar da kanka', level: 'beginner', levelText: 'Beginner' },
    { num: 3, title: 'At the Market - A Kasuwa', desc: 'Kalmomin da ake amfani a kasuwa', level: 'intermediate', levelText: 'Intermediate' },
    { num: 4, title: 'Asking for Directions - Neman Hanya', desc: 'Yadda ake neman hanya cikin English', level: 'intermediate', levelText: 'Intermediate' }
];

// ========== Vocabulary Data ==========
var vocabularyData = [
    { english: 'Hello', hausa: 'Sannu', category: 'greetings' },
    { english: 'Good morning', hausa: 'Barka da safiya', category: 'greetings' },
    { english: 'Good afternoon', hausa: 'Barka da rana', category: 'greetings' },
    { english: 'Good evening', hausa: 'Barka da yamma', category: 'greetings' },
    { english: 'Good night', hausa: 'Barka da dare', category: 'greetings' },
    { english: 'Thank you', hausa: 'Na gode', category: 'greetings' },
    { english: 'Please', hausa: 'Don Allah', category: 'greetings' },
    { english: 'Sorry', hausa: 'Yi hakuri', category: 'greetings' },
    { english: 'Yes', hausa: 'Ee / I', category: 'greetings' },
    { english: 'No', hausa: "A'a", category: 'greetings' },
    { english: 'Water', hausa: 'Ruwa', category: 'nouns' },
    { english: 'Food', hausa: 'Abinci', category: 'nouns' },
    { english: 'House', hausa: 'Gida', category: 'nouns' },
    { english: 'Book', hausa: 'Littafi', category: 'nouns' },
    { english: 'School', hausa: 'Makaranta', category: 'nouns' },
    { english: 'Market', hausa: 'Kasuwa', category: 'nouns' },
    { english: 'Money', hausa: 'Kudi', category: 'nouns' },
    { english: 'Car', hausa: 'Mota', category: 'nouns' },
    { english: 'Phone', hausa: 'Waya', category: 'nouns' },
    { english: 'Clothes', hausa: 'Tufafi', category: 'nouns' },
    { english: 'Eat', hausa: 'Ci', category: 'verbs' },
    { english: 'Drink', hausa: 'Sha', category: 'verbs' },
    { english: 'Go', hausa: 'Tafi / Je', category: 'verbs' },
    { english: 'Come', hausa: 'Zo', category: 'verbs' },
    { english: 'See', hausa: 'Gani', category: 'verbs' },
    { english: 'Hear', hausa: 'Ji', category: 'verbs' },
    { english: 'Speak', hausa: 'Yi magana', category: 'verbs' },
    { english: 'Write', hausa: 'Rubuta', category: 'verbs' },
    { english: 'Read', hausa: 'Karanta', category: 'verbs' },
    { english: 'Buy', hausa: 'Saya', category: 'verbs' },
    { english: 'Big', hausa: 'Babba', category: 'adjectives' },
    { english: 'Small', hausa: 'Karami', category: 'adjectives' },
    { english: 'Beautiful', hausa: 'Kyakkyawa', category: 'adjectives' },
    { english: 'Happy', hausa: 'Mai farin ciki', category: 'adjectives' },
    { english: 'Sad', hausa: 'Mai bakin ciki', category: 'adjectives' },
    { english: 'Hot', hausa: 'Mai zafi', category: 'adjectives' },
    { english: 'Cold', hausa: 'Mai sanyi', category: 'adjectives' },
    { english: 'New', hausa: 'Sabo', category: 'adjectives' },
    { english: 'Old', hausa: 'Tsoho', category: 'adjectives' },
    { english: 'Fast', hausa: 'Mai sauri', category: 'adjectives' }
];

// ========== Quiz Data ==========
var quizData = [
    { question: 'Menene "Sannu" a English?', options: ['Hello', 'Goodbye', 'Sorry', 'Please'], correct: 0 },
    { question: 'Menene "Na gode" a English?', options: ['Sorry', 'Please', 'Thank you', 'Hello'], correct: 2 },
    { question: 'Menene "Ruwa" a English?', options: ['Fire', 'Water', 'Food', 'House'], correct: 1 },
    { question: 'Menene "Makaranta" a English?', options: ['Market', 'Hospital', 'School', 'Church'], correct: 2 },
    { question: 'Menene "Ci" a English?', options: ['Drink', 'Sleep', 'Eat', 'Go'], correct: 2 },
    { question: 'Menene "Babba" a English?', options: ['Small', 'Big', 'Tall', 'Short'], correct: 1 },
    { question: 'Menene "Kasuwa" a English?', options: ['School', 'House', 'Market', 'Office'], correct: 2 },
    { question: 'Menene "Tafi" a English?', options: ['Come', 'Stay', 'Go', 'Stop'], correct: 2 },
    { question: 'Menene "Kyakkyawa" a English?', options: ['Ugly', 'Beautiful', 'Tall', 'Fat'], correct: 1 },
    { question: 'Menene "Littafi" a English?', options: ['Pen', 'Book', 'Paper', 'Bag'], correct: 1 }
];

// ========== Initialize ==========
function init() {
    hideSplash();
    setupDarkMode();
    setupDailyWord();
    setupFeaturedLessons();
    startTipSlider();
    setupVocabularyPage();
    setupExercisePage();
    setupQuizPage();
    setupBackButtons();
    loadVoices();
    console.log('✅ Koyon English App Ready - Komai yana aiki!');
    console.log('🔊 Audio yana aiki | 🔙 Back button yana aiki');
}

// ========== Splash Screen ==========
function hideSplash() {
    var splash = document.getElementById('splashScreen');
    if (splash) {
        setTimeout(function() {
            splash.classList.add('hidden');
        }, 2000);
    }
}

// ========== Side Menu ==========
function openMenu() {
    var menu = document.getElementById('sideMenu');
    if (menu) {
        menu.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeMenu() {
    var menu = document.getElementById('sideMenu');
    if (menu) {
        menu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ========== Dark Mode ==========
function setupDarkMode() {
    if (APP.darkMode) {
        document.body.setAttribute('data-theme', 'dark');
        var icon = document.getElementById('themeIcon');
        if (icon) icon.className = 'fas fa-sun';
    }
}

function changeTheme() {
    APP.darkMode = !APP.darkMode;
    localStorage.setItem('koyon_english_dark', APP.darkMode);
    
    if (APP.darkMode) {
        document.body.setAttribute('data-theme', 'dark');
        var icon1 = document.getElementById('themeIcon');
        if (icon1) icon1.className = 'fas fa-sun';
    } else {
        document.body.removeAttribute('data-theme');
        var icon2 = document.getElementById('themeIcon');
        if (icon2) icon2.className = 'fas fa-moon';
    }
    showToast('Theme changed!');
}

// ========== Daily Word ==========
function setupDailyWord() {
    var today = new Date().getDate();
    var index = today % dailyWords.length;
    var word = dailyWords[index];
    
    var dailyEnglish = document.getElementById('dailyEnglish');
    var dailyHausa = document.getElementById('dailyHausa');
    var dailyExample = document.getElementById('dailyExample');
    
    if (dailyEnglish) dailyEnglish.textContent = word.english;
    if (dailyHausa) dailyHausa.textContent = word.hausa;
    if (dailyExample) dailyExample.textContent = word.example;
}

// ========== Load Voices ==========
function loadVoices() {
    if ('speechSynthesis' in window) {
        var voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
            APP.voicesLoaded = true;
        }
        window.speechSynthesis.onvoiceschanged = function() {
            APP.voicesLoaded = true;
            window.speechSynthesis.getVoices();
        };
    }
}

// ========== Speak Word - GYARA SOSAI ==========
function speakWord(text) {
    if (!text) return;
    
    // Check if browser supports speech synthesis
    if (!('speechSynthesis' in window)) {
        showToast('Browser ɗinka baya goyan bayan audio. Yi amfani da Chrome ko Edge.');
        return;
    }
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    // Create utterance
    var utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.7;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    // Try to get an English voice
    var voices = window.speechSynthesis.getVoices();
    var englishVoice = null;
    
    // Look for Google English voice first (best quality on Android)
    for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang.indexOf('en') === 0 && voices[i].name.indexOf('Google') !== -1) {
            englishVoice = voices[i];
            break;
        }
    }
    
    // If no Google voice, try any English voice
    if (!englishVoice) {
        for (var j = 0; j < voices.length; j++) {
            if (voices[j].lang.indexOf('en') === 0) {
                englishVoice = voices[j];
                break;
            }
        }
    }
    
    if (englishVoice) {
        utterance.voice = englishVoice;
    }
    
    // Speak
    try {
        window.speechSynthesis.speak(utterance);
        showToast('🔊 ' + text);
    } catch(e) {
        showToast('An samu matsala. Ka sake gwadawa.');
        console.log('Speech error:', e);
    }
}

// ========== Speak Text (for vocabulary items) ==========
function speakText(text) {
    speakWord(text);
}

// ========== Featured Lessons ==========
function setupFeaturedLessons() {
    var container = document.getElementById('featuredLessons');
    if (!container) return;
    
    container.innerHTML = featuredLessonsData.map(function(lesson) {
        return '<div class="lesson-card" onclick="goToPage(\'lessons.html\')">' +
            '<div class="lesson-number">' + lesson.num + '</div>' +
            '<div class="lesson-info">' +
                '<h3>' + lesson.title + '</h3>' +
                '<p>' + lesson.desc + '</p>' +
                '<span class="lesson-level ' + lesson.level + '">' + lesson.levelText + '</span>' +
            '</div>' +
            '<i class="fas fa-chevron-right" style="color:var(--text-light);"></i>' +
        '</div>';
    }).join('');
}

// ========== Tips Slider ==========
function showTip(index) {
    APP.currentTip = index;
    var tips = document.querySelectorAll('.tip-card');
    var dots = document.querySelectorAll('.t-dot');
    
    tips.forEach(function(t) { t.classList.remove('active'); });
    dots.forEach(function(d) { d.classList.remove('active'); });
    
    if (tips[index]) tips[index].classList.add('active');
    if (dots[index]) dots[index].classList.add('active');
}

function startTipSlider() {
    var tips = document.querySelectorAll('.tip-card');
    if (tips.length === 0) return;
    
    clearInterval(APP.tipInterval);
    APP.tipInterval = setInterval(function() {
        var next = (APP.currentTip + 1) % tips.length;
        showTip(next);
    }, 4000);
}

// ========== Navigation ==========
function goToPage(url) {
    window.location.href = url;
}

// ========== GO BACK - GYARA SOSAI ==========
function goBack() {
    if (document.referrer && document.referrer.indexOf(window.location.hostname) !== -1) {
        window.history.back();
    } else {
        window.location.href = 'index.html';
    }
}

// ========== Setup Back Buttons ==========
function setupBackButtons() {
    var backLinks = document.querySelectorAll('.back-link');
    backLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            goBack();
        });
    });
}

// ========== Toast ==========
function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        toast.id = 'toast';
        document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    toast.classList.add('show');
    
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(function() {
        toast.classList.remove('show');
    }, 2500);
}

// ========== Vocabulary Page ==========
function setupVocabularyPage() {
    var vocabList = document.getElementById('vocabList');
    if (!vocabList) return;
    
    renderVocabulary('all');
    
    // Category chips
    var chips = document.querySelectorAll('.vocab-chip');
    chips.forEach(function(chip) {
        chip.addEventListener('click', function() {
            chips.forEach(function(c) { c.classList.remove('active'); });
            this.classList.add('active');
            renderVocabulary(this.getAttribute('data-cat'));
        });
    });
    
    // Search
    var searchInput = document.getElementById('vocabSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            var query = this.value.toLowerCase();
            var activeChip = document.querySelector('.vocab-chip.active');
            var cat = activeChip ? activeChip.getAttribute('data-cat') : 'all';
            renderVocabulary(cat, query);
        });
    }
}

function renderVocabulary(category, query) {
    var vocabList = document.getElementById('vocabList');
    if (!vocabList) return;
    
    var filtered = vocabularyData.filter(function(item) {
        var catMatch = category === 'all' || item.category === category;
        var searchMatch = !query || 
            item.english.toLowerCase().indexOf(query) > -1 || 
            item.hausa.toLowerCase().indexOf(query) > -1;
        return catMatch && searchMatch;
    });
    
    if (filtered.length === 0) {
        vocabList.innerHTML = '<p style="text-align:center; padding:30px; color:var(--text-secondary);">Babu sakamako. Ka gwada wata kalma.</p>';
        return;
    }
    
    vocabList.innerHTML = filtered.map(function(item) {
        var safeEnglish = item.english.replace(/'/g, "&#39;").replace(/"/g, '&quot;');
        return '<div class="vocab-item">' +
            '<div>' +
                '<div class="vocab-english">' + item.english + '</div>' +
                '<div class="vocab-hausa">' + item.hausa + '</div>' +
            '</div>' +
            '<button class="vocab-speak" onclick="speakWord(\'' + safeEnglish + '\')">' +
                '<i class="fas fa-volume-up"></i>' +
            '</button>' +
        '</div>';
    }).join('');
}

// ========== Exercise Page ==========
function setupExercisePage() {
    var exerciseContainer = document.getElementById('exerciseContainer');
    if (!exerciseContainer) return;
    
    var exercises = generateExercises();
    
    exerciseContainer.innerHTML = exercises.map(function(ex, index) {
        var safeAnswer = ex.answer.replace(/'/g, "&#39;").replace(/"/g, '&quot;');
        return '<div class="exercise-card">' +
            '<h3>Tambaya ' + (index + 1) + '</h3>' +
            '<p class="question-prompt">Menene "' + ex.question + '" a English?</p>' +
            '<div class="exercise-options">' +
                ex.options.map(function(opt, optIndex) {
                    return '<button class="exercise-option" onclick="checkExerciseAnswer(this, ' + optIndex + ', ' + ex.correct + ', \'' + safeAnswer + '\')">' + opt + '</button>';
                }).join('') +
            '</div>' +
            '<div class="exercise-result" id="result' + index + '"></div>' +
        '</div>';
    }).join('');
}

function generateExercises() {
    var exercises = [];
    var shuffled = vocabularyData.slice().sort(function() { return Math.random() - 0.5; });
    
    for (var i = 0; i < Math.min(10, shuffled.length); i++) {
        var correct = shuffled[i];
        var wrongOptions = vocabularyData.filter(function(v) { 
            return v.english !== correct.english && v.category === correct.category; 
        });
        
        if (wrongOptions.length < 3) {
            wrongOptions = vocabularyData.filter(function(v) { return v.english !== correct.english; });
        }
        
        wrongOptions = wrongOptions.sort(function() { return Math.random() - 0.5; }).slice(0, 3);
        
        var options = [correct.english].concat(wrongOptions.map(function(o) { return o.english; }));
        options = options.sort(function() { return Math.random() - 0.5; });
        
        exercises.push({
            question: correct.hausa,
            options: options,
            correct: options.indexOf(correct.english),
            answer: correct.english
        });
    }
    
    return exercises;
}

function checkExerciseAnswer(button, selectedIndex, correctIndex, answer) {
    var card = button.closest('.exercise-card');
    if (!card) return;
    
    var allOptions = card.querySelectorAll('.exercise-option');
    var resultDiv = card.querySelector('.exercise-result');
    
    // Check if already answered
    if (allOptions[0] && allOptions[0].disabled) return;
    
    // Disable all options
    allOptions.forEach(function(opt) {
        opt.disabled = true;
        opt.style.pointerEvents = 'none';
    });
    
    if (selectedIndex === correctIndex) {
        button.classList.add('correct');
        if (resultDiv) {
            resultDiv.className = 'exercise-result correct-result show';
            resultDiv.textContent = '✅ Daidai ne! Amsar: "' + answer + '"';
        }
        showToast('Daidai ne! 👏');
    } else {
        button.classList.add('wrong');
        if (allOptions[correctIndex]) {
            allOptions[correctIndex].classList.add('correct');
        }
        if (resultDiv) {
            resultDiv.className = 'exercise-result wrong-result show';
            resultDiv.textContent = '❌ Ba daidai ba. Amsar ita ce: "' + answer + '"';
        }
        showToast('Ba daidai ba. Ka sake gwadawa!');
    }
}

// ========== Quiz Page ==========
function setupQuizPage() {
    var quizContainer = document.getElementById('quizContainer');
    if (!quizContainer) return;
    
    APP.quizScore = 0;
    APP.quizCurrent = 0;
    APP.quizAnswered = false;
    
    // Shuffle quiz
    quizData.sort(function() { return Math.random() - 0.5; });
    
    renderQuizQuestion();
}

function renderQuizQuestion() {
    var quizContainer = document.getElementById('quizContainer');
    if (!quizContainer) return;
    
    if (APP.quizCurrent >= quizData.length) {
        showQuizResult();
        return;
    }
    
    var q = quizData[APP.quizCurrent];
    var progress = (APP.quizCurrent / quizData.length) * 100;
    var safeAnswer = q.options[q.correct].replace(/'/g, "&#39;").replace(/"/g, '&quot;');
    
    quizContainer.innerHTML = 
        '<div class="quiz-progress">' +
            '<div class="quiz-progress-fill" style="width:' + progress + '%"></div>' +
        '</div>' +
        '<div class="quiz-question-counter">Tambaya ' + (APP.quizCurrent + 1) + ' na ' + quizData.length + '</div>' +
        '<div class="quiz-question">' + q.question + '</div>' +
        '<div class="exercise-options">' +
            q.options.map(function(opt, index) {
                return '<button class="exercise-option" onclick="checkQuizAnswer(this, ' + index + ', ' + q.correct + ', \'' + safeAnswer + '\')">' + opt + '</button>';
            }).join('') +
        '</div>' +
        '<div id="quizFeedback" style="margin-top:10px; text-align:center; font-weight:600;"></div>' +
        '<button id="nextQuizBtn" class="btn btn-primary" onclick="nextQuizQuestion()">' +
            'Tambaya ta Gaba <i class="fas fa-arrow-right"></i>' +
        '</button>';
}

function checkQuizAnswer(button, selectedIndex, correctIndex, answer) {
    if (APP.quizAnswered) return;
    APP.quizAnswered = true;
    
    var allOptions = document.querySelectorAll('#quizContainer .exercise-option');
    var feedback = document.getElementById('quizFeedback');
    var nextBtn = document.getElementById('nextQuizBtn');
    
    allOptions.forEach(function(opt) { 
        opt.disabled = true; 
        opt.style.pointerEvents = 'none'; 
    });
    
    if (selectedIndex === correctIndex) {
        button.classList.add('correct');
        APP.quizScore++;
        if (feedback) feedback.innerHTML = '<span style="color:var(--success);">✅ Daidai ne! 👏</span>';
        showToast('Daidai ne!');
    } else {
        button.classList.add('wrong');
        if (allOptions[correctIndex]) {
            allOptions[correctIndex].classList.add('correct');
        }
        if (feedback) feedback.innerHTML = '<span style="color:var(--danger);">❌ Amsar ita ce: ' + answer + '</span>';
        showToast('Ba daidai ba!');
    }
    
    if (nextBtn) nextBtn.style.display = 'block';
}

function nextQuizQuestion() {
    APP.quizCurrent++;
    APP.quizAnswered = false;
    renderQuizQuestion();
}

function showQuizResult() {
    var quizContainer = document.getElementById('quizContainer');
    if (!quizContainer) return;
    
    var percentage = Math.round((APP.quizScore / quizData.length) * 100);
    var message = '';
    var emoji = '';
    
    if (percentage >= 80) {
        message = 'Madalla! Ka yi kyau sosai!';
        emoji = '🌟';
    } else if (percentage >= 50) {
        message = 'Ka yi kokari! Ka ci gaba da koyuwa.';
        emoji = '👍';
    } else {
        message = 'Ka daure! Ka kara karantawa.';
        emoji = '💪';
    }
    
    quizContainer.innerHTML = 
        '<div class="quiz-score">' +
            '<div style="font-size:3rem; margin-bottom:10px;">' + emoji + '</div>' +
            '<div class="score-number">' + APP.quizScore + '/' + quizData.length + '</div>' +
            '<div class="score-label">' + message + '</div>' +
            '<p style="color:var(--text-secondary); margin-bottom:18px;">Ka samu kashi ' + percentage + '%</p>' +
            '<button class="btn btn-primary" onclick="resetQuiz()" style="width:100%;">' +
                '<i class="fas fa-redo"></i> Sake Jarabawa' +
            '</button>' +
            '<button class="btn btn-outline" onclick="goBack()" style="width:100%; margin-top:8px; border:2px solid var(--border); color:var(--text); background:transparent;">' +
                '<i class="fas fa-home"></i> Koma Shafin Farko' +
            '</button>' +
        '</div>';
}

function resetQuiz() {
    APP.quizScore = 0;
    APP.quizCurrent = 0;
    APP.quizAnswered = false;
    quizData.sort(function() { return Math.random() - 0.5; });
    renderQuizQuestion();
}

// ========== Handle browser back button ==========
window.addEventListener('popstate', function(event) {
    // Browser back button pressed - handled automatically
});

// ========== Run on Page Load ==========
document.addEventListener('DOMContentLoaded', function() {
    init();
    
    // Add event listener to all back links as backup
    setTimeout(function() {
        setupBackButtons();
    }, 500);
});

// ========== Ensure voices are loaded ==========
if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = function() {
        APP.voicesLoaded = true;
        window.speechSynthesis.getVoices();
    };
}