/* ============================================================
   TITAN FITNESS GYM — script.js
   All Interactive Features & Animations
   ============================================================ */

'use strict';

/* ===========================
   1. PAGE LOADER
=========================== */
window.addEventListener('load', () => {
  // Hide loader after 2s (allows bar animation to complete)
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      // Start counter animations after loader hides
      startCounters();
    }
  }, 2000);
});

/* ===========================
   2. STICKY NAVBAR + ACTIVE LINK HIGHLIGHTING
=========================== */
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link');
const sections  = document.querySelectorAll('section[id]');

function updateNavbar() {
  const scrollY = window.scrollY;

  // Add 'scrolled' class for background blur effect
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link highlighting based on scroll position
  let current = '';
  sections.forEach(section => {
    const sectionTop    = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar(); // Run on page load

/* ===========================
   3. HAMBURGER MENU (Mobile)
=========================== */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
  document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ===========================
   4. SCROLL REVEAL ANIMATIONS
=========================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children inside grids
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Observe all elements with class 'reveal'
document.querySelectorAll('.reveal').forEach((el, index) => {
  // Add staggered delays for grid children
  const parent = el.parentElement;
  const siblings = [...parent.children].filter(c => c.classList.contains('reveal'));
  const sibIndex = siblings.indexOf(el);
  el.dataset.delay = sibIndex * 80;
  revealObserver.observe(el);
});

/* ===========================
   5. HERO COUNTER ANIMATION
=========================== */
function startCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    const duration = 1800;
    const step     = Math.ceil(target / (duration / 16));
    let current    = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = current.toLocaleString();
    }, 16);
  });
}

/* ===========================
   6. MEMBERSHIP PLAN TOGGLE (Monthly / Yearly)
=========================== */
const planToggle    = document.getElementById('planToggle');
const monthlyLabel  = document.getElementById('monthlyLabel');
const yearlyLabel   = document.getElementById('yearlyLabel');
const monthlyPrices = document.querySelectorAll('.monthly-price');
const yearlyPrices  = document.querySelectorAll('.yearly-price');

if (planToggle) {
  planToggle.addEventListener('change', () => {
    const isYearly = planToggle.checked;

    monthlyLabel.classList.toggle('active', !isYearly);
    yearlyLabel.classList.toggle('active', isYearly);

    monthlyPrices.forEach(el => el.style.display = isYearly ? 'none' : 'inline');
    yearlyPrices.forEach(el  => el.style.display = isYearly ? 'inline' : 'none');
  });
}

/* ===========================
   7. BMI CALCULATOR
=========================== */
const metricBtn      = document.getElementById('metricBtn');
const imperialBtn    = document.getElementById('imperialBtn');
const metricInputs   = document.getElementById('metricInputs');
const imperialInputs = document.getElementById('imperialInputs');
let   isMetric       = true;

// Toggle metric/imperial
if (metricBtn && imperialBtn) {
  metricBtn.addEventListener('click', () => {
    isMetric = true;
    metricBtn.classList.add('active');
    imperialBtn.classList.remove('active');
    metricInputs.style.display   = 'block';
    imperialInputs.style.display = 'none';
  });

  imperialBtn.addEventListener('click', () => {
    isMetric = false;
    imperialBtn.classList.add('active');
    metricBtn.classList.remove('active');
    imperialInputs.style.display = 'block';
    metricInputs.style.display   = 'none';
  });
}

// Calculate BMI
document.getElementById('calcBMI')?.addEventListener('click', () => {
  let weight, height;

  if (isMetric) {
    weight = parseFloat(document.getElementById('weight-kg').value);
    const heightCm = parseFloat(document.getElementById('height-cm').value);
    height = heightCm / 100; // convert to metres
  } else {
    const weightLbs = parseFloat(document.getElementById('weight-lbs').value);
    const heightIn  = parseFloat(document.getElementById('height-in').value);
    weight = weightLbs * 0.453592;
    height = heightIn  * 0.0254;
  }

  const age    = parseInt(document.getElementById('bmi-age').value, 10);
  const gender = document.getElementById('bmi-gender').value;

  // Validation
  if (!weight || !height || weight <= 0 || height <= 0) {
    showBMIError('Please enter valid weight and height values.');
    return;
  }
  if (!age || age < 1 || age > 120) {
    showBMIError('Please enter a valid age (1–120).');
    return;
  }

  const bmi = weight / (height * height);
  displayBMIResult(bmi, gender);
});

function showBMIError(msg) {
  const result = document.getElementById('bmiResult');
  result.style.display = 'flex';
  document.getElementById('bmiValue').textContent    = '!';
  document.getElementById('bmiCategory').textContent = 'Invalid Input';
  document.getElementById('bmiMessage').textContent  = msg;
}

function displayBMIResult(bmi, gender) {
  const result   = document.getElementById('bmiResult');
  const bmiValue = document.getElementById('bmiValue');
  const bmiCat   = document.getElementById('bmiCategory');
  const bmiMsg   = document.getElementById('bmiMessage');

  result.style.display = 'flex';
  bmiValue.textContent  = bmi.toFixed(1);

  // Classify BMI
  let category, message, color;

  if (bmi < 18.5) {
    category = 'Underweight';
    color    = '#60a5fa';
    message  = 'You\'re below the healthy range. A personalised muscle-gain plan will help you build strength and mass safely.';
  } else if (bmi < 25) {
    category = 'Normal Weight ✓';
    color    = '#4ade80';
    message  = 'Great work! You\'re in the healthy BMI range. A maintenance or performance plan will keep you thriving.';
  } else if (bmi < 30) {
    category = 'Overweight';
    color    = '#fbbf24';
    message  = 'You\'re slightly above the healthy range. A structured fat-loss + cardio plan can bring you back on track in 3–4 months.';
  } else {
    category = 'Obese';
    color    = '#f87171';
    message  = 'Your BMI is in the obese range. Don\'t worry — our coaches have helped hundreds of people in this range transform completely. Start today.';
  }

  bmiCat.textContent   = category;
  bmiMsg.textContent   = message;

  // Update ring color
  const ring = document.querySelector('.result-ring');
  if (ring) {
    ring.style.borderColor = color;
    ring.style.boxShadow   = `0 0 20px ${color}55`;
  }
  bmiValue.style.color = color;

  // Animate the number
  const targetBMI = bmi;
  let current     = 0;
  const increment = targetBMI / 40;
  const anim = setInterval(() => {
    current += increment;
    if (current >= targetBMI) { current = targetBMI; clearInterval(anim); }
    bmiValue.textContent = current.toFixed(1);
  }, 20);
}

/* ===========================
   8. TESTIMONIALS SLIDER
=========================== */
const track       = document.getElementById('testimonialsTrack');
const prevBtn     = document.getElementById('prevTest');
const nextBtn     = document.getElementById('nextTest');
const dotsContainer = document.getElementById('testDots');

let testIndex  = 0;
const cards    = track ? [...track.children] : [];
let cardsPerView = 3;

function getCardsPerView() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function buildDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  cardsPerView = getCardsPerView();
  const totalSlides = Math.ceil(cards.length / cardsPerView);
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = `dot ${i === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function goToSlide(idx) {
  cardsPerView = getCardsPerView();
  const totalSlides = Math.ceil(cards.length / cardsPerView);
  testIndex = Math.max(0, Math.min(idx, totalSlides - 1));

  // Calculate translation based on card width
  const cardWidth   = track.parentElement.offsetWidth;
  const cardWidthPx = (cardWidth + 24) / cardsPerView;
  track.style.transform = `translateX(-${testIndex * cardWidthPx * cardsPerView}px)`;

  // Update dots
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === testIndex);
  });
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener('click', () => goToSlide(testIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(testIndex + 1));
}

// Auto-advance testimonials every 5 seconds
let autoSlide = setInterval(() => {
  const totalSlides = Math.ceil(cards.length / getCardsPerView());
  goToSlide((testIndex + 1) % totalSlides);
}, 5000);

// Pause auto-advance on hover
track?.addEventListener('mouseenter', () => clearInterval(autoSlide));
track?.addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => {
    const totalSlides = Math.ceil(cards.length / getCardsPerView());
    goToSlide((testIndex + 1) % totalSlides);
  }, 5000);
});

// Rebuild dots on resize
window.addEventListener('resize', () => {
  buildDots();
  goToSlide(0);
});

buildDots();

/* ===========================
   9. CONTACT FORM VALIDATION
=========================== */
const contactForm = document.getElementById('contactForm');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validatePhone(phone) {
  return /^[+]?[\d\s\-\(\)]{7,15}$/.test(phone);
}
function setError(fieldId, msg) {
  const el = document.getElementById(fieldId + 'Error');
  if (el) el.textContent = msg;
  const input = document.getElementById(fieldId);
  if (input) input.style.borderColor = msg ? 'var(--red)' : 'var(--border)';
}
function clearErrors() {
  ['fname', 'lname', 'email', 'phone'].forEach(id => setError(id, ''));
}

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const fname = document.getElementById('fname').value.trim();
    const lname = document.getElementById('lname').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    let valid = true;

    if (!fname || fname.length < 2) {
      setError('fname', 'Please enter your first name (min 2 characters).');
      valid = false;
    }
    if (!lname || lname.length < 2) {
      setError('lname', 'Please enter your last name (min 2 characters).');
      valid = false;
    }
    if (!email || !validateEmail(email)) {
      setError('email', 'Please enter a valid email address.');
      valid = false;
    }
    if (!phone || !validatePhone(phone)) {
      setError('phone', 'Please enter a valid phone number.');
      valid = false;
    }

    if (!valid) return;

    // Show loading state
    const btnText    = document.getElementById('formBtnText');
    const btnLoading = document.getElementById('formBtnLoading');
    btnText.style.display    = 'none';
    btnLoading.style.display = 'inline-flex';

    // Simulate form submission (replace with real API in production)
    await new Promise(r => setTimeout(r, 1800));

    // Show success state
    contactForm.style.display       = 'none';
    document.getElementById('formSuccess').style.display = 'block';
  });

  // Real-time validation feedback
  ['fname', 'lname', 'email', 'phone'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      setError(id, '');
    });
  });
}

/* ===========================
   10. SCROLL TO TOP BUTTON
=========================== */
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn?.classList.add('visible');
  } else {
    scrollTopBtn?.classList.remove('visible');
  }
}, { passive: true });

scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===========================
   11. SMOOTH SCROLL FOR ALL NAV LINKS
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ===========================
   12. PARALLAX SUBTLE EFFECT ON HERO GLOW
=========================== */
window.addEventListener('scroll', () => {
  const scrolled   = window.scrollY;
  const glowRed    = document.querySelector('.hero-glow--red');
  const glowAmber  = document.querySelector('.hero-glow--amber');
  if (glowRed)   glowRed.style.transform   = `translateY(${scrolled * 0.15}px)`;
  if (glowAmber) glowAmber.style.transform = `translateY(${scrolled * 0.1}px)`;
}, { passive: true });

/* ===========================
   13. GALLERY LIGHTBOX (Simple)
=========================== */
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const imgSrc  = item.querySelector('img').src;
    const caption = item.querySelector('.gallery-overlay span')?.textContent || '';

    // Create overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed; inset:0; background:rgba(0,0,0,0.92);
      display:flex; align-items:center; justify-content:center;
      flex-direction:column; gap:16px; z-index:9998; cursor:zoom-out;
      padding:24px; animation:fadeIn 0.2s ease;
    `;
    overlay.innerHTML = `
      <img src="${imgSrc}" style="max-width:90vw; max-height:80vh; object-fit:contain; border-radius:12px;" alt="${caption}" />
      <p style="color:#fff; font-family:'Barlow Condensed',sans-serif; font-size:1rem; letter-spacing:2px; text-transform:uppercase; opacity:0.7">${caption}</p>
      <button style="position:absolute; top:20px; right:24px; background:none; border:none; color:#fff; font-size:1.8rem; cursor:pointer;">&times;</button>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const close = () => {
      overlay.remove();
      document.body.style.overflow = '';
    };

    overlay.addEventListener('click', close);
    overlay.querySelector('button').addEventListener('click', (e) => { e.stopPropagation(); close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); }, { once: true });
  });
});

// Add fade-in keyframe for lightbox
const style = document.createElement('style');
style.textContent = '@keyframes fadeIn { from { opacity:0 } to { opacity:1 } }';
document.head.appendChild(style);

/* ===========================
   14. HERO REVEAL ANIMATION
   (triggers without IntersectionObserver since hero is above fold)
=========================== */
document.querySelectorAll('.hero .reveal').forEach((el, i) => {
  setTimeout(() => {
    el.classList.add('visible');
  }, 2200 + i * 150); // After loader disappears
});

console.log('%cTITAN FITNESS GYM 💪', 'font-size:20px; color:#e63030; font-weight:bold; font-family:sans-serif;');
console.log('%cBuilt with passion. Code clean. Results real.', 'color:#f59e0b; font-family:sans-serif;');
