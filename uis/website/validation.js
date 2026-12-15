const form = document.querySelector("#candidate-application");
const submitButton = document.querySelector("#submit-application");
const errorSummary = document.querySelector("#form-errors");
const successMessage = document.querySelector("#form-success");
const consent = document.querySelector("#consent");
const javascriptNotice = document.querySelector("#javascript-notice");

if (!(form instanceof HTMLFormElement) || !(submitButton instanceof HTMLButtonElement) ||
    !(errorSummary instanceof HTMLElement) || !(successMessage instanceof HTMLElement) ||
    !(consent instanceof HTMLInputElement) || !(javascriptNotice instanceof HTMLElement)) {
  throw new Error("Candidate application form is missing required elements.");
}

const fields = Array.from(form.querySelectorAll("input:not([type=checkbox]), select, textarea"));
const successText = "Your information has been validated successfully. This is a demonstration form; no application has been submitted or stored.";
const requiredMessages = {
  firstName: "Enter your first name.",
  lastName: "Enter your last name.",
  email: "Enter your email address.",
  phone: "Enter your phone number.",
  location: "Enter your current city and country.",
  currentPosition: "Enter your current or most recent position.",
  yearsOfExperience: "Enter your years of professional experience.",
  professionalArea: "Select a professional area.",
  employmentStatus: "Select your employment status.",
  preferredLocation: "Select a preferred work location.",
  employmentType: "Select a preferred employment type.",
};
const allowedSelectValues = new Map(
  fields.filter((field) => field instanceof HTMLSelectElement).map((field) => [
    field,
    new Set(Array.from(field.options, (option) => option.value).filter(Boolean)),
  ]),
);
let touchedFields = new WeakSet();

function validationMessage(field) {
  if (field.name === "yearsOfExperience" && field.validity.badInput) return "Enter a non-negative number.";
  if (field.required && !field.value.trim()) return requiredMessages[field.name] || "This field is required.";
  if (field.validity.typeMismatch && field.type === "email") return "Enter a valid email address.";
  if (field.validity.typeMismatch && field.type === "url") return "Enter a valid URL.";
  if (field.name === "phone" && (!/^[0-9+(). -]+$/.test(field.value) || !/[0-9]/.test(field.value))) {
    return "Enter a phone number with digits and only the permitted characters.";
  }
  if (field instanceof HTMLSelectElement && field.value && !allowedSelectValues.get(field).has(field.value)) {
    return "Select a permitted option.";
  }
  if (field.name === "yearsOfExperience" && field.value &&
      (!Number.isFinite(field.valueAsNumber) || field.valueAsNumber < 0)) {
    return "Enter a non-negative number.";
  }
  if (field.name === "additionalInformation" && field.value.length > 1000) {
    return "Enter no more than 1,000 characters.";
  }
  if (!field.validity.valid) return "Enter a valid value.";
  return "";
}

function showFieldError(field, message) {
  const error = document.getElementById(`${field.id}-error`);
  if (!error) throw new Error(`Missing error container for ${field.id}.`);
  error.textContent = message;
  if (message) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }
  field.classList.toggle("ring-2", Boolean(message));
  field.classList.toggle("ring-red-700", Boolean(message));
}

function clearFormFeedback() {
  successMessage.classList.add("hidden");
  successMessage.textContent = "";
  errorSummary.classList.add("hidden");
  errorSummary.textContent = "";
}

function updateField(field) {
  showFieldError(field, validationMessage(field));
}

for (const field of fields) {
  field.addEventListener("blur", () => {
    touchedFields.add(field);
    updateField(field);
  });
  field.addEventListener("input", () => {
    clearFormFeedback();
    if (touchedFields.has(field)) updateField(field);
  });
  field.addEventListener("change", () => {
    clearFormFeedback();
    if (touchedFields.has(field)) updateField(field);
  });
}

consent.addEventListener("change", () => {
  clearFormFeedback();
  if (touchedFields.has(consent)) showFieldError(consent, consent.checked ? "" : "Consent is required.");
});
consent.addEventListener("blur", () => {
  if (!consent.disabled) {
    touchedFields.add(consent);
    showFieldError(consent, consent.checked ? "" : "Consent is required.");
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormFeedback();

  let firstInvalid = null;
  for (const field of fields) {
    touchedFields.add(field);
    const message = validationMessage(field);
    showFieldError(field, message);
    if (message && !firstInvalid) firstInvalid = field;
  }

  if (firstInvalid) {
    errorSummary.textContent = "Please correct the highlighted fields.";
    errorSummary.classList.remove("hidden");
    firstInvalid.focus();
    return;
  }

  if (consent.disabled) {
    errorSummary.textContent = "Validation cannot be completed until an approved privacy policy is available.";
    errorSummary.classList.remove("hidden");
    errorSummary.focus();
    return;
  }

  if (!consent.checked) {
    touchedFields.add(consent);
    showFieldError(consent, "Consent is required.");
    errorSummary.textContent = "Please review the consent requirement.";
    errorSummary.classList.remove("hidden");
    consent.focus();
    return;
  }

  showFieldError(consent, "");
  successMessage.textContent = successText;
  successMessage.classList.remove("hidden");
});

form.addEventListener("reset", () => {
  for (const field of [...fields, consent]) showFieldError(field, "");
  touchedFields = new WeakSet();
  clearFormFeedback();
});

submitButton.disabled = false;
javascriptNotice.classList.add("hidden");
