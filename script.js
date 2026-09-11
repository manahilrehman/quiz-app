const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which language is used to make a webpage interactive?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: ["let", "var", "const", "constant"],
        answer: "const"
    },
    {
        question: "Which method is used to select an element by its ID?",
        options: ["getElementById()", "getElementsByClass()", "querySelector()", "selectById()"],
        answer: "getElementById()"
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option");
const nextButton = document.getElementById("next_btn");
const quizBox = document.getElementById("quiz_box");
const resultBox = document.getElementById("result_box");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");

function showQuestion() {
    const current = questions[currentQuestion];
    questionElement.textContent = current.question;

    optionButtons.forEach((button, index) => {
        button.textContent = current.options[index];
        button.classList.remove("correct", "wrong");
        button.disabled = false;
    });

    nextButton.style.display = "none";
}

optionButtons.forEach(button => {
    button.addEventListener("click", function() {
        const selectedAnswer = button.textContent;
        const correctAnswer = questions[currentQuestion].answer;

        optionButtons.forEach(btn => btn.disabled = true);

        if (selectedAnswer === correctAnswer) {
            button.classList.add("correct");
            score++;
        } else {
            button.classList.add("wrong");
            optionButtons.forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add("correct");
                }
            });
        }

        nextButton.style.display = "block";
    });
});

nextButton.addEventListener("click", function() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        quizBox.style.display = "none";
        resultBox.style.display = "block";
        scoreElement.textContent = "You scored " + score + " out of " + questions.length;
    }
});

restartButton.addEventListener("click", function() {
    currentQuestion = 0;
    score = 0;
    quizBox.style.display = "block";
    resultBox.style.display = "none";
    showQuestion();
});

// Start Quiz
showQuestion();