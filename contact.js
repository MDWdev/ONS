const contactForm = document.querySelector("#contact-form");
const messageField = document.querySelector("#contact-message");
const contactStatus = document.querySelector("#contact-status");

function validateContactForm() {
  messageField.setCustomValidity(
    messageField.value.trim() ? "" : "Please enter a message."
  );
  return contactForm.reportValidity();
}

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (validateContactForm()) {
    contactStatus.textContent = "Your practice message passed validation.";
  }
});

contactForm.addEventListener("input", () => {
  messageField.setCustomValidity("");
  contactStatus.textContent = "";
});

// Run the validation function on every submission, including incomplete forms.
contactForm.noValidate = true;
contactForm.querySelector("button").disabled = false;
