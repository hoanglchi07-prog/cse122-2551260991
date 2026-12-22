const calendarForm = document.getElementById("calendar-form");

const inputDay = document.getElementById("input-day");
const inputMonth = document.getElementById("input-month");
const inputYear = document.getElementById("input-year");

const displayDay = document.getElementById("day");
const displayMonth = document.getElementById("month");
const displayYear = document.getElementById("year");
const displayWeekday = document.getElementById("weekday");

const greeting = document.getElementById("greeting");

function updateGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = "Chào buổi sáng!";
    } else if (hour < 18) {
        greeting.textContent = "Chào buổi chiều!";
    } else {
        greeting.textContent = "Chào buổi tối!";
    }
}