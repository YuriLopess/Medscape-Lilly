/*
  Nome da série: título das páginas, prévia de compartilhamento e tela de cadastro (em português; dentro do app cada
  idioma tem o seu em locales/<idioma>.js → event.name). Arquivo sem dependências: também é lido por vite.config.js
  e pela tela pública de cadastro.
*/
export const EDITION = 2026;
export const EVENT_NAME = 'Leucemia linfocítica crônica (LLC) em perspectiva';

// Série temática, sem cobertura de congresso: sem datas nem cidade (o site esconde as linhas de data e local).
// Uma edição com datas usaria { start: 'AAAA-MM-DD', end: 'AAAA-MM-DD' } e o texto em locales/<idioma>.js → editions.
export const eventDates = null;
