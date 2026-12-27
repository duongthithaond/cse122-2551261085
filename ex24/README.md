# Exercise 24: CSE.TLU Travel Landing Page

## Introduction

This page presents a CSE.TLU Travel landing page with a navigation bar, a “Khám phá Việt Nam” hero section, three destination cards, and a footer. The cards reference local destination photographs, but the current ex24 folder does not contain an `images/` directory.

## Technologies

- HTML5
- CSS3
- Bootstrap 6.0.0-alpha.2 CSS and JavaScript bundle from jsDelivr
- Responsive Bootstrap layout utilities

## Features

- Navigation links for the home, destination, and contact sections
- Hero section introducing the travel page
- Three destination cards for Hạ Long Bay, Bản Giốc Waterfall, and Fansipan
- The image elements reference `images/1-vinh-ha-long.jpg`, `images/3-thac-ban-gioc.jpg`, and `images/4-fansipan.jpg`; those files are not present in ex24
- Footer with course branding

## Project Structure

```text
ex24/
├── css/
│   └── style.css
├── images/
│   └── screenshots/
│       ├── demo-desktop.png
│       └── demo-mobile.png
├── index.html
└── README.md
```
## How to Run

Install Node.js and npm, then run:

```bash
cd ex24
npx serve .
```

Open the localhost address printed in Terminal. Bootstrap is loaded from jsDelivr, so an internet connection is needed for its styles and JavaScript bundle. You can also open `index.html` with Live Server in VS Code.

## Screenshots

![Desktop Preview](images/screenshots/demo-desktop.png)

![Mobile Preview](images/screenshots/demo-mobile.png)

## Author

- Name: Duong Thi Thao
- Course: CSE122