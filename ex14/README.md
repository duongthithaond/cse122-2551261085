# Exercise 14: Natural Wonders of Vietnam

## Exercise

- Number: 14
- Title: Six Natural Wonders of Vietnam

## Introduction

This exercise introduces six Vietnamese natural destinations in a responsive card grid. JavaScript builds each card from a local data array and displays its image, title, and description.

## Technologies

- HTML5
- CSS3, CSS Grid, and responsive media queries
- CSS `prefers-color-scheme` for the system dark color scheme
- Vanilla JavaScript

## Features

- Renders six destination cards from JavaScript data
- Shows a local image, title, and description in each card
- Uses three columns on wide screens, two at medium widths, and one on narrow screens
- Adds a hover lift and shadow to cards
- Uses a dark color palette when the operating system prefers a dark color scheme

## Project Structure

```text
ex14/
├── css/
│   └── style.css
├── images/
│   ├── screenshots/
│   │   ├── demo-desktop.png
│   │   └── demo-mobile.png
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── index.html
├── js/
│   └── script.js
└── README.md
```

## How to Run

This folder currently has no `package.json` or `.gitignore`. Install Node.js and npm, then run these commands in Terminal:

```bash
cd ex14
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
