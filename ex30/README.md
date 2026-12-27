# Exercise 30: Web Course Admin Dashboard

## Introduction

This exercise presents a static administration dashboard for a web course. A sidebar contains navigation labels, the main area shows student and submission summary cards with progress bars, and a progress list displays the status of four course chapters.

## Technologies

- HTML5 semantic layout and progress indicators
- CSS3 and media queries for responsive layout
- Bootstrap 6.0.0-alpha.2 styles and JavaScript bundle, loaded from jsDelivr
- Flexbox and responsive grid utilities from Bootstrap

## Features

- Sidebar navigation labels for overview, students, assignments, and reports
- Summary cards for student count, submissions, missing work, and average score
- Progress bars for the dashboard metrics
- Chapter progress list with status badges
- Responsive sidebar and dashboard cards on mobile screens

## Project Structure

```text
ex30/
├── css/
│   └── style.css
├── images/
│   └── screenshots/
│       ├── demo-dark.png
│       ├── demo-desktop.png
│       └── demo-mobile.png
├── index.html
└── README.md
```
## How to Run

Install Node.js and npm, then run these commands in Terminal:

```bash
cd ex30
npx serve .
```

Open the localhost URL printed by the command in your browser. Bootstrap is loaded from jsDelivr, so an internet connection is needed for the external styles and bundle. In VS Code, Live Server can also open `index.html`.

## Screenshots

![Desktop Preview](images/screenshots/demo-desktop.png)

![Mobile Preview](images/screenshots/demo-mobile.png)

![Dark Preview](images/screenshots/demo-dark.png)

## Author

- Name: Duong Thi Thao
- Course: CSE122