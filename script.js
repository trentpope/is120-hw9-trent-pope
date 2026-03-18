let totalString = document.getElementById("total");
let totalFloat;
let selectedRadio;
let multiplier;
let grandTotal;
let grandTotalDisplay = document.getElementById("grand-total");

function calculate() {
  totalFloat = parseFloat(totalString.value);
  selectedRadio = document.querySelector('input[name="tip-options"]:checked');
  multiplier = parseFloat(selectedRadio.value);
  grandTotal = totalFloat * multiplier;
  console.log(grandTotal);
  grandTotalDisplay.textContent = "$" + grandTotal.toFixed(2);
}

document.addEventListener("input", calculate);
