# 🎨 Color Changer

A simple JavaScript DOM project that allows users to change the webpage's background color by clicking different color buttons. It also includes a reset button to restore the default background color.

## 🌐 Live Demo

[Click Here to View the Color Changer](https://color-chnager.netlify.app/)

## 🚀 Features

- Change the background color by clicking color buttons.
- Display the currently selected color on the webpage.
- Reset the background to its default color.
- Simple and interactive user interface.

## 🛠️ Technologies Used

- HTML5 – Structure of the webpage.
- CSS3 – Styling and layout.
- JavaScript – DOM manipulation and event handling.

## 📚 JavaScript Concepts Practiced

This project helped me understand and practice:

1. `document.querySelector()` – Selecting HTML elements using CSS selectors.
2. `document.querySelectorAll()` – Selecting multiple elements.
3. `addEventListener()` – Handling click events.
4. `forEach()` – Iterating over multiple elements.
5. `event.target` – Identifying the element that triggered an event.
6. `dataset` – Accessing custom HTML data attributes.
7. `textContent` – Updating text dynamically.
8. `style.backgroundColor` – Changing CSS styles using JavaScript.

## ⚙️ How It Works

1. JavaScript selects all buttons having the `color-btn` class.
2. The `forEach()` method iterates over every color button.
3. A click event listener is attached to each button.
4. When a button is clicked, `event.target.dataset.color` retrieves its associated color.
5. The webpage background changes using `document.body.style.backgroundColor`.
6. The selected color is displayed dynamically using `textContent`.
7. Clicking the Reset button restores the default background color and resets the displayed text.

## 📂 Project Structure

```text
Color-Changer/
│
├── index.html
├── style.css
└── script.js
```

## ▶️ How to Run

1. Clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser.
4. Click different color buttons to change the background.
5. Click Reset to restore the default background.

## 🎯 Project Goal

The main goal of this project was to build a practical understanding of JavaScript DOM manipulation and event handling by creating a small interactive application.

---

**Learning by building, one project at a time! 🚀**