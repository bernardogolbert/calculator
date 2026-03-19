let a = parseInt(prompt("First Number:"));
let operator = prompt("Operation:");
let b = parseInt(prompt("Second Number:"));

function add(a, b) {
  console.log(a + b);
}

function sub(a, b) {
  console.log(a - b);
}

function multilpy(a, b) {
  console.log(a * b);
}

function divide(a, b) {
  console.log(a / b);
}

function operate(a, b, z) {
  if (operator === "+") add(a, b);
  else if (operator === "-") {
    sub(a, b);
  } else if (operator === "*") multilpy(a, b);
  else if (operator === "/") divide(a, b);
}

operate(a, b, operator);
