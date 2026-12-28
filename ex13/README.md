# Exercise 13: Real-Time Digital Clock

## Exercise

- Number: 13
- Title: Real-Time Digital Clock

## Introduction

This exercise displays the browser's local time as a digital clock made from local GIF digit images. JavaScript updates the clock and its greeting while the page is open.

## Technologies

- HTML5
- CSS3, Flexbox, and a responsive media query
- Vanilla JavaScript and the browser Date API
- Local GIF images for digits and separators

## Features

- Displays hours, minutes, and seconds in 24-hour format
- Replaces digit images to update the clock every second
- Shows a greeting for the current time of day
- Updates the clock's accessible label with the current time
- Reduces digit size on narrow screens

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
├── js/
│   └── script.js
├── index.html
└── README.md
```

## How to Run

Install Node.js and npm to use the command below. This folder currently has no `package.json` or `.gitignore`. Thư mục này hiện không có `package.json` hoặc `.gitignore`.

```bash
cd ex13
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
