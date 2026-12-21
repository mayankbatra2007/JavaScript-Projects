const hours = document.querySelector("#hours");
const minutes = document.querySelector("#minutes");
const seconds = document.querySelector("#seconds");
const ampm = document.querySelector("#ampm");
const day = document.querySelector("#day");
const date = document.querySelector("#date");
const formatBtn = document.querySelector("#format-btn");
let is24HourFormat = false;

// JavaScript provides a built-in object called Date.
// const now = new Date();
// new Date() gives us the current date and time according to the user's local system clock
// | Method | Returns |
// | `getHours()` | Current hour (0–23) |
// | `getMinutes()` | Current minutes (0–59) |
// | `getSeconds()` | Current seconds (0–59) |
// | `getDate()` | Day of the month (1–31) |
// | `getMonth()` | Month (0–11) |
// | `getFullYear()` | Complete year |
// | `getDay()` | Day of the week (0–6) |

// hours.textContent = currentHour;
// minutes.textContent = currentMinutes;
// seconds.textContent = currentSeconds;

// const formattedHours = String(currentHour).padStart(2, "0");

const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

// setInterval()
// It executes a function repeatedly after a specified time interval.

function updateClock() {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinutes = now.getMinutes();
    const currentSeconds = now.getSeconds();

    const formattedMinutes = String(currentMinutes).padStart(2, "0");
    const formattedSeconds = String(currentSeconds).padStart(2, "0");

    let period;
    if (currentHour >= 12) {
        period = "PM";
    } else {
        period = "AM";
    }

    let displayHour;
    if (is24HourFormat) {
        displayHour = currentHour;
    } else {
        displayHour = currentHour % 12;
        if (displayHour === 0) {
            displayHour = 12;
        }
    }

    if (is24HourFormat) {
        ampm.textContent = "";
    } else {
        ampm.textContent = period;
    }
    hours.textContent = String(displayHour).padStart(2, "0");
    minutes.textContent = formattedMinutes;
    seconds.textContent = formattedSeconds;

    const currentDay = days[now.getDay()];
    const currentDate = now.getDate();
    const currentMonth = months[now.getMonth()];
    const currentYear = now.getFullYear();

    day.textContent = currentDay;
    date.textContent = `${currentDate} ${currentMonth} ${currentYear}`;
}
// Call function immediately when page loads
updateClock();

// Update clock every second
setInterval(updateClock, 1000);

formatBtn.addEventListener("click", () => {
    is24HourFormat = !is24HourFormat;
    updateClock();
});