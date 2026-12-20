export default {
  id: 'personafitai',
  category: ['UI Design', 'Branding'],
  title: 'Personafit.ai',
  cover: 'assets/projects/personafitai/personafitai-cover.png',
  hero: 'assets/projects/personafitai/personafitai-hero.png',

  meta: [
    { label: 'Cliente', value: 'Verstand Technologies' },
    { label: 'Escopo', value: 'Interface & Design System' },
    { label: 'Ferramentas', value: 'Figma' },
    { label: 'Ano', value: '2024' },
  ],

  blocks: [
    {
      type: 'lead',
      text: 'Impulsionando personal trainers com inteligência artificial',
    },
    {
      type: 'text',
      text: 'O Personafit.ai foi um projeto focado em idealizar uma plataforma de consultoria impulsionada por inteligência artificial para personal trainers. Durante esta fase de ideação, exploramos a identidade de marca e os primeiros conceitos de design de interface (UI/UX) para otimizar a rotina de prescrição de treinos e acompanhamento de alunos.',
    },

    { type: 'hr' },
    {
      type: 'title',
      text: 'Tipografia',
    },
    {
      type: 'typography',
      name: 'Space Grotesk',
      fontFamily: "'Space Grotesk', sans-serif",
      googleFont: 'Space+Grotesk:wght@400;600;700',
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
          group: 'Gradiente Principal',
          swatches: [
            {
              name: 'Brand Gradient',
              gradient: 'linear-gradient(45deg, #FC6714 0%, #FF1159 100%)',
              hex: '#FC6714 → #FF1159',
              isMain: true,
            },
          ],
        },
        {
          group: 'Lime',
          swatches: [
            { name: '50', hex: '#F7FEE7' },
            { name: '100', hex: '#ECFCCB' },
            { name: '200', hex: '#D9F99D' },
            { name: '300', hex: '#BEF264', isMain: true },
            { name: '400', hex: '#A3E635' },
            { name: '500', hex: '#84CC16' },
            { name: '600', hex: '#65A30D' },
            { name: '700', hex: '#4D7C0F' },
            { name: '800', hex: '#3F6212' },
            { name: '900', hex: '#365314' },
          ],
        },
        {
          group: 'Indigo',
          swatches: [
            { name: '50', hex: '#EEF2FF' },
            { name: '100', hex: '#E0E7FF' },
            { name: '200', hex: '#C7D2FE' },
            { name: '300', hex: '#A5B4FC' },
            { name: '400', hex: '#818CF8' },
            { name: '500', hex: '#6366F1' },
            { name: '600', hex: '#4F46E5', isMain: true },
            { name: '700', hex: '#4338CA' },
            { name: '800', hex: '#3730A3' },
            { name: '900', hex: '#312E81' },
          ],
        },
      ],
    },

    { type: 'hr', vertical: true },
    { type: 'title', text: 'Shots' },
    { type: 'subtitle', text: 'Esqueleto' },
    {
      type: 'image',
      src: 'assets/projects/personafitai/personafitai-skeleton.png',
      alt: 'Esqueleto da logo P+F.',
    },
    { type: 'subtitle', text: 'Variantes' },
    {
      type: 'images',
      images: [
        {
          src: 'assets/projects/personafitai/personafitai1.png',
          alt: 'Logo com fundo colorido.',
        },
        {
          src: 'assets/projects/personafitai/personafitai2.png',
          alt: 'Logo com fundo claro.',
        },
        {
          src: 'assets/projects/personafitai/personafitai3.png',
          alt: 'Logo com fundo escuro.',
        },
      ],
    },
    { type: 'subtitle', text: 'Exploração de Botões' },
    {
      type: 'image',
      src: 'assets/projects/personafitai/personafitai4.png',
      alt: 'Mosaico de diferentes tipos de botões pensados para o projeto.',
    },
    { type: 'subtitle', text: 'Exemplo de Uso' },
    {
      type: 'image',
      src: 'assets/projects/personafitai/personafitai5.png',
      alt: 'Uma imagem preto e branco como exemplo de uso da logo e símbolo do Personafit.ai.',
    },
  ],

  related: [],
};