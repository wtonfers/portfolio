import { projects } from './projects/index.js';

export function initProjects() {
  const columns = document.querySelectorAll('.works-grid .works-column');
  const overlay = document.getElementById('overlay-projeto');
  if (!columns.length) return;

  // 1. Limpa os placeholders e distribui os cards nas duas colunas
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

  // 2. Renderiza os detalhes do projeto dentro do #overlay-projeto
  function renderProjectDetails(projectId) {
    const project = projects.find((p) => p.id === projectId) || projects[0];
    if (!project || !bodyContainer) return;

    // Carrega fonte do Google Fonts sob demanda (sem duplicar no <head>)
    if (project.typography?.googleFont) {
      const linkId = `font-${project.id}`;
      if (!document.getElementById(linkId)) {
        const link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = `https://fonts.googleapis.com/css2?family=${project.typography.googleFont}&display=swap`;
        document.head.appendChild(link);
      }
    }

    if (headerTitle) {
      headerTitle.textContent = project.headerTitle || project.title;
    }

    const metaHTML = project.meta?.length
      ? `<ul class="project-meta font-condensed">
          ${project.meta.map((item) => `<li>${item.label}: ${item.value}</li>`).join('')}
        </ul>`
      : '';

    const paragraphsHTML = project.paragraphs?.length
      ? project.paragraphs
          .map((p) => `<p class="project-paragraph font-normal">${p}</p>`)
          .join('')
      : '';

    const calloutHTML = project.callout
      ? `<aside class="project-callout">
          ${project.callout.title ? `<h4 class="project-callout-title font-condensed">${project.callout.title}</h4>` : ''}
          <p class="project-callout-text font-normal">${project.callout.text}</p>
        </aside>`
      : '';

    const typographyHTML = project.typography
      ? `<hr>
        <h4 class="project-section-title font-condensed">Tipografia</h4>
        <div class="project-typography" style="font-family: ${project.typography.fontFamily || 'inherit'};">
          <span class="project-typography-glyph" aria-hidden="true">Aa</span>
          <div class="project-typography-content">
            <p class="project-typography-name">${project.typography.name}</p>
            ${project.typography.phrase ? `<p class="project-typography-phrase">${project.typography.phrase}</p>` : ''}
          </div>
        </div>`
      : '';

    const colorsHTML = project.colors?.length
      ? `<hr>
        <h4 class="project-section-title font-condensed">Cores</h4>
        <div class="project-colors">
          ${project.colors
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
        </div>`
      : '';

    const shotsHTML = project.shots?.length
      ? `<hr>
        <h4 class="project-section-title font-condensed">Shots</h4>
        ${project.shots
          .map((shot) => {
            if (shot.hr) {
              return shot.hr === 'vertical' ? `<hr class="is-vertical">` : `<hr>`;
            }

            if (shot.columns === 2 && shot.images?.length) {
              return `
                ${shot.subtitle ? `<h5 class="project-subtitle font-condensed">${shot.subtitle}</h5>` : ''}
                <div class="project-shots-grid">
                  ${shot.images
                    .map(
                      (img) => `
                      <figure class="project-shot">
                        <img src="${img.src}" alt="${img.alt || ''}" data-lightbox />
                      </figure>`
                    )
                    .join('')}
                </div>`;
            }

            return `
              ${shot.subtitle ? `<h5 class="project-subtitle font-condensed">${shot.subtitle}</h5>` : ''}
              <figure class="project-shot">
                <img src="${shot.src}" alt="${shot.alt || ''}" data-lightbox />
                ${shot.caption ? `<figcaption>${shot.caption}</figcaption>` : ''}
              </figure>`;
          })
          .join('')}`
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
              <button type="button" class="project-related-card" data-project-id="${rel.id}" data-project="${rel.id}">
                <img src="${rel.cover}" alt="${rel.title}" loading="lazy" />
              </button>`
            )
            .join('')}
        </div>`
      : '';

    bodyContainer.innerHTML = `
      ${project.category ? `<p class="project-category font-expanded">${project.category}</p>` : ''}
      <h3 class="project-title font-expanded">${project.title}</h3>
      <figure class="project-hero-media">
        <img src="${project.hero || project.cover}" alt="${project.title}" data-lightbox />
      </figure>
      ${metaHTML}
      <hr>
      ${project.lead ? `<p class="project-lead font-expanded">${project.lead}</p>` : ''}
      ${paragraphsHTML}
      ${calloutHTML}
      ${typographyHTML}
      ${colorsHTML}
      ${shotsHTML}
      ${relatedHTML}
    `;
  }

  // 3. Atualiza o overlay ao clicar em um card da grade ou em "Veja outros projetos"
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-project-id]');
    if (!trigger) return;

    e.preventDefault();
    renderProjectDetails(trigger.dataset.projectId);

    const panel = overlay.querySelector('.overlay-panel');
    if (panel) panel.scrollTop = 0;
  });
}