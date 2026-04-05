let displayValue = '0';
let a = null;
let operator = null;
let b = null;
const display = document.querySelector(".display");
display.textContent = displayValue;
const numberButtons = document.querySelectorAll(".numbers");
numberButtons.forEach(function (button) {
  button.addEventListener("click", (e) => {
    if (displayValue === "0") {
      displayValue = button.textContent;
      display.textContent = displayValue;
    } else {
      displayValue = button.textContent;
      display.textContent = displayValue;
    }
  });
});

const operatorsButtons = document.querySelectorAll(".buttons");
operatorsButtons.forEach(function (button) {
  button.addEventListener("click", (e) => {
    // operator = button.textContent;
    // a = displayValue;
    // b = display.textContent;
    // display.textContent = parseInt(displayValue);

    if (button.textContent !== "=") {
      operator = button.textContent;
      a = displayValue;
      displayValue = 0;
    } else {
      b = display.textContent;
      // var result = operate(a, b, button.textContent);
      var result = operate(parseFloat(a), parseFloat(b), button.textContent);
      display.textContent = result;
    }
  });
});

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
  if (operator === "+") return add(a, b);
  else if (operator === "-") {
    return sub(a, b);
  } else if (operator === "*") return multilpy(a, b);
  else if (operator === "/") return divide(a, b);
}
