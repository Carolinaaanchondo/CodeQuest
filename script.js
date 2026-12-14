"use strict";


//Find the HTML elements that JavaScript will update.
const screens = {
    welcome: document.getElementById("welcome-screen"),
    quiz: document.getElementById("quiz-screen"),
    results: document.getElementById("results-screen")
};
const topicButtons = document.querySelectorAll("[data-topic]");
const questionCount = document.getElementById("question-count");
const bestScoreDisplay = document.getElementById("best-score");
const startButton = document.getElementById("start-btn");
const topicTitle = document.getElementById("topic-title");
const scoreDisplay = document.getElementById("score-display");
const scoreTotal = document.getElementById("score-total");
const progressBar = document.getElementById("quiz-progress");
const progressText = document.getElementById("progress-text");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionCode = document.getElementById("question-code");
const codeText = document.getElementById("code-text");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const checkButton = document.getElementById("check-btn");
const nextButton = document.getElementById("next-btn");
const selectionHint = document.getElementById("selection-hint");
const resultsTopic = document.getElementById("results-topic");
const resultsScore = document.getElementById("results-score");
const resultsTotal = document.getElementById("results-total");
const resultsAccuracy = document.getElementById("results-accuracy");
const resultsCorrect = document.getElementById("results-correct");
const resultsBest = document.getElementById("results-best");
const resultsMessage = document.getElementById("results-message");
const newBestNote = document.getElementById("new-best-note");
const retryButton = document.getElementById("retry-btn");
const changeTopicButton = document.getElementById("change-topic-btn");

// Question bank:
// Each question is an object with a prompt, possible answers,
// the index of the correct answer, and an explanation.
const questionBank = {
    javascript: {
        name: "JavaScript",
        questions: [
            {
                text: "Which JavaScript method finds an HTML element using its ID?",
                options: ["addEventListener()", "getElementById()", "console.log()", "createElement()"],
                correctIndex: 1,
                explanation: "document.getElementById() returns the element whose ID matches the string you provide."
            },
            {
                text: "Which method attaches a click handler to a button?",
                options: ["appendChild()", "querySelector()", "addEventListener()", "replaceChildren()"],
                correctIndex: 2,
                explanation: "addEventListener('click', callback) runs your callback when the click event occurs."
            },
            {
                text: "What is printed by this JavaScript code?",
                code: "const scores = [10, 20, 30];\nconsole.log(scores.length);",
                options: ["2", "3", "30", "undefined"],
                correctIndex: 1,
                explanation: "The length property counts the items in an array. This array has three elements."
            },
            {
                text: "What is the value of count after this code runs?",
                code: "let count = 2;\ncount++;",
                options: ["1", "2", "3", "4"],
                correctIndex: 2,
                explanation: "The ++ operator increases a numeric variable by one, so 2 becomes 3."
            },
            {
                text: "What does JavaScript's === operator check?",
                options: ["Assignment", "Equal values after type conversion", "The same value and type", "Whether a variable exists"],
                correctIndex: 2,
                explanation: "Strict equality (===) checks equality without converting the operands to another type."
            },
            {
                text: "What does document.createElement('p') do?",
                options: ["Removes a paragraph", "Creates a paragraph element in memory", "Changes every paragraph", "Adds text to the console"],
                correctIndex: 1,
                explanation: "createElement() makes an element, but you still need to insert it into the DOM to display it."
            },
            {
                text: "Which array method calls a function once for each array item?",
                options: ["forEach()", "push()", "includes()", "join()"],
                correctIndex: 0,
                explanation: "forEach() executes a callback for each element in an array."
            },
            {
                text: "What is localStorage commonly used for in a web app?",
                options: ["Creating CSS rules", "Sending email", "Storing small amounts of data in the browser", "Compiling Java code"],
                correctIndex: 2,
                explanation: "localStorage saves string data in the browser across page reloads, which makes it useful for high scores."
            }
        ]
    },
    java: {
        name: "Java",
        questions: [
            {
                text: "Which ArrayList method adds a new item to the list?",
                options: ["push()", "add()", "put()", "append()"],
                correctIndex: 1,
                explanation: "ArrayList uses add(element) to insert an element at the end of the list."
            },
            {
                text: "Which Java keyword creates a new instance of a class?",
                options: ["static", "class", "new", "implements"],
                correctIndex: 2,
                explanation: "The new operator creates an object and invokes its constructor."
            },
            {
                text: "What is printed by this Java code?",
                code: "int[] nums = {5, 10, 15};\nSystem.out.println(nums[1]);",
                options: ["5", "10", "15", "1"],
                correctIndex: 1,
                explanation: "Java arrays start at index 0. Index 1 refers to the second element, 10."
            },
            {
                text: "What does the @Override annotation indicate?",
                options: ["A method is intended to override an inherited method", "A field cannot change", "A class has no constructor", "A loop runs twice"],
                correctIndex: 0,
                explanation: "@Override tells the compiler you intend to override a superclass method or implement an interface method."
            },
            {
                text: "Which collection stores key-value pairs in Java?",
                options: ["ArrayList", "HashSet", "HashMap", "LinkedList"],
                correctIndex: 2,
                explanation: "A HashMap maps unique keys to values, allowing lookup by key."
            },
            {
                text: "Which method compares the text contents of two Java Strings?",
                options: ["compare()", "equals()", "same()", "match()"],
                correctIndex: 1,
                explanation: "String.equals() compares contents; == compares references when used with objects."
            },
            {
                text: "What does the implements keyword do in Java?",
                options: ["Starts a loop", "Imports a package", "Declares that a class implements an interface", "Creates a generic type"],
                correctIndex: 2,
                explanation: "A class uses implements to declare that it fulfills an interface contract."
            },
            {
                text: "What does static mean for a Java field?",
                options: ["It belongs to the class rather than each instance", "It must be private", "It is always a String", "It cannot be accessed"],
                correctIndex: 0,
                explanation: "A static field is associated with the class and shared rather than stored separately in each instance."
            }
        ]
    },
    sql: {
        name: "SQL",
        questions: [
            {
                text: "Which SQL statement retrieves data from a table?",
                options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
                correctIndex: 2,
                explanation: "SELECT specifies which data to retrieve from tables or views."
            },
            {
                text: "Which SQL clause filters rows before they are returned?",
                options: ["WHERE", "ORDER BY", "GROUP BY", "LIMIT"],
                correctIndex: 0,
                explanation: "WHERE keeps only rows satisfying a specified condition."
            },
            {
                text: "Which clause sorts the result of a query?",
                options: ["HAVING", "ORDER BY", "JOIN", "DISTINCT"],
                correctIndex: 1,
                explanation: "ORDER BY sorts results, ascending by default or descending with DESC."
            },
            {
                text: "What does COUNT(*) return in a SELECT query?",
                options: ["The number of columns", "The number of matching rows", "The sum of numeric values", "The largest value"],
                correctIndex: 1,
                explanation: "COUNT(*) counts rows in the result group, including rows containing NULL values."
            },
            {
                text: "Which SQL clause groups rows for aggregate calculations?",
                options: ["GROUP BY", "ORDER BY", "WHERE", "UNION"],
                correctIndex: 0,
                explanation: "GROUP BY creates groups so aggregate functions such as COUNT and SUM can operate on each group."
            },
            {
                text: "Which SQL operation combines rows from related tables?",
                options: ["DELETE", "JOIN", "ALTER", "TRUNCATE"],
                correctIndex: 1,
                explanation: "JOIN combines rows from two tables based on a related condition."
            },
            {
                text: "Which clause filters groups after GROUP BY has been applied?",
                options: ["WHERE", "SORT", "HAVING", "OFFSET"],
                correctIndex: 2,
                explanation: "HAVING filters grouped results, often using aggregate conditions."
            },
            {
                text: "Which statement adds a new row to a table?",
                options: ["INSERT INTO", "SELECT", "CREATE VIEW", "ORDER BY"],
                correctIndex: 0,
                explanation: "INSERT INTO adds one or more new rows to an existing table."
            }
        ]
    }
};

//Object with methods for managing quiz state.
// Keeping the state together makes it easier to reuse our functions.
const quizSession = {
    topic: "javascript",
    questionIndex: 0,
    score: 0,
    answered: false,
    selectedIndex: null,

    reset(topic) {
        this.topic = topic;
        this.questionIndex = 0;
        this.score = 0;
        this.answered = false;
        this.selectedIndex = null;
    },
    getQuestions() {
        return questionBank[this.topic].questions;
    },
    getCurrentQuestion() {
        return this.getQuestions()[this.questionIndex];
    },
    getTotal() {
        return this.getQuestions().length;
    },
    getCompletedCount() {
        return this.questionIndex + (this.answered ? 1 : 0);
    },
    submitAnswer(index) {
        if (this.answered) return null; // Prevent duplicate scoring.
        this.answered = true;
        this.selectedIndex = index;
        const isCorrect = index === this.getCurrentQuestion().correctIndex;
        if (isCorrect) this.score++;
        return isCorrect;
    },
    nextQuestion() {
        if (!this.answered) return false;
        if (this.questionIndex >= this.getTotal() - 1) return false;
        this.questionIndex++;
        this.answered = false;
        this.selectedIndex = null;
        return true;
    }
};

//Save/read personal bests. A storage failure won't break the quiz.
const scoreStorage = {
    key: "codequest.best-scores.v1",
    load() {
        try {
            const value = JSON.parse(localStorage.getItem(this.key) || "{}");
            return value && typeof value === "object" && !Array.isArray(value) ? value : {};
        } catch (error) {
            return {};
        }
    },
    save(scores) {
        try {
            localStorage.setItem(this.key, JSON.stringify(scores));
        } catch (error) {
            // Browsers may disable storage; scores still work for this session.
        }
    }
};

let selectedTopic = "javascript";
const personalBests = scoreStorage.load();

//Screen navigation and helper functions.
function showScreen(screenName) {
    for (const [name, element] of Object.entries(screens)) {
        element.hidden = name !== screenName;
    }
}

function updateWelcomeStats() {
    const total = questionBank[selectedTopic].questions.length;
    const best = personalBests[selectedTopic];
    questionCount.textContent = total;
    bestScoreDisplay.textContent = Number.isInteger(best) ? `${best} / ${total}` : "Not yet";

    for (const button of topicButtons) {
        const chosen = button.dataset.topic === selectedTopic;
        button.classList.toggle("is-selected", chosen);
        button.setAttribute("aria-pressed", String(chosen));
    }
}

function updateProgress() {
    const completed = quizSession.getCompletedCount();
    const total = quizSession.getTotal();
    progressBar.max = total;
    progressBar.value = completed;
    progressText.textContent = `${completed} of ${total} completed`;
}

function showFeedback(title, explanation, kind) {
    feedback.replaceChildren();
    const heading = document.createElement("strong");
    heading.textContent = title;
    const details = document.createElement("p");
    details.textContent = explanation;
    feedback.append(heading, details);
    feedback.className = `feedback feedback--${kind}`;
    feedback.hidden = false;
}

//Display a question and generate clickable radio buttons with a loop.
function displayQuestion() {
    const question = quizSession.getCurrentQuestion();
    const total = quizSession.getTotal();
    questionNumber.textContent = `QUESTION ${String(quizSession.questionIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    questionText.textContent = question.text;
    questionCode.hidden = !question.code;
    codeText.textContent = question.code || "";
    answersContainer.replaceChildren();
    feedback.hidden = true;
    feedback.replaceChildren();
    checkButton.hidden = false;
    checkButton.disabled = true;
    nextButton.hidden = true;
    nextButton.textContent = quizSession.questionIndex === total - 1 ? "See results →" : "Next question →";
    selectionHint.textContent = "Choose one answer to continue.";
    selectionHint.hidden = false;
    updateProgress();

    for (let i = 0; i < question.options.length; i++) {
        const label = document.createElement("label");
        label.className = "answer-choice";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = String(i);

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = String.fromCharCode(65 + i);
        letter.setAttribute("aria-hidden", "true");

        const answerText = document.createElement("span");
        answerText.className = "option-text";
        answerText.textContent = question.options[i];

        label.append(radio, letter, answerText);
        answersContainer.appendChild(label);

        radio.addEventListener("change", function() {
            if (!quizSession.answered) {
                checkButton.disabled = false;
                selectionHint.textContent = "Ready when you are!";
                feedback.hidden = true;
            }
        });
    }
}

// Start a fresh round
function startQuiz() {
    quizSession.reset(selectedTopic);
    topicTitle.textContent = questionBank[selectedTopic].name;
    scoreDisplay.textContent = "0";
    scoreTotal.textContent = `/ ${quizSession.getTotal()}`;
    showScreen("quiz");
    displayQuestion();
    questionText.focus();
}

// Check the selected answer, show an explanation, and update score.
function checkAnswer() {
    if (quizSession.answered) return;

    const selectedRadio = answersContainer.querySelector('input[name="answer"]:checked');
    if (!selectedRadio) {
        showFeedback("Choose an answer first", "Select one of the choices to continue.", "warning");
        return;
    }

    const isCorrect = quizSession.submitAnswer(Number(selectedRadio.value));
    const question = quizSession.getCurrentQuestion();
    scoreDisplay.textContent = quizSession.score;
    updateProgress();

    const choices = answersContainer.querySelectorAll(".answer-choice");
    for (let i = 0; i < choices.length; i++) {
        const radio = choices[i].querySelector("input");
        radio.disabled = true;
        choices[i].classList.add("is-locked");
        if (i === question.correctIndex) choices[i].classList.add("is-correct");
        if (!isCorrect && i === quizSession.selectedIndex) choices[i].classList.add("is-incorrect");
    }

    showFeedback(isCorrect ? "Correct! Nice work." : "Not quite — keep going.", question.explanation, isCorrect ? "correct" : "incorrect");
    checkButton.hidden = true;
    nextButton.hidden = false;
    selectionHint.hidden = true;
}

// Display the final grade and update personal best.
function displayResults() {
    const total = quizSession.getTotal();
    const previousBest = Number.isInteger(personalBests[quizSession.topic]) ? personalBests[quizSession.topic] : -1;
    const isNewBest = quizSession.score > previousBest;

    if (isNewBest) {
        personalBests[quizSession.topic] = quizSession.score;
        scoreStorage.save(personalBests);
    }

    resultsTopic.textContent = `${questionBank[quizSession.topic].name} quiz results`;
    resultsScore.textContent = quizSession.score;
    resultsTotal.textContent = `/ ${total}`;
    resultsAccuracy.textContent = `${Math.round(100 * quizSession.score / total)}%`;
    resultsCorrect.textContent = `${quizSession.score} / ${total}`;
    resultsBest.textContent = `${personalBests[quizSession.topic] ?? quizSession.score} / ${total}`;
    newBestNote.hidden = !isNewBest;

    if (quizSession.score === total) {
        resultsMessage.textContent = "Flawless round! You've mastered these questions.";
    } else if (quizSession.score >= total / 2) {
        resultsMessage.textContent = "Solid progress! Review the explanations and try to beat your best.";
    } else {
        resultsMessage.textContent = "Keep practicing — every attempt makes the next one easier.";
    }
    showScreen("results");
    document.getElementById("results-title").focus();
}

//  Event listeners
for (const button of topicButtons) {
    button.addEventListener("click", function() {
        selectedTopic = button.dataset.topic;
        updateWelcomeStats();
    });
}

startButton.addEventListener("click", startQuiz);
checkButton.addEventListener("click", checkAnswer);

nextButton.addEventListener("click", function() {
    if (!quizSession.answered) return;
    if (quizSession.nextQuestion()) {
        displayQuestion();
        questionText.focus();
    } else {
        displayResults();
    }
});

retryButton.addEventListener("click", startQuiz);
changeTopicButton.addEventListener("click", function() {
    updateWelcomeStats();
    showScreen("welcome");
    startButton.focus();
});

// Initial page state.
updateWelcomeStats();
showScreen("welcome");
