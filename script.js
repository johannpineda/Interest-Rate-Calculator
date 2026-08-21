function calculateInterest(principal, rate, time) {
  const principalNumber = Number(principal);
  const rateNumber = Number(rate);
  const timeNumber = Number(time);

  if (Number.isNaN(principalNumber) || Number.isNaN(rateNumber) || Number.isNaN(timeNumber)) {
    throw new TypeError("Principal, rate, and time must be valid numbers.");
  }

  return (principalNumber * rateNumber * timeNumber) / 100;
}

if (typeof document !== "undefined") {
  const form = document.getElementById("interestForm");
  const resultText = document.getElementById("resultText");

  if (form && resultText) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const principalInput = document.getElementById("principal");
      const rateInput = document.getElementById("rate");
      const timeInput = document.getElementById("time");

      if (!principalInput || !rateInput || !timeInput) return;

      const principal = Number(principalInput.value);
      const rate = Number(rateInput.value);
      const time = Number(timeInput.value);

      const interest = calculateInterest(principal, rate, time);
      resultText.textContent = `Simple interest: $${interest.toFixed(2)}`;
    });
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateInterest };
}
