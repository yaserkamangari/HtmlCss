function addNumbers() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  const resultEl = document.getElementById("result");

  if (Number.isNaN(n1) || Number.isNaN(n2)) {
    resultEl.textContent = "لطفاً هر دو عدد را وارد کنید.";
    return;
  }

  resultEl.textContent = "نتیجه: " + (n1 + n2);
}

function evenNumbers() {
  const n1 = parseFloat(document.getElementById("num3").value);
  const resultEl = document.getElementById("result1");

  if (Number.isNaN(n1)) {
    resultEl.textContent = "لطفاً یک عدد وارد کنید.";
    return;
  }

  const evenNumbersList = [];
  for (let i = 0; i <= n1; i += 2) {
    evenNumbersList.push(i);
  }

  resultEl.textContent = "نتیجه: " + evenNumbersList.join("، ");
}