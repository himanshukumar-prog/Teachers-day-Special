/**
 * MAIN JAVASCRIPT
 * App initialization, Navigation, Audio Synthesizer, Hero Particles Canvas, Scroll Observer
 */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initHeroParticles();
  initWordReveal();
  initScrollObserver();
  initAudioEngine();
  initBackToTop();
});

/* 1. Page Loader */
function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1100);
  });

  // Fallback if load already fired
  setTimeout(() => {
    if (!loader.classList.contains('hidden')) {
      loader.classList.add('hidden');
    }
  }, 2200);
}

/* 2. Sticky Navbar & Mobile Navigation */
function initNavbar() {
  const navbar = document.getElementById('main-navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightActiveNav();
  }, { passive: true });

  // Mobile drawer toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // Active section spy
  function highlightActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const activeLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (activeLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          activeLink.classList.add('active');
        } else {
          activeLink.classList.remove('active');
        }
      }
    });
  }
}

/* 3. Hero Particles Canvas */
function initHeroParticles() {
  const canvas = document.getElementById('hero-particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  const colors = ['rgba(108, 74, 182, 0.4)', 'rgba(244, 185, 66, 0.5)', 'rgba(233, 122, 154, 0.45)', 'rgba(255, 255, 255, 0.7)'];

  for (let i = 0; i < 45; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 3 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 0.4,
      vy: -Math.random() * 0.6 - 0.2,
      twinkle: Math.random() * Math.PI
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.twinkle += 0.03;

      if (p.y < 0) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;

      const alpha = (Math.sin(p.twinkle) + 1) * 0.4 + 0.2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color.replace(/[\d\.]+\)$/, `${alpha})`);
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* 4. Word-by-Word Hero Reveal */
function initWordReveal() {
  const title = document.getElementById('hero-animated-title');
  if (!title) return;

  const rawText = title.getAttribute('data-text') || title.innerText;
  const words = rawText.split(' ');
  title.innerHTML = '';

  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.className = 'word-span';
    span.textContent = word + ' ';
    span.style.animationDelay = `${0.3 + index * 0.12}s`;
    
    // Highlight specific key words
    if (word.toLowerCase().includes('teachers') || word.toLowerCase().includes('shaped')) {
      span.classList.add('word-highlight');
    }
    
    title.appendChild(span);
  });
}

/* 5. Scroll Reveal Observer */
function initScrollObserver() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* 6. Native Web Audio Engine (Peaceful Ambient Harmony) */
function initAudioEngine() {
  const audioBtn = document.getElementById('sound-toggle-btn');
  const audioIcon = document.getElementById('sound-icon');
  let audioCtx = null;
  let isPlaying = false;
  let musicInterval = null;

  // Pentatonic warm scale notes in Hz (C major / A minor warm harmony)
  const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];

  function playNote(freq, time, duration = 1.4) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    // Warm envelope
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.04, time + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(time);
    osc.stop(time + duration);
  }

  function startAmbientChimes() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    let noteIdx = 0;
    const arpeggio = [0, 2, 4, 3, 5, 4, 2, 1, 0, 4, 6, 5];

    function step() {
      const now = audioCtx.currentTime;
      const freq = notes[arpeggio[noteIdx % arpeggio.length]];
      playNote(freq, now, 1.8);
      noteIdx++;
    }

    step();
    musicInterval = setInterval(step, 1400);
  }

  function stopAmbientChimes() {
    if (musicInterval) {
      clearInterval(musicInterval);
      musicInterval = null;
    }
  }

  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        startAmbientChimes();
        audioIcon.textContent = '🔊';
        audioBtn.title = 'Mute Music';
      } else {
        stopAmbientChimes();
        audioIcon.textContent = '🔇';
        audioBtn.title = 'Play Gentle Ambient Music';
      }
    });
  }

  // Celebration sound exposed globally for the Surprise Box & Letters
  window.playCelebrationSound = function() {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const fanfare = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      const now = audioCtx.currentTime;
      fanfare.forEach((freq, idx) => {
        playNote(freq, now + idx * 0.12, 1.2);
      });
    } catch (e) {
      console.warn('Audio not allowed yet:', e);
    }
  };
}

/* 7. Back to Top Button */
function initBackToTop() {
  const backToTop = document.getElementById('back-to-top');
  if (!backToTop) return;

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
