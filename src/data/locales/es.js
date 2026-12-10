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
    name: 'Leucemia linfocítica crónica (LLC) en perspectiva',
    eyebrow: 'Serie en video · Hematología',
    tagline: 'Ciencia y práctica clínica en diálogo',
    title: ['Leucemia linfocítica crónica', '(LLC) en perspectiva'],
    lead: 'Cuatro episodios con especialistas sobre la guía de la EHA, la evidencia emergente y las decisiones de tratamiento en la leucemia linfocítica crónica (LLC).',
    heroAlt: '',
  },

  about: {
    eyebrow: 'Sobre la serie',
    title: '¿Cómo orienta la evidencia las decisiones en la práctica?',
    text: 'La serie analiza las implicaciones de la guía de la EHA para la práctica clínica y las preguntas que nuevas investigaciones buscan responder. Los especialistas abordan cómo la biología de la enfermedad, las comorbilidades y las preferencias del paciente ayudan a individualizar el tratamiento, considerando la eficacia y la seguridad de las opciones en la decisión compartida.',
    tagsLabel: 'Temas de la serie',
    tags: ['Guía y nueva evidencia', 'Individualización del tratamiento', 'Seguridad y eficacia', 'Decisión compartida'],
  },

  // Empresa que apoia a série (logo em content.js → partnerLogo)
  partner: 'Lilly',

  nav: { home: 'Inicio', sobre: 'Sobre la serie', destaques: 'Videos' },

  // Especialistas dos vídeos, pelo id do cadastro em content.js → people:
  // { 'nome-sobrenome': { part: 'Função na série', specialty: 'Hematologia', role: 'Cargo e instituição', bio: 'Minicurrículo.',
  //   coi: 'Conflitos declarados.' } }
  people: {
    'ederson-mattos': {
      part: 'Ponente principal',
      specialty: 'Hematología y Hemoterapia',
      role: 'Coordinador médico de Hematología del Hospital Amaral Carvalho',
    },
    'danielle-leao': {
      part: 'Moderadora',
      specialty: 'Hematología y Hemoterapia',
      role: [
        'Hematóloga titular del Centro de Oncología y Hematología de BP – A Beneficência Portuguesa de São Paulo',
        'Hematóloga e investigadora clínica de BP y de CROMA Oncologia',
        'Coordinadora del Comité de Investigación de la ABHH',
      ],
    },
    'talita-silveira': {
      specialty: 'Hematología y Hemoterapia, con enfoque en oncohematología',
      role: 'Médica asistente en el Centro de Referencia de Neoplasias Hematológicas del A.C.Camargo Cancer Center',
    },
    'patricia-giacon': {
      specialty: 'Hematología y Hemoterapia',
      role: [
        'Responsable del Servicio de Oncohematología del Hospital Santa Marcelina',
        'Médica hematóloga, con título de especialista por la ABHH',
        'Responsable de la consulta ambulatoria de enfermedades linfoproliferativas del Hospital Santa Marcelina',
        'Investigadora principal en los estudios clínicos de linfomas y LLC en el Centro de Investigación Clínica del Hospital Santa Marcelina',
      ],
    },
  },

  // Título e texto de apoio de cada vídeo: { id: ['Título', 'Texto de apoio.'] }. Provisórios até a lista final.
  content: {
    'video-1': ['¿Qué cambió en la guía de la EHA 2026 para la LLC?', 'Una conversación sobre las principales actualizaciones de la guía y cómo orientan las decisiones de tratamiento, desde la evaluación de los biomarcadores hasta la elección de la primera línea.'],
    'video-2': ['¿Qué pueden cambiar las nuevas evidencias en el tratamiento de la LLC?', 'Los especialistas analizan investigaciones sobre la duración del tratamiento, la enfermedad residual medible y nuevas combinaciones, además de las preguntas que aún deben responderse.'],
    'video-3': ['¿Cómo individualizar la primera línea de tratamiento en la LLC?', 'El paciente en el centro de la toma de decisiones terapéuticas'],
    'video-4': ['Eficacia, seguridad y decisión compartida en la LLC', 'La Dra. Patrícia Giacon analiza cómo ponderar beneficios, riesgos y preferencias del paciente, con atención al riesgo cardiovascular y a la evidencia sobre pirtobrutinib tras un tratamiento previo con un inhibidor covalente de BTK.'],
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
    audience: 'Contenido destinado exclusivamente a profesionales de la salud. MMAT-11675. Diciembre/2026.',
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
    featuredTitle: 'Tratamiento de la LLC en la práctica clínica',
    featuredLead: 'Especialistas analizan las guías y la evidencia emergente y muestran cómo la eficacia, la seguridad y las preferencias del paciente orientan la individualización del tratamiento de la leucemia linfocítica crónica (LLC).',
    watchNow: 'Ver',
    duration: 'Duración',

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
      'Son cuatro episodios con especialistas sobre la guía de la EHA, la evidencia emergente y las decisiones de tratamiento en la leucemia linfocítica crónica (LLC).',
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
    // Abertura da página de vídeo: "Leucemia linfocítica crônica (LLC) em perspectiva · Vídeo 2 de 4" e o índice da série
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
