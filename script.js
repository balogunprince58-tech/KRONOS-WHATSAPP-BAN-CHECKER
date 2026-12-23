const form = document.getElementById("checker");
const phone = document.getElementById("phone");
const country = document.getElementById("country");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const number = phone.value.replace(/\D/g, "");

  if (number.length < 6 || number.length > 14) {
    result.hidden = false;
    result.innerHTML = `
      <strong style="color:#ff3038">
        INVALID NUMBER
      </strong>
      <p>Please enter a valid phone number.</p>
    `;
    return;
  }

  const fullNumber = "+" + country.value + number.replace(/^0+/, "");

  result.hidden = false;

  result.innerHTML = `
    <strong style="color:#ff3038">
      STATUS: UNVERIFIED
    </strong>
    <p>
      Number: <b>${fullNumber}</b>
      <br><br>
      Number format accepted.
      <br>
      WhatsApp ban status cannot be verified
      through a public number lookup.
    </p>
  `;
});
