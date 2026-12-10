// Estrutura do conteúdo do site (ids, patrocinador, durações, imagens). A série "Leucemia linfocítica crônica (LLC) em
// perspectiva" tem// 4 vídeos, todos na Home (seção "Assista à série", #destaques), cada um com página própria em #/videos/<slug>.
// Imagens: coloque os arquivos em /public/images e rode python scripts/gerar-variantes.py; enquanto não existirem,
// o site mostra um placeholder no lugar.
//
// Os textos de cada idioma ficam em ./locales (pt.js, es.js, en.js), todos com a mesma estrutura.
import pt from './locales/pt.js';
import es from './locales/es.js';
import en from './locales/en.js';
import { EVENT_NAME } from './edition.js';
import { transcripts } from './transcripts.js';
import variants from './image-variants.json';

export const locales = { pt, es, en };
export const defaultLang = 'pt';

// Imagens fixas do site: só entram quando o arquivo existir e tiver passado por scripts/gerar-variantes.py
const ifReady = (src) => (variants[src] ? src : null);

const eventBase = {
  name: EVENT_NAME, // ./edition.js; cada idioma traduz em locales/<idioma>.js → event.name
  heroImage: ifReady('images/hero.jpg'),
};

// Empresa que apoia a série: assina o cabeçalho (à direita), o rodapé e os avisos obrigatórios.
// Sem logo, aparece o nome. ?v=1: a Cloudflare guarda imagens por 7 dias; ao trocar o arquivo, suba o número.
const SPONSOR = 'Lilly';
const partnerLogo = 'images/logos/lilly.png?v=2';
// Versão branca, para fundos azuis escuros (brandbook: logo invertido só sobre fundo escuro e chapado)
const partnerLogoWhite = 'images/logos/lilly-branco.png?v=1';

/*
  Especialistas dos vídeos. Os vídeos citam a pessoa pelo nome; qualquer um dos nomes da lista liga o vídeo à foto e
  aos dados dela. Função na série, especialidade, cargo, minicurrículo e conflitos em locales/<idioma>.js → people[id].
  crm: registro profissional, mostrado ao lado do nome (revisão médica da Lilly, 07/12/2026).
  Foto (opcional, quadrada, 360 px ou mais): photo: 'images/especialistas/nome-sobrenome.jpg?v=1'. Sem foto, aparecem
  as iniciais.
*/
const people = [
  { id: 'ederson-mattos', names: ['Dr. Ederson Roberto de Mattos'], crm: 'CRM-SP 102054' },
  { id: 'danielle-leao', names: ['Dra. Danielle Leão'], crm: 'CRM-SP 94841' },
  { id: 'talita-silveira', names: ['Dra. Talita Maira Bueno da Silveira'], crm: 'CRM-SP 113065' },
  { id: 'patricia-giacon', names: ['Dra. Patrícia Giacon'], crm: 'CRM-SP 125651' },
];
const personByName = new Map(people.flatMap((p) => p.names.map((n) => [n, p])));

// Rota dos vídeos: #/videos/<slug>
export const VIDEOS = 'videos';

/*
  Os 4 vídeos, nesta ordem: o primeiro aparece grande na Home, os outros três menores. Título e texto de apoio em
  locales/<idioma>.js → content[id]; transcrição em transcripts.js. Sem videoSrc, o vídeo aparece como "Em breve".
  slug:     parte final da URL; fica em português nos três idiomas, para o link não quebrar ao trocar de idioma
  focus:    parte da capa que deve ficar visível quando o card recorta a imagem (ex.: '72% 50%')
  Ao publicar, acrescente: videoSrc: 'videos/video-1.mp4', duration: '05:40', date: 'AAAA-MM-DD'
  (e, se houver, transcriptPdf: 'transcricoes/video-1.pdf' e captionsSrc: 'videos/video-1.vtt').
  Não usar players externos (Vimeo, YouTube etc.): eles gravam cookies, e as diretrizes Medscape proíbem coletar
  dados pessoais nas landing pages.
  Vídeos 1 e 2: gravados no workshop (palestrante e moderadora); 3 e 4: gravados à distância.
*/
const workshop = [{ name: 'Dr. Ederson Roberto de Mattos' }, { name: 'Dra. Danielle Leão' }];
const featuredBase = [
  { n: 1, slug: 'diretriz-eha-2026', speakers: workshop },
  { n: 2, slug: 'novas-evidencias-em-llc', speakers: workshop },
  { n: 3, slug: 'primeira-linha-na-llc', speakers: [{ name: 'Dra. Talita Maira Bueno da Silveira' }] },
  { n: 4, slug: 'eficacia-seguranca-e-decisao-compartilhada', speakers: [{ name: 'Dra. Patrícia Giacon' }] },
].map(({ n, ...v }) => ({
  id: `video-${n}`,
  number: n, // posição na série ("Vídeo 2 de 4" e o índice da abertura da página de vídeo)
  topic: VIDEOS,
  sponsor: SPONSOR,
  image: ifReady(`images/videos/video-${n}.jpg`),
  ...v,
}));

// Apoiadores (avisos obrigatórios de apoio: topo, rodapé e página de vídeo).
// Não incluir a Medscape aqui: pelas diretrizes, o logo dela só aparece no cabeçalho/rodapé, nunca ao lado da empresa.
export const supporters = [{ name: SPONSOR, logo: partnerLogo, logoWhite: partnerLogoWhite }];

/*
  Avisos de apoio exigidos pelas diretrizes Medscape (Landing Page Branding and Content Dev Guidelines):
  - Topo da página: "Desenvolvido pela Medscape com o apoio da Lilly"
  - Rodapé de todas as páginas: aviso de "Desenvolvimento Geral de Conteúdo (com a participação de um KOL/expert)"
  - Nunca usar "parceria" para a relação Medscape + empresa
  Os textos de cada idioma (topDisclosure, footerDisclaimer) estão em locales/.
*/
const sponsorNames = supporters.map((s) => s.name);
const sponsorOf = (name) => supporters.find((s) => s.name === name);

// Monta todo o conteúdo do site num idioma. Resultado guardado: cada idioma é montado uma vez só.
const cache = {};

export function buildContent(lang) {
  if (cache[lang]) return cache[lang];
  const L = locales[lang] ?? locales[defaultLang];
  const event = { ...eventBase, ...L.event };

  // Data por extenso no idioma atual. UTC fixo: sem isso, o fuso do navegador pode puxar um dia a menos.
  const dateFormat = new Intl.DateTimeFormat(L.htmlLang, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const formatDate = (iso) => dateFormat.format(new Date(`${iso}T00:00:00Z`)).replace('.', '');

  // Dados da pessoa no idioma: { specialty, role (texto ou lista), bio, coi }
  const personInfo = (person) => L.people?.[person?.id];

  const prepare = (item) => {
    const [title, description] = L.content[item.id] ?? [item.id, ''];
    return {
      ...item,
      type: 'video',
      title,
      description,
      summary: description,
      href: `#/${item.topic}/${item.slug}`,
      sponsored: Boolean(item.sponsor),
      sponsorInfo: item.sponsor ? sponsorOf(item.sponsor) : null,
      dateLabel: item.date ? formatDate(item.date) : null,
      transcript: transcripts[item.id] ?? null,
      // Ainda não publicado (sem arquivo de vídeo): aparece com o selo "Em breve"
      upcoming: !item.videoSrc,
      // Foto e dados vêm do cadastro de especialistas, pelo nome
      speakers: (item.speakers ?? []).map((s) => {
        const p = personByName.get(s.name);
        return p ? { photo: p.photo, crm: p.crm, ...personInfo(p), ...s } : s;
      }),
    };
  };

  // Publicados sempre na frente dos "Em breve" (sem mudar a ordem dentro de cada grupo)
  const publishedFirst = (list) => [...list].sort((a, b) => Number(a.upcoming) - Number(b.upcoming));
  // A série na ordem original (índice da página de vídeo); na Home, os publicados vêm primeiro
  const series = featuredBase.map(prepare);
  const featuredVideos = publishedFirst(series);

  const getContent = (topic, slug) => featuredVideos.find((c) => c.topic === topic && c.slug === slug) ?? null;
  // "Continue explorando": os outros vídeos da série
  const relatedContent = (item, count = 3) => featuredVideos.filter((c) => c.id !== item.id).slice(0, count);

  cache[lang] = {
    lang: L.code,
    htmlLang: L.htmlLang,
    event,
    about: L.about,
    // Menu global: Home | Sobre a série | Vídeos
    navLinks: [
      { key: 'home', label: L.nav.home, href: '#/' },
      { key: 'sobre', label: L.nav.sobre, href: '#sobre' },
      { key: 'destaques', label: L.nav.destaques, href: '#destaques' },
    ],
    featuredVideos,
    series,
    getContent,
    relatedContent,
    disclosure: {
      // Topo da página: frase + nome da empresa (em outra linha no celular)
      top: `${L.topDisclosure} ${L.partner}`,
      topParts: [L.topDisclosure, L.partner],
      footer: L.footerDisclaimer(sponsorNames),
    },
    partner: { name: L.partner, logo: partnerLogo },
    footer: L.footer,
    nav: L.nav,
    ui: L.ui,
    page: L.page,
  };
  return cache[lang];
}
