// --- 50 RUMBLED QUESTIONS ---
let questions = [
    { q: "What is 5 + 7?", a: "12" }, { q: "Capital of France?", a: "paris" },
    { q: "How many legs does a spider have?", a: "8" }, { q: "Color of an emerald?", a: "green" },
    { q: "What is 10 x 3?", a: "30" }, { q: "Opposite of 'Tall'?", a: "short" },
    { q: "How many days in a week?", a: "7" }, { q: "Planet we live on?", a: "earth" },
    { q: "What is 100 - 50?", a: "50" }, { q: "Who painted the Mona Lisa?", a: "da vinci" },
    { q: "Largest ocean on Earth?", a: "pacific" }, { q: "What is 12 / 4?", a: "3" },
    { q: "Color of a banana?", a: "yellow" }, { q: "How many continents are there?", a: "7" },
    { q: "What is the square root of 9?", a: "3" }, { q: "Fastest land animal?", a: "cheetah" },
    { q: "Capital of Italy?", a: "rome" }, { q: "What is 15 + 15?", a: "30" },
    { q: "Does the sun rise in the East?", a: "yes" }, { q: "Baby cat name?", a: "kitten" },
    { q: "How many colors in a rainbow?", a: "7" }, { q: "Hardest natural substance?", a: "diamond" },
    { q: "What is 20 + 20?", a: "40" }, { q: "Is fire hot or cold?", a: "hot" },
    { q: "Capital of Japan?", a: "tokyo" }, { q: "What is 5 x 5?", a: "25" },
    { q: "Shape of a pizza?", a: "circle" }, { q: "How many months in a year?", a: "12" },
    { q: "What is 9 + 10?", a: "19" }, { q: "Frozen water is called?", a: "ice" },
    { q: "What do bees make?", a: "honey" }, { q: "What is 50 + 50?", a: "100" },
    { q: "Capital of the UK?", a: "london" }, { q: "Number of sides in a triangle?", a: "3" },
    { q: "What is 8 x 2?", a: "16" }, { q: "Primary color: Red, Blue, and...?", a: "yellow" },
    { q: "Do birds fly?", a: "yes" }, { q: "What is 30 - 10?", a: "20" },
    { q: "Largest planet in our system?", a: "jupiter" }, { q: "How many hours in a day?", a: "24" },
    { q: "Opposite of 'Night'?", a: "day" }, { q: "What is 11 + 11?", a: "22" },
    { q: "Smallest prime number?", a: "2" }, { q: "Capital of Spain?", a: "madrid" },
    { q: "What is 100 / 10?", a: "10" }, { q: "What animal says 'Moo'?", a: "cow" },
    { q: "How many seconds in a minute?", a: "60" }, { q: "What is 6 + 6?", a: "12" },
    { q: "Is an apple a fruit?", a: "yes" }, { q: "Capital of Germany?", a: "berlin" }
];

// --- THE RUMBLE FUNCTION (Shuffles the questions) ---
function rumbleQuestions(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Run the rumble as soon as the game starts
rumbleQuestions(questions);

// --- UPDATED START QUIZ LOGIC ---
function startQuiz() {
    state.mode = 'QUIZ'; 
    state.quizTriggered = true;
    
    // We don't want to run out of questions, so we re-rumble if we've used them all
    if (state.quiz.current >= questions.length - 5) {
        rumbleQuestions(questions);
        state.quiz.current = 0;
    }

    state.quiz.correct = 0;
    state.quiz.wrong = 0;
    state.quiz.sessionStart = state.quiz.current; // Track where we started for this level
    ui.style.display = 'block'; 
    showQuestion();
}

function showQuestion() {
    // Session question index (1 to 5)
    let relativeIndex = state.quiz.current - state.quiz.sessionStart;
    document.getElementById('qCountText').innerText = `Trial ${relativeIndex + 1}/5`;
    document.getElementById('qText').innerText = questions[state.quiz.current].q;
    ansInput.value = ""; 
    ansInput.focus();
}

function checkAns() {
    let userAnswer = ansInput.value.toLowerCase().trim();
    let correctAnswer = questions[state.quiz.current].a.toLowerCase();

    if (userAnswer === correctAnswer) {
        state.quiz.correct++;
    } else {
        state.quiz.wrong++;
    }

    state.quiz.current++;
    let relativeIndex = state.quiz.current - state.quiz.sessionStart;

    if (relativeIndex < 5) {
        showQuestion();
    } else {
        endQuiz();
    }
}
