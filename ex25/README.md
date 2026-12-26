# Exercise 25: CSE.TLU Travel Destination Cards

## Introduction

This page presents a CSE.TLU Travel landing page with a navigation bar, an introduction to exploring Vietnam, three destination cards, and a footer. Unlike ex24, the local image files referenced by its destination cards are present in this exercise folder.

## Technologies

- HTML5
- CSS3 and responsive media queries
- Bootstrap 6.0.0-alpha.2 CSS and JavaScript bundle from jsDelivr
- Bootstrap responsive layout utilities

## Features

- Navigation links for the home, destination, and contact sections
- Hero section introducing travel in Vietnam
- Destination cards for Hạ Long Bay, Bản Giốc Waterfall, and Fansipan
- Local destination photographs
- Layout adjustments for mobile screens

## Project Structure

```text
ex25/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
├── docs/
│   └── screenshots/
│       ├── demo-dark.png
│       ├── demo-desktop.png
│       └── demo-mobile.png
└── README.md
```

## How to Run

Install Node.js and npm, then run:

```bash
cd ex25
npx serve .
```

Open the localhost address printed in Terminal. Bootstrap is loaded from jsDelivr, so an internet connection is needed for its styles and JavaScript bundle. You can also open `index.html` with Live Server in VS Code.

## Screenshots

![Desktop Preview](docs/screenshots/demo-desktop.png)

![Mobile Preview](docs/screenshots/demo-mobile.png)

![Dark Preview](docs/screenshots/demo-dark.png)

## Author

- Name: Duong Thi Thao
- Course: CSE122