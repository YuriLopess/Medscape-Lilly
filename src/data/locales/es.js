// Textos en español. Misma estructura que pt.js.

const join = (names) =>
  names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} y ${names.at(-1)}`;

export default {
  code: 'es',
  htmlLang: 'es',
  short: 'ES',
  name: 'Español',

  // Textos do banner (tradução da sugestão em português: aguardando aprovação)
  event: {
    name: 'Hematología en perspectiva',
    eyebrow: 'Serie en video · Hematología',
    tagline: 'Ciencia y práctica clínica en diálogo',
    title: ['Hematología en', 'perspectiva'],
    lead: 'Cuatro conversaciones con especialistas para acercar evidencia, experiencia clínica y decisiones de tratamiento.',
    heroAlt: '',
  },

  about: {
    eyebrow: 'Sobre la serie',
    title: 'Conversaciones que parten de la práctica.',
    text: 'Una serie audiovisual con diferentes perspectivas sobre la conducción clínica en hematología. Los videos exploran cómo la individualización del tratamiento, la seguridad y las comorbilidades entran en la conversación sobre el cuidado.',
    tagsLabel: 'Temas de la serie',
    tags: ['Decisión clínica', 'Individualización', 'Seguridad', 'Comorbilidades'],
  },

  // Empresa que apoia a série (logo em content.js → partnerLogo)
  partner: 'Lilly',

  nav: { home: 'Inicio', sobre: 'Sobre la serie', destaques: 'Videos' },

  // Especialistas dos vídeos, pelo id do cadastro em content.js → people:
  // { 'nome-sobrenome': { specialty: 'Hematologia', role: 'Cargo e instituição', bio: 'Minicurrículo.', coi: 'Conflitos declarados.' } }
  people: {
    'rafael-gaiola': { role: 'Especialista invitado' },
    'talita-silveira': { role: 'Especialista invitada' },
    'patricia-jacon': { role: 'Especialista invitada' },
  },

  // Título e texto de apoio de cada vídeo: { id: ['Título', 'Texto de apoio.'] }. Provisórios até a lista final.
  content: {
    'video-1': ['Cómo trato: decisiones en la práctica clínica', 'El Dr. Rafael Gaiola comparte su perspectiva sobre la conducción clínica y los desafíos que forman parte de las decisiones en hematología.'],
    'video-2': ['De la evidencia a la decisión: una conversación clínica', 'Una conversación temática sobre los desafíos de la práctica clínica.'],
    'video-3': ['Individualización del tratamiento en la práctica', 'Talita Silveira conversa sobre la individualización del tratamiento y los aspectos clínicos que ayudan a orientar cada decisión.'],
    'video-4': ['Seguridad y comorbilidades en la elección terapéutica', 'Patrícia Jacon aborda cómo la seguridad y las comorbilidades se conectan con la individualización del tratamiento y la toma de decisiones.'],
  },

  // Avisos obligatorios (directrices Medscape, versión en español del PDF)
  // Aviso do topo da página: começo da frase; o nome da instituição (partner) entra em seguida, em outra linha no celular
  topDisclosure: 'Desarrollado por Medscape con el apoyo de',
  // Aviso "Desarrollo General de Contenido (con la participación de un KOL/experto)" de las directrices Medscape,
  // texto en español del documento
  footerDisclaimer: (names) => {
    const plural = names.length > 1;
    return `El contenido de este programa ha sido desarrollado por Medscape con el apoyo de ${join(names)}. ` +
      `${join(names)} ${plural ? 'sugirieron' : 'sugirió'} el tema y el autor, a quien se le pagaron honorarios. ` +
      `${join(names)} ${plural ? 'llevaron' : 'llevó'} a cabo una aprobación médica completa para garantizar el cumplimiento de las regulaciones. ` +
      'Ninguna parte de este programa puede reproducirse de ninguna forma sin el permiso del editor. ' +
      'Los puntos de vista y opiniones expresados no son necesariamente los de Medscape, su editor, asesores o anunciantes.';
  },

  // Rodapé mínimo: marcas, público, privacidade e o aviso obrigatório (acima)
  footer: {
    developedBy: 'Desarrollado por',
    requestedBy: 'Con el apoyo de',
    audience: 'Contenido destinado exclusivamente a profesionales de la salud.',
    privacy: { label: 'Política de privacidad', href: 'https://www.medscape.com/public/privacy' },
    newTab: '(se abre en una nueva pestaña)',
  },

  ui: {
    skip: 'Ir al contenido',
    homePartner: (name) => `${name}, volver al inicio`,
    homeMedscape: 'Medscape, volver al inicio',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    mainNav: 'Principal',
    language: 'Idioma',
    exploreCoverage: 'Ver la serie',
    featuredEyebrow: 'Vea la serie',
    featuredTitle: 'Cuatro temas, diferentes perspectivas.',
    featuredLead: '',
    watchNow: 'Ver',
    duration: 'Duración',
    supportersTitle: 'Patrocinadores',

    // Antes de la publicación de los contenidos
    soon: 'Próximamente',
    soonExpected: (date) => `Previsto para el ${date}`,
    video: 'Video',
  },

  page: {
    back: 'Volver a la serie',

    // Página de vídeo: compartilhamento, abas, transcrição e "Sobre o vídeo" (traduções aguardando aprovação)
    share: 'Compartir',
    shareEmail: 'Correo',
    shareWhatsapp: 'WhatsApp',
    shareEmailLabel: 'Compartir por correo electrónico',
    shareWhatsappLabel: 'Compartir por WhatsApp',
    shareText: (title, name) => `${title} | ${name}`,
    transcript: 'Transcripción del video',
    downloadPdf: 'Descargar en PDF',
    downloadBusy: 'Generando PDF…',
    downloadError: 'No se pudo generar el PDF. Inténtelo de nuevo.',
    downloadSoon: 'PDF disponible cuando se publique la transcripción.',
    about: 'Sobre el video',
    aboutIntro: (name, sponsor) => [
      `Este video forma parte de la serie ${name}, desarrollada por Medscape con el apoyo de ${sponsor}.`,
      'Son cuatro conversaciones con especialistas sobre la conducción clínica en hematología: cómo la individualización del tratamiento, la seguridad y las comorbilidades entran en las decisiones de cuidado.',
    ],
    coiTitle: 'Declaración de conflictos de interés y responsabilidad editorial',
    coiText: (sponsor) => [
      'Los especialistas participantes declaran sus potenciales conflictos de interés, de conformidad con las políticas de transparencia aplicables a la actividad.',
      `Las opiniones, análisis y recomendaciones médicas presentadas en este video son responsabilidad exclusiva de los respectivos especialistas y no reflejan necesariamente la posición de Medscape, de sus editores, asesores o de ${sponsor}.`,
      'El contenido tiene carácter exclusivamente científico y educativo y no sustituye la evaluación clínica individualizada ni el juicio profesional del médico tratante.',
    ],
    speakersTitle: 'Especialistas participantes',
    bio: 'Minicurrículum',
    coi: 'Conflictos de interés',
    videoSoon: 'El video se publicará aquí en cuanto se apruebe la grabación final.',
    // Página de contenido patrocinado: aviso arriba, sobre el título (handoff, pág. 10)
    sponsoredBy: 'Con el apoyo de',
    // Abertura da página de vídeo: "Hematologia em perspectiva · Vídeo 2 de 4" e o índice da série
    episode: (n, total) => `Video ${n} de ${total}`,
    inSeries: 'En esta serie',
    nowWatching: 'Estás viendo',
    formatValue: 'Video con transcripción',
    format: 'Formato',
    event: 'Serie',
    related: 'Siga explorando',
    relatedSub: (name) => `Otros episodios de la serie ${name}.`,
    notFound: 'Contenido no encontrado',
    notFoundText: 'Es posible que el enlace esté incompleto o que el contenido aún no se haya publicado.',
    notFoundBack: 'Volver a la serie',
    // Modelo mostrado enquanto o vídeo está "Em breve" e os especialistas não foram informados; some ao publicar o vídeo
    placeholderSpeaker: {
      placeholder: true,
      name: 'Dr(a). [Nombre completo del especialista]',
      specialty: '[Especialidad médica]',
      role: '[Cargo e institución]',
      bio: '[Breve presentación de la trayectoria profesional, formación académica, actuación institucional y experiencia en el área relacionada con el video.]',
      coi: '[Conflictos declarados por el especialista o ausencia de conflictos, según declaración individual.]',
    },
  },
};
