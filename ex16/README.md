# Exercise 16: To-Do List

## Exercise

- Number: 16
- Title: Interactive To-Do List

## Introduction

This exercise displays a small task list with three initial items. JavaScript lets a user add a task, toggle its completion state, remove it, and see the count of unfinished tasks.

## Technologies

- HTML5
- CSS3 and a responsive media query
- Vanilla JavaScript

## Features

- Starts with three sample tasks, including one marked complete
- Adds a non-empty task from the input form
- Toggles completion by clicking a task row
- Removes a task with its delete button
- Updates the number of unfinished tasks after each change
- Stacks the task input and button on narrow screens

## Project Structure

```text
ex16/
├── css/
│   └── style.css
├── images/
│   └── screenshots/
│       ├── demo-desktop.png
│       └── demo-mobile.png
├── index.html
├── js/
│   └── script.js
└── README.md
```

## How to Run

This folder currently has no `package.json` or `.gitignore`. Install Node.js and npm, then run these commands in Terminal:

```bash
cd ex16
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
