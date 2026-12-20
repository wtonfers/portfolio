export default {
  id: 'lavajatoagora',
  category: ['Product Design', 'Branding'],
  title: 'Lavajato Agora',
  cover: 'assets/projects/lavajato-agora/lavajato-agora-cover.png',
  hero: 'assets/projects/lavajato-agora/lavajato-agora-cover.png',

  meta: [
    { label: 'Cliente', value: 'Verstand Technologies' },
    { label: 'Escopo', value: 'Interface & Design System' },
    { label: 'Ferramentas', value: 'Figma' },
    { label: 'Ano', value: '2024' },
  ],

  blocks: [
    {
      type: 'lead',
      text: 'Conectando motoristas e lava-jatos em uma experiência integrada.',
    },
    {
      type: 'text',
      text: 'O Lavajato Agora, desenvolvido para a Verstand Technologies, é uma plataforma pensada para modernizar a rotina de estética e lavagem automotiva. O projeto atua em duas frentes principais (B2C e B2B): oferece aos motoristas uma forma prática de encontrar estabelecimentos e agendar serviços sem filas, enquanto entrega aos proprietários de lava-jatos uma ferramenta completa de gestão de agenda e catálogo.',
    },
    {
      type: 'subtitle',
      text: 'O Desafio',
    },
    {
      type: 'text',
      text: 'De um lado, clientes enfrentam longas esperas, falta de transparência nos preços e dificuldade para agendar horários pelo WhatsApp ou telefone. Do outro, gestores de lava-jatos lidam com controles manuais, no-shows (clientes que não comparecem) e perda de tempo operacional no atendimento básico. O desafio foi unificar essas duas pontas em uma interface intuitiva e eficiente.',
    },
    {
      type: 'subtitle',
      text: 'A Solução',
    },
    {
      type: 'text',
      text: 'A experiência foi dividida em dois ecossistemas complementares e integrados:',
    },
    {
      type: 'text',
      text: 'Experiência do Cliente: Uma interface focada em conversão e facilidade de uso. O usuário localiza lava-jatos próximos, compara serviços e valores, escolhe o melhor dia e horário e confirma o agendamento em poucos cliques.',
    },
    {
      type: 'text',
      text: 'Visão do Parceiro: Um painel administrativo claro e objetivo onde o lava-jato cadastra seu catálogo de serviços, define preços e durações, gerencia horários disponíveis e acompanha o fluxo diário de agendamentos em tempo real.',
    },

    { type: 'hr' },
    {
      type: 'title',
      text: 'Tipografia',
    },
    {
      type: 'typography',
      name: 'Plus Jakarta Sans',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      googleFont: 'Plus+Jakarta+Sans:wght@400;500;700',
      // fontVariationSettings: "'ROND' 100",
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
          group: 'Blue',
          swatches: [
            { name: '50', hex: '#EFF6FF' },
            { name: '100', hex: '#DBEAFE' },
            { name: '200', hex: '#BFDBFE' },
            { name: '300', hex: '#93C5FD' },
            { name: '400', hex: '#60A5FA' },
            { name: '500', hex: '#3B82F6' },
            { name: '600', hex: '#2563EB', isMain: true },
            { name: '700', hex: '#1D4ED8' },
            { name: '800', hex: '#1E40AF' },
            { name: '900', hex: '#1E3A8A' },
          ],
        },
        {
          group: 'Emerald',
          swatches: [
            { name: '50', hex: '#ECFDF5' },
            { name: '100', hex: '#D1FAE5' },
            { name: '200', hex: '#A7F3D0' },
            { name: '300', hex: '#6EE7B7' },
            { name: '400', hex: '#34D399' },
            { name: '500', hex: '#10B981', isMain: true },
            { name: '600', hex: '#059669' },
            { name: '700', hex: '#047857' },
            { name: '800', hex: '#065F46' },
            { name: '900', hex: '#064E3B' },
          ],
        },
      ],
    },

    { type: 'hr', vertical: true },
    {
      type: 'title',
      text: 'Shots',
    },
    {
      type: 'images',
      images: [
        {
          src: 'assets/projects/lavajato-agora/lavajato-agora-shot-1.png',
          alt: 'Imagem da versão mobile do cliente e o dashboard desktop do lava-jato.',
        },
        {
          src: 'assets/projects/lavajato-agora/lavajato-agora-shot-2.png',
          alt: 'Imagem ilustrativa de um homem segurando o celular.',
        },
        {
          src: 'assets/projects/lavajato-agora/lavajato-agora-shot-3.png',
          alt: 'Cards de atributos da landing page.',
        },
        {
          src: 'assets/projects/lavajato-agora/lavajato-agora-shot-4.png',
          alt: 'Ilustração de comentários para a landing page.',
        },
      ],
    },
  ],

  related: [],
};