export default {
  id: 'camboa',
  category: ['Web Design'],
  title: 'Camboa',
  cover: 'assets/projects/camboa/camboa-cover.png',
  hero: 'assets/projects/camboa/camboa-hero.png',

  meta: [
    { label: 'Cliente', value: 'Camboa' },
    { label: 'Escopo', value: 'Landing Page & Implementação Low-Code' },
    { label: 'Ferramentas', value: 'Figma, Elementor (WordPress)' },
    { label: 'Ano', value: '2025' },
  ],

  blocks: [
    {
      type: 'lead',
      text: 'De raízes fortes, construímos o futuro.',
    },
    {
      type: 'text',
      text: 'A Camboa é mais que uma incorporadora, ela é uma empresa familiar construída sobre o equilíbrio perfeito entre tradição e visão de futuro, com uma solidez de mais de 50 anos. Neste projeto desenvolvido pelo Grupo QVIV, a intenção foi mostrar um pouco da história e trabalho que compõem a trajetória deste empreendimento comandado por Paulo e Isabela Costa.',
    },
    {
      type: 'image',
      src: 'assets/projects/camboa/camboa-shot-1.png',
      alt: 'Fotografia aérea de um dos empreendimentos da Camboa.',
    },
    { type: 'hr' },
    {
      type: 'title',
      text: 'Construindo o Projeto',
    },
    {
      type: 'text',
      text: 'A grid do site foi pensada para ser altamente simétrica, com quebras pontuais dentro da grid para mudar o destaque do conteúdo que se comporta por toda a tela. Foram criadas paletas completas baseadas nas duas cores primordiais da marca e o uso foi baseada em tons majoritariamente claros com pontos específicos de cores fortes para dar o devido contraste de conteúdo. Todo o site foi construído para ser dinâmico e de alta performance, garantindo que a experiência no desktop se replique perfeitamente no mobile.',
    },
    {
      type: 'image',
      src: 'assets/projects/camboa/camboa-grid.png',
      alt: 'Lógica por trás da grid do projeto nas versões desktop, tablet e mobile.',
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Tipografia',
    },
    {
      type: 'typography',
      name: 'Raleway',
      fontFamily: "'Raleway', sans-serif",
      googleFont: 'Raleway:wght@400;500;700',
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Cores',
    },
    {
      type: 'colors',
      groups: [
        {
          group: 'Sand',
          swatches: [
            { name: '50', hex: '#FDFCFA' },
            { name: '100', hex: '#F9F5F0' },
            { name: '200', hex: '#F6F1E9' },
            { name: '300', hex: '#F2EAE0' },
            { name: '400', hex: '#F0E6D9' },
            { name: '500', hex: '#ECE0D0', isMain: true },
            { name: '600', hex: '#D7CCBD' },
            { name: '700', hex: '#A89F94' },
            { name: '800', hex: '#827B72' },
            { name: '900', hex: '#635E57' },
          ],
        },
        {
          group: 'Soil',
          swatches: [
            { name: '50', hex: '#FFF6F6' },
            { name: '100', hex: '#FEF0EF' },
            { name: '200', hex: '#F5E7E7' },
            { name: '300', hex: '#E6D7D7' },
            { name: '400', hex: '#C2B4B4' },
            { name: '500', hex: '#A19494' },
            { name: '600', hex: '#786C6C' },
            { name: '700', hex: '#645858' },
            { name: '800', hex: '#453A3A', isMain: true },
            { name: '900', hex: '#231A1A' },
          ],
        },
      ],
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Resultado',
    },
    {
      type: 'subtitle',
      text: 'Desktop',
    },
    {
      type: 'grid',
      images: [
        { src: 'assets/projects/camboa/camboa-desktop-1.png', alt: 'Mockup da seção intro na versão desktop.' },
        { src: 'assets/projects/camboa/camboa-desktop-2.png', alt: 'Mockup da seção de legado na versão desktop.' },
        { src: 'assets/projects/camboa/camboa-desktop-3.png', alt: 'Mockup da seção de projetos na versão desktop.' },
        { src: 'assets/projects/camboa/camboa-desktop-4.png', alt: 'Mockup da seção footer na versão desktop.' },
      ],
    },
    {
      type: 'subtitle',
      text: 'Tablet',
    },
    {
      type: 'grid',
      images: [
        { src: 'assets/projects/camboa/camboa-tablet-1.png', alt: 'Mockup da seção intro na versão tablet.' },
        { src: 'assets/projects/camboa/camboa-tablet-2.png', alt: 'Mockup da seção de legado na versão tablet.' },
        { src: 'assets/projects/camboa/camboa-tablet-3.png', alt: 'Mockup da seção de projetos na versão tablet.' },
        { src: 'assets/projects/camboa/camboa-tablet-4.png', alt: 'Mockup da seção footer na versão tablet.' },
      ],
    },
    {
      type: 'subtitle',
      text: 'Mobile',
    },
    {
      type: 'grid',
      images: [
        { src: 'assets/projects/camboa/camboa-mobile-1.png', alt: 'Mockup da seção intro na versão mobile.' },
        { src: 'assets/projects/camboa/camboa-mobile-2.png', alt: 'Mockup da seção de legado na versão mobile.' },
        { src: 'assets/projects/camboa/camboa-mobile-3.png', alt: 'Mockup da seção de contato na versão mobile.' },
        { src: 'assets/projects/camboa/camboa-mobile-4.png', alt: 'Mockup da seção footer na versão mobile.' },
      ],
    },
  ],

  related: [],
};