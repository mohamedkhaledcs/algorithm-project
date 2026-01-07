// sidebar.js
/* Smooth in-page scroll + active sidebar + set nav active link based on file */
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.sidebar-links a');
  const navLinks = document.querySelectorAll('.nav-links a');

  // set top nav active based on filename
  const file = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a => {
    if (a.getAttribute('href') === file) {
      a.classList.add('active');
    }
  });

  if (sections.length && links.length) {
    window.addEventListener('scroll', () => {
      let current = '';

      sections.forEach(section => {
        if (window.pageYOffset >= section.offsetTop - 120) {
          current = section.getAttribute('id');
        }
      });

      links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    });

    links.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }
});
