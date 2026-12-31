
let questions = [
    {
        emoji: "🌞 + 🌻",
        options: ["Sunflower", "Rose", "Lotus", "Tree"],
        guOptions: ["સૂર્યમુખી", "ગુલાબ", "કમળ", "વૃક્ષ"],
        answer: 0
    },
    {
        emoji: "🦷 + 🪥",
        options: ["Hair Care", "Face Wash", "Brushing Teeth", "Bathing"],
        guOptions: ["વાળની સંભાળ", "ચહેરો ધોવો", "દાંત સાફ કરવા", "સ્નાન કરવું"],
        answer: 2
    },
    {
        emoji: "🌙 + ⭐",
        options: ["Morning", "Afternoon", "Night Sky", "Rainy Day"],
        guOptions: ["સવાર", "બપોર", "રાતનું આકાશ", "વરસાદી દિવસ"],
        answer: 2
    },
    {
        emoji: "🍿 + 🎬",
        options: ["Cooking", "Watching a Movie", "Playing Cricket", "Shopping"],
        guOptions: ["રસોઈ કરવી", "ફિલ્મ જોવી", "ક્રિકેટ રમવું", "ખરીદી કરવી"],
        answer: 1
    },
    {
        emoji: "🎂 + 🎉",
        options: ["Wedding", "Birthday Party", "School", "Picnic"],
        guOptions: ["લગ્ન", "જન્મદિવસની પાર્ટી", "શાળા", "પિકનિક"],
        answer: 1
    }
];

let translations = {

    en: {
        question: "Guess the Emoji Combination",
        questionText: "Question",
        next: "Next",
        finish: "Finish Quiz",
        correct: "🎉 Correct Answer!",
        wrong: "❌ Wrong Answer!",
        timeUp: "⏰ Time's Up!",
        select: "Please select an option!",
        completed: "Quiz Completed!",
        finalScore: "Your Final Score",
        scored: "You scored",
        completedTime: "Completed",
        congratulations: "🎊 Congratulations! Quiz Completed!",
        playAgain: "Play Again"
    },

    gu: {
        question: "ઇમોજી જોઈને સાચો જવાબ આપો",
        questionText: "પ્રશ્ન",
        next: "આગળ",
        finish: "ક્વિઝ પૂર્ણ કરો",
        correct: "🎉 સાચો જવાબ!",
        wrong: "❌ ખોટો જવાબ!",
        timeUp: "⏰ સમય પૂરો થયો!",
        select: "કૃપા કરીને એક વિકલ્પ પસંદ કરો!",
        completed: "ક્વિઝ પૂર્ણ થઈ!",
        finalScore: "તમારો અંતિમ સ્કોર",
        scored: "તમારો સ્કોર",
        completedTime: "પૂર્ણ",
        congratulations: "🎊 અભિનંદન! તમારી ક્વિઝ પૂર્ણ થઈ ગઈ છે!",
        playAgain: "ફરીથી રમો"
    }
};


let currentLanguage = "en";
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let timeLeft = 15;
let timer;
let quizCompleted = false;


let questionNumber = document.getElementById("questionNumber");
let timerText = document.getElementById("timer");
let questionText = document.getElementById("question");
let emojiText = document.getElementById("emoji");
let optionsDiv = document.getElementById("options");
let resultText = document.getElementById("result");
let nextBtn = document.getElementById("nextBtn");
let progressBar = document.getElementById("progressBar");

function changeLanguage(lang) {

    currentLanguage = lang;

    if (quizCompleted) {

        showResult();

    } else {

        let q = questions[currentQuestion];

        let currentOptions =
            currentLanguage === "gu" ? q.guOptions : q.options;

        let buttons = document.querySelectorAll(".option");

        buttons.forEach(function(button, index) {

            button.textContent = currentOptions[index];

        });

        questionText.textContent =
            translations[currentLanguage].question;

        questionNumber.textContent =
            translations[currentLanguage].questionText +
            " " + (currentQuestion + 1) +
            " / " + questions.length;

        if (selectedAnswer !== null) {

            if (selectedAnswer === -1) {

                resultText.textContent =
                    translations[currentLanguage].timeUp;

            } else if (selectedAnswer === q.answer) {

                resultText.textContent =
                    translations[currentLanguage].correct;

            } else {

                resultText.textContent =
                    translations[currentLanguage].wrong;

            }
        }

        nextBtn.textContent =
            currentQuestion === questions.length - 1
            ? translations[currentLanguage].finish
            : translations[currentLanguage].next;
    }
}

function showQuestion() {

    clearInterval(timer);

    selectedAnswer = null;

    timeLeft = 15;

    let q = questions[currentQuestion];

    let t = translations[currentLanguage];

    questionNumber.textContent =
        t.questionText + " " +
        (currentQuestion + 1) +
        " / " + questions.length;

    questionText.textContent = t.question;

    emojiText.textContent = q.emoji;

    timerText.textContent = "⏱ " + timeLeft;

    progressBar.style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    resultText.textContent = "";

    optionsDiv.innerHTML = "";

    let currentOptions =
        currentLanguage === "gu"
        ? q.guOptions
        : q.options;

    currentOptions.forEach(function(option, index) {

        let button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        button.addEventListener("click", function() {

            selectAnswer(index);

        });

        optionsDiv.appendChild(button);

    });

    nextBtn.textContent =
        currentQuestion === questions.length - 1
        ? t.finish
        : t.next;

    startTimer();
}

function selectAnswer(index) {

    if (selectedAnswer !== null || quizCompleted) {

        return;

    }

    selectedAnswer = index;

    let q = questions[currentQuestion];

    let t = translations[currentLanguage];
    let buttons = document.querySelectorAll(".option");

    buttons.forEach(function(button, i) {

        if (i === selectedAnswer && selectedAnswer !== q.answer) {

            button.classList.add("wrong");

        }

        button.disabled = true;

    });


    if (selectedAnswer === q.answer) {

        score++;

        resultText.textContent = t.correct;

        resultText.style.color = "green";

    } else {

        resultText.textContent = t.wrong;

        resultText.style.color = "red";

    }
}

function startTimer() {

    clearInterval(timer);

    timer = setInterval(function() {

        timeLeft--;

        timerText.textContent = "⏱ " + timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            if (selectedAnswer === null) {

                let t = translations[currentLanguage];

                resultText.textContent = t.timeUp;

                resultText.style.color = "red";

                selectedAnswer = -1;

                let buttons = document.querySelectorAll(".option");

                buttons.forEach(function(button, i) {

                    button.disabled = true;

                    if (i === questions[currentQuestion].answer) {

                        button.classList.add("correct");

                    }

                });

            }

        }

    }, 1000);
}


function nextQuestion() {

    let t = translations[currentLanguage];

    if (selectedAnswer === null) {

        resultText.textContent = t.select;

        resultText.style.color = "red";

        return;

    }

    clearInterval(timer);

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        quizCompleted = true;

        showResult();

    }
}


function showResult() {

    clearInterval(timer);

    quizCompleted = true;

    let t = translations[currentLanguage];

    questionNumber.textContent = t.completed;

    questionText.textContent = t.finalScore;

    emojiText.textContent = "🏆";

    optionsDiv.innerHTML = "";

    resultText.textContent =
        t.scored + " " + score + " / " + questions.length;

    resultText.style.color = "green";

    timerText.textContent = t.completedTime;

    progressBar.style.width = "100%";

    let completionMessage = document.createElement("h2");

    completionMessage.textContent = t.congratulations;

    completionMessage.style.color = "green";

    completionMessage.style.textAlign = "center";

    completionMessage.style.marginTop = "20px";

    optionsDiv.appendChild(completionMessage);

    nextBtn.textContent = t.playAgain;
}


function restartQuiz() {

    clearInterval(timer);

    currentQuestion = 0;

    score = 0;

    selectedAnswer = null;

    timeLeft = 15;

    quizCompleted = false;

    currentLanguage = "en";

    showQuestion();
}


nextBtn.addEventListener("click", function() {

    if (quizCompleted) {

        restartQuiz();

    } else {

        nextQuestion();

    }

});


showQuestion();
