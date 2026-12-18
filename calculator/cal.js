const currentDisplay = document.getElementById("current-operand");
const previousDisplay = document.getElementById("previous-operand");
const keypad = document.querySelector(".keypad");

const state = {
  currentOperand: "0",
  previousOperand: "",
  operator: null,
  overwrite: false,
};

const operatorSymbols = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
  "%": "%",
};

function updateDisplay() {
  currentDisplay.textContent = state.currentOperand;
  if (state.operator) {
    previousDisplay.textContent = `${state.previousOperand} ${operatorSymbols[state.operator]}`;
  } else {
    previousDisplay.textContent = "";
  }
}

function appendDigit(digit) {
  if (state.currentOperand === "Error" || state.overwrite) {
    state.currentOperand = digit;
    state.overwrite = false;
    return;
  }
  if (state.currentOperand === "0") {
    state.currentOperand = digit;
  } else {
    state.currentOperand += digit;
  }
}

function appendDecimal() {
  if (state.currentOperand === "Error" || state.overwrite) {
    state.currentOperand = "0.";
    state.overwrite = false;
    return;
  }
  if (!state.currentOperand.includes(".")) {
    state.currentOperand += ".";
  }
}

function clearAll() {
  state.currentOperand = "0";
  state.previousOperand = "";
  state.operator = null;
  state.overwrite = false;
}

function deleteLast() {
  if (state.currentOperand === "Error" || state.overwrite) {
    clearAll();
    return;
  }
  if (state.currentOperand.length === 1) {
    state.currentOperand = "0";
  } else {
    state.currentOperand = state.currentOperand.slice(0, -1);
  }
}

function compute() {
  const prev = parseFloat(state.previousOperand);
  const current = parseFloat(state.currentOperand);
  if (isNaN(prev) || isNaN(current)) return null;

  let result;
  switch (state.operator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      if (current === 0) return "Error";
      result = prev / current;
      break;
    case "%":
      result = prev % current;
      break;
    default:
      return null;
  }

  // Avoid floating-point issues like 0.1 + 0.2 = 0.30000000000000004
  return String(Math.round(result * 1e10) / 1e10);
}

function chooseOperator(op) {
  if (state.currentOperand === "Error") {
    clearAll();
  }

  if (state.operator && !state.overwrite) {
    const result = compute();
    state.currentOperand = result;
    if (result === "Error") {
      state.previousOperand = "";
      state.operator = null;
      state.overwrite = true;
      return;
    }
  }

  state.operator = op;
  state.previousOperand = state.currentOperand;
  state.overwrite = true;
}

function handleEquals() {
  if (!state.operator || state.overwrite) return;

  const result = compute();
  if (result !== null) {
    state.currentOperand = result;
    state.previousOperand = "";
    state.operator = null;
    state.overwrite = true;
  }
}

keypad.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (btn.dataset.digit) {
    appendDigit(btn.dataset.digit);
  } else if (btn.dataset.operator) {
    chooseOperator(btn.dataset.operator);
  } else if (btn.dataset.action === "decimal") {
    appendDecimal();
  } else if (btn.dataset.action === "clear") {
    clearAll();
  } else if (btn.dataset.action === "delete") {
    deleteLast();
  } else if (btn.dataset.action === "equals") {
    handleEquals();
  }

  updateDisplay();
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    appendDigit(e.key);
  } else if (e.key === ".") {
    appendDecimal();
  } else if (["+", "-", "*", "/", "%"].includes(e.key)) {
    chooseOperator(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    handleEquals();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearAll();
  } else {
    return;
  }

  updateDisplay();
});