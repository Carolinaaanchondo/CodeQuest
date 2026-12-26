# CodeQuest

An interactive educational web application designed to help aspiring developers strengthen their programming knowledge through topic-based quizzes, real-time feedback, and performance tracking.

## Live Demo

[Launch CodeQuest](https://carolinaaanchondo.github.io/CodeQuest/)

## Project Overview

CodeQuest is a client-side web application built using vanilla JavaScript, HTML5, and CSS3. The application provides an interactive learning experience while demonstrating fundamental software engineering principles, application state management, event-driven programming, and browser-based data persistence.

## Key Features

- 24 multiple-choice questions across three programming topics
- Dynamic question and answer rendering
- Immediate answer validation and educational explanations
- Real-time score and progress tracking
- Automated accuracy calculations
- Personal best scores saved using browser localStorage
- Duplicate answer submission prevention
- Quiz restart and topic selection functionality
- Keyboard navigation and accessibility features
- Graceful handling of browser storage errors
- No account, external dependencies, or backend required

## Available Quiz Topics

| Topic | Questions | Concepts |
|-------|-----------|----------|
| JavaScript | 8 | DOM manipulation, arrays, operators, events, and browser storage |
| Java | 8 | Object-oriented programming, collections, interfaces, and syntax |
| SQL | 8 | Queries, filtering, joins, aggregation, and data manipulation |

## Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic structure and accessibility |
| CSS3 | User interface styling and layout |
| JavaScript (ES6+) | Application logic and interactivity |
| Web Storage API | Persistent personal best scores |
| Git | Version control |
| GitHub | Source code management |
| GitHub Pages | Web application hosting |

## Application Architecture

The application separates its question data, quiz state, storage logic, and user interface functions.

### Question Bank

The questionBank object organizes programming questions by topic. Each question contains its prompt, answer options, correct answer index, explanation, and optional code snippet.

### Quiz State Management

The quizSession object manages:

- Selected programming topic
- Current question index
- Current score
- Answer submission status
- Selected answer
- Question progression

This structure centralizes application state and prevents duplicate scoring.

### Data Persistence

The scoreStorage object uses the Web Storage API to store and retrieve personal best scores for each programming topic.

Exception handling allows the quiz to remain functional when browser storage is unavailable.

### User Interface

JavaScript dynamically generates answer choices, updates application screens, displays feedback, and calculates final results through DOM manipulation and event listeners.

## Project Structure

```text
CodeQuest/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

### Clone the repository

```bash
git clone https://github.com/Carolinaaanchondo/CodeQuest.git
```

### Navigate to the project directory

```bash
cd CodeQuest
```

Open index.html in a web browser.

No additional installations or dependencies are required.

## Software Development Concepts Demonstrated

- Object-based programming
- Application state management
- Separation of concerns
- Arrays and nested JavaScript objects
- Conditional statements and iteration
- Event-driven programming
- DOM manipulation
- Dynamic content rendering
- Input validation
- Exception handling
- JSON serialization and deserialization
- Browser-based data persistence
- Semantic HTML and web accessibility
- Git version control

## Planned Enhancements

- Randomized question order
- Additional programming languages and question categories
- Multiple difficulty levels
- Timed quiz mode
- Automated unit testing
- Backend API integration
- Database-backed user accounts and performance history

## Author

**Carolina Anchondo**

Bachelor's in Software Development  
Collin College | Expected Graduation: December 2027

[GitHub Profile](https://github.com/Carolinaaanchondo)
