# Imagens originais

Arquivos de origem das imagens do site, em alta resolução. Ficam fora de `public/` e não vão para o site publicado:
servem para refazer um recorte ou trocar uma imagem sem perder qualidade.

| Arquivo | Onde aparece | Arquivo no site | Nome original |
|---|---|---|---|
| `hero.webp` | Banner da Home | `public/images/hero.jpg` | Células Sanguíneas em Fluxo Profundo |
| `video-1.webp` | Capa do vídeo 1 | `public/images/videos/video-1.jpg` | Análise Microscópica de Sangue no Laboratório |
| `video-2.webp` | Capa do vídeo 2 | `public/images/videos/video-2.jpg` | Consultório de Hematologia Aconchegante |
| `video-3.webp` | Capa do vídeo 3 | `public/images/videos/video-3.jpg` | Individualização do tratamento em laboratório |
| `video-4.webp` | Capa do vídeo 4 | `public/images/videos/video-4.jpg` | Infográfico Médico em Mesa Clínica |
| `lilly-logo-original.png` | Logo da Lilly (cabeçalho, rodapé, apoiadores) | `public/images/logos/lilly.png` | Lockup vertical enviado pela Lilly |

Para trocar uma imagem: salve o JPG final em `public/images/...` com o mesmo nome e rode
`python scripts/gerar-variantes.py` (gera os tamanhos menores e o WebP que o site usa).
