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
    name: 'Chronic lymphocytic leukemia (CLL) in perspective',
    eyebrow: 'Video series · Hematology',
    tagline: 'Science and clinical practice in dialogue',
    title: ['Chronic lymphocytic leukemia', '(CLL) in perspective'],
    lead: 'Four episodes with experts on the EHA guideline, emerging evidence, and treatment decisions in chronic lymphocytic leukemia (CLL).',
    heroAlt: '',
  },

  about: {
    eyebrow: 'About the series',
    title: 'How does evidence guide decisions in practice?',
    text: 'The series discusses the implications of the EHA guideline for clinical practice and the questions new research seeks to answer. The experts address how disease biology, comorbidities, and patient preferences help individualize treatment, weighing the efficacy and safety of the options in shared decision-making.',
    tagsLabel: 'Series topics',
    tags: ['Guideline and new evidence', 'Treatment individualization', 'Safety and efficacy', 'Shared decision-making'],
  },

  // Empresa que apoia a série (logo em content.js → partnerLogo)
  partner: 'Lilly',

  nav: { home: 'Home', sobre: 'About the series', destaques: 'Videos' },

  // Especialistas dos vídeos, pelo id do cadastro em content.js → people:
  // { 'nome-sobrenome': { part: 'Função na série', specialty: 'Hematologia', role: 'Cargo e instituição', bio: 'Minicurrículo.',
  //   coi: 'Conflitos declarados.' } }
  people: {
    'ederson-mattos': {
      part: 'Lead speaker',
      specialty: 'Hematology and Hemotherapy',
      role: 'Medical coordinator of Hematology at Hospital Amaral Carvalho',
    },
    'danielle-leao': {
      part: 'Moderator',
      specialty: 'Hematology and Hemotherapy',
      role: [
        'Staff hematologist at the Oncology and Hematology Center of BP – A Beneficência Portuguesa de São Paulo',
        'Hematologist and clinical researcher at BP and CROMA Oncologia',
        'Coordinator of the ABHH Research Committee',
      ],
    },
    'talita-silveira': {
      specialty: 'Hematology and Hemotherapy, with a focus on onco-hematology',
      role: 'Attending physician at the Reference Center for Hematologic Malignancies of A.C.Camargo Cancer Center',
    },
    'patricia-giacon': {
      specialty: 'Hematology and Hemotherapy',
      role: [
        'Head of the Onco-Hematology Service at Hospital Santa Marcelina',
        'Hematologist, board-certified by ABHH',
        'Head of the lymphoproliferative disorders outpatient clinic at Hospital Santa Marcelina',
        'Principal investigator in lymphoma and CLL clinical trials at the Clinical Research Center of Hospital Santa Marcelina',
      ],
    },
  },

  // Título e texto de apoio de cada vídeo: { id: ['Título', 'Texto de apoio.'] }. Provisórios até a lista final.
  content: {
    'video-1': ['What changed in the EHA 2026 guideline for CLL?', 'A conversation about the main updates to the guideline and how they guide treatment decisions, from biomarker assessment to the choice of first-line therapy.'],
    'video-2': ['What could new evidence change in CLL treatment?', 'The experts discuss research on treatment duration, measurable residual disease, and new combinations, as well as the questions that remain to be answered.'],
    'video-3': ['How can first-line treatment be individualized in CLL?', 'The patient at the center of treatment decision-making'],
    'video-4': ['Efficacy, safety, and shared decision-making in CLL', 'Dr. Patrícia Giacon discusses how to weigh benefits, risks, and patient preferences, with attention to cardiovascular risk and the evidence on pirtobrutinib after prior treatment with a covalent BTK inhibitor.'],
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
    audience: 'Content intended exclusively for healthcare professionals. MMAT-11675. December/2026.',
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
    featuredTitle: 'CLL treatment in clinical practice',
    featuredLead: 'Experts discuss guidelines and emerging evidence and show how efficacy, safety, and patient preferences guide the individualization of treatment for chronic lymphocytic leukemia (CLL).',
    watchNow: 'Watch',
    duration: 'Duration',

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
      'Four episodes with experts on the EHA guideline, emerging evidence, and treatment decisions in chronic lymphocytic leukemia (CLL).',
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
    // Abertura da página de vídeo: "Leucemia linfocítica crônica (LLC) em perspectiva · Vídeo 2 de 4" e o índice da série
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
