(function () {
  EcommerceApp.initCommon();

  const loginForm = document.getElementById('pageLoginForm');
  const registerForm = document.getElementById('registerForm');

  function setMessage(targetId, message, type = 'danger') {
    const box = document.getElementById(targetId);
    box.className = `alert alert-${type}`;
    box.textContent = message;
    box.classList.remove('d-none');
  }

  loginForm?.addEventListener('submit', event => {
    event.preventDefault();

    const email = document.getElementById('pageLoginEmail').value.trim();
    const password = document.getElementById('pageLoginPassword').value.trim();
    const errorBox = document.getElementById('pageLoginMessage');
    errorBox.classList.add('d-none');

    if (!EcommerceApp.validateEmail(email)) {
      setMessage('pageLoginMessage', 'Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setMessage('pageLoginMessage', 'Password must contain at least 6 characters.');
      return;
    }

    // Check registered user first
    const registeredUser = JSON.parse(localStorage.getItem('registeredUser'));

    if (!registeredUser) {
      setMessage('pageLoginMessage', 'Registration is required before login.');
      return;
    }

    if (registeredUser.email !== email || registeredUser.password !== password) {
      setMessage('pageLoginMessage', 'Invalid email or password.');
      return;
    }

    // Save login session
    localStorage.setItem(
      EcommerceApp.STORAGE_KEYS.USER,
      JSON.stringify({ name: registeredUser.name, email: registeredUser.email })
    );

    setMessage('pageLoginMessage', 'Login successful.', 'success');
    loginForm.reset();

    setTimeout(() => {
      window.location.href = 'products.html';
    }, 1000);
  });

  registerForm?.addEventListener('submit', event => {
    event.preventDefault();

    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    const confirm = document.getElementById('confirmPassword').value.trim();
    const message = document.getElementById('registerMessage');
    message.classList.add('d-none');

    if (!name) {
      setMessage('registerMessage', 'Full name is required.');
      return;
    }

    if (!EcommerceApp.validateEmail(email)) {
      setMessage('registerMessage', 'Enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setMessage('registerMessage', 'Password must contain at least 6 characters.');
      return;
    }

    if (password !== confirm) {
      setMessage('registerMessage', 'Passwords do not match.');
      return;
    }

    // Save registered user
    localStorage.setItem(
      'registeredUser',
      JSON.stringify({ name, email, password })
    );

    setMessage('registerMessage', 'Registration successful. Please login.', 'success');
    registerForm.reset();

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500);
  });
})();