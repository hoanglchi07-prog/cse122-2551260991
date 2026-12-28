const hourTens = document.getElementById("hour-tens");
const hourUnits = document.getElementById("hour-units");

const minuteTens = document.getElementById("minute-tens");
const minuteUnits = document.getElementById("minute-units");

const secondTens = document.getElementById("second-tens");
const secondUnits = document.getElementById("second-units");

const greeting = document.getElementById("greeting");

function displayDigit(element, digit, position) {
    element.src = `images/0${digit}.gif`;
    element.alt = `${position}: ${digit}`;
}

function displayPair(tensElement, unitsElement, number, position) {
    displayDigit(tensElement, Math.floor(number / 10), `${position} hàng chục`);
    displayDigit(unitsElement, number % 10, `${position} hàng đơn vị`);
}