// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Project category filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// Project detail page slider
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.querySelector('.slider-dots');

if (slides.length > 0) {
  let currentSlide = 0;
  let autoplayTimer = null;

  const updateSlider = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
    });
    if (dotsContainer) {
      dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }
  };

  if (dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => {
        updateSlider(i);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    });
  }

  window.nextSlide = () => {
    updateSlider(currentSlide + 1);
    resetAutoplay();
  };

  window.prevSlide = () => {
    updateSlider(currentSlide - 1);
    resetAutoplay();
  };

  const resetAutoplay = () => {
    clearInterval(autoplayTimer);
    if (slides.length > 1) {
      autoplayTimer = setInterval(() => updateSlider(currentSlide + 1), 4000);
    }
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') window.nextSlide();
    if (e.key === 'ArrowLeft') window.prevSlide();
  });

  updateSlider(0);
  resetAutoplay();
}

// Compact floating preview for project thumbnails on home page
const thumbImages = document.querySelectorAll('.project-thumb img');
if (thumbImages.length > 0) {
  const backdrop = document.createElement('div');
  backdrop.className = 'img-preview-backdrop';
  backdrop.innerHTML = `
    <div class="img-preview-card">
      <button type="button" class="img-preview-close" aria-label="Close">&times;</button>
      <button type="button" class="img-preview-prev" aria-label="Previous">&#10094;</button>
      <img src="" alt="Preview" />
      <button type="button" class="img-preview-next" aria-label="Next">&#10095;</button>
    </div>
  `;
  document.body.appendChild(backdrop);

  const previewImg = backdrop.querySelector('img');
  const closeBtn = backdrop.querySelector('.img-preview-close');
  const prevBtn = backdrop.querySelector('.img-preview-prev');
  const nextBtn = backdrop.querySelector('.img-preview-next');

  let currentGroup = [];
  let currentIndex = 0;

  const showPreviewAt = (index) => {
    currentIndex = (index + currentGroup.length) % currentGroup.length;
    previewImg.src = currentGroup[currentIndex].src;
    previewImg.alt = currentGroup[currentIndex].alt;
    const hasMultiple = currentGroup.length > 1;
    prevBtn.style.display = hasMultiple ? 'flex' : 'none';
    nextBtn.style.display = hasMultiple ? 'flex' : 'none';
  };

  const closePreview = () => backdrop.classList.remove('open');

  thumbImages.forEach((img) => {
    img.addEventListener('click', () => {
      const container = img.closest('.project-thumb');
      currentGroup = Array.from(container.querySelectorAll('img'));
      showPreviewAt(currentGroup.indexOf(img));
      backdrop.classList.add('open');
    });
  });

  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showPreviewAt(currentIndex - 1);
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showPreviewAt(currentIndex + 1);
  });

  closeBtn.addEventListener('click', closePreview);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePreview();
  });
  document.addEventListener('keydown', (e) => {
    if (!backdrop.classList.contains('open')) return;
    if (e.key === 'Escape') closePreview();
    if (e.key === 'ArrowRight' && currentGroup.length > 1) showPreviewAt(currentIndex + 1);
    if (e.key === 'ArrowLeft' && currentGroup.length > 1) showPreviewAt(currentIndex - 1);
  });
}

