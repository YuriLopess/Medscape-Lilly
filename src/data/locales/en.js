// English texts. Same structure as pt.js.

const join = (names) =>
  names.length <= 1
    ? names.join('')
    : names.length === 2
      ? names.join(' and ')
      : `${names.slice(0, -1).join(', ')}, and ${names.at(-1)}`;

export default {
  code: 'en',
  htmlLang: 'en',
  short: 'EN',
  name: 'English',

  // Textos do banner (tradução da sugestão em português: aguardando aprovação)
  event: {
    name: 'Hematology in perspective',
    eyebrow: 'Video series · Hematology',
    tagline: 'Science and clinical practice in dialogue',
    title: ['Hematology in', 'perspective'],
    lead: 'Four conversations with experts bringing together evidence, clinical experience, and treatment decisions.',
    heroAlt: '',
  },

  about: {
    eyebrow: 'About the series',
    title: 'Conversations rooted in practice.',
    text: 'A video series with different perspectives on clinical management in hematology. The videos explore how treatment individualization, safety, and comorbidities shape the conversation about care.',
    tagsLabel: 'Series topics',
    tags: ['Clinical decisions', 'Individualization', 'Safety', 'Comorbidities'],
  },

  // Empresa que apoia a série (logo em content.js → partnerLogo)
  partner: 'Lilly',

  nav: { home: 'Home', sobre: 'About the series', destaques: 'Videos' },

  // Especialistas dos vídeos, pelo id do cadastro em content.js → people:
  // { 'nome-sobrenome': { specialty: 'Hematologia', role: 'Cargo e instituição', bio: 'Minicurrículo.', coi: 'Conflitos declarados.' } }
  people: {
    'rafael-gaiola': { role: 'Guest expert' },
    'talita-silveira': { role: 'Guest expert' },
    'patricia-jacon': { role: 'Guest expert' },
  },

  // Título e texto de apoio de cada vídeo: { id: ['Título', 'Texto de apoio.'] }. Provisórios até a lista final.
  content: {
    'video-1': ['How I treat: decisions in clinical practice', 'Dr. Rafael Gaiola shares his perspective on clinical management and the challenges that are part of decision-making in hematology.'],
    'video-2': ['From evidence to decision: a clinical conversation', 'A thematic conversation about the challenges of clinical practice.'],
    'video-3': ['Treatment individualization in practice', 'Talita Silveira discusses treatment individualization and the clinical aspects that help guide each decision.'],
    'video-4': ['Safety and comorbidities in treatment choice', 'Patrícia Jacon addresses how safety and comorbidities connect to treatment individualization and decision-making.'],
  },

  // Required disclaimers (Medscape guidelines, English version from the PDF)
  // Aviso do topo da página: começo da frase; o nome da instituição (partner) entra em seguida, em outra linha no celular
  topDisclosure: 'Developed by Medscape with support from',
  // Aviso "General Content Development (with KOL/expert participation)" das diretrizes Medscape, texto em inglês do documento
  footerDisclaimer: (names) =>
    `Content included in this program has been developed by Medscape with support from ${join(names)}. ` +
    `${join(names)} suggested the topic and author, who was paid an honorarium. ` +
    `${join(names)} carried out full medical approval to ensure compliance with regulations. ` +
    'No part of this program may be reproduced in any form without the permission of the publisher. ' +
    'The views and opinions expressed are not necessarily those of Medscape, its publisher, advisers, or advertisers.',

  // Rodapé mínimo: marcas, público, privacidade e o aviso obrigatório (acima)
  footer: {
    developedBy: 'Developed by',
    requestedBy: 'With support from',
    audience: 'Content intended exclusively for healthcare professionals.',
    privacy: { label: 'Privacy policy', href: 'https://www.medscape.com/public/privacy' },
    newTab: '(opens in a new tab)',
  },

  ui: {
    skip: 'Skip to content',
    homePartner: (name) => `${name}, back to home`,
    homeMedscape: 'Medscape, back to home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main',
    language: 'Language',
    exploreCoverage: 'Watch the series',
    featuredEyebrow: 'Watch the series',
    featuredTitle: 'Four topics, different perspectives.',
    featuredLead: '',
    watchNow: 'Watch',
    duration: 'Duration',
    supportersTitle: 'Supporters',

    // Before the content is published
    soon: 'Coming soon',
    soonExpected: (date) => `Expected on ${date}`,
    video: 'Video',
  },

  page: {
    back: 'Back to the series',

    // Página de vídeo: compartilhamento, abas, transcrição e "Sobre o vídeo" (traduções aguardando aprovação)
    share: 'Share',
    shareEmail: 'Email',
    shareWhatsapp: 'WhatsApp',
    shareEmailLabel: 'Share by email',
    shareWhatsappLabel: 'Share on WhatsApp',
    shareText: (title, name) => `${title} | ${name}`,
    transcript: 'Video transcript',
    downloadPdf: 'Download PDF',
    downloadBusy: 'Generating PDF…',
    downloadError: 'The PDF could not be generated. Please try again.',
    downloadSoon: 'PDF available once the transcript is published.',
    about: 'About the video',
    aboutIntro: (name, sponsor) => [
      `This video is part of the series ${name}, developed by Medscape with support from ${sponsor}.`,
      'Four conversations with experts on clinical management in hematology: how treatment individualization, safety, and comorbidities shape care decisions.',
    ],
    coiTitle: 'Conflict of interest and editorial responsibility statement',
    coiText: (sponsor) => [
      'The participating experts disclose their potential conflicts of interest, in accordance with the transparency policies applicable to this activity.',
      `The medical opinions, analyses, and recommendations presented in this video are the sole responsibility of the respective experts and do not necessarily reflect the position of Medscape, its publishers, advisers, or ${sponsor}.`,
      'The content is exclusively scientific and educational and does not replace individualized clinical assessment or the professional judgment of the treating physician.',
    ],
    speakersTitle: 'Participating experts',
    bio: 'Short biography',
    coi: 'Conflicts of interest',
    videoSoon: 'The video will be published here as soon as the final recording is approved.',
    // Sponsored content page: disclosure at the top, above the title (handoff, p. 10)
    sponsoredBy: 'With support from',
    // Abertura da página de vídeo: "Hematologia em perspectiva · Vídeo 2 de 4" e o índice da série
    episode: (n, total) => `Video ${n} of ${total}`,
    inSeries: 'In this series',
    nowWatching: 'Now watching',
    formatValue: 'Video with transcript',
    format: 'Format',
    event: 'Series',
    related: 'Keep exploring',
    relatedSub: (name) => `More episodes of the ${name} series.`,
    notFound: 'Content not found',
    notFoundText: 'The link may be incomplete, or the content has not been published yet.',
    notFoundBack: 'Back to the series',
    // Modelo mostrado enquanto o vídeo está "Em breve" e os especialistas não foram informados; some ao publicar o vídeo
    placeholderSpeaker: {
      placeholder: true,
      name: 'Dr. [Full name of the expert]',
      specialty: '[Medical specialty]',
      role: '[Title and institution]',
      bio: '[Brief overview of career, academic background, institutional role, and experience in the area related to the video.]',
      coi: '[Conflicts disclosed by the expert, or absence of conflicts, per individual statement.]',
    },
  },
};
