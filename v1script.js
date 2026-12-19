const $ = id => document.getElementById(id);
let mode = 'login';

function clear() {
  ['nameError', 'emailError', 'passwordError', 'confirmError', 'termsError']
    .forEach(id => { $(id).textContent = ''; });

  $('feedback').textContent = '';
  $('feedback').classList.remove('bad');
}

function setMode(next) {
  mode = next;
  const reg = mode === 'register';

  $('loginTab').classList.toggle('active', !reg);
  $('registerTab').classList.toggle('active', reg);
  $('nameField').hidden = !reg;
  $('confirmField').hidden = !reg;
  $('termsField').hidden = !reg;
  $('strengthField').hidden = !reg;
  $('forgot').hidden = reg;

  $('eyebrow').textContent = reg ? 'CREATE YOUR VAULT' : 'WELCOME BACK';
  $('heading').textContent = reg ? 'Start your vault.' : 'Enter your vault.';
  $('description').textContent = reg
    ? 'Create your account and make this space yours.'
    : 'Sign in to continue to your secure workspace.';
  $('submitText').textContent = reg ? 'Create my account' : 'Unlock my vault';
  $('switchLine').innerHTML = reg
    ? 'Already have an account? <button id="switchButton" type="button">Sign in</button>'
    : 'New to CyberVault? <button id="switchButton" type="button">Create an account</button>';

  $('password').autocomplete = reg ? 'new-password' : 'current-password';
  clear();
}

$('loginTab').addEventListener('click', () => setMode('login'));
$('registerTab').addEventListener('click', () => setMode('register'));

// Event delegation keeps the switch working after its button is recreated.
$('switchLine').addEventListener('click', event => {
  if (event.target.closest('#switchButton')) {
    setMode(mode === 'login' ? 'register' : 'login');
  }
});

document.querySelectorAll('[data-show]').forEach(button => {
  button.addEventListener('click', () => {
    const input = $(button.dataset.show);
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.textContent = show ? 'HIDE' : 'SHOW';
    button.setAttribute('aria-label', `${show ? 'Hide' : 'Show'} ${input.id === 'password' ? 'password' : 'confirmation password'}`);
  });
});

function score(password) {
  return Number(password.length >= 8)
    + Number(/[a-z]/.test(password) && /[A-Z]/.test(password))
    + Number(/[0-9]/.test(password))
    + Number(/[^A-Za-z0-9]/.test(password));
}

$('password').addEventListener('input', event => {
  if (mode !== 'register') return;

  const value = event.target.value;
  const strength = score(value);
  const labels = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'];

  $('strengthBar').style.width = `${strength * 25}%`;
  $('strengthBar').style.background = strength < 2
    ? 'var(--red)'
    : strength < 3 ? 'var(--amber)' : 'var(--mint)';
  $('strengthText').textContent = value ? labels[strength] : 'Password strength';
});

$('authForm').addEventListener('submit', event => {
  event.preventDefault();
  clear();

  const registering = mode === 'register';
  const name = $('fullName').value.trim();
  const email = $('email').value.trim();
  const password = $('password').value;
  const confirmPassword = $('confirmPassword').value;
  let valid = true;

  if (registering && name.length < 2) {
    $('nameError').textContent = 'Please enter your name (at least 2 characters).';
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    $('emailError').textContent = 'Please enter a valid email address.';
    valid = false;
  }

  if (registering ? password.length < 8 : !password) {
    $('passwordError').textContent = registering
      ? 'Use at least 8 characters.'
      : 'Please enter your password.';
    valid = false;
  }

  if (registering && password !== confirmPassword) {
    $('confirmError').textContent = 'Passwords do not match.';
    valid = false;
  }

  if (registering && !$('terms').checked) {
    $('termsError').textContent = 'Please accept the terms to continue.';
    valid = false;
  }

  if (!valid) return;

  $('feedback').classList.add('bad');
  $('feedback').textContent =
    'Frontend prototype only. Connect the backend before using real accounts.';
});

$('forgot').addEventListener('click', () => {
  $('feedback').classList.remove('bad');
  $('feedback').textContent =
    'Password recovery will be implemented with the backend.';
});

document.querySelectorAll('.terms a').forEach(link => {
  link.addEventListener('click', event => event.preventDefault());
});
