document.addEventListener('DOMContentLoaded', () => {

  // TYPEWRITER
  const el = document.getElementById('typed-text');
  if (el) {
    const phrases = [
      'Backend Engineer',
      'JavaScript and Python Developer',
      'API REST Designer',
      'Flask & Node.js',
      'SQL Specialist',
    ];
    let pIdx = 0, cIdx = 0, deleting = false;

    function type() {
      const current = phrases[pIdx];
      el.textContent = deleting
        ? current.slice(0, --cIdx)
        : current.slice(0, ++cIdx);

      if (!deleting && cIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
      if (deleting && cIdx === 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
      }
      setTimeout(type, deleting ? 50 : 80);
    }
    setTimeout(type, 1000);
  }

  // MOBILE MENU
  const toggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });

    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        toggle.setAttribute('aria-expanded', false);
      });
    });
  }

  // SCROLL REVEAL
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealEls.forEach(el => observer.observe(el));
  }

});