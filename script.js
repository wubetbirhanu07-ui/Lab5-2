document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const username = document.getElementById("username");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");

  const usernameError = document.getElementById("usernameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");

  const savedUsername = localStorage.getItem("username");
  if (savedUsername) {
    username.value = savedUsername;
  }

  function showError(input, errorSpan, message) {
    errorSpan.textContent = message;
    input.classList.add("invalid");
  }

  function clearError(input, errorSpan) {
    errorSpan.textContent = "";
    input.classList.remove("invalid");
  }

  function validateUsername() {
    if (username.validity.valueMissing) {
      showError(username, usernameError, "Username is required.");
      return false;
    }
    if (username.validity.tooShort) {
      showError(username, usernameError, "Username must be at least 3 characters.");
      return false;
    }
    clearError(username, usernameError);
    return true;
  }

  function validateEmail() {
    if (email.validity.valueMissing) {
      showError(email, emailError, "Email is required.");
      return false;
    }
    if (email.validity.typeMismatch) {
      showError(email, emailError, "Please enter a valid email address.");
      return false;
    }
    clearError(email, emailError);
    return true;
  }

  function validatePassword() {
    if (password.validity.valueMissing) {
      showError(password, passwordError, "Password is required.");
      return false;
    }
    if (password.validity.patternMismatch) {
      showError(
        password,
        passwordError,
        "Password must include uppercase, lowercase, and a number."
      );
      return false;
    }
    clearError(password, passwordError);
    return true;
  }

  function validateConfirmPassword() {
    if (confirmPassword.value !== password.value) {
      showError(confirmPassword, confirmPasswordError, "Passwords do not match.");
      return false;
    }
    clearError(confirmPassword, confirmPasswordError);
    return true;
  }

  username.addEventListener("input", validateUsername);
  email.addEventListener("input", validateEmail);
  password.addEventListener("input", validatePassword);
  confirmPassword.addEventListener("input", validateConfirmPassword);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();

    if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmValid) {
      alert("Registration successful!");
      localStorage.setItem("username", username.value);
      form.reset();
    } else {
      const firstInvalid = form.querySelector(".invalid");
      if (firstInvalid) {
        firstInvalid.focus();
      }
    }
  });
});