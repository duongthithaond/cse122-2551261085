# Exercise 16: Interactive To-Do List

## Exercise

- Number: 16
- Title: Interactive To-Do List

## Introduction

This exercise presents a small task list with three initial items. JavaScript lets the user add tasks, change completion state, remove tasks, and see the remaining task count.

## Technologies

- HTML5
- CSS3 and a responsive media query
- Vanilla JavaScript

## Features

- Starts with three sample tasks, including one completed task
- Adds a non-empty task from the input form
- Toggles completion by clicking a task row
- Removes a task with its delete control
- Updates the count of unfinished tasks after changes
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
├── js/
│   └── script.js
├── index.html
└── README.md
```

## How to Run

Install Node.js and npm to use the command below. This folder currently has no `package.json` or `.gitignore`. Thư mục này hiện không có `package.json` hoặc `.gitignore`.

```bash
cd ex16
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
