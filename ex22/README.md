# Exercise 22: Light and Dark Theme Switch

## Introduction

This page demonstrates a light/dark theme switch. Clicking the switch toggles the `toi` class on the page body, updates the switch's accessible state, and changes the status text. CSS custom properties and transitions provide the theme colors and visual change.

## Technologies

- HTML5
- CSS3 custom properties and transitions
- JavaScript
- Accessible switch state with `aria-checked`

## Features

- Clickable light/dark theme switch
- Theme colors controlled by CSS custom properties
- Status text updates when the selected theme changes
- Responsive page width

## Project Structure

```text
ex22/
├── css/
│   └── style.css
├── images/
│   └── screenshots/
│       ├── demo-dark.png
│       ├── demo-desktop.png
│       └── demo-mobile.png
├── js/
│   └── script.js
├── index.html
└── README.md
```
## How to Run

Install Node.js and npm, then run:

```bash
cd ex22
npx serve .
```

Open the localhost address printed in Terminal. You can also open `index.html` with Live Server in VS Code.

## Screenshots

![Desktop Preview](images/screenshots/demo-desktop.png)

![Mobile Preview](images/screenshots/demo-mobile.png)

![Dark Preview](images/screenshots/demo-dark.png)

## Author

- Name: Duong Thi Thao
- Course: CSE122