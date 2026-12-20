import { initProjects } from './render-projects.js';

function updateClock() {
  const clockEl = document.getElementById('local-clock');
  if (!clockEl) return;

  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    hour: '2-digit',
    minute: '2-digit',
  });
}

updateClock();
setInterval(updateClock, 1000);

function initCustomCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.innerHTML = `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
    </svg>
  `;
  document.body.appendChild(cursor);

  let targetX = -100;
  let targetY = -100;
  let currentX = -100;
  let currentY = -100;
  let targetOffsetX = -6;
  let targetOffsetY = -16;
  let currentOffsetX = -6;
  let currentOffsetY = -16;
  let targetScale = 1;
  let currentScale = 1;
  let initialized = false;

  function animate() {
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    currentOffsetX += (targetOffsetX - currentOffsetX) * 0.2;
    currentOffsetY += (targetOffsetY - currentOffsetY) * 0.2;
    currentScale += (targetScale - currentScale) * 0.25;

    cursor.style.transform = `translate3d(${(currentX + currentOffsetX).toFixed(2)}px, ${(currentY + currentOffsetY).toFixed(2)}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);

  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;

    if (!initialized) {
      currentX = targetX;
      currentY = targetY;
      initialized = true;
    }

    cursor.classList.add('is-visible');

    const isCard = e.target.closest('.work-card, .project-related-card');
    const isInteractive = e.target.closest('a, button, .btn, [role="button"], .project-hero-media, .project-shot, .lightbox-img');

    cursor.classList.toggle('is-card', Boolean(isCard));
    cursor.classList.toggle('is-button', !isCard && Boolean(isInteractive));

    if (isCard || isInteractive) {
      targetOffsetX = -8;
      targetOffsetY = -24;
    } else {
      targetOffsetX = -6;
      targetOffsetY = -16;
    }
  });

  document.documentElement.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible');
  });

  document.addEventListener('mousedown', () => {
    if (cursor.classList.contains('is-card')) {
      targetScale = 0.875;
    } else if (cursor.classList.contains('is-button')) {
      targetScale = 0.75;
    } else {
      targetScale = 0.68;
    }
  });

  document.addEventListener('mouseup', () => {
    targetScale = 1;
  });

  window.addEventListener('blur', () => {
    targetScale = 1;
  });
}

initCustomCursor();
initProjects();

function initMagneticCards() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cards = document.querySelectorAll('.work-card');
  if (!cards.length) return;

  cards.forEach((card) => {
    let targetX = 0, targetY = 0, targetRX = 0, targetRY = 0, targetScale = 1;
    let currentX = 0, currentY = 0, currentRX = 0, currentRY = 0, currentScale = 1;
    let rafId = null;

    function update() {
      currentX += (targetX - currentX) * 0.10;
      currentY += (targetY - currentY) * 0.10;
      currentRX += (targetRX - currentRX) * 0.10;
      currentRY += (targetRY - currentRY) * 0.10;
      currentScale += (targetScale - currentScale) * 0.10;

      card.style.transform = `perspective(1000px) translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) rotateX(${currentRX.toFixed(2)}deg) rotateY(${currentRY.toFixed(2)}deg) scale3d(${currentScale.toFixed(4)}, ${currentScale.toFixed(4)}, 1)`;

      const isSettled =
        Math.abs(targetX - currentX) < 0.01 &&
        Math.abs(targetY - currentY) < 0.01 &&
        Math.abs(targetRX - currentRX) < 0.01 &&
        Math.abs(targetRY - currentRY) < 0.01 &&
        Math.abs(targetScale - currentScale) < 0.0005;

      if (!isSettled) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = null;
      }
    }

    function startLoop() {
      if (!rafId) rafId = requestAnimationFrame(update);
    }

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;

      // Magnetismo
      targetX = normX * 12;
      targetY = normY * 12;

      // Inclinação 3D
      targetRY = normX * 1;
      targetRX = -normY * 1;

      // Escala
      targetScale = 1.01;

      startLoop();
    });

    card.addEventListener('mouseleave', () => {
      targetX = 0;
      targetY = 0;
      targetRX = 0;
      targetRY = 0;
      targetScale = 1;
      startLoop();
    });
  });
}

initMagneticCards();

function initStickyMobileNav() {
  const nav = document.querySelector('.sidebar-nav');
  if (!nav) return;

  const sentinel = document.createElement('div');
  sentinel.className = 'sidebar-nav-sentinel';
  sentinel.style.display = 'none';
  nav.parentNode.insertBefore(sentinel, nav);

  function updateSticky() {
    if (window.innerWidth > 1024) {
      nav.classList.remove('is-stuck');
      sentinel.style.display = 'none';
      return;
    }

    const triggerEl = nav.classList.contains('is-stuck') ? sentinel : nav;
    const shouldStick = triggerEl.getBoundingClientRect().top <= 0;

    if (shouldStick && !nav.classList.contains('is-stuck')) {
      sentinel.style.height = `${nav.offsetHeight}px`;
      sentinel.style.display = 'block';
      nav.classList.add('is-stuck');
    } else if (!shouldStick && nav.classList.contains('is-stuck')) {
      nav.classList.remove('is-stuck');
      sentinel.style.display = 'none';
    }
  }

  window.addEventListener('scroll', updateSticky, { passive: true });
  window.addEventListener('resize', updateSticky);
  updateSticky();
}

initStickyMobileNav();

function initTabs() {
  const navButtons = document.querySelectorAll('.sidebar-nav [data-tab]');
  const tabTriggers = document.querySelectorAll('[data-tab]');
  const panels = document.querySelectorAll('.tab-panel');
  const footer = document.querySelector('.site-footer');
  if (!tabTriggers.length || !panels.length) return;

  let isTransitioning = false;

  function activateTab(tabId) {
    const currentPanel = document.querySelector('.tab-panel.is-active');
    const nextPanel = document.getElementById(tabId);
    if (!nextPanel || isTransitioning) return;

    // Se já estiver na página clicada, rola suavemente para o topo dela
    if (currentPanel === nextPanel) {
      if (window.innerWidth <= 1024) {
        const main = document.querySelector('.main-content');
        const nav = document.querySelector('.sidebar-nav');
        if (main && nav && nav.classList.contains('is-stuck')) {
          const top = main.getBoundingClientRect().top + window.scrollY - nav.offsetHeight;
          window.scrollTo({ top, behavior: 'smooth' });
          return;
        }
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    isTransitioning = true;

    // Atualiza o estado ativo no menu imediatamente
    navButtons.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-current', isMatch ? 'page' : 'false');
    });

    // 1. Fade-out do conteúdo atual
    if (currentPanel) {
      currentPanel.classList.remove('is-entering');
      currentPanel.classList.add('is-leaving');
    }
    if (footer) {
      footer.classList.remove('is-entering');
      footer.classList.add('is-leaving');
    }

    setTimeout(() => {
      // 2. Troca as abas invisíveis e reposiciona o scroll
      if (currentPanel) {
        currentPanel.hidden = true;
        currentPanel.classList.remove('is-active', 'is-leaving');
      }

      nextPanel.hidden = false;
      nextPanel.classList.add('is-active', 'is-entering');

      if (footer) {
        footer.classList.remove('is-leaving');
        // Reinicia a animação do footer
        void footer.offsetWidth;
        footer.classList.add('is-entering');
      }

      if (tabId === 'tab-work') {
        window.dispatchEvent(new Event('resize'));
      }

      if (window.innerWidth <= 1024) {
        const main = document.querySelector('.main-content');
        const nav = document.querySelector('.sidebar-nav');
        if (main && nav && nav.classList.contains('is-stuck')) {
          const top = main.getBoundingClientRect().top + window.scrollY - nav.offsetHeight;
          window.scrollTo({ top, behavior: 'auto' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }

      // 3. Limpa as classes ao final da entrada
      setTimeout(() => {
        nextPanel.classList.remove('is-entering');
        if (footer) footer.classList.remove('is-entering');
        isTransitioning = false;
      }, 380);
    }, 180);
  }

  tabTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      activateTab(trigger.dataset.tab);
    });
  });
}

initTabs();

document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

document.addEventListener('dragstart', (event) => {
  if (event.target.tagName === 'IMG') {
    event.preventDefault();
  }
});

document.addEventListener('click', (e) => {
  if (e.detail === 0) return;
  const btn = e.target.closest('.btn');
  if (btn) btn.blur();
});

function initOverlays() {
  const openTriggers = document.querySelectorAll('[data-open-overlay]');
  if (!openTriggers.length) return;

  function openOverlay(overlay) {
    if (!overlay || !overlay.hidden) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`);

    overlay.hidden = false;
    document.documentElement.classList.add('has-overlay');
    document.body.classList.add('has-overlay');

    void overlay.offsetWidth;
    overlay.classList.add('is-open');

    const panel = overlay.querySelector('.overlay-panel');
    if (panel) panel.scrollTop = 0;
  }

  function closeOverlay(overlay) {
    if (!overlay || overlay.hidden) return;

    overlay.classList.remove('is-open');

    const duration = window.innerWidth <= 768 ? 350 : 400;
    setTimeout(() => {
      overlay.hidden = true;
      if (!document.querySelector('.overlay.is-open')) {
        document.documentElement.classList.remove('has-overlay');
        document.body.classList.remove('has-overlay');
        document.documentElement.style.removeProperty('--scrollbar-width');
      }
    }, duration);
  }

  openTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = trigger.dataset.openOverlay;
      const overlay = document.getElementById(targetId);
      openOverlay(overlay);
    });
  });

  document.querySelectorAll('.overlay').forEach((overlay) => {
    overlay.querySelectorAll('[data-close-overlay]').forEach((closer) => {
      closer.addEventListener('click', () => closeOverlay(overlay));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.querySelector('.lightbox.is-open')) return;
      const openOverlayEl = document.querySelector('.overlay.is-open');
      if (openOverlayEl) closeOverlay(openOverlayEl);
    }
  });
}

initOverlays();

function initCopyButtons() {
  const copyButtons = document.querySelectorAll('[data-copy]');
  if (!copyButtons.length) return;

  copyButtons.forEach((btn) => {
    const originalText = btn.textContent.trim();
    let timeoutId = null;

    btn.addEventListener('click', async () => {
      const textToCopy = btn.dataset.copy;
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        btn.textContent = 'Copiado!';

        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      } catch {
        btn.textContent = 'Erro ao copiar';
      }
    });
  });
}

initCopyButtons();

function initLightbox() {
  const lightbox = document.getElementById('shot-lightbox');
  if (!lightbox) return;

  const stage = lightbox.querySelector('.lightbox-stage');
  const imgEl = lightbox.querySelector('.lightbox-img');
  const prevBtn = lightbox.querySelector('[data-prev-lightbox]');
  const nextBtn = lightbox.querySelector('[data-next-lightbox]');

  const RUBBER_RESISTANCE = 0.35;
  const SWIPE_VISUAL_FACTOR = 0.25;

  function getZoomScale() {
    return window.innerWidth <= 768 ? 2.75 : 1.75;
  }

  let currentShots = [];
  let currentIndex = 0;

  let isZoomed = false;
  let originX = 0.5;
  let originY = 0.5;
  let panX = 0;
  let panY = 0;

  let isPointerDown = false;
  let hasMoved = false;
  let startX = 0;
  let startY = 0;
  let lastDeltaX = 0;
  let lastDeltaY = 0;

  imgEl.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'transform') {
      imgEl.classList.remove('is-zooming');
    }
  });

  function getPanBounds() {
    const zoomScale = getZoomScale();
    const stageStyle = getComputedStyle(stage);
    const padX = parseFloat(stageStyle.paddingLeft) + parseFloat(stageStyle.paddingRight);
    const padY = parseFloat(stageStyle.paddingTop) + parseFloat(stageStyle.paddingBottom);

    const containerW = stage.clientWidth - padX;
    const containerH = stage.clientHeight - padY;

    const baseW = imgEl.offsetWidth;
    const baseH = imgEl.offsetHeight;
    const scaledW = baseW * zoomScale;
    const scaledH = baseH * zoomScale;

    let minX = 0;
    let maxX = 0;
    if (scaledW > containerW) {
      minX = originX * baseW * (zoomScale - 1) + (containerW + baseW) / 2 - scaledW;
      maxX = originX * baseW * (zoomScale - 1) - (containerW - baseW) / 2;
    }

    let minY = 0;
    let maxY = 0;
    if (scaledH > containerH) {
      minY = originY * baseH * (zoomScale - 1) + (containerH + baseH) / 2 - scaledH;
      maxY = originY * baseH * (zoomScale - 1) - (containerH - baseH) / 2;
    }

    return { minX, maxX, minY, maxY };
  }

  function applyElastic(value, min, max) {
    if (value < min) return min + (value - min) * RUBBER_RESISTANCE;
    if (value > max) return max + (value - max) * RUBBER_RESISTANCE;
    return value;
  }

  function elasticPan(x, y) {
    const { minX, maxX, minY, maxY } = getPanBounds();
    return {
      x: applyElastic(x, minX, maxX),
      y: applyElastic(y, minY, maxY),
    };
  }

  function clampPan(x, y) {
    const { minX, maxX, minY, maxY } = getPanBounds();
    return {
      x: Math.min(maxX, Math.max(minX, x)),
      y: Math.min(maxY, Math.max(minY, y)),
    };
  }

  function applyPan(x, y) {
    imgEl.style.setProperty('--lb-x', `${x}px`);
    imgEl.style.setProperty('--lb-y', `${y}px`);
  }

  function resetTransform(keepOrigin = false) {
    if (isZoomed) {
      imgEl.classList.add('is-zooming');
    }

    isZoomed = false;
    panX = 0;
    panY = 0;
    imgEl.classList.remove('is-zoomed', 'is-dragging');
    imgEl.style.removeProperty('--lb-scale');
    applyPan(0, 0);

    if (!keepOrigin) {
      originX = 0.5;
      originY = 0.5;
      imgEl.style.transformOrigin = 'center center';
    }
  }

  function renderShot() {
    const activeImg = currentShots[currentIndex];
    if (!activeImg) return;

    resetTransform();
    imgEl.src = activeImg.currentSrc || activeImg.src;
    imgEl.alt = activeImg.alt || '';

    const hasMultiple = currentShots.length > 1;
    prevBtn.hidden = !hasMultiple;
    nextBtn.hidden = !hasMultiple;
  }

  function openLightbox(shots, index) {
    currentShots = shots;
    currentIndex = index;
    renderShot();

    lightbox.hidden = false;
    void lightbox.offsetWidth;
    lightbox.classList.add('is-open');
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.classList.remove('is-open');

    setTimeout(() => {
      lightbox.hidden = true;
      imgEl.src = '';
      resetTransform();
    }, 250);
  }

  function showPrev() {
    if (currentShots.length <= 1) return;
    currentIndex = (currentIndex - 1 + currentShots.length) % currentShots.length;
    renderShot();
  }

  function showNext() {
    if (currentShots.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentShots.length;
    renderShot();
  }

  function toggleZoom(clientX, clientY) {
    imgEl.classList.add('is-zooming');

    if (isZoomed) {
      resetTransform(true);
      return;
    }

    const zoomScale = getZoomScale();
    const rect = imgEl.getBoundingClientRect();
    originX = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    originY = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));

    isZoomed = true;
    const initial = clampPan(0, 0);
    panX = initial.x;
    panY = initial.y;

    imgEl.style.transformOrigin = `${(originX * 100).toFixed(1)}% ${(originY * 100).toFixed(1)}%`;
    imgEl.style.setProperty('--lb-scale', String(zoomScale));
    applyPan(panX, panY);
    imgEl.classList.add('is-zoomed');
  }

  // Abre o lightbox ao clicar em qualquer shot
  document.addEventListener('click', (e) => {
    const shot = e.target.closest('.project-shot, .project-hero-media');
    if (!shot) return;

    const clickedImg = shot.querySelector('img');
    if (!clickedImg) return;

    const scope = shot.closest('.overlay-body') || document;
    const allShots = Array.from(scope.querySelectorAll('.project-hero-media img, .project-shot img'));
    const index = allShots.indexOf(clickedImg);

    openLightbox(allShots, Math.max(0, index));
  });

  // Swipe sutil + arraste elástico no zoom + clique para zoom
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    isPointerDown = true;
    hasMoved = false;
    startX = e.clientX;
    startY = e.clientY;
    lastDeltaX = 0;
    lastDeltaY = 0;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!hasMoved && Math.hypot(dx, dy) > 8) {
      hasMoved = true;
      imgEl.classList.add('is-dragging');
    }

    if (!hasMoved) return;

    lastDeltaX = dx;
    lastDeltaY = dy;

    if (isZoomed) {
      const next = elasticPan(panX + dx, panY + dy);
      applyPan(next.x, next.y);
    } else if (currentShots.length > 1) {
      applyPan(dx * SWIPE_VISUAL_FACTOR, 0);
    }
  });

  function handlePointerEnd(e) {
    if (!isPointerDown) return;
    isPointerDown = false;
    imgEl.classList.remove('is-dragging');

    if (!hasMoved) {
      if (e.target === imgEl) {
        toggleZoom(e.clientX, e.clientY);
      } else if (e.target.closest('[data-close-lightbox]')) {
        closeLightbox();
      }
      return;
    }

    if (isZoomed) {
      const finalPan = clampPan(panX + lastDeltaX, panY + lastDeltaY);
      panX = finalPan.x;
      panY = finalPan.y;
      applyPan(panX, panY);
    } else {
      const swipeThreshold = 50;
      if (lastDeltaX <= -swipeThreshold && currentShots.length > 1) {
        showNext();
      } else if (lastDeltaX >= swipeThreshold && currentShots.length > 1) {
        showPrev();
      } else {
        applyPan(0, 0);
      }
    }
  }

  window.addEventListener('pointerup', handlePointerEnd);
  window.addEventListener('pointercancel', handlePointerEnd);

  window.addEventListener('resize', () => {
    if (!isZoomed) return;
    imgEl.style.setProperty('--lb-scale', String(getZoomScale()));
    const clamped = clampPan(panX, panY);
    panX = clamped.x;
    panY = clamped.y;
    applyPan(panX, panY);
  });

  lightbox.querySelectorAll('[data-close-lightbox]').forEach((closer) => {
    if (closer === stage) return;
    closer.addEventListener('click', closeLightbox);
  });

  prevBtn.addEventListener('click', showPrev);
  nextBtn.addEventListener('click', showNext);

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });
}

initLightbox();