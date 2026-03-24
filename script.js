/* ─── Apartment Data ─── */
const apartments = [
  {
    id: 0,
    name: "The Nordic Studio",
    style: "modern",
    badge: "Modern",
    price: 180,
    location: "Downtown Manhattan, NY",
    desc: "Sleek Scandinavian-inspired living with floor-to-ceiling windows and a city skyline view. Concrete accent walls, designer furniture, and premium finishes throughout. Perfect for the business traveler or creative professional seeking an inspiring home base in the heart of New York.",
    beds: 1, baths: 1, sqft: 720,
    rating: "5.0",
    thumb: "images/apt1_modern.png",
    gallery: ["images/apt1_modern.png","images/detail_living.png","images/detail_kitchen.png"],
  },
  {
    id: 1,
    name: "Zen Retreat",
    style: "minimal",
    badge: "Minimal",
    price: 145,
    location: "West Side, Los Angeles, CA",
    desc: "A tranquil Japanese-inspired sanctuary with soft neutral tones, natural materials, and a serene atmosphere. Shoji-inspired room dividers filter soft daylight, while bamboo accents and a minimalist palette create the ultimate space for rest and reflection.",
    beds: 1, baths: 1, sqft: 650,
    rating: "4.9",
    thumb: "images/apt2_minimal.png",
    gallery: ["images/apt2_minimal.png","images/detail_bedroom.png","images/detail_bathroom.png"],
  },
  {
    id: 2,
    name: "The Gold Penthouse",
    style: "luxury",
    badge: "Luxury",
    price: 650,
    location: "Upper East Side, New York",
    desc: "An opulent penthouse retreat commanding panoramic city views at every angle. Dark wood paneling, velvet furnishings in deep navy and gold, crystal chandeliers, and polished marble flooring create an atmosphere of pure indulgence. The pinnacle of New York luxury living.",
    beds: 3, baths: 2, sqft: 2100,
    rating: "5.0",
    thumb: "images/apt3_luxury.png",
    gallery: ["images/apt3_luxury.png","images/detail_living.png","images/detail_bedroom.png"],
  },
  {
    id: 3,
    name: "Boho Garden Hideaway",
    style: "cozy",
    badge: "Cozy",
    price: 120,
    location: "Brooklyn, New York",
    desc: "A warm, bohemian-style apartment filled with lush plants, rattan furniture, and earthy terracotta tones. Edison bulb lighting and vintage rugs create an intimate atmosphere. The perfect urban sanctuary with a cozy reading nook and a private terrace garden.",
    beds: 2, baths: 1, sqft: 900,
    rating: "4.8",
    thumb: "images/apt4_cozy.png",
    gallery: ["images/apt4_cozy.png","images/detail_kitchen.png","images/detail_bathroom.png"],
  }
];

/* ─── Theme Toggle ─── */
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('luxestay-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('luxestay-theme', next);
});

/* ─── Navbar Scroll ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ─── Hamburger Nav ─── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ─── Intersection Observer (Fade-Up) ─── */
const fadeEls = document.querySelectorAll('.animate-fade-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger cards in a grid
      const delay = entry.target.closest('.apartments-grid')
        ? Array.from(entry.target.closest('.apartments-grid').children).indexOf(entry.target) * 80
        : 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

/* ─── Filter Buttons ─── */
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.apt-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      if (filter === 'all' || card.dataset.style === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ─── Wishlist Buttons ─── */
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
  });
});

/* ─── Modal ─── */
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalGallery = document.getElementById('modalGallery');
const modalInfo = document.getElementById('modalInfo');

function openModal(aptIdx) {
  const apt = apartments[aptIdx];
  if (!apt) return;

  // Gallery
  const [main, ...subs] = apt.gallery;
  modalGallery.innerHTML = `
    <img src="${main}" alt="${apt.name}" class="main-img" />
    ${subs.map(s => `<img src="${s}" alt="${apt.name} detail" class="sub-img" />`).join('')}
  `;

  // Info
  modalInfo.innerHTML = `
    <h2>${apt.name}</h2>
    <p class="modal-location">📍 ${apt.location}</p>
    <p class="modal-desc">${apt.desc}</p>
    <div class="modal-meta-row">
      <span class="meta-item">🛏 ${apt.beds} Bed${apt.beds > 1 ? 's' : ''}</span>
      <span class="meta-item">🚿 ${apt.baths} Bath${apt.baths > 1 ? 's' : ''}</span>
      <span class="meta-item">📐 ${apt.sqft.toLocaleString()} sqft</span>
      <span class="meta-item">★ ${apt.rating}</span>
    </div>
    <div class="modal-actions">
      <span class="modal-price">$${apt.price}<small style="font-size:0.75rem;font-weight:400;color:var(--text-muted)">/night</small></span>
      <a href="#contact" class="btn btn-primary" id="modalBookBtn">Book Now</a>
      <a href="https://wa.me/15551234567?text=Hi!%20I'm%20interested%20in%20${encodeURIComponent(apt.name)}" target="_blank" class="btn-whatsapp" style="margin-top:0">
        <svg viewBox="0 0 24 24" width="18"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        WhatsApp
      </a>
    </div>
  `;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Close on book button
  document.getElementById('modalBookBtn')?.addEventListener('click', closeModal);
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

document.querySelectorAll('.view-details-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openModal(parseInt(btn.dataset.apt));
  });
});
document.querySelectorAll('.apt-card').forEach(card => {
  card.addEventListener('click', () => {
    openModal(parseInt(card.dataset.index));
  });
});

/* ─── Contact Form ─── */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');

// Set min date to today for date inputs
const today = new Date().toISOString().split('T')[0];
document.getElementById('checkin').setAttribute('min', today);
document.getElementById('checkout').setAttribute('min', today);

document.getElementById('checkin').addEventListener('change', (e) => {
  document.getElementById('checkout').setAttribute('min', e.target.value);
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.querySelector('span').textContent = 'Sending...';

  setTimeout(() => {
    formSuccess.classList.add('show');
    contactForm.reset();
    submitBtn.disabled = false;
    submitBtn.querySelector('span').textContent = 'Send Booking Request';
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 1200);
});

/* ─── Smooth active nav link on scroll ─── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.id;
    }
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active-link', a.getAttribute('href') === `#${current}`);
  });
}, { passive: true });
