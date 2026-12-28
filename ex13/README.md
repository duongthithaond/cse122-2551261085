# Exercise 13: Digital Clock

## Exercise

- Number: 13
- Title: Real-Time Digital Clock

## Introduction

This exercise presents the current local time as an image-based digital clock. JavaScript updates the hour, minute, second, accessible time label, and time-of-day greeting every second.

## Technologies

- HTML5
- CSS3, Flexbox, and a responsive media query
- Vanilla JavaScript and the browser `Date` API
- GIF images for clock digits and separators

## Features

- Displays a 24-hour clock with hours, minutes, and seconds
- Uses local GIF files for each digit and colon
- Refreshes the displayed time once per second
- Shows a morning, afternoon, or evening greeting
- Updates the clock's accessible label with the current time
- Adjusts digit sizing for narrow screens

## Project Structure

```text
ex13/
├── css/
│   └── style.css
├── images/
│   ├── screenshots/
│   │   ├── demo-desktop.png
│   │   └── demo-mobile.png
│   ├── 00.gif
│   ├── 01.gif
│   ├── 02.gif
│   ├── 03.gif
│   ├── 04.gif
│   ├── 05.gif
│   ├── 06.gif
│   ├── 07.gif
│   ├── 08.gif
│   ├── 09.gif
│   └── haicham.gif
├── index.html
├── js/
│   └── script.js
└── README.md
```

## How to Run

This folder currently has no `package.json` or `.gitignore`. Install Node.js and npm, then run these commands in Terminal:

```bash
cd ex13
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
