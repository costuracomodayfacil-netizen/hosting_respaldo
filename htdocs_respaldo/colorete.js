window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  
  // Si el usuario baja más de 50px, añade la clase 'scrolled'
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
