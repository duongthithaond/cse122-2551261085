# Exercise 17: Account Registration Form

## Exercise

- Number: 17
- Title: Client-Side Account Form Validation

## Introduction

This exercise provides a registration form for a name, email address, password, and password confirmation. JavaScript validates the fields as they are edited and displays a success message when all checks pass.

## Technologies

- HTML5
- CSS3 and a responsive media query
- Vanilla JavaScript

## Features

- Checks that the name has at least two characters
- Checks that the email matches the form's email pattern
- Requires a password of at least six characters
- Checks that the confirmation matches the password
- Shows field-level valid or error feedback while typing and on submission
- Displays an in-page success message for valid form data

## Project Structure

```text
ex17/
├── css/
│   └── style.css
├── images/
│   └── screenshots/
│       ├── demo-desktop.png
│       └── demo-mobile.png
├── index.html
├── js/
│   └── script.js
└── README.md
```

## How to Run

This folder currently has no `package.json` or `.gitignore`. Install Node.js and npm, then run these commands in Terminal:

```bash
cd ex17
npx serve .
```

Open the localhost address printed in Terminal. You can also open `index.html` with Live Server in VS Code.

## Screenshots

![Desktop Preview](images/screenshots/demo-desktop.png)

![Mobile Preview](images/screenshots/demo-mobile.png)

## Author

- Name: Duong Thi Thao
- Student ID: 2551261085
- Course: CSE122
