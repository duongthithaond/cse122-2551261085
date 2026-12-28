# Exercise 23: Destination Image Gallery with Hover Effects

## Exercise

- Number: 23
- Title: Destination Image Gallery with Hover Effects

## Introduction

This exercise displays six Vietnamese destinations as image cards. Each figure pairs a photograph with a caption overlay.

## Technologies

- HTML5 figure and figcaption elements
- CSS3
- CSS Grid
- CSS transitions and hover selectors

## Features

- Displays six local destination photographs with captions
- Enlarges each image on hover
- Uses a gradient behind each caption
- Keeps a three-column grid; the CSS does not define a narrow-screen layout breakpoint

## Project Structure

```text
ex23/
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
└── README.md
```

## How to Run

Install Node.js and npm to use the command below. This folder currently has no `package.json` or `.gitignore`. Thư mục này hiện không có `package.json` hoặc `.gitignore`.

```bash
cd ex23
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
