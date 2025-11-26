const navEl = document.querySelector('.nav');
const hamburgerEl = document.querySelector('.hamburger');
const themeButton = document.querySelector('.theme-toggle');

hamburgerEl.addEventListener('click', () => {
 navEl.classList.toggle("nav--open")
});

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeButton.textContent = '☀️';
} else { 
  document.body.classList.add('light-mode');
  themeButton.textContent = '🌙'; }
  
themeButton.addEventListener('click', () => {
  if (document.body.classList.contains('light-mode')) {
    document.body.classList.replace('light-mode', 'dark-mode');
    themeButton.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else { document.body.classList.replace('dark-mode', 'light-mode');
    themeButton.textContent = '🌙';
    localStorage.setItem('theme', 'light'); } });

  