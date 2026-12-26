# Exercise 27: Vietnamese Landmark Cards

## Introduction

This exercise presents three Vietnamese landmarks as responsive cards. Each card contains a photograph, a short description, and a details button that opens a dialog with more information. A native HTML accordion provides travel tips and estimated costs.

## Technologies

- HTML5, including the `dialog`, `details`, and `summary` elements
- CSS3 and media queries for responsive layout
- Bootstrap 6.0.0-alpha.2 styles and JavaScript bundle, loaded from jsDelivr
- Inline JavaScript for updating the landmark dialog

## Features

- Three landmark cards for Sơn Đoòng, the Mekong Delta, and Phong Nha
- Details dialog populated from the selected card's data attributes
- Expandable travel tips and estimated-cost sections
- Responsive card layout for desktop and mobile screens

## Project Structure

```text
ex27/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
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
cd ex27
npx serve .
```

Open the localhost URL printed by the command in your browser. The page loads Bootstrap from jsDelivr, so an internet connection is needed for those CDN resources. In VS Code, Live Server can also open `index.html`.

## Screenshots

![Desktop Preview](docs/screenshots/demo-desktop.png)

![Mobile Preview](docs/screenshots/demo-mobile.png)

![Dark Preview](docs/screenshots/demo-dark.png)

## Author

- Name: Duong Thi Thao
- Course: CSE122