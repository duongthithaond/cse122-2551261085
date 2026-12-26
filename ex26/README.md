# Exercise 26: Web Programming Club Registration Form

## Introduction

This exercise provides a registration form for a Web Programming club. Visitors can enter a name, student ID, email, class, preferred skill, and participation agreement. JavaScript validates the name and student ID against whitespace-only input and displays a confirmation message after a valid submission.

## Technologies

- HTML5 form controls and built-in constraint validation
- CSS3 and responsive media queries
- JavaScript
- Bootstrap 6.0.0-alpha.2 CSS and JavaScript bundle from jsDelivr

## Features

- Required name, student ID, and email fields
- Class selection and preferred-skill radio choices
- Participation agreement checkbox
- Whitespace validation for name and student ID
- Success message after valid form submission
- Reset button clears the form result
- Responsive form layout

## Project Structure

```text
ex26/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── docs/
│   └── screenshots/
│       ├── demo-dark.png
│       ├── demo-desktop.png
│       └── demo-mobile.png
└── README.md
```

## How to Run

Install Node.js and npm, then run:

```bash
cd ex26
npx serve .
```

Open the localhost address printed in Terminal. Bootstrap is loaded from jsDelivr, so an internet connection is needed for its styles and JavaScript bundle. You can also open `index.html` with Live Server in VS Code.

## Screenshots

![Desktop Preview](docs/screenshots/demo-desktop.png)

![Mobile Preview](docs/screenshots/demo-mobile.png)

![Dark Preview](docs/screenshots/demo-dark.png)

## Author

- Name: Duong Thi Thao
- Course: CSE122