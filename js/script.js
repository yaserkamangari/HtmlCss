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
