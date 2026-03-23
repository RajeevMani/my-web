// Toggle menu for mobile
const navLinks = document.querySelector('.nav-links');
const menuBtn = document.createElement('div');
menuBtn.innerHTML = "☰";
menuBtn.style.fontSize = "24px";
menuBtn.style.cursor = "pointer";
document.querySelector('.navbar').appendChild(menuBtn);
document.querySelector('a[href="#about"]').addEventListener('click', function(e) {
  e.preventDefault();
  document.querySelector('#about').scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
});

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});