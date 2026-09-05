/**
 * BIG SURPRISE & CONFETTI ENGINE
 * Interactive 3D Gift Box, Particle Physics Confetti, Floating Hearts, and Grand Finale Reveal
 */

let confettiParticles = [];
let confettiAnimationId = null;
let isGiftOpened = false;

function initSurpriseSection() {
  const giftBox = document.getElementById('surprise-gift-box');
  const triggerBtn = document.getElementById('open-surprise-btn');
  const finalCard = document.getElementById('final-message-card');
  const confettiCanvas = document.getElementById('confetti-canvas');

  if (!giftBox || !triggerBtn) return;

  function handleOpenSurprise() {
    if (isGiftOpened) {
      // If already opened, fire confetti celebration again!
      triggerFullConfettiBurst();
      createFloatingHeartsStream();
      return;
    }

    isGiftOpened = true;

    // Step 1: Vigorously shake the box
    giftBox.classList.add('shaking');

    // Step 2: Play chime sound if audio enabled
    if (window.playCelebrationSound) {
      window.playCelebrationSound();
    }

    // Step 3: Pop the lid & burst confetti after 700ms
    setTimeout(() => {
      giftBox.classList.remove('shaking');
      giftBox.classList.add('opened');

      triggerFullConfettiBurst();
      createFloatingHeartsStream();

      // Step 4: Reveal the Final Message Card with dramatic fade-in
      setTimeout(() => {
        if (finalCard) {
          finalCard.classList.add('revealed');
          finalCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 900);
    }, 700);
  }

  giftBox.addEventListener('click', handleOpenSurprise);
  triggerBtn.addEventListener('click', handleOpenSurprise);

  initConfettiCanvas(confettiCanvas);
}

// Confetti Physics Canvas
function initConfettiCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rotationSpeed;
      p.opacity -= 0.005;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle = p.color;

      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'star') {
        drawStar(ctx, 0, 0, 5, p.size, p.size / 2);
      }

      ctx.restore();

      if (p.y > canvas.height + 50 || p.opacity <= 0) {
        confettiParticles.splice(i, 1);
      }
    }

    if (confettiParticles.length > 0) {
      confettiAnimationId = requestAnimationFrame(updateConfetti);
    } else {
      cancelAnimationFrame(confettiAnimationId);
      confettiAnimationId = null;
    }
  }

  window.startConfettiLoop = function() {
    if (!confettiAnimationId) {
      updateConfetti();
    }
  };
}

function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
  let rot = Math.PI / 2 * 3;
  let x = cx;
  let y = cy;
  let step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
  ctx.fill();
}

function triggerFullConfettiBurst() {
  const colors = ['#6C4AB6', '#F4B942', '#E97A9A', '#38D9A9', '#74C0FC', '#FFD43B', '#FFFFFF'];
  const shapes = ['rect', 'circle', 'star'];
  const totalCount = 180;

  const startX = window.innerWidth / 2;
  const startY = window.innerHeight * 0.55;

  for (let i = 0; i < totalCount; i++) {
    const angle = (Math.PI * 2 * i) / totalCount + (Math.random() * 0.4 - 0.2);
    const speed = Math.random() * 16 + 8;
    confettiParticles.push({
      x: startX + (Math.random() * 60 - 30),
      y: startY + (Math.random() * 40 - 20),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 6,
      gravity: 0.35,
      size: Math.random() * 14 + 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.2,
      opacity: 1
    });
  }

  if (window.startConfettiLoop) {
    window.startConfettiLoop();
  }
}

function createFloatingHeartsStream() {
  const container = document.getElementById('surprise-section');
  if (!container) return;

  const heartEmojis = ['❤️', '💖', '✨', '🎓', '🌟', '💛'];
  for (let i = 0; i < 25; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'floating-heart-particle';
      heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
      heart.style.left = `${Math.random() * 90 + 5}%`;
      heart.style.fontSize = `${Math.random() * 24 + 18}px`;
      heart.style.animationDuration = `${Math.random() * 3 + 4}s`;
      container.appendChild(heart);

      setTimeout(() => heart.remove(), 7000);
    }, i * 150);
  }
}

document.addEventListener('DOMContentLoaded', initSurpriseSection);
