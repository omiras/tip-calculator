const form = document.querySelector("#tip-form");
const billInput = document.querySelector("#bill");
const tipInput = document.querySelector("#tip");
const tipOutput = document.querySelector("#tip-amount");
const totalOutput = document.querySelector("#total");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const bill = Number(billInput.value);
  const percentage = Number(tipInput.value);
  const tip = bill * percentage / 100;
  const total = bill + tip;

  tipOutput.textContent = tip.toFixed(2) + " €";
  totalOutput.textContent = total.toFixed(2) + " €";
});
