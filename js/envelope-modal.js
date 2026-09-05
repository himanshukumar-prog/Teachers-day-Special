/**
 * ENVELOPE MODAL SCRIPT
 * 3D Envelope Opening, Letter Slide-up, and Typewriter Typography
 */

const teacherMessages = {
  elena: {
    name: "All Teachers",
    dept: "Computer Science & AI",
    salutation: "All Teachers,",
    message: "Thank you for turning complex lines of code into stories of possibility. You never just taught algorithms — you taught us that bugs are just stepping stones to breakthroughs, and that perseverance is the ultimate programming language. Whenever our logic failed, your patient smile and guiding questions helped us find the right path.\n\nThank you for believing in our potential long before our programs ever ran without errors.",
    author: "— Your Batch of 2026 Codecrafters",
    hearts: 48
  },
  marcus: {
    name: "All Teachers",
    dept: "Mathematics & Algorithms",
    salutation: "All Teachers,",
    message: "Thank you for showing us the poetry hidden inside calculus and proofs. While the world saw complicated equations, you taught us how to see harmony, symmetry, and logic. You always had time for students who were struggling, staying late after lectures to explain that one theorem until the light bulb finally turned on.\n\nYou didn't just teach us how to solve for X — you taught us how to solve life's hardest problems with patience and clarity.",
    author: "— With Deepest Respect, Your Calculus Cohort",
    hearts: 56
  },
  aisha: {
    name: "All Teachers",
    dept: "Literature & Creative Writing",
    salutation: "All Teachersa,",
    message: "Thank you for teaching us that words hold the power to shape worlds, heal hearts, and spark revolutions. In your classroom, every student found their voice. You listened to our timid thoughts with profound respect, teaching us empathy, deep listening, and the beauty of human stories.\n\nBecause of you, we will always read between the lines, think with compassion, and write our own stories with courage.",
    author: "— Forever Inspired, Your Literature Family",
    hearts: 62
  },
  david: {
    name: "All Teachers",
    dept: "Physics & Robotics",
    salutation: "All Teachers,",
    message: "Thank you for bringing wonder into every lab session and turning abstract physics into tangible magic. From burnt circuit boards to flying drones, your lab was always a sanctuary of fearless curiosity. When projects failed, you celebrated the attempt and challenged us to rebuild even better.\n\nThank you for giving us the confidence to experiment, question assumptions, and reach for the stars.",
    author: "— Your Robotics & Maker Team",
    hearts: 51
  },
  sarah: {
    name: "All Teachers",
    dept: "Arts & Design Studio",
    salutation: "All Teachers,",
    message: "Thank you for challenging us to look at the world through vibrant, limitless lenses. You showed us that true design is about solving human needs with empathy and beauty. When we were afraid to take creative risks, your encouragement was the exact canvas of courage we needed.\n\nYour passion for creativity and human-centered design will forever guide everything we create.",
    author: "— With Gratitude, Your Design Protégés",
    hearts: 44
  },
  robert: {
    name: "All Teachers",
    dept: "Philosophy & Life Ethics",
    salutation: "All Teachers,",
    message: "Thank you for guiding our minds and grounding our moral compass. In an ever-accelerating world, your classes were a quiet haven of reflection, wisdom, and truth. You taught us that brilliance without character is hollow, and that how we treat others is the ultimate measure of our education.\n\nThank you for being our mentor, our anchor, and our truest guide through the biggest crossroads of our youth.",
    author: "— Sincerely & Gratefully, Your Students",
    hearts: 73
  }
};

let typewriterTimer = null;
let currentTeacherKey = null;

// Initialize envelope modal
function initEnvelopeModal() {
  const modalOverlay = document.getElementById('envelope-modal');
  const envelopeWrap = document.getElementById('envelope-wrapper');
  const closeBtn = document.getElementById('modal-close-btn');
  const letterCloseBtn = document.getElementById('letter-close-btn');
  const likeBtn = document.getElementById('letter-like-btn');
  const heartCount = document.getElementById('letter-heart-count');
  const readBtns = document.querySelectorAll('.btn-read-message');

  if (!modalOverlay || !envelopeWrap) return;

  // Open modal handler
  readBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const teacherKey = btn.getAttribute('data-teacher');
      openEnvelopeModal(teacherKey);
    });
  });

  // Close handlers
  function closeModal() {
    modalOverlay.classList.remove('active');
    envelopeWrap.classList.remove('open');
    if (typewriterTimer) clearTimeout(typewriterTimer);
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (letterCloseBtn) letterCloseBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // Like button reaction
  if (likeBtn) {
    likeBtn.addEventListener('click', () => {
      if (!currentTeacherKey) return;
      teacherMessages[currentTeacherKey].hearts += 1;
      heartCount.textContent = teacherMessages[currentTeacherKey].hearts;
      likeBtn.classList.add('liked');
      createMiniFloatingHeart(likeBtn);
    });
  }
}

function openEnvelopeModal(teacherKey) {
  const data = teacherMessages[teacherKey] || teacherMessages.elena;
  currentTeacherKey = teacherKey;

  const modalOverlay = document.getElementById('envelope-modal');
  const envelopeWrap = document.getElementById('envelope-wrapper');
  const salutationEl = document.getElementById('letter-salutation');
  const bodyEl = document.getElementById('letter-body');
  const authorEl = document.getElementById('letter-author');
  const heartCount = document.getElementById('letter-heart-count');

  salutationEl.textContent = data.salutation;
  authorEl.textContent = data.author;
  heartCount.textContent = data.hearts;
  bodyEl.innerHTML = '';

  // Show modal
  modalOverlay.classList.add('active');

  // Trigger 3D envelope unfolding sequence
  setTimeout(() => {
    envelopeWrap.classList.add('open');
    // Start typewriter effect after letter slides up
    setTimeout(() => {
      typewriterEffect(data.message, bodyEl);
    }, 800);
  }, 300);
}

function typewriterEffect(text, container) {
  if (typewriterTimer) clearTimeout(typewriterTimer);
  container.innerHTML = '';
  
  const formattedText = text.replace(/\n\n/g, '<br><br>');
  let i = 0;
  let isTag = false;
  let currentHTML = '';

  function type() {
    if (i < text.length) {
      const char = text.charAt(i);
      
      if (char === '\n') {
        currentHTML += '<br>';
        if (text.charAt(i + 1) === '\n') {
          currentHTML += '<br>';
          i++;
        }
      } else {
        currentHTML += char;
      }
      
      container.innerHTML = currentHTML + '<span class="typewriter-cursor"></span>';
      i++;
      
      const delay = (char === '.' || char === '!' || char === '?') ? 160 : 16;
      typewriterTimer = setTimeout(type, delay);
    } else {
      container.innerHTML = currentHTML;
    }
  }

  type();
}

function createMiniFloatingHeart(targetEl) {
  const heart = document.createElement('span');
  heart.innerHTML = '❤️';
  heart.style.position = 'fixed';
  const rect = targetEl.getBoundingClientRect();
  heart.style.left = `${rect.left + rect.width / 2}px`;
  heart.style.top = `${rect.top}px`;
  heart.style.pointerEvents = 'none';
  heart.style.zIndex = '99999';
  heart.style.fontSize = '1.2rem';
  heart.style.transition = 'all 1s cubic-bezier(0.2, 0.8, 0.2, 1)';
  heart.style.transform = 'translate(-50%, 0) scale(1)';
  heart.style.opacity = '1';
  document.body.appendChild(heart);

  requestAnimationFrame(() => {
    heart.style.transform = 'translate(-50%, -60px) scale(1.6)';
    heart.style.opacity = '0';
  });

  setTimeout(() => {
    heart.remove();
  }, 1000);
}

document.addEventListener('DOMContentLoaded', initEnvelopeModal);
