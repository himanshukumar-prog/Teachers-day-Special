/**
 * THANK YOU WALL & STUDENT MESSAGE SUBMISSION
 * Sticky notes rendering, custom user submission, and localStorage persistence
 */

const defaultNotes = [
  {
    id: 1,
    author: "Himanshu",
    teacher: "All Teachers",
    color: "opt-yellow",
    message: "Thank you for always believing in us, especially when our projects failed the night before submission! You taught us resilience."
  },
  {
    id: 2,
    author: "Saloni Rani",
    teacher: "All Teachers",
    color: "opt-pink",
    message: "Your AI lectures opened my eyes to what technology can truly do for humanity. You are my biggest inspiration!"
  },
  {
    id: 3,
    author: "Harshdeep",
    teacher: "All Teachers",
    color: "opt-blue",
    message: "I used to dread math, but your patience and humor made it my favorite lecture of the week. Thank you, sir!"
  },
  {
    id: 4,
    author: "Priya",
    teacher: "All Teachers",
    color: "opt-purple",
    message: "Your classes were never just about literature; they were lessons about empathy, love, and life. Happy Teacher's Day!"
  },
  {
    id: 5,
    author: "Ayush",
    teacher: "All Teachers",
    color: "opt-green",
    message: "Thank you for letting us make mistakes in the lab and teaching us that discovery is born from curiosity. 🚀"
  },
  {
    id: 6,
    author: "Lavi & Anshika",
    teacher: "All Teachers",
    color: "opt-yellow",
    message: "Your words of wisdom during tough times kept us grounded. We will forever cherish your guidance!"
  }
];

function initThankYouWall() {
  const wallContainer = document.getElementById('wall-grid');
  const messageForm = document.getElementById('student-message-form');
  const colorOptions = document.querySelectorAll('.color-option');
  let selectedColor = 'opt-yellow';

  if (!wallContainer) return;

  // Retrieve saved notes from localStorage
  function getStoredNotes() {
    try {
      const stored = localStorage.getItem('teachers_day_notes');
      return stored ? JSON.parse(stored) : defaultNotes;
    } catch (e) {
      return defaultNotes;
    }
  }

  function saveNotes(notes) {
    try {
      localStorage.setItem('teachers_day_notes', JSON.stringify(notes));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }

  function renderNotes() {
    const notes = getStoredNotes();
    wallContainer.innerHTML = '';

    notes.forEach((note, index) => {
      const card = document.createElement('div');
      card.className = `sticky-note ${note.color === 'opt-green' ? 'color-green' : ''}`;
      
      // Select tape or pin styling alternately
      const topDetail = index % 2 === 0 ? '<div class="sticky-note-pin"></div>' : '<div class="sticky-note-tape"></div>';

      card.innerHTML = `
        ${topDetail}
        <div class="sticky-message">“${escapeHTML(note.message)}”</div>
        <div class="sticky-footer">
          <span class="sticky-author">❤️ ${escapeHTML(note.author)}</span>
          <span class="sticky-teacher-tag">To: ${escapeHTML(note.teacher)}</span>
        </div>
      `;
      wallContainer.appendChild(card);
    });
  }

  function escapeHTML(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Color picker handling
  colorOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      colorOptions.forEach(c => c.classList.remove('selected'));
      opt.classList.add('selected');
      selectedColor = opt.getAttribute('data-color');
    });
  });

  // Handle new note submission
  if (messageForm) {
    messageForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('student-name');
      const teacherSelect = document.getElementById('target-teacher');
      const messageInput = document.getElementById('student-text');

      const name = nameInput.value.trim();
      const teacher = teacherSelect.value;
      const text = messageInput.value.trim();

      if (!name || !text) {
        showToast('Please fill in both your name and message! 📝');
        return;
      }

      const notes = getStoredNotes();
      const newNote = {
        id: Date.now(),
        author: name,
        teacher: teacher,
        color: selectedColor,
        message: text
      };

      notes.unshift(newNote); // Prepend to top of wall
      saveNotes(notes);
      renderNotes();

      // Reset inputs
      nameInput.value = '';
      messageInput.value = '';

      // Toast notification & celebration
      showToast('Thank you! Your heartfelt note has been posted on the wall ❤️✨');
      triggerWallSparkles();

      // Smooth scroll to newly added note on wall
      wallContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  renderNotes();
}

function showToast(message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span>🎓</span> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

function triggerWallSparkles() {
  for (let i = 0; i < 20; i++) {
    const star = document.createElement('div');
    star.innerHTML = ['✨', '🌟', '💖', '🎓'][Math.floor(Math.random() * 4)];
    star.style.position = 'fixed';
    star.style.left = `${Math.random() * 80 + 10}vw`;
    star.style.top = `${Math.random() * 50 + 30}vh`;
    star.style.fontSize = `${Math.random() * 20 + 16}px`;
    star.style.pointerEvents = 'none';
    star.style.zIndex = '99999';
    star.style.transition = 'all 1.2s ease-out';
    star.style.transform = 'scale(0.5)';
    star.style.opacity = '1';
    document.body.appendChild(star);

    requestAnimationFrame(() => {
      star.style.transform = `translateY(-60px) scale(${Math.random() + 0.8}) rotate(${Math.random() * 60 - 30}deg)`;
      star.style.opacity = '0';
    });

    setTimeout(() => star.remove(), 1200);
  }
}

document.addEventListener('DOMContentLoaded', initThankYouWall);
