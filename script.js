document.addEventListener('DOMContentLoaded', () => {

  // ========== BURGER MENU ==========
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ========== HEADER SCROLL EFFECT ==========
  const header = document.querySelector('header');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ========== ACTIVE NAV LINK ==========
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 150;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();

  // ========== STAT COUNTER ANIMATION ==========
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      const current = +counter.innerText;
      const increment = target / 60;

      if (current < target) {
        counter.innerText = Math.ceil(current + increment);
        requestAnimationFrame(animateCounters);
      } else {
        counter.innerText = target;
      }
    });
  }

  const heroStats = document.querySelector('.hero-stats');
  let countersAnimated = false;

  function checkCounters() {
    if (!countersAnimated && heroStats.getBoundingClientRect().top < window.innerHeight) {
      countersAnimated = true;
      animateCounters();
    }
  }

  window.addEventListener('scroll', checkCounters);
  checkCounters();

  // ========== PROJECTS FILTER ==========
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }
  `;
  document.head.appendChild(style);

  // ========== PROJECT MODAL ==========
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.querySelector('.modal-close');

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('.project-info h3').innerText;
      const desc = card.querySelector('.project-info p').innerText;
      modalTitle.innerText = title;
      modalDesc.innerText = desc;
      modal.classList.add('show');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ========== TESTIMONIALS SLIDER ==========
  const track = document.querySelector('.testimonial-track');
  const dots = document.querySelectorAll('.testimonial-dot');
  const cards = document.querySelectorAll('.testimonial-card');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    cards.forEach(c => c.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    cards[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(+dot.dataset.index);
      resetAutoSlide();
    });
  });

  function nextSlide() {
    goToSlide((currentSlide + 1) % cards.length);
  }

  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
  }

  goToSlide(0);
  startAutoSlide();

  // ========== CONTACT FORM ==========
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Отправка...';

    setTimeout(() => {
      showToast('Спасибо! Мы свяжемся с вами в ближайшее время.');
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Отправить заявку';
    }, 1200);
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  // ========== SCROLL REVEAL ==========
  const revealElements = document.querySelectorAll(
    '.about-card, .service-card, .project-card, .contact-form, .contact-info'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // ========== PARALLAX TILT ON HERO STATS ==========
  heroStats.addEventListener('mousemove', (e) => {
    const items = heroStats.querySelectorAll('.stat-item');
    items.forEach(item => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      item.style.transform = `rotateY(${x / 30}deg) rotateX(${-y / 30}deg)`;
    });
  });

  heroStats.addEventListener('mouseleave', () => {
    const items = heroStats.querySelectorAll('.stat-item');
    items.forEach(item => {
      item.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  });

});
