import { projects } from './projects/index.js';

const TYPOGRAPHY_PHRASES = [
  'Um pequeno jabuti xereta viu dez cegonhas felizes.',
  'Bancos fúteis pagavam-lhe queijo, whisky e xadrez.',
  'A forma segue a função, mas a tipografia dá o tom.',
  'Cada glifo desenha o ritmo da leitura na tela.',
  'Boas interfaces equilibram precisão técnica e leveza.',
  'Clareza visual transforma complexidade em fluidez.',
  'Jovem ex-químico, zangado, bebeu whisky e fez pauta.',
  'Luís arguto fazia queixas de wagnerianismo público.',
];

let lastPhrase = '';

function getRandomTypographyPhrase() {
  if (TYPOGRAPHY_PHRASES.length <= 1) return TYPOGRAPHY_PHRASES[0] || '';

  let chosen = '';
  do {
    const index = Math.floor(Math.random() * TYPOGRAPHY_PHRASES.length);
    chosen = TYPOGRAPHY_PHRASES[index];
  } while (chosen === lastPhrase);

  lastPhrase = chosen;
  return chosen;
}

function renderSingleImage(img) {
  return `
    <figure class="project-shot">
      <img src="${img.src}" alt="${img.alt || ''}" loading="lazy" data-lightbox />
      ${img.caption ? `<figcaption>${img.caption}</figcaption>` : ''}
    </figure>
  `;
}

function renderBlocks(blocks = []) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case 'hr':
          return block.vertical ? `<hr class="is-vertical">` : `<hr>`;

        case 'title':
          return `<h4 class="project-section-title font-condensed">${block.text}</h4>`;

        case 'subtitle':
          return `<h5 class="project-subtitle font-condensed">${block.text}</h5>`;

        case 'lead':
          return `<p class="project-lead font-expanded">${block.text}</p>`;

        case 'text': {
          const items = Array.isArray(block.text) ? block.text : [block.text];
          return items
            .map((p) => `<p class="project-paragraph font-normal">${p}</p>`)
            .join('');
        }

        case 'callout':
          return `
            <aside class="project-callout">
              ${block.title ? `<h4 class="project-callout-title font-condensed">${block.title}</h4>` : ''}
              <p class="project-callout-text font-normal">${block.text}</p>
            </aside>
          `;

        case 'image':
          return renderSingleImage(block);

        case 'images':
          return (block.images || []).map((img) => renderSingleImage(img)).join('');

        case 'grid':
          return `
            <div class="project-shots-grid">
              ${(block.images || []).map((img) => renderSingleImage(img)).join('')}
            </div>
          `;

        case 'typography': {
          const phrase = block.phrase || getRandomTypographyPhrase();
          const variationStyle = block.fontVariationSettings
            ? `font-variation-settings: ${block.fontVariationSettings};`
            : '';

          return `
            <div class="project-typography" style="font-family: ${block.fontFamily || 'inherit'}; ${variationStyle}">
              <span class="project-typography-glyph" aria-hidden="true">Aa</span>
              <div class="project-typography-content">
                <p class="project-typography-name">${block.name}</p>
                ${phrase ? `<p class="project-typography-phrase">${phrase}</p>` : ''}
              </div>
            </div>
          `;
        }

        case 'colors': {
          const groups = block.groups || [];
          if (!groups.length) return '';

          return `
            <div class="project-colors">
              ${groups
                .map((group) => {
                  const mainSwatch =
                    group.swatches.find((s) => s.isMain) || group.swatches[0];

                  return `
                    <div class="project-color-group">
                      ${group.group ? `<h5 class="project-color-name font-condensed">${group.group}</h5>` : ''}
                      <div class="project-color-bar">
                        ${group.swatches
                          .map((swatch) => {
                            const fill = swatch.gradient || swatch.hex;
                            const label = [swatch.name, swatch.hex].filter(Boolean).join(' · ');
                            return `<span class="project-color-swatch ${swatch.isMain ? 'is-main' : ''}" style="background: ${fill};" title="${label}"></span>`;
                          })
                          .join('')}
                      </div>
                      ${
                        mainSwatch?.hex
                          ? `<div class="project-color-codes">
                              <span><span class="project-color-label">HEX</span> <span class="project-color-value">${mainSwatch.hex}</span></span>
                            </div>`
                          : ''
                      }
                    </div>`;
                })
                .join('')}
            </div>
          `;
        }

        default:
          return '';
      }
    })
    .join('');
}

export function initProjects() {
  const columns = document.querySelectorAll('.works-grid .works-column');
  const overlay = document.getElementById('overlay-projeto');
  if (!columns.length) return;

  columns.forEach((col) => (col.innerHTML = ''));

  projects.forEach((project, index) => {
    const targetColumn = columns[index % columns.length];
    const card = document.createElement('a');
    card.href = `#${project.id}`;
    card.className = 'work-card';
    card.dataset.openOverlay = 'overlay-projeto';
    card.dataset.projectId = project.id;

    card.innerHTML = `
      <div class="work-card-media">
        <img src="${project.cover}" alt="${project.title}" loading="lazy" />
      </div>
    `;

    targetColumn.appendChild(card);
  });

  if (!overlay) return;

  const headerTitle = overlay.querySelector('.overlay-title');
  const bodyContainer = overlay.querySelector('.overlay-body');

  function renderProjectDetails(projectId) {
    const project = projects.find((p) => p.id === projectId) || projects[0];
    if (!project || !bodyContainer) return;

    // Carrega fontes do Google Fonts declaradas nos blocos de tipografia
    (project.blocks || []).forEach((block, i) => {
      if (block.type === 'typography' && block.googleFont) {
        const linkId = `font-${project.id}-${i}`;
        if (!document.getElementById(linkId)) {
          const link = document.createElement('link');
          link.id = linkId;
          link.rel = 'stylesheet';
          link.href = `https://fonts.googleapis.com/css2?family=${block.googleFont}&display=swap`;
          document.head.appendChild(link);
        }
      }
    });

    if (headerTitle) {
      headerTitle.textContent = project.headerTitle || project.title;
    }

    const categoryLabel = Array.isArray(project.category)
      ? project.category.join(' • ')
      : project.category;

    const metaHTML = project.meta?.length
      ? `<ul class="project-meta font-condensed">
          ${project.meta.map((item) => `<li>${item.label}: ${item.value}</li>`).join('')}
        </ul>`
      : '';

    const relatedProjects = (project.related || [])
      .map((relId) => projects.find((p) => p.id === relId))
      .filter(Boolean);

    const relatedHTML = relatedProjects.length
      ? `<hr>
        <h4 class="project-section-title font-condensed">Veja outros projetos</h4>
        <div class="project-related-grid">
          ${relatedProjects
            .map(
              (rel) => `
              <button type="button" class="project-related-card" data-project-id="${rel.id}">
                <img src="${rel.cover}" alt="${rel.title}" loading="lazy" />
              </button>`
            )
            .join('')}
        </div>`
      : '';

    bodyContainer.innerHTML = `
      ${categoryLabel ? `<p class="project-category font-expanded">${categoryLabel}</p>` : ''}
      <h3 class="project-title font-expanded">${project.title}</h3>
      <figure class="project-hero-media">
        <img src="${project.hero || project.cover}" alt="${project.title}" data-lightbox />
      </figure>
      ${metaHTML}
      <hr>
      ${renderBlocks(project.blocks)}
      ${relatedHTML}
    `;
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-project-id]');
    if (!trigger) return;

    e.preventDefault();
    renderProjectDetails(trigger.dataset.projectId);

    const panel = overlay.querySelector('.overlay-panel');
    if (panel) panel.scrollTop = 0;
  });
}