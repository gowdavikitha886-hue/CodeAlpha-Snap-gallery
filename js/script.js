/**
 * SnapGallery - Interactive Gallery Script
 * Handles: gallery rendering, filtering, search, lightbox,
 * favorites, download, navigation, animations, and UI interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------
   * DATA: Gallery images (24 curated Unsplash photos)
   * -------------------------------------------------- */
  const galleryImages = [
    // Nature
    {
      id: 1,
      title: 'Misty Mountain Lake',
      category: 'nature',
      description: 'A serene alpine lake reflecting misty mountains at golden hour.',
      src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800&auto=format&fit=crop',
      alt: 'Misty mountain lake with trees and reflections'
    },
    {
      id: 2,
      title: 'Emerald Forest Path',
      category: 'nature',
      description: 'Sunlight filtering through a lush green forest trail.',
      src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop',
      alt: 'Sunlit green forest with tall trees'
    },
    {
      id: 3,
      title: 'Ocean Sunset Glow',
      category: 'nature',
      description: 'Waves kissing the shore under a dramatic sunset sky.',
      src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
      alt: 'Tropical beach sunset with ocean waves'
    },
    {
      id: 4,
      title: 'Lavender Fields',
      category: 'nature',
      description: 'Endless rows of blooming lavender under a soft summer sky.',
      src: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?q=80&w=800&auto=format&fit=crop',
      alt: 'Lavender field at sunset'
    },

    // Architecture
    {
      id: 5,
      title: 'Modern Glass Tower',
      category: 'architecture',
      description: 'A sleek glass skyscraper reaching into a clear blue sky.',
      src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=800&auto=format&fit=crop',
      alt: 'Modern glass skyscraper from below'
    },
    {
      id: 6,
      title: 'Spiral Staircase',
      category: 'architecture',
      description: 'An elegant spiral staircase showcasing geometric perfection.',
      src: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=800&auto=format&fit=crop',
      alt: 'Architectural spiral detail of a modern building'
    },
    {
      id: 7,
      title: 'Historic City Facade',
      category: 'architecture',
      description: 'Classic European architecture with timeless character and charm.',
      src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=800&auto=format&fit=crop',
      alt: 'City street with historic buildings'
    },
    {
      id: 8,
      title: 'Minimal Concrete Lines',
      category: 'architecture',
      description: 'Minimalist concrete architecture with bold shadows and lines.',
      src: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?q=80&w=800&auto=format&fit=crop',
      alt: 'Modern concrete building with geometric lines'
    },

    // Wildlife
    {
      id: 9,
      title: 'Majestic Lion',
      category: 'wildlife',
      description: 'A powerful lion resting in the golden savanna light.',
      src: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=800&auto=format&fit=crop',
      alt: 'Lion portrait in the wild'
    },
    {
      id: 10,
      title: 'Gentle Elephant',
      category: 'wildlife',
      description: 'An elephant wandering peacefully through its natural habitat.',
      src: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=800&auto=format&fit=crop',
      alt: 'Elephant in the wild'
    },
    {
      id: 11,
      title: 'Colorful Kingfisher',
      category: 'wildlife',
      description: 'A vibrant kingfisher perched gracefully on a branch.',
      src: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=800&auto=format&fit=crop',
      alt: 'Colorful bird perched on a branch'
    },
    {
      id: 12,
      title: 'Curious Red Fox',
      category: 'wildlife',
      description: 'A curious fox captured in a quiet, natural moment.',
      src: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?q=80&w=800&auto=format&fit=crop',
      alt: 'Red fox in nature'
    },

    // Travel
    {
      id: 13,
      title: 'Santorini Sunset',
      category: 'travel',
      description: 'Iconic white-washed buildings overlooking the Aegean Sea.',
      src: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=800&auto=format&fit=crop',
      alt: 'Santorini Greece white buildings and blue domes'
    },
    {
      id: 14,
      title: 'Tropical Paradise',
      category: 'travel',
      description: 'Crystal-clear waters and palm trees on a dreamy island escape.',
      src: 'https://images.unsplash.com/photo-1520454974749-611b7248ffdb?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1520454974749-611b7248ffdb?q=80&w=800&auto=format&fit=crop',
      alt: 'Tropical beach with palm trees and turquoise water'
    },
    {
      id: 15,
      title: 'Venice Canals',
      category: 'travel',
      description: 'A peaceful canal scene in the heart of romantic Venice.',
      src: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=800&auto=format&fit=crop',
      alt: 'Venice canal with bridge and buildings'
    },
    {
      id: 16,
      title: 'Mountain Road Trip',
      category: 'travel',
      description: 'An open road winding through breathtaking mountain scenery.',
      src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800&auto=format&fit=crop',
      alt: 'Scenic nature landscape with traveler viewpoint'
    },

    // Food
    {
      id: 17,
      title: 'Artisan Breakfast',
      category: 'food',
      description: 'A beautifully styled breakfast spread with fresh ingredients.',
      src: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=800&auto=format&fit=crop',
      alt: 'Avocado toast breakfast plate'
    },
    {
      id: 18,
      title: 'Gourmet Burger',
      category: 'food',
      description: 'A juicy gourmet burger crafted with premium ingredients.',
      src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
      alt: 'Gourmet burger with fresh toppings'
    },
    {
      id: 19,
      title: 'Fresh Berry Dessert',
      category: 'food',
      description: 'A delightful dessert topped with fresh seasonal berries.',
      src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=800&auto=format&fit=crop',
      alt: 'Strawberry cake dessert'
    },
    {
      id: 20,
      title: 'Italian Pasta',
      category: 'food',
      description: 'Homemade pasta served with rich sauce and fresh herbs.',
      src: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=800&auto=format&fit=crop',
      alt: 'Pasta dish with pesto and garnish'
    },

    // Technology
    {
      id: 21,
      title: 'Creative Workspace',
      category: 'technology',
      description: 'A clean, modern workspace designed for creativity and focus.',
      src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
      alt: 'Laptop on desk with code on screen'
    },
    {
      id: 22,
      title: 'Camera Craft',
      category: 'technology',
      description: 'Precision camera gear ready to capture the perfect shot.',
      src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop',
      alt: 'Professional camera on dark background'
    },
    {
      id: 23,
      title: 'Circuit Board Macro',
      category: 'technology',
      description: 'A macro look at the intricate beauty of modern electronics.',
      src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
      alt: 'Circuit board close up'
    },
    {
      id: 24,
      title: 'VR Experience',
      category: 'technology',
      description: 'Immersive virtual reality pushing the boundaries of innovation.',
      src: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=1600&auto=format&fit=crop',
      thumb: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=800&auto=format&fit=crop',
      alt: 'Person wearing VR headset'
    }
  ];

  /* --------------------------------------------------
   * STATE
   * -------------------------------------------------- */
  let activeFilter = 'all';
  let searchQuery = '';
  let visibleImages = [...galleryImages];
  let currentLightboxIndex = 0;
  let favorites = loadFavorites();

  /* --------------------------------------------------
   * DOM ELEMENTS
   * -------------------------------------------------- */
  const header = document.getElementById('header');
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const navLinks = document.querySelectorAll('.nav__link');

  const galleryGrid = document.getElementById('gallery-grid');
  const galleryEmpty = document.getElementById('gallery-empty');
  const galleryCount = document.getElementById('gallery-count');
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const resetFiltersBtn = document.getElementById('reset-filters');
  const favoritesFilterBtn = document.getElementById('favorites-filter');
  const favIndicator = document.getElementById('fav-indicator');
  const favCountEl = document.getElementById('fav-count');

  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxDescription = document.getElementById('lightbox-description');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxFav = document.getElementById('lightbox-fav');
  const lightboxDownload = document.getElementById('lightbox-download');
  const lightboxLoader = document.getElementById('lightbox-loader');

  const backToTop = document.getElementById('back-to-top');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterStatus = document.getElementById('newsletter-status');
  const footerFilterLinks = document.querySelectorAll('[data-footer-filter]');

  /* --------------------------------------------------
   * UTILITIES
   * -------------------------------------------------- */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  function loadFavorites() {
    try {
      const stored = JSON.parse(localStorage.getItem('snapgallery_favorites'));
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  }

  function saveFavorites() {
    localStorage.setItem('snapgallery_favorites', JSON.stringify(favorites));
  }

  function isFavorite(id) {
    return favorites.includes(id);
  }

  function updateFavCount() {
    const count = favorites.length;
    favCountEl.textContent = count;
    favCountEl.classList.toggle('show', count > 0);
    favIndicator.setAttribute('aria-label', count > 0 ? `Show favorites (${count})` : 'Show favorites');
  }

  function showStatus(el, message, type = 'success') {
    if (!el) return;
    el.textContent = message;
    el.className = `form__status ${type}` + (el.classList.contains('form__status--small') ? ' form__status--small' : '');
    setTimeout(() => {
      el.textContent = '';
      el.className = `form__status` + (el.id === 'newsletter-status' ? ' form__status--small' : '');
    }, 4000);
  }
  /* --------------------------------------------------
   * GALLERY RENDERING
   * -------------------------------------------------- */
  function getFilteredImages() {
    const query = searchQuery.trim().toLowerCase();

    return galleryImages.filter((img) => {
      const matchesFilter =
        activeFilter === 'all'
          ? true
          : activeFilter === 'favorites'
            ? isFavorite(img.id)
            : img.category === activeFilter;

      const matchesSearch =
        !query ||
        img.title.toLowerCase().includes(query) ||
        img.category.toLowerCase().includes(query) ||
        img.description.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }

  function renderGallery() {
    visibleImages = getFilteredImages();
    galleryGrid.innerHTML = '';

    if (visibleImages.length === 0) {
      galleryEmpty.classList.add('show');
      galleryCount.textContent = '0';
      return;
    }

    galleryEmpty.classList.remove('show');
    galleryCount.textContent = String(visibleImages.length);

    const fragment = document.createDocumentFragment();

    visibleImages.forEach((img, index) => {
      const card = document.createElement('article');
      card.className = 'gallery-card card-animate';
      card.dataset.id = String(img.id);
      card.dataset.index = String(index);
      card.dataset.category = img.category;
      card.style.animationDelay = `${Math.min(index * 0.04, 0.5)}s`;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open image: ${img.title}`);

      const liked = isFavorite(img.id);

      card.innerHTML = `
        <div class="gallery-card__media">
          <img
            class="gallery-card__img"
            src="${img.thumb}"
            alt="${escapeHTML(img.alt)}"
            loading="lazy"
            draggable="false"
          >
          <div class="gallery-card__top">
            <span class="gallery-card__category">${escapeHTML(img.category)}</span>
            <button
              class="gallery-card__like ${liked ? 'liked' : ''}"
              data-like-id="${img.id}"
              aria-label="${liked ? 'Remove from favorites' : 'Add to favorites'}"
              aria-pressed="${liked ? 'true' : 'false'}"
              title="${liked ? 'Remove from favorites' : 'Add to favorites'}"
            >
              <i class="${liked ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
          </div>
          <div class="gallery-card__overlay">
            <span class="gallery-card__view-btn">
              <i class="fa-solid fa-expand"></i>
              <span>View Image</span>
            </span>
          </div>
        </div>
        <div class="gallery-card__body">
          <h3 class="gallery-card__title">${escapeHTML(img.title)}</h3>
          <p class="gallery-card__meta">
            <i class="fa-solid fa-tag"></i>
            <span>${escapeHTML(capitalize(img.category))}</span>
          </p>
        </div>
      `;

      fragment.appendChild(card);
    });

    galleryGrid.appendChild(fragment);
    attachImageLoadHandlers();
  }

  function attachImageLoadHandlers() {
    const images = galleryGrid.querySelectorAll('.gallery-card__img');
    images.forEach((img) => {
      const markLoaded = () => {
        const media = img.closest('.gallery-card__media');
        if (media) media.classList.add('loaded');
      };
      if (img.complete) {
        markLoaded();
      } else {
        img.addEventListener('load', markLoaded, { once: true });
        img.addEventListener('error', markLoaded, { once: true });
      }
    });
  }

  /* --------------------------------------------------
   * FILTERING & SEARCH
   * -------------------------------------------------- */
  function setActiveFilter(filter) {
    activeFilter = filter;

    filterButtons.forEach((btn) => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    renderGallery();
  }

  function handleFilterClick(e) {
    const btn = e.target.closest('.filter-btn[data-filter]');
    if (!btn) return;
    setActiveFilter(btn.dataset.filter);
  }

  function handleSearchInput() {
    searchQuery = searchInput.value;
    searchClear.classList.toggle('show', searchQuery.trim().length > 0);
    renderGallery();
  }

  function clearSearch() {
    searchInput.value = '';
    searchQuery = '';
    searchClear.classList.remove('show');
    renderGallery();
    searchInput.focus();
  }

  function resetFilters() {
    searchInput.value = '';
    searchQuery = '';
    searchClear.classList.remove('show');
    setActiveFilter('all');
  }

  /* --------------------------------------------------
   * FAVORITES
   * -------------------------------------------------- */
  function toggleFavorite(id) {
    const numericId = Number(id);
    if (isFavorite(numericId)) {
      favorites = favorites.filter((favId) => favId !== numericId);
    } else {
      favorites.push(numericId);
    }
    saveFavorites();
    updateFavCount();

    // Update card buttons
    const cardBtn = galleryGrid.querySelector(`[data-like-id="${numericId}"]`);
    if (cardBtn) {
      const liked = isFavorite(numericId);
      cardBtn.classList.toggle('liked', liked);
      cardBtn.setAttribute('aria-pressed', String(liked));
      cardBtn.setAttribute('aria-label', liked ? 'Remove from favorites' : 'Add to favorites');
      cardBtn.title = liked ? 'Remove from favorites' : 'Add to favorites';
      const icon = cardBtn.querySelector('i');
      if (icon) {
        icon.className = `${liked ? 'fa-solid' : 'fa-regular'} fa-heart`;
      }
    }

    // If we're viewing the favorites filter, re-render to remove unliked items
    if (activeFilter === 'favorites') {
      renderGallery();
    }

    // Sync lightbox heart
    syncLightboxFav();
  }

  function syncLightboxFav() {
    if (!lightbox.classList.contains('open') || !visibleImages[currentLightboxIndex]) return;
    const current = visibleImages[currentLightboxIndex];
    const liked = isFavorite(current.id);
    lightboxFav.classList.toggle('liked', liked);
    lightboxFav.setAttribute('aria-pressed', String(liked));
    lightboxFav.title = liked ? 'Remove from favorites' : 'Add to favorites';
    lightboxFav.innerHTML = `<i class="${liked ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  }
  /* --------------------------------------------------
   * LIGHTBOX
   * -------------------------------------------------- */
  function openLightbox(index) {
    if (!visibleImages.length) return;
    currentLightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    // focus close button for accessibility
    requestAnimationFrame(() => lightboxClose.focus({ preventScroll: true }));
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    // Stop loading image
    lightboxImage.src = '';
    lightboxImage.classList.remove('loaded', 'fade-out');
  }

  function updateLightboxContent() {
    const item = visibleImages[currentLightboxIndex];
    if (!item) return;

    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.category;
    lightboxDescription.textContent = item.description;
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${visibleImages.length}`;

    // Loader + fade
    lightboxLoader.classList.add('show');
    lightboxImage.classList.remove('loaded');
    lightboxImage.classList.add('fade-out');

    // Preload image
    const newSrc = item.src;
    const preloader = new Image();
    preloader.onload = () => {
      // Only apply if this is still the current image
      if (visibleImages[currentLightboxIndex] && visibleImages[currentLightboxIndex].id === item.id) {
        lightboxImage.src = newSrc;
        lightboxImage.alt = item.alt;
        lightboxImage.classList.remove('fade-out');
        // small delay to allow transition
        requestAnimationFrame(() => {
          lightboxImage.classList.add('loaded');
          lightboxLoader.classList.remove('show');
        });
      }
    };
    preloader.onerror = () => {
      if (visibleImages[currentLightboxIndex] && visibleImages[currentLightboxIndex].id === item.id) {
        lightboxImage.src = newSrc;
        lightboxImage.alt = item.alt;
        lightboxImage.classList.remove('fade-out');
        lightboxImage.classList.add('loaded');
        lightboxLoader.classList.remove('show');
      }
    };
    preloader.src = newSrc;

    syncLightboxFav();
  }

  function showNextImage() {
    if (!visibleImages.length) return;
    currentLightboxIndex = (currentLightboxIndex + 1) % visibleImages.length;
    updateLightboxContent();
  }

  function showPrevImage() {
    if (!visibleImages.length) return;
    currentLightboxIndex = (currentLightboxIndex - 1 + visibleImages.length) % visibleImages.length;
    updateLightboxContent();
  }

  function downloadCurrentImage() {
    const item = visibleImages[currentLightboxIndex];
    if (!item) return;

    const btn = lightboxDownload;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    btn.disabled = true;

    // Fetch the image as a blob to force download (cross-origin friendly for Unsplash)
    fetch(item.src)
      .then((res) => {
        if (!res.ok) throw new Error('Network error');
        return res.blob();
      })
      .then((blob) => {
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const safeName = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        link.href = blobUrl;
        link.download = `snapgallery-${safeName}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(blobUrl);
      })
      .catch(() => {
        // Fallback: open in a new tab
        window.open(item.src, '_blank', 'noopener');
      })
      .finally(() => {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
      });
  }

  /* --------------------------------------------------
   * EVENT LISTENERS
   * -------------------------------------------------- */

  // --- Mobile nav ---
  function openNav() {
    navMenu.classList.add('show');
    header.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
  }
  function closeNav() {
    navMenu.classList.remove('show');
    header.classList.remove('menu-open');
    // only restore scroll if lightbox isn't open
    if (!lightbox.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  navToggle.addEventListener('click', openNav);
  navClose.addEventListener('click', closeNav);

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeNav();
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.classList.contains('show')) return;
    const withinMenu = navMenu.contains(e.target);
    const withinToggle = navToggle.contains(e.target);
    if (!withinMenu && !withinToggle) closeNav();
  });

  // --- Header scroll & active link ---
  function handleScroll() {
    const scrolled = window.scrollY > 40;
    header.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('show', window.scrollY > 600);
    updateActiveNavLink();
  }

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav__link[href="#${id}"]`);
      if (!link) return;

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // --- Filters ---
  document.getElementById('filter-buttons').addEventListener('click', handleFilterClick);

  // --- Search ---
  searchInput.addEventListener('input', debounce(handleSearchInput, 200));
  searchClear.addEventListener('click', clearSearch);

  // --- Reset filters (empty state button) ---
  resetFiltersBtn.addEventListener('click', resetFilters);

  // --- Favorites indicator in nav ---
  favIndicator.addEventListener('click', () => {
    // Toggle favorites filter: if already active, go back to all
    if (activeFilter === 'favorites') {
      setActiveFilter('all');
    } else {
      setActiveFilter('favorites');
      // scroll to gallery
      document.getElementById('gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // --- Gallery card click (event delegation) ---
  galleryGrid.addEventListener('click', (e) => {
    const likeBtn = e.target.closest('[data-like-id]');
    if (likeBtn) {
      e.preventDefault();
      e.stopPropagation();
      toggleFavorite(likeBtn.dataset.likeId);
      return;
    }

    const card = e.target.closest('.gallery-card');
    if (!card) return;
    const index = Number(card.dataset.index);
    if (!Number.isNaN(index)) openLightbox(index);
  });

  // Keyboard activation for cards
  galleryGrid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const likeBtn = e.target.closest('[data-like-id]');
    if (likeBtn) return; // let button handle itself
    const card = e.target.closest('.gallery-card');
    if (!card) return;
    e.preventDefault();
    const index = Number(card.dataset.index);
    if (!Number.isNaN(index)) openLightbox(index);
  });

  // --- Lightbox controls ---
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', showNextImage);
  lightboxPrev.addEventListener('click', showPrevImage);
  lightboxBackdrop.addEventListener('click', closeLightbox);

  lightboxFav.addEventListener('click', () => {
    const item = visibleImages[currentLightboxIndex];
    if (item) toggleFavorite(item.id);
  });

  lightboxDownload.addEventListener('click', downloadCurrentImage);

  // --- Keyboard navigation ---
  document.addEventListener('keydown', (e) => {
    // Lightbox keyboard controls
    if (lightbox.classList.contains('open')) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNextImage();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrevImage();
        return;
      }
      // Trap focus within lightbox (basic)
      if (e.key === 'Tab') {
        trapFocus(e, lightbox);
      }
      return;
    }

    // Close mobile menu on Escape
    if (e.key === 'Escape' && navMenu.classList.contains('show')) {
      closeNav();
      navToggle.focus();
    }
  });

  function trapFocus(e, container) {
    const focusable = container.querySelectorAll(
      'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const focusableArr = Array.from(focusable).filter((el) => el.offsetParent !== null);
    if (focusableArr.length === 0) return;
    const first = focusableArr[0];
    const last = focusableArr[focusableArr.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
  /* --------------------------------------------------
   * BACK TO TOP
   * -------------------------------------------------- */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* --------------------------------------------------
   * CONTACT FORM (demo handling)
   * -------------------------------------------------- */
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      showStatus(formStatus, 'Please fill in all fields.', 'error');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      showStatus(formStatus, 'Please enter a valid email address.', 'error');
      return;
    }

    // Simulate send (no backend in this static project)
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending...</span><i class="fa-solid fa-spinner fa-spin"></i>';

    setTimeout(() => {
      showStatus(formStatus, `Thank you, ${name}! Your message has been received.`, 'success');
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Send Message</span><i class="fa-solid fa-paper-plane"></i>';
    }, 900);
  });

  /* --------------------------------------------------
   * NEWSLETTER FORM (demo handling)
   * -------------------------------------------------- */
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    const email = input.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailOk) {
      showStatus(newsletterStatus, 'Please enter a valid email.', 'error');
      return;
    }

    showStatus(newsletterStatus, 'Thanks for subscribing!', 'success');
    newsletterForm.reset();
  });

  /* --------------------------------------------------
   * FOOTER CATEGORY LINKS
   * -------------------------------------------------- */
  footerFilterLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const filter = link.dataset.footerFilter;
      if (filter) {
        setActiveFilter(filter);
        document.getElementById('gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* --------------------------------------------------
   * SMOOTH SCROLL FOR IN-PAGE ANCHORS (fallback/enhancement)
   * -------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      // Let the browser handle it via CSS scroll-behavior in most cases,
      // but ensure offset for fixed header is respected via scroll-margin-top (CSS).
      // For footer filter links we handle separately above.
      if (this.hasAttribute('data-footer-filter')) return;
    });
  });

  /* --------------------------------------------------
   * SCROLL REVEAL ANIMATIONS (IntersectionObserver)
   * -------------------------------------------------- */
  function initReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    // Show hero elements immediately with a slight stagger
    const heroReveals = document.querySelectorAll('.hero .reveal');
    heroReveals.forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 150 + i * 150);
    });

    // Observe the rest
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => {
      if (el.closest('.hero')) return; // hero handled above
      observer.observe(el);
    });
  }

  /* --------------------------------------------------
   * INIT
   * -------------------------------------------------- */
  function init() {
    // Set footer year
    document.getElementById('current-year').textContent = String(new Date().getFullYear());

    // Initial render
    updateFavCount();
    renderGallery();
    handleScroll();
    initReveal();

    // Mark header state on load
    if (window.scrollY > 40) header.classList.add('scrolled');
  }

  init();
});
