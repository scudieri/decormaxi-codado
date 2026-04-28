/* ============================================================
   HEADER — sticky shadow on scroll
   ============================================================ */
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
      header.style.boxShadow = 'none';
    }
  });
}

/* ============================================================
   HAMBURGER MENU
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      nav.classList.toggle('open');
    });
    // Close on link click
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        nav.classList.remove('open');
      });
    });
  }

  /* ============================================================
     CARD REVEAL ANIMATION
     ============================================================ */
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)';
  });

  const revealCards = () => {
    cards.forEach((card, index) => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < window.innerHeight - 50) {
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, index * 100);
      }
    });
  };
  window.addEventListener('scroll', revealCards);
  revealCards();

  /* ============================================================
     ANIMATED COUNTERS
     ============================================================ */
  const counters = document.querySelectorAll('.counter');
  let countersStarted = false;

  const animateCounters = () => {
    if (countersStarted) return;
    const section = document.querySelector('.stats-banner');
    if (!section) return;

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      countersStarted = true;
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const duration = 1600;
        const step = Math.ceil(target / (duration / 16));
        let current = 0;
        const update = () => {
          current = Math.min(current + step, target);
          counter.textContent = current.toLocaleString('pt-BR');
          if (current < target) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
      });
    }
  };
  window.addEventListener('scroll', animateCounters);
  animateCounters();

  /* ============================================================
     CATALOG SEARCH / FILTER
     ============================================================ */
  const searchInput = document.getElementById('catalogSearch');
  const catalogItems = document.querySelectorAll('.catalog-item');
  const searchCount = document.getElementById('searchCount');

  if (searchInput && catalogItems.length) {
    const updateCount = (visible) => {
      if (searchCount) {
        searchCount.textContent = `${visible} produto${visible !== 1 ? 's' : ''} encontrado${visible !== 1 ? 's' : ''}`;
      }
    };
    updateCount(catalogItems.length);

    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLowerCase();
      let visible = 0;
      catalogItems.forEach(item => {
        const title = item.querySelector('h4')?.textContent.toLowerCase() || '';
        const match = !query || title.includes(query);
        item.classList.toggle('hidden', !match);
        if (match) visible++;
      });
      updateCount(visible);
    });
  }

  /* ============================================================
     SCROLL REVEAL — animate sections on enter
     ============================================================ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(el => {
      if (el.isIntersecting) {
        el.target.classList.add('visible');
        revealObserver.unobserve(el.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ============================================================
     SCROLL TO TOP BUTTON
     ============================================================ */
  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================================
     WHATSAPP — "Cotar Agora" links with pre-filled message
     ============================================================ */
  const WHATSAPP_NUMBER = '554133691249';
  document.querySelectorAll('.btn-cotar').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const item = btn.closest('.catalog-item');
      const productName = item?.querySelector('h4')?.textContent?.trim() || 'produto';
      const msg = encodeURIComponent(`Olá! Gostaria de cotar o produto: ${productName}`);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    });
  });

  // Hero "Ver Catálogo" → WhatsApp
  document.querySelectorAll('.btn-primary[data-wa]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const msg = encodeURIComponent('Olá! Gostaria de ver o catálogo de produtos da Decor Maxi.');
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    });
  });
});
