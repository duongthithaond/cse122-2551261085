# Exercise 17: Client-Side Account Form Validation

## Exercise

- Number: 17
- Title: Client-Side Account Form Validation

## Introduction

This exercise provides a registration form for a name, email address, password, and password confirmation. JavaScript validates the fields and displays an in-page result.

## Technologies

- HTML5
- CSS3 and a responsive media query
- Vanilla JavaScript

## Features

- Checks that the name has at least two characters
- Checks the email against the form's email pattern
- Requires a password of at least six characters
- Checks that the confirmation matches the password
- Shows field-level valid or error feedback while typing and on submission
- Displays a success message when submitted values pass validation

## Project Structure

```text
ex17/
├── css/
│   └── style.css
├── images/
│   └── screenshots/
│       ├── demo-desktop.png
│       └── demo-mobile.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## How to Run

Install Node.js and npm to use the command below. This folder currently has no `package.json` or `.gitignore`. Thư mục này hiện không có `package.json` hoặc `.gitignore`.

```bash
cd ex17
npx.cmd serve .
```

Open the localhost address printed in Terminal. You can also open `index.html` with Live Server in VS Code.

## Screenshots

![Desktop Preview](images/screenshots/demo-desktop.png)

![Mobile Preview](images/screenshots/demo-mobile.png)

## Author

- Name: Duong Thi Thao
- Student ID: 2551261085
- Course: CSE122
