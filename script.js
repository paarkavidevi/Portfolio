const theme = document.getElementById('theme');
theme.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  theme.textContent = dark ? 'Light mode' : 'Dark mode';
  theme.setAttribute('aria-pressed', String(dark));
});
document.getElementById('message').addEventListener('click', () => {
  document.getElementById('response').textContent = 'Hello! Thank you for visiting my portfolio.';
});
document.getElementById('year').textContent = new Date().getFullYear();
