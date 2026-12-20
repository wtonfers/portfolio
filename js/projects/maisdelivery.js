export default {
  id: 'maisdelivery',
  category: ['UX/UI Design', 'Branding'],
  title: 'Mais Delivery',
  cover: 'assets/projects/mais-delivery/mais-delivery-cover.png',
  hero: 'assets/projects/mais-delivery/mais-delivery-hero.png',

  meta: [
    { label: 'Tipo', value: 'Estudo de Caso' },
    { label: 'Escopo', value: 'UI/UX & Identidade Visual' },
    { label: 'Ferramentas', value: 'Figma' },
    { label: 'Ano', value: '2026' },
  ],

  blocks: [
    {
      type: 'lead',
      text: 'Modernizando o delivery em cidades do interior com navegação simples e dinâmica interativa.',
    },
    {
      type: 'text',
      text: 'Com presença em cidades do interior, o Mais Delivery atende a um público amplo que busca praticidade. Para impactar positivamente essa diversidade de usuários, o projeto teve como foco redesenhar a navegação do app.',
    },
    {
      type: 'callout',
      title: 'Comportamento de Consumo Regional',
      text: 'Em cidades do interior, a jornada de compra no delivery não começa na busca por um produto ou cupom, mas na relação de confiança com o estabelecimento local. A interface precisa priorizar o acesso direto a esses \'portos seguros\' sem causar distrações com excesso de banners ou listas poluídas.',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-insight.png',
      alt: 'Exemplo da diferença entre o Mais Delivery e outras plataformas de delivery.',
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Mapeando os pontos de fricção',
    },
    {
      type: 'text',
      text: 'Antes de propor novas soluções visuais, analisamos a interface legada do Mais Delivery para identificar onde os usuários encontravam barreiras na navegação. A análise revelou problemas significativos de hierarquia visual, redundância de dados e falta de engajamento.',
    },
    {
      type: 'subtitle',
      text: 'Tela: Início',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-friction-home.png',
      alt: 'Mapeando os pontos de fricção na tela de início.',
    },
    {
      type: 'subtitle',
      text: 'Telas: Pesquisa',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-friction-search.png',
      alt: 'Mapeando os pontos de fricção nas telas de pesquisa.',
    },
    {
      type: 'subtitle',
      text: 'Tela: Recompensas',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-friction-rewards.png',
      alt: 'Mapeando os pontos de fricção nas telas de recompensas.',
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Quem são os nossos usuários?',
    },
    {
      type: 'text',
      text: 'Para garantir que o redesign atendesse desde quem busca praticidade extrema até quem valoriza rapidez e recompensas, mapeamos duas personas com perfis e comportamentos opostos. Essa etapa orientou cada decisão de arquitetura e interface do novo projeto.',
    },
    {
      type: 'subtitle',
      text: 'Persona 1',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-persona-1.png',
      alt: 'Imagem de uma mulher com uma lista de características que moldam sua persona.',
    },
    {
      type: 'subtitle',
      text: 'Persona 2',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-persona-2.png',
      alt: 'Imagem de um homem com uma lista de características que moldam sua persona.',
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Estruturando a nova experiência',
    },
    {
      type: 'text',
      text: 'A reestruturação da arquitetura de informação focou em otimizar a usabilidade do app. Reorganizamos os pontos de acesso da plataforma, garantindo clareza na busca por lojas de confiança (foco da Dona Maria) e agilidade na navegação por segmentos (foco do Lucas).',
    },
    {
      type: 'subtitle',
      text: 'Flow: Principal',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-flow-principal.png',
      alt: 'Gráfico mostrando todo o fluxo de usuário da tela inicial até conclusão do pedido.',
    },
    {
      type: 'subtitle',
      text: 'Flow: Pedidos',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-flow-pedidos.png',
      alt: 'Gráfico mostrando todo o fluxo de usuário da tela de pedidos e detalhes do pedido.',
    },
    {
      type: 'subtitle',
      text: 'Flow: Prêmios',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-flow-premios.png',
      alt: 'Gráfico mostrando todos os fluxos de usuário da tela de prêmios.',
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Do esqueleto à estrutura visual',
    },
    {
      type: 'text',
      text: 'Traduzimos o novo fluxo em wireframes para validar a hierarquia das informações e a proporção dos componentes. Essa etapa permitiu testar a remoção das abas na home, o formato em grid para os segmentos e a nova estrutura do dashboard de fidelidade antes da camada visual final.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Home',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-home.png',
      alt: 'Wireframes da tela de início.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Pesquisa',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-pesquisa.png',
      alt: 'Wireframes da tela de pesquisa.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Ofertas',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-promocao.png',
      alt: 'Wireframes da tela de ofertas.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Perfil da Loja',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-loja.png',
      alt: 'Wireframes da tela de perfil da loja.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Página do Produto',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-produto.png',
      alt: 'Wireframes da tela de página do produto.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Sacola',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-sacola.png',
      alt: 'Wireframes da tela de sacola.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Entrega e Pagamento',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-entrega-pagamento.png',
      alt: 'Wireframes da tela de entrega e pagamento.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Revisão',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-revisao.png',
      alt: 'Wireframes da tela de revisão.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Confirmação',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-confirmacao.png',
      alt: 'Wireframes da tela de confirmação.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Pedidos',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-pedidos.png',
      alt: 'Wireframes da tela de pedidos.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Detalhes do Pedido',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-detalhes-pedido.png',
      alt: 'Wireframes da tela de detalhes do pedido.',
    },
    {
      type: 'subtitle',
      text: 'Wireframe: Prêmios',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-wireframe-premios.png',
      alt: 'Wireframes da tela de prêmios.',
    },

    { type: 'hr' },
    {
      type: 'title',
      text: 'Nova identidade & UI Design System',
    },
    {
      type: 'text',
      text: 'Traduzimos os conceitos de clareza, confiança e agilidade em um guia visual moderno. Refinamos a marca, a paleta de cores e os componentes da interface para criar uma atmosfera acolhedora, garantindo alto contraste, escaneabilidade e consistência em todas as telas.',
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Tipografia',
    },
    {
      type: 'typography',
      name: 'Google Sans Flex',
      fontFamily: "'Google Sans Flex', sans-serif",
      googleFont: 'Google+Sans+Flex:ROND,wght@100,400..700',
      fontVariationSettings: "'ROND' 100",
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
          group: 'Red',
          swatches: [
            { name: '50', hex: '#FEF2F2' },
            { name: '100', hex: '#FEE2E2' },
            { name: '200', hex: '#FECACA' },
            { name: '300', hex: '#FCA5A5' },
            { name: '400', hex: '#F87171' },
            { name: '500', hex: '#EF4444' },
            { name: '600', hex: '#DC2626', isMain: true },
            { name: '700', hex: '#B91C1C' },
            { name: '800', hex: '#991B1B' },
            { name: '900', hex: '#7F1D1D' },
          ],
        },
        {
          group: 'Yellow',
          swatches: [
            { name: '50', hex: '#FEFCE8' },
            { name: '100', hex: '#FEF9C3' },
            { name: '200', hex: '#FEF08A' },
            { name: '300', hex: '#FDE047' },
            { name: '400', hex: '#FACC15', isMain: true },
            { name: '500', hex: '#EAB308' },
            { name: '600', hex: '#CA8A04' },
            { name: '700', hex: '#A16207' },
            { name: '800', hex: '#854D0E' },
            { name: '900', hex: '#713F12' },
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
          group: 'Blue',
          swatches: [
            { name: '50', hex: '#EFF6FF' },
            { name: '100', hex: '#DBEAFE' },
            { name: '200', hex: '#BFDBFE' },
            { name: '300', hex: '#93C5FD' },
            { name: '400', hex: '#60A5FA' },
            { name: '500', hex: '#3B82F6' },
            { name: '600', hex: '#2563EB' },
            { name: '700', hex: '#1D4ED8', isMain: true },
            { name: '800', hex: '#1E40AF' },
            { name: '900', hex: '#1E3A8A' },
          ],
        },
      ],
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Logo',
    },
    {
      type: 'grid',
      images: [
        { src: 'assets/projects/mais-delivery/mais-delivery-logo-red.png', alt: 'Logo vermelha.' },
        { src: 'assets/projects/mais-delivery/mais-delivery-logo-yellow.png', alt: 'Logo amarela.' },
        { src: 'assets/projects/mais-delivery/mais-delivery-logo-lime.png', alt: 'Logo limão.' },
        { src: 'assets/projects/mais-delivery/mais-delivery-logo-dark.png', alt: 'Logo escura.' },
      ],
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Resultado',
    },
    {
      type: 'subtitle',
      text: 'Home',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-home.png',
      alt: 'Tela de início.',
    },
    {
      type: 'subtitle',
      text: 'Pesquisa',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-pesquisa.png',
      alt: 'Tela de pesquisa.',
    },
    {
      type: 'subtitle',
      text: 'Ofertas',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-promocao.png',
      alt: 'Tela de ofertas.',
    },
    {
      type: 'subtitle',
      text: 'Perfil da Loja',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-loja.png',
      alt: 'Tela de perfil da loja.',
    },
    {
      type: 'subtitle',
      text: 'Página do Produto',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-produto.png',
      alt: 'Tela de página do produto.',
    },
    {
      type: 'subtitle',
      text: 'Sacola',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-sacola.png',
      alt: 'Tela de sacola.',
    },
    {
      type: 'subtitle',
      text: 'Entrega e Pagamento',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-entrega-pagamento.png',
      alt: 'Tela de entrega e pagamento.',
    },
    {
      type: 'subtitle',
      text: 'Revisão',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-revisao.png',
      alt: 'Tela de revisão.',
    },
    {
      type: 'subtitle',
      text: 'Confirmação',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-confirmacao.png',
      alt: 'Tela de confirmação.',
    },
    {
      type: 'subtitle',
      text: 'Pedidos',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-pedidos.png',
      alt: 'Tela de pedidos.',
    },
    {
      type: 'subtitle',
      text: 'Detalhes do Pedido',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-detalhes-pedido.png',
      alt: 'Tela de detalhes do pedido.',
    },
    {
      type: 'subtitle',
      text: 'Prêmios',
    },
    {
      type: 'image',
      src: 'assets/projects/mais-delivery/mais-delivery-premios.png',
      alt: 'Tela de prêmios.',
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Shots',
    },
    {
      type: 'images',
      images: [
        { src: 'assets/projects/mais-delivery/mais-delivery-shot-1.png', alt: 'Exemplo de uso da marca.' },
        { src: 'assets/projects/mais-delivery/mais-delivery-shot-2.png', alt: 'Exemplo de uso da marca.' },
        { src: 'assets/projects/mais-delivery/mais-delivery-shot-3.png', alt: 'Exemplo de uso da marca.' },
        { src: 'assets/projects/mais-delivery/mais-delivery-shot-4.png', alt: 'Exemplo de uso da marca.' },
      ],
    },

  ],
  
  related: [],
};