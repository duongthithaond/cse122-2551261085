# Exercise 28: Explore Destinations

## Introduction

This exercise is a destination showcase for Hạ Long Bay, Sơn Đoòng Cave, and Bản Giốc Waterfall. A carousel presents the destination photographs and captions, while a tabbed panel switches between an introduction, itinerary, and price information.

## Technologies

- HTML5
- CSS3 and media queries for responsive presentation
- Bootstrap 6.0.0-alpha.2 CSS and JavaScript bundle, loaded from jsDelivr
- Bootstrap carousel and tab components

## Features

- Three-slide destination carousel with previous/next controls and indicators
- Captions over each destination image
- Tabs for introduction, itinerary, and package price
- Responsive carousel, captions, and tab navigation

## Project Structure

```text
ex28/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
├── docs/
│   └── screenshots/
│       ├── demo-dark.png
│       ├── demo-desktop.png
│       └── demo-mobile.png
└── README.md
```

## How to Run

Install Node.js and npm, then run these commands in Terminal:

```bash
cd ex28
npx serve .
```

Open the localhost URL printed by the command in your browser. The page loads Bootstrap from jsDelivr, so an internet connection is needed for the carousel and tabs. In VS Code, Live Server can also open `index.html`.

## Screenshots

![Desktop Preview](docs/screenshots/demo-desktop.png)

![Mobile Preview](docs/screenshots/demo-mobile.png)

![Dark Preview](docs/screenshots/demo-dark.png)

## Author

- Name: Duong Thi Thao
- Course: CSE122