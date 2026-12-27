# Exercise 29: Student Results Table

## Introduction

This exercise displays a sample student results table for a semester. It includes student IDs, names, classes, average scores, and result badges. The table is placed in a horizontally scrollable container for narrow screens, and a pagination bar is shown below it.

## Technologies

- HTML5 table and navigation markup
- CSS3 and media queries
- Bootstrap 6.0.0-alpha.2 styles and JavaScript bundle, loaded from jsDelivr
- Responsive table wrapper for small viewports

## Features

- Five sample student rows with score and pass/resit status badges
- Semester label and styled table header
- Horizontally scrollable table on narrow screens
- Static pagination links with page 1 marked active

## Project Structure

```text
ex29/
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
cd ex29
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