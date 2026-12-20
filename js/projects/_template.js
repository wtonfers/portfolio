export default {
  id: 'slug-do-projeto',
  // Categorias padrão:
  // 'Product Design' | 'UX/UI Design' | 'UI Design'
  // 'Design System' | 'Web Design' | 'Branding'
  category: ['UX/UI Design', 'Branding'],
  title: 'Nome do Projeto',
  cover: 'assets/projects/pasta-do-projeto/cover-vertical.png',
  hero: 'assets/projects/pasta-do-projeto/cover-horizontal.png',

  meta: [
    { label: 'Cliente', value: '' },
    { label: 'Escopo', value: '' },
    { label: 'Ferramentas', value: 'Figma' },
    { label: 'Ano', value: '2026' },
  ],

  blocks: [
    {
      type: 'lead',
      text: 'Frase de destaque resumindo o objetivo do projeto.',
    },
    {
      type: 'text',
      text: 'Parágrafo de introdução. Também aceita um array de strings para vários parágrafos.',
    },
    {
      type: 'callout',
      title: 'Título do destaque',
      text: 'Texto complementar dentro do card em neutral-100.',
    },

    // Separador (use vertical: true para o traço vertical)
    { type: 'hr' },
    { type: 'hr', vertical: true },

    // Título e subtítulo de seção
    {
      type: 'title',
      text: 'Título da seção',
    },
    {
      type: 'subtitle',
      text: 'Subtítulo opcional',
    },

    // Imagem única (caption é opcional)
    {
      type: 'image',
      src: 'assets/projects/pasta-do-projeto/imagem.png',
      alt: 'Descrição da imagem.',
    },

    // Sequência de imagens
    {
      type: 'images',
      images: [
        { src: 'assets/projects/pasta-do-projeto/img-1.png', alt: 'Descrição 1.' },
        { src: 'assets/projects/pasta-do-projeto/img-2.png', alt: 'Descrição 2.' },
      ],
    },

    // Grid de 2 colunas
    {
      type: 'grid',
      images: [
        { src: 'assets/projects/pasta-do-projeto/grid-1.png', alt: 'Descrição 1.' },
        { src: 'assets/projects/pasta-do-projeto/grid-2.png', alt: 'Descrição 2.' },
      ],
    },

    // Tipografia (phrase e fontVariationSettings são opcionais)
    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Tipografia',
    },
    {
      type: 'typography',
      name: 'Nome da Fonte',
      fontFamily: "'Nome da Fonte', sans-serif",
      googleFont: 'Nome+da+Fonte:wght@400;500;700',
      // fontVariationSettings: "'ROND' 100",
    },

    // Cores (aceita hex ou gradient no swatch)
    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Cores',
    },
    {
      type: 'colors',
      groups: [
        {
          group: 'Nome da Cor',
          swatches: [
            { name: '50', hex: '#FAFAFA' },
            { name: '100', hex: '#F5F5F5' },
            { name: '200', hex: '#E5E5E5' },
            { name: '300', hex: '#D4D4D4' },
            { name: '400', hex: '#A3A3A3' },
            { name: '500', hex: '#737373', isMain: true },
            { name: '600', hex: '#525252' },
            { name: '700', hex: '#404040' },
            { name: '800', hex: '#262626' },
            { name: '900', hex: '#171717' },
          ],
        },
      ],
    },
  ],

  related: [],
};