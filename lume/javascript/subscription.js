function checkPasswordStrength(password) {
  const val = password.value || '';
  return val.length >= 8 && /[a-z]/.test(val) && /[A-Z]/.test(val) && /\d/.test(val);
}

function showError(msg) {
  document.getElementById('error-message').textContent = msg;
}

function login(inputText, password) {
  const emailOk = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(inputText.value);
  const pwOk    = checkPasswordStrength(password);

  if (emailOk && pwOk) {
    window.location.href = './profil.html';
  } else if (!emailOk && !pwOk) {
    showError('Invalid email and weak password (min. 8 chars, 1 uppercase, 1 number).');
  } else if (!emailOk) {
    showError('Please enter a valid email address.');
  } else {
    showError('Weak password: at least 8 characters, 1 uppercase letter and 1 number.');
    password.focus();
  }
}
