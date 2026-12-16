const menuBtn = document.getElementById('menuBtn');
const navigation = document.getElementById('navigation');
menuBtn.addEventListener('click', () => navigation.classList.toggle('open'));
navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navigation.classList.remove('open'));
});
