const form = document.querySelector("#tip-form");
const billInput = document.querySelector("#bill");
const tipInput = document.querySelector("#tip");
const totalOutput = document.querySelector("#total");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const bill = Number(billInput.value);
  const percentage = Number(tipInput.value);
  const total = bill * (1 + percentage / 100);

  totalOutput.textContent = total.toFixed(2);
});
