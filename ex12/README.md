# Exercise 12: Date Calendar

## Exercise

- Number: 12
- Title: Date Calendar

## Introduction

This exercise displays a calendar card for a date entered by the user. It starts with today's date, shows the selected date and weekday, and displays a greeting based on the current time of day.

## Technologies

- HTML5
- CSS3, Flexbox, and a responsive media query
- Vanilla JavaScript with the browser Date and Intl.DateTimeFormat APIs

## Features

- Day, month, and year inputs
- Validates real calendar dates, including month lengths and leap years
- Displays the year, month, day, and Vietnamese weekday for a valid date
- Initializes the form with today's date
- Updates the time-of-day greeting every minute
- Wraps the form controls on narrow screens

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
├── js/
│   └── script.js
├── index.html
└── README.md
```

## How to Run

Install Node.js and npm to use the command below. This folder currently has no `package.json` or `.gitignore`. Thư mục này hiện không có `package.json` hoặc `.gitignore`.

```bash
cd ex12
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
