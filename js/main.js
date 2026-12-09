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
  let targetScale = 1;
  let currentScale = 1;
  let initialized = false;

  function animate() {
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    currentScale += (targetScale - currentScale) * 0.25;

    cursor.style.transform = `translate3d(${currentX - 4}px, ${currentY - 12}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;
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

    const isCard = e.target.closest('.work-card');
    const isInteractive = e.target.closest('a, button, .btn, [role="button"]');

    cursor.classList.toggle('is-card', Boolean(isCard));
    cursor.classList.toggle('is-button', !isCard && Boolean(isInteractive));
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

function initMasonryGrid() {
  const grid = document.querySelector('.works-grid');
  if (!grid) return;

  function resizeCards() {
    const cards = grid.querySelectorAll('.work-card');
    cards.forEach((card) => {
      if (card.hidden) return;
      const contentHeight = card.getBoundingClientRect().height;
      const rowSpan = Math.ceil(contentHeight + 16);
      card.style.gridRowEnd = `span ${rowSpan}`;
    });
  }

  grid.querySelectorAll('img').forEach((img) => {
    if (img.complete) {
      resizeCards();
    } else {
      img.addEventListener('load', resizeCards);
    }
  });

  window.addEventListener('resize', resizeCards);
  resizeCards();
}

initMasonryGrid();

function initTabs() {
  const navButtons = document.querySelectorAll('.sidebar-nav [data-tab]');
  const panels = document.querySelectorAll('.tab-panel');
  if (!navButtons.length || !panels.length) return;

  function activateTab(tabId) {
    navButtons.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-current', isMatch ? 'page' : 'false');
    });

    panels.forEach((panel) => {
      const isMatch = panel.id === tabId;
      panel.hidden = !isMatch;
      panel.classList.toggle('is-active', isMatch);
    });

    if (tabId === 'tab-work') {
      window.dispatchEvent(new Event('resize'));
    }

    if (window.innerWidth <= 1024) {
      const main = document.querySelector('.main-content');
      const nav = document.querySelector('.sidebar-nav');
      if (main && nav && nav.classList.contains('is-stuck')) {
        const top = main.getBoundingClientRect().top + window.scrollY - nav.offsetHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.tab);
    });
  });
}

initTabs();

document.addEventListener('dragstart', (event) => {
  if (event.target.tagName === 'IMG') {
    event.preventDefault();
  }
});