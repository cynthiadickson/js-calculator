const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

let currentValue = "";
let previousValue = "";
let operator = null;

// Update expression and result
function updateExpression(value) {
  expressionDisplay.textContent = value || "";
}

function updateResult(value) {
  resultDisplay.textContent = value || "0";
}

// Handle number input
function handleNumber(value) {
  if (value === "." && currentValue.includes(".")) return;
  currentValue += value;
  updateResult(currentValue); // only show current number while typing
}

// Handle operator input
function handleOperator(op) {
  if (!currentValue) return;
  if (previousValue) calculate();
  operator = op;
  previousValue = currentValue;
  currentValue = "";
  updateExpression(previousValue + " " + operator); // show first number + operator
}

// Perform calculation
function calculate() {
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  if (isNaN(prev) || isNaN(current)) return;

  let result;
  switch (operator) {
    case "+": result = prev + current; break;
    case "-": result = prev - current; break;
    case "*": result = prev * current; break;
    case "/": result = current === 0 ? "Error" : prev / current; break;
    default: return;
  }

  // Show full equation with equals
  updateExpression(previousValue + " " + operator + " " + currentValue + " =");
  updateResult(result);

  // Reset for next calculation
  currentValue = result.toString();
  operator = null;
  previousValue = "";
}

// Clear calculator
function clearCalculator() {
  currentValue = "";
  previousValue = "";
  operator = null;
  updateExpression("");
  updateResult("0");
}

// Delete last digit
function deleteLast() {
  currentValue = currentValue.slice(0, -1);

  if (currentValue === "") {
    updateResult("0");
  } else {
    updateResult(currentValue);
  }
}

// Event listeners for buttons
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    const action = button.dataset.action;
    const op = button.dataset.operator;

    if (button.classList.contains("number")) {
      handleNumber(value);
    }

    if (op) {
      handleOperator(op);
    }

    if (action === "equals") {
      calculate();
    }

    if (action === "clear") {
      clearCalculator();
    }

    if (action === "delete") {
      deleteLast();
    }
  });
});

// Event listener for keyboard input
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key) || key === ".") {
    handleNumber(key);
  }

  if (["+", "-", "*", "/"].includes(key)) {
    handleOperator(key);
  }

  if (key === "Enter" || key === "=") {
    calculate();
  }

  if (key.toLowerCase() === "c" || key === "Escape") {
    clearCalculator();
  }

  if (key === "Backspace") {
    deleteLast();
  }

  highlightButton(key);
});

// Highlight corresponding button when key is pressed
function highlightButton(key) {
  buttons.forEach(button => {
    const value = button.textContent;
    const action = button.dataset.action;
    const op = button.dataset.operator;

    if (
      value === key || 
      op === key || 
      (action === "equals" && (key === "Enter" || key === "=")) ||
      (action === "clear" && (key.toLowerCase() === "c" || key === "Escape")) ||
      (action === "delete" && key === "Backspace")
    ) {
      button.classList.add("active");
      setTimeout(() => button.classList.remove("active"), 150);
    }
  });
}
