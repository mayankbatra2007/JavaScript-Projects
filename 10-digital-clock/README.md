# ⏰ Digital Clock

A beginner-friendly Digital Clock built using **HTML, CSS, and JavaScript**. It displays the current local time, day, and date with automatic updates every second.

## 🚀 Features

- Displays current hours, minutes, and seconds.
- Supports both 12-hour and 24-hour formats.
- Displays AM/PM in 12-hour format.
- Shows the current day of the week.
- Displays the current date, month, and year.
- Automatically updates every second.
- Simple and interactive user interface.

## 🛠️ Technologies Used

- **HTML5** – Structure of the application.
- **CSS3** – Styling and layout.
- **JavaScript** – Clock functionality and DOM manipulation.

## 📚 JavaScript Concepts Used

### 1. DOM Selection
Used `document.querySelector()` to select HTML elements.

```javascript
const hours = document.querySelector('#hours');
const minutes = document.querySelector('#minutes');
const seconds = document.querySelector('#seconds');
```

### 2. JavaScript Date Object

Used `new Date()` to get the current local date and time.

Methods used:

| Method | Purpose |
|---|---|
| `getHours()` | Gets current hour |
| `getMinutes()` | Gets current minutes |
| `getSeconds()` | Gets current seconds |
| `getDay()` | Gets day of the week (0–6) |
| `getDate()` | Gets day of the month |
| `getMonth()` | Gets month (0–11) |
| `getFullYear()` | Gets complete year |

### 3. Arrays

Used arrays to store day and month names.

```javascript
const days = [
    "Sunday", "Monday", "Tuesday",
    "Wednesday", "Thursday", "Friday", "Saturday"
];
```

### 4. Functions

Created an `updateClock()` function to organize all clock-updating logic in one place.

### 5. setInterval()

Used `setInterval()` to update the clock automatically every 1000 milliseconds (1 second).

```javascript
setInterval(updateClock, 1000);
```

### 6. String Methods

Used `String()` and `padStart()` to display hours, minutes, and seconds in two-digit format.

```javascript
String(currentMinutes).padStart(2, "0");
```

### 7. Conditional Statements

Used `if-else` statements to:
- Determine AM or PM.
- Convert 24-hour time into 12-hour time.
- Handle midnight (00:00) as 12 AM.
- Switch between 12-hour and 24-hour formats.

### 8. Boolean Variables

Used a Boolean variable to track the selected clock format.

```javascript
let is24HourFormat = false;
```

### 9. Logical NOT Operator (!)

Used the NOT operator to toggle between 12-hour and 24-hour formats.

```javascript
is24HourFormat = !is24HourFormat;
```

### 10. Event Listeners

Used `addEventListener()` to detect button clicks and change the clock format.

```javascript
formatBtn.addEventListener("click", () => {
    is24HourFormat = !is24HourFormat;
    updateClock();
});
```

### 11. DOM Manipulation

Used `textContent` to dynamically update the time, day, date, and AM/PM in HTML.

## 📂 Project Structure

```text
Digital-Clock/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ▶️ How to Run

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser.
4. The digital clock will start automatically.
5. Click the format button to switch between 12-hour and 24-hour formats.

## 🎯 Learning Outcomes

Through this project, I practiced:

- Working with JavaScript's built-in Date object.
- Understanding functions and callbacks.
- Using `setInterval()` for repeated execution.
- Manipulating HTML elements using JavaScript.
- Handling click events.
- Working with arrays, Boolean variables, and conditional statements.
- Implementing real-time updates in a web application.

---

**Built with ❤️ using HTML, CSS, and JavaScript.**