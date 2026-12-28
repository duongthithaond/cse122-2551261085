# Exercise 15: Interactive Pocket Calculator

## Exercise

- Number: 15
- Title: Interactive Pocket Calculator

## Introduction

This exercise implements a compact calculator with a display and button grid. The controls and keyboard input build arithmetic expressions that JavaScript evaluates.

## Technologies

- HTML5
- CSS3, CSS Grid, and a responsive media query
- Vanilla JavaScript

## Features

- Supports addition, subtraction, multiplication, and division
- Supports decimal numbers, parentheses, percentages, and sign toggling
- Provides clear and backspace controls
- Supports number and operator keys, Enter or = to calculate, Backspace to delete, and Escape or C to clear
- Displays an error for invalid expressions and division by zero
- Adjusts calculator sizing for narrow screens

## Project Structure

```text
ex15/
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
cd ex15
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
