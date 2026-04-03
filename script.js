let displayValue = '0'
const display = document.querySelector(".display");
display.textContent = displayValue;
const numberButtons = document.querySelectorAll(".numbers");
numberButtons.forEach(function (button) {
  button.addEventListener("click", (e) => {
    if (displayValue === "0") {
      displayValue = button.textContent;
      display.textContent = displayValue;
    } else{ 
      displayValue += button.textContent;
      display.textContent = displayValue;
    }
  });
});


let a = null;
let operator = null;
let b = null;

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function multilpy(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function operate(a, b, z) {
  if (operator === "+") add(a, b);
  else if (operator === "-") {
    sub(a, b);
  } else if (operator === "*") multilpy(a, b);
  else if (operator === "/") divide(a, b);
}

operate(a, b, operator);
