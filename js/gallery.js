/**
 * MEMORIES GALLERY & LIGHTBOX
 * Masonry gallery click-to-open, fullscreen preview, next/prev navigation
 */

const galleryPhotos = [
  {
    src: 'assets/images/memories/annual fest.jpeg',
    title: 'Annual Fest Memories',
    tag: 'Annual Fest',
    desc: 'A day full of laughter, performances, and unforgettable moments we shared together at the annual fest.'
  },
  {
    src: 'assets/images/memories/annual fest 2.jpeg',
    title: 'Annual Fest — Part II',
    tag: 'Annual Fest',
    desc: 'More smiles, more energy, and a whole lot of love — the annual fest that made us one family.'
  },
  {
    src: 'assets/images/memories/grp.jpeg',
    title: 'Together We Stood',
    tag: 'Group Memories',
    desc: 'United as a class, bonded by shared challenges and the guidance of teachers who believed in each of us.'
  },
  {
    src: 'assets/images/memories/grp 2.jpeg',
    title: 'Our Classroom Family',
    tag: 'Group Memories',
    desc: 'Every face in this frame holds a story — stories written under the caring eyes of our wonderful teachers.'
  },
  {
    src: 'assets/images/memories/visit 1.jpeg',
    title: 'Learning Beyond Walls',
    tag: 'Educational Visit',
    desc: 'Field visits that turned textbook knowledge into real experiences — made possible by our teachers\' vision.'
  },
  {
    src: 'assets/images/memories/visit 2.jpeg',
    title: 'Exploring The World Together',
    tag: 'Educational Visit',
    desc: 'Side by side with our teachers and friends, exploring, discovering, and growing together.'
  }
];

let currentPhotoIndex = 0;

function initGalleryLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (!lightbox) return;

  function updateLightbox(index) {
    currentPhotoIndex = (index + galleryPhotos.length) % galleryPhotos.length;
    const photo = galleryPhotos[currentPhotoIndex];
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.title;
    lightboxTitle.textContent = photo.title;
    lightboxDesc.textContent = photo.desc;
  }

  function openLightbox(index) {
    updateLightbox(index);
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => updateLightbox(currentPhotoIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => updateLightbox(currentPhotoIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') updateLightbox(currentPhotoIndex - 1);
    if (e.key === 'ArrowRight') updateLightbox(currentPhotoIndex + 1);
  });
}

document.addEventListener('DOMContentLoaded', initGalleryLightbox);
