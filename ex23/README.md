# Exercise 23: Vietnamese Destination Hover Gallery

## Introduction

This page displays six Vietnamese destinations in an image gallery. Each photograph has a caption overlay, and hovering over a card enlarges its image. The gallery uses a three-column CSS Grid layout on wide screens.

## Technologies

- HTML5 figure and caption elements
- CSS3
- CSS Grid
- CSS transitions and hover selectors

## Features

- Six destination photographs with text captions
- Image zoom transition on hover
- Caption gradient overlay

## Project Structure

```text
ex23/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── docs/
│   └── screenshots/
│       ├── demo-desktop.png
│       └── demo-mobile.png
└── README.md
```

## How to Run

Install Node.js and npm, then run:

```bash
cd ex23
npx serve .
```

Open the localhost address printed in Terminal. You can also open `index.html` with Live Server in VS Code.

## Screenshots

![Desktop Preview](docs/screenshots/demo-desktop.png)

![Mobile Preview](docs/screenshots/demo-mobile.png)

## Author

- Name: Duong Thi Thao
- Course: CSE122