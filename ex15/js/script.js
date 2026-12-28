const expressionEl = document.querySelector(".expression");
const resultEl = document.querySelector(".result");
const keypad = document.querySelector(".calculator-keypad");

let expression = "";
let justCalculated = false;

const OPERATORS = ["+", "−", "×", "÷"];