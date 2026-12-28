const resetBtn = document.getElementById("resetBtn");
const plusBtn = document.getElementById("plusBtn");
const minusBtn = document.getElementById("minusBtn");
const counterBtn = document.getElementById("counterBtn");

let count=0;
plusBtn.onclick = () => {

  count++
counterBtn.textContent=count;
});

resetBtn.onclick = () => {
  
counterBtn.textContent=0;
});

minusBtn.onclick = () => {

  count--;
counterBtn.textContent=count;
});
