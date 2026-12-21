const resetBtn = document.getElementById("resetBtn");
const plusBtn = document.getElementById("plusBtn");
const minusBtn = document.getElementById("minusBtn");
const counterBtn = document.getElementById("counterBtn");

let count=0;
plusBtn.addEventListener("click", () => {

  count++
counterBtn.textContent=count;
});

resetBtn.addEventListener("click", () => {
  
counterBtn.textContent=0;
});

minusBtn.addEventListener("click", () => {

  count--;
counterBtn.textContent=count;
});