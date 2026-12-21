function displayProfilePicture(input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = e => {
      document.getElementById('profilePicture').src = e.target.result;
      localStorage.setItem('profilePicture', e.target.result);
    };
    reader.readAsDataURL(input.files[0]);
  }
}

function loadProfilePicture() {
  const stored = localStorage.getItem('profilePicture');
  if (stored) document.getElementById('profilePicture').src = stored;
}

function deleteProfilePicture() {
  localStorage.removeItem('profilePicture');
  document.getElementById('profilePicture').src = '../image/logo.PNG';
}

function loadUserDetails() {
  const saved = JSON.parse(localStorage.getItem('userDetails') || '{}');
  if (saved.displayName) {
    document.getElementById('displayName').value = saved.displayName;
    document.getElementById('displayNamePreview').textContent = saved.displayName;
  }
  if (saved.email) {
    document.getElementById('email').value = saved.email;
    document.getElementById('displayEmailPreview').textContent = saved.email;
  }
}

function saveUserDetails() {
  const displayName = document.getElementById('displayName').value.trim();
  const email       = document.getElementById('email').value.trim();
  const feedback    = document.getElementById('saveFeedback');

  if (!displayName) {
    feedback.style.color = '#b94040';
    feedback.textContent = 'Please enter a username.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    feedback.style.color = '#b94040';
    feedback.textContent = 'Please enter a valid email address.';
    return;
  }

  localStorage.setItem('userDetails', JSON.stringify({ displayName, email }));
  feedback.style.color = '';
  feedback.textContent = '✦ Your information has been saved successfully.';
  setTimeout(() => { feedback.textContent = ''; }, 3000);
}

loadProfilePicture();
loadUserDetails();
