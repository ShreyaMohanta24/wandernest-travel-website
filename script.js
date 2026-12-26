const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

const saveHint = document.getElementById('saveHint');
document.querySelectorAll('.save-btn').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('saved');
    button.textContent = button.classList.contains('saved') ? '♥' : '♡';
    const savedCount = document.querySelectorAll('.save-btn.saved').length;
    saveHint.textContent = savedCount
      ? `${savedCount} ${savedCount === 1 ? 'place' : 'places'} saved to your shortlist.`
      : 'Tap the heart on a place to save it to your shortlist.';
  });
});

document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('email');
  document.getElementById('formMessage').textContent =
    `Thanks! ${email.value} has been added to this demo's local sign-up preview.`;
  email.value = '';
});