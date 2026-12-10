// Textos em português (idioma padrão). Os outros idiomas seguem exatamente a mesma estrutura.
// Títulos e descrições dos conteúdos são provisórios até a lista final.

const join = (names) =>
  names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} e ${names.at(-1)}`;

// "da Empresa X" (uma empresa) ou "das empresas X, Y e Z" (várias)
const supportedBy = (names) => (names.length === 1 ? `da ${names[0]}` : `das empresas ${join(names)}`);

export default {
  code: 'pt',
  htmlLang: 'pt-BR',
  short: 'PT',
  name: 'Português',

  // Textos do banner (sugestão de texto de 03/12/2026, "Landing_Hematologia_Lilly_2026 - V01 revised by KM")
  event: {
    name: 'Leucemia linfocítica crônica (LLC) em perspectiva',
    eyebrow: 'Série em vídeo · Hematologia',
    tagline: 'Ciência e prática clínica em diálogo', // linha de rodapé do banner
    title: ['Leucemia linfocítica crônica', '(LLC) em perspectiva'],
    lead: 'Quatro episódios com especialistas sobre a diretriz da EHA, as evidências emergentes e as decisões de tratamento na leucemia linfocítica crônica (LLC).',
    heroAlt: '',
  },

  // "Sobre a série" (Home, #sobre)
  about: {
    eyebrow: 'Sobre a série',
    title: 'Como as evidências orientam as decisões na prática?',
    text: 'A série discute as implicações da diretriz da EHA para a prática clínica e as perguntas que novas pesquisas buscam responder. Os especialistas abordam como a biologia da doença, as comorbidades e as preferências do paciente ajudam a individualizar o tratamento, considerando a eficácia e a segurança das opções na decisão compartilhada.',
    tagsLabel: 'Temas da série',
    tags: ['Diretriz e novas evidências', 'Individualização do tratamento', 'Segurança e eficácia', 'Decisão compartilhada'],
  },

  // Empresa que apoia a série (logo em content.js → partnerLogo)
  partner: 'Lilly',

  nav: { home: 'Home', sobre: 'Sobre a série', destaques: 'Vídeos' },

  // Especialistas dos vídeos, pelo id do cadastro em content.js → people:
  // { 'nome-sobrenome': { part: 'Função na série', specialty: 'Hematologia', role: 'Cargo e instituição', bio: 'Minicurrículo.',
  //   coi: 'Conflitos declarados.' } }
  // Minicurrículo e conflitos: aguardando
  people: {
    'ederson-mattos': {
      part: 'Palestrante principal',
      specialty: 'Hematologia e Hemoterapia',
      role: 'Coordenador médico da Hematologia do Hospital Amaral Carvalho',
    },
    'danielle-leao': {
      part: 'Moderadora',
      specialty: 'Hematologia e Hemoterapia',
      role: [
        'Hematologista titular do Centro de Oncologia e Hematologia da BP – A Beneficência Portuguesa de São Paulo',
        'Hematologista e pesquisadora clínica da BP e da CROMA Oncologia',
        'Coordenadora do Comitê de Pesquisa da ABHH',
      ],
    },
    'talita-silveira': {
      specialty: 'Hematologia e Hemoterapia, com foco em onco-hematologia',
      role: 'Médica assistente no Centro de Referência de Neoplasias Hematológicas do A.C.Camargo Cancer Center',
    },
    'patricia-giacon': {
      specialty: 'Hematologia e Hemoterapia',
      role: [
        'Encarregada do Serviço de Onco-Hematologia do Hospital Santa Marcelina',
        'Médica hematologista, com título de especialista pela ABHH',
        'Responsável pelo ambulatório de doenças linfoproliferativas do Hospital Santa Marcelina',
        'Investigadora principal nos estudos clínicos de linfomas e LLC no Centro de Pesquisa Clínica do Hospital Santa Marcelina',
      ],
    },
  },

  // Título e texto de apoio de cada vídeo: { id: ['Título', 'Texto de apoio.'] }. Provisórios até a lista final.
  content: {
    'video-1': ['O que mudou na diretriz da EHA 2026 para LLC?', 'Uma conversa sobre as principais atualizações da diretriz e como elas orientam as decisões de tratamento, da avaliação dos biomarcadores à escolha da primeira linha.'],
    'video-2': ['O que as novas evidências podem mudar no tratamento da LLC?', 'Os especialistas discutem pesquisas sobre duração do tratamento, doença residual mensurável e novas combinações, além das perguntas que ainda precisam ser respondidas.'],
    'video-3': ['Como individualizar a primeira linha de tratamento na LLC?', 'O paciente no centro da tomada de decisão terapêutica'],
    'video-4': ['Eficácia, segurança e decisão compartilhada na LLC', 'A Dra. Patrícia Giacon discute como ponderar benefícios, riscos e preferências do paciente, com atenção ao risco cardiovascular e às evidências sobre pirtobrutinibe após tratamento prévio com um inibidor covalente da BTK.'],
  },

  /* Avisos obrigatórios (diretrizes Medscape, versão em português do PDF).
     Nunca usar "parceria" para a relação Medscape + empresa farmacêutica. */
  // Aviso do topo da página: começo da frase; o nome da instituição (partner) entra em seguida, em outra linha no celular
  // "pela Medscape" (feminino), como nas diretrizes Medscape em português e no aviso do rodapé
  topDisclosure: 'Desenvolvido pela Medscape com o apoio da',
  // Rodapé de todas as páginas: aviso "Desenvolvimento Geral de Conteúdo (com a participação de um KOL/expert)" das
  // diretrizes Medscape, com "[nome/tipo do produto]" = programa
  footerDisclaimer: (names) => {
    const who = names.length === 1 ? `A ${names[0]}` : `As empresas ${join(names)}`;
    const plural = names.length > 1;
    return `O conteúdo deste programa foi desenvolvido pela Medscape com o apoio ${supportedBy(names)}. ` +
      `${who} ${plural ? 'sugeriram' : 'sugeriu'} o tópico e o autor, que recebeu honorários. ` +
      `${who} ${plural ? 'realizaram' : 'realizou'} um processo completo de aprovação médica para garantir a conformidade com as devidas regulamentações. ` +
      'Nenhuma parte deste programa pode ser reproduzida de qualquer forma sem a permissão do editor. ' +
      'As opiniões e pontos de vista expressos não representam necessariamente a visão da Medscape, seus editores, consultores ou anunciantes.';
  },

  // Rodapé mínimo: marcas, público, privacidade e o aviso obrigatório (acima)
  footer: {
    developedBy: 'Desenvolvido por',
    requestedBy: 'Com o apoio da',
    // Com o código e a data de aprovação do material (revisão médica da Lilly, 07/12/2026)
    audience: 'Conteúdo destinado exclusivamente a profissionais da saúde. MMAT-11675. Dezembro/2026.',
    privacy: { label: 'Política de privacidade', href: 'https://www.medscape.com/public/privacy' },
    newTab: '(abre em nova aba)',
  },

  ui: {
    skip: 'Ir para o conteúdo',
    homePartner: (name) => `${name}, voltar ao início`,
    homeMedscape: 'Medscape, voltar ao início',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    mainNav: 'Principal',
    language: 'Idioma',
    exploreCoverage: 'Assistir à série',
    featuredEyebrow: 'Assista à série',
    featuredTitle: 'Tratamento da LLC na prática clínica',
    featuredLead: 'Especialistas discutem diretrizes e evidências emergentes e mostram como a eficácia, a segurança e as preferências do paciente orientam a individualização do tratamento da leucemia linfocítica crônica (LLC).',
    watchNow: 'Assistir',
    duration: 'Duração',

    // Antes da publicação dos conteúdos
    soon: 'Em breve',
    soonExpected: (date) => `Previsto para ${date}`,
    video: 'Vídeo',
  },

  page: {
    back: 'Voltar para a série',

    // Página de vídeo: compartilhamento, abas, transcrição e "Sobre o vídeo"
    share: 'Compartilhar',
    shareEmail: 'E-mail',
    shareWhatsapp: 'WhatsApp',
    shareEmailLabel: 'Compartilhar por e-mail',
    shareWhatsappLabel: 'Compartilhar pelo WhatsApp',
    shareText: (title, name) => `${title} | ${name}`,
    transcript: 'Transcrição do vídeo',
    downloadPdf: 'Baixar em PDF',
    downloadBusy: 'Gerando PDF…',
    downloadError: 'Não foi possível gerar o PDF. Tente novamente.',
    downloadSoon: 'PDF disponível quando a transcrição for publicada.',
    about: 'Sobre o vídeo',
    aboutIntro: (name, sponsor) => [
      `Este vídeo integra a série ${name}, desenvolvida pela Medscape com o apoio da ${sponsor}.`,
      'São quatro episódios com especialistas sobre a diretriz da EHA, as evidências emergentes e as decisões de tratamento na leucemia linfocítica crônica (LLC).',
    ],
    coiTitle: 'Declaração de conflitos de interesse e responsabilidade editorial',
    coiText: (sponsor) => [
      'Os especialistas participantes declaram seus potenciais conflitos de interesse, em conformidade com as políticas de transparência aplicáveis à atividade.',
      `As opiniões, análises e recomendações médicas apresentadas neste vídeo são de responsabilidade exclusiva dos respectivos especialistas e não refletem necessariamente o posicionamento da Medscape, de seus editores, consultores ou da ${sponsor}.`,
      'O conteúdo possui caráter exclusivamente científico e educacional e não substitui a avaliação clínica individualizada ou o julgamento profissional do médico assistente.',
    ],
    speakersTitle: 'Especialistas participantes',
    bio: 'Minicurrículo',
    coi: 'Conflitos de interesse',
    videoSoon: 'O vídeo será publicado aqui assim que a gravação final for aprovada.',
    // Página de conteúdo patrocinado: aviso no topo, acima do título (handoff, pág. 10)
    sponsoredBy: 'Com o apoio da',
    // Abertura da página de vídeo: "Leucemia linfocítica crônica (LLC) em perspectiva · Vídeo 2 de 4" e o índice da série
    episode: (n, total) => `Vídeo ${n} de ${total}`,
    inSeries: 'Nesta série',
    nowWatching: 'Você está assistindo',
    formatValue: 'Vídeo com transcrição',
    format: 'Formato',
    event: 'Série',
    related: 'Continue explorando',
    relatedSub: (name) => `Outros episódios da série ${name}.`,
    notFound: 'Conteúdo não encontrado',
    notFoundText: 'O link pode estar incompleto ou o conteúdo ainda não foi publicado.',
    notFoundBack: 'Voltar para a série',
    // Modelo mostrado enquanto o vídeo está "Em breve" e os especialistas não foram informados; some ao publicar o vídeo
    placeholderSpeaker: {
      placeholder: true,
      name: 'Dr(a). [Nome completo do especialista]',
      specialty: '[Especialidade médica]',
      role: '[Cargo e instituição]',
      bio: '[Breve apresentação da trajetória profissional, formação acadêmica, atuação institucional e experiência na área relacionada ao conteúdo do vídeo.]',
      coi: '[Conflitos declarados pelo especialista ou ausência de conflitos, conforme declaração individual.]',
    },
  },
};
