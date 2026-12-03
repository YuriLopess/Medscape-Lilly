// Fita de dois arcos do key visual Medscape (banner da Home e abertura das páginas de vídeo): nasce azul e chega
// vermelha, no mesmo quadro da foto do banner (1914 × 942, alinhado à direita).
// id: prefixo dos degradês/filtro do SVG (único por página)
export default function Ribbon({ className, id }) {
  const line = `url(#${id}-line)`;
  return (
    <svg className={className} viewBox="0 0 1914 942" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-line`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="942">
          <stop offset="0" stopColor="#0f9ed5" stopOpacity=".25" />
          <stop offset=".22" stopColor="#0f9ed5" />
          <stop offset=".58" stopColor="#4b8de6" />
          <stop offset=".84" stopColor="#e2508f" />
          <stop offset="1" stopColor="#ff5a70" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id={`${id}-band`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="942">
          <stop offset="0" stopColor="#0f9ed5" stopOpacity=".05" />
          <stop offset=".4" stopColor="#2f9fe6" stopOpacity=".26" />
          <stop offset=".66" stopColor="#4a5fe0" stopOpacity=".28" />
          <stop offset="1" stopColor="#a02b93" stopOpacity=".42" />
        </linearGradient>
        {/* Desfoque das bordas da faixa: ela se dissolve no fundo, sem corte seco */}
        <filter id={`${id}-soft`} x="-50%" y="-10%" width="200%" height="120%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <path style={{ fill: `url(#${id}-band)` }} filter={`url(#${id}-soft)`} d="M776 -30 C 648 170, 622 470, 716 674 C 764 778, 838 878, 930 985 L1000 985 C 898 866, 812 758, 764 652 C 678 462, 704 172, 834 -30 Z" />
      {/* Halo e linha, nas duas bordas */}
      <path stroke={line} strokeWidth="9" strokeOpacity=".16" d="M776 -30 C 648 170, 622 470, 716 674 C 764 778, 838 878, 930 985" />
      <path stroke={line} strokeWidth="9" strokeOpacity=".16" d="M834 -30 C 704 172, 678 462, 764 652 C 812 758, 898 866, 1000 985" />
      <path stroke={line} strokeWidth="1.75" d="M776 -30 C 648 170, 622 470, 716 674 C 764 778, 838 878, 930 985" />
      <path stroke={line} strokeWidth="1.75" d="M834 -30 C 704 172, 678 462, 764 652 C 812 758, 898 866, 1000 985" />
    </svg>
  );
}
