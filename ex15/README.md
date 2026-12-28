# Exercise 15: Pocket Calculator

## Exercise

- Number: 15
- Title: Simple Pocket Calculator

## Introduction

This exercise implements a compact calculator with a display and a button grid. JavaScript parses arithmetic expressions entered through the buttons or keyboard and shows the result or an error state.

## Technologies

- HTML5
- CSS3, CSS Grid, and a responsive media query
- Vanilla JavaScript

## Features

- Adds, subtracts, multiplies, and divides numbers
- Supports decimal numbers, parentheses, percentages, and sign toggling
- Provides clear and backspace controls
- Supports number and operator keys, Enter or `=` to calculate, Backspace to delete, and Escape or `C` to clear
- Displays an error for invalid expressions and division by zero
- Adapts calculator sizing for narrow screens

## Project Structure

```text
ex15/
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
cd ex15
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
