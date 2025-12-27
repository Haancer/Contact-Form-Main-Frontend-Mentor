const form = document.querySelector(".form-container");

form.addEventListener("submit", (e) => {
  let isValid = true;

  // Check all required text inputs and textareas
  const requiredFields = form.querySelectorAll(
    "input[required]:not([type='radio']):not([type='checkbox']), textarea[required]"
  );

  //input[require]:not([type='radio']):not([type='checkbox']),textarea[required]

  requiredFields.forEach(field => {
    const errorSpan = field.parentElement.querySelector(".error");
    if (!field.value.trim()) {
      errorSpan.classList.add("active");   // show error
      isValid = false;
    } else {
      errorSpan.classList.remove("active"); // hide error
    }
  });

  // Radio group check
  const queryRadios = form.querySelectorAll("input[name='query']");

  const queryError = form.querySelector(".query-type .error");
  if (![...queryRadios].some(r => r.checked)) {
    queryError.classList.add("active");
    isValid = false;
  } else {
    queryError.classList.remove("active");
  }

  // Consent checkbox check
  const consent = document.getElementById("consent");
  const consentError = form.querySelector(".consent .error");
  if (!consent.checked) {
    consentError.classList.add("active");
    isValid = false;
  } else {
    consentError.classList.remove("active");
  }

  if (!isValid) {
    e.preventDefault(); // stop form submission
  } 
  else{
    e.preventDefault();
    const toast = document.querySelector('.toast');
    toast.classList.remove('hidden');
  }
});