let count = 0; 

const countDisplay = document.getElementById("count");
const decrementBtn = document.getElementById("decrement"); // 2. Match the variable name
const resetBtn = document.getElementById("reset");
const incrementBtn = document.getElementById("increment");

function updateDisplay() {
    countDisplay.textContent = count;
}

decrementBtn.addEventListener("click", () => { 
    count--;
    updateDisplay();
});

resetBtn.addEventListener("click", () => {
    count = 0;
    updateDisplay();
});

incrementBtn.addEventListener("click", () => {
    count++;
    updateDisplay();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
        count--;
        updateDisplay();
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
        count++;
        updateDisplay();
    } else if (event.key.toLowerCase() === "r") {
        count = 0;
        updateDisplay();
    }
});

// let num = 0;
// const number = document.getElementById("count");
// const decrementBtn = document.getElementById("decrement");
// const resetBtn = document.getElementById("reset");
// const incrementBtn = document.getElementById("increment");

// function decrement() {
//   num--;
//   number.textContent = num;
// }
// function reset() {
//   num = 0;
//   number.textContent = num;
// }
// function increment() {
//   num++;
//   number.textContent = num;
// }
// incrementBtn.addEventListener("click", increment);
// decrementBtn.addEventListener("click", decrement);
// resetBtn.addEventListener("click", reset);
