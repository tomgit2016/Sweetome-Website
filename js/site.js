const toggle = document.querySelector('.toggle');
const nav = document.querySelector('#nav');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  if (!event.target.closest('header')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();

const controls = document.querySelector('.controls');
if (controls) {
  const photos = Array.from(document.querySelectorAll('.slides img'));
  const number = document.getElementById('slide');
  let index = 0;
  controls.hidden = false;
  controls.querySelectorAll('button').forEach((button, direction) => {
    button.addEventListener('click', () => {
      index = (index + (direction ? 1 : -1) + photos.length) % photos.length;
      photos.forEach((photo, i) => {
        photo.classList.toggle('current', i === index);
        photo.setAttribute('aria-hidden', String(i !== index));
      });
      number.textContent = String(index + 1).padStart(2, '0');
    });
  });
}
