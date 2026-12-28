# Exercise 22: Interactive Light and Dark Theme Switch

## Exercise

- Number: 22
- Title: Interactive Light and Dark Theme Switch

## Introduction

This exercise demonstrates a switch that changes the page between light and dark themes. JavaScript toggles a class on the body, and CSS custom properties update the page colors.

## Technologies

- HTML5
- CSS3 custom properties and transitions
- Vanilla JavaScript
- ARIA switch state with aria-checked

## Features

- Toggles the page between light and dark themes
- Updates the switch's aria-checked value after a click
- Updates a live status message for the selected theme
- Transitions the page, card, border, and text colors

## Project Structure

```text
ex22/
├── css/
│   └── style.css
├── images/
│   └── screenshots/
│       ├── demo-dark.png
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
cd ex22
npx.cmd serve .
```

Open the localhost address printed in Terminal. You can also open `index.html` with Live Server in VS Code.

## Screenshots

![Desktop Preview](images/screenshots/demo-desktop.png)

![Mobile Preview](images/screenshots/demo-mobile.png)

![Dark Theme Preview](images/screenshots/demo-dark.png)

## Author

- Name: Duong Thi Thao
- Student ID: 2551261085
- Course: CSE122
