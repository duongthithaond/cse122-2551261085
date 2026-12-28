# Exercise 20: Interactive Image Effects

## Exercise

- Number: 20
- Title: Interactive Image Effects

## Introduction

This exercise displays a local rose image and controls for changing its visual effect. CSS applies the selected effect, including an SVG turbulence filter for the wave effect.

## Technologies

- HTML5
- CSS3 filters, transforms, transitions, and responsive media queries
- Inline SVG filter primitives
- Vanilla JavaScript embedded in the HTML page

## Features

- Provides 13 selectable effects: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, and Alpha
- Updates the image effect and selected button aria-pressed state when a control is clicked
- Wraps the effect controls on narrow screens

## Project Structure

```text
ex20/
├── css/
│   └── style.css
├── images/
│   ├── screenshots/
│   │   ├── demo-desktop.png
│   │   └── demo-mobile.png
│   └── hoahong.gif
├── index.html
└── README.md
```

## How to Run

Install Node.js and npm to use the command below. This folder currently has no `package.json` or `.gitignore`. Thư mục này hiện không có `package.json` hoặc `.gitignore`.

```bash
cd ex20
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
