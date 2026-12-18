let num = 0;
const number = document.getElementById("count");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");
const incrementBtn = document.getElementById("increment");

function decrement() {
  num--;
  number.textContent = num;
}
function reset() {
  num = 0;
  number.textContent = num;
}
function increment() {
  num++;
  number.textContent = num;
}
incrementBtn.addEventListener("click", increment);
decrementBtn.addEventListener("click", decrement);
resetBtn.addEventListener("click", reset);