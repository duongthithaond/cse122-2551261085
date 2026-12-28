# Exercise 12: Date Calendar

## Exercise

- Number: 12
- Title: Date-Based Calendar and Greeting

## Introduction

This exercise displays a calendar card for a selected date. The form starts with the current date, and submitting a valid day, month, and year updates the displayed date and weekday. A greeting reflects the current time of day.

## Technologies

- HTML5
- CSS3, Flexbox, and a responsive media query
- Vanilla JavaScript and the browser `Date` and `Intl.DateTimeFormat` APIs

## Features

- Date, month, and year inputs with numeric bounds
- Validation for real calendar dates, including month lengths and leap years
- Displays the year, month, day, and Vietnamese weekday for a valid date
- Initializes the calendar with today's date
- Updates a morning, afternoon, or evening greeting
- Responsive form layout for narrow screens

## Project Structure

```text
ex12/
├── css/
│   └── style.css
├── images/
│   ├── screenshots/
│   │   ├── demo-desktop.png
│   │   └── demo-mobile.png
│   └── Nen.gif
├── index.html
├── js/
│   └── script.js
└── README.md
```

## How to Run

This folder currently has no `package.json` or `.gitignore`. Install Node.js and npm, then run these commands in Terminal:

```bash
cd ex12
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
