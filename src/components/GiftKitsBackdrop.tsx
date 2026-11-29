import { useId } from 'react';

export function GiftKitsBackdrop() {
  const uid = useId().replace(/:/g, '');

  const baubleBodyId = `kits-bauble-body-${uid}`;
  const baubleSpecId = `kits-bauble-spec-${uid}`;
  const baubleCapId = `kits-bauble-cap-${uid}`;
  const baubleShadowId = `kits-bauble-shadow-${uid}`;

  const waveRedId = `kits-wave-red-${uid}`;
  const waveRedFoldId = `kits-wave-red-fold-${uid}`;
  const waveGreenId = `kits-wave-green-${uid}`;
  const waveGreenFoldId = `kits-wave-green-fold-${uid}`;
  const goldLineId = `kits-gold-line-${uid}`;

  return (
    <>
      {/* Bola natalina 3D realista com fio dourado no canto superior direito */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 z-0 h-36 w-36 select-none sm:h-56 sm:w-56 lg:h-72 lg:w-72"
      >
        <svg viewBox="0 0 260 260" fill="none" className="h-full w-full">
          <defs>
            <radialGradient id={baubleBodyId} cx="35%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#E63943" />
              <stop offset="28%" stopColor="#B9131C" />
              <stop offset="68%" stopColor="#7C0810" />
              <stop offset="92%" stopColor="#4E0408" />
              <stop offset="100%" stopColor="#8E1A22" />
            </radialGradient>
            <radialGradient id={baubleSpecId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="45%" stopColor="#FF9CA0" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FF9CA0" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={baubleCapId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8A6427" />
              <stop offset="30%" stopColor="#E8C678" />
              <stop offset="55%" stopColor="#FFF0B8" />
              <stop offset="80%" stopColor="#B8893A" />
              <stop offset="100%" stopColor="#6E4E1B" />
            </linearGradient>
            <radialGradient id={baubleShadowId} cx="50%" cy="50%" r="50%">
              <stop offset="55%" stopColor="#2B0406" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#2B0406" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Fita dourada curva decorativa + fio vertical */}
          <path
            d="M42 -4 C88 44, 178 48, 266 12"
            stroke="#C79E4C"
            strokeWidth="2.2"
            strokeOpacity="0.75"
            fill="none"
          />
          <line x1="176" y1="0" x2="176" y2="54" stroke="#B78D3D" strokeWidth="1.6" />

          {/* Sombra ambiente da esfera */}
          <circle
            cx="182"
            cy="120"
            r="56"
            fill={`url(#${baubleShadowId})`}
          />

          {/* Argola e coroa metálica dourada */}
          <circle cx="176" cy="54" r="5" stroke="#C89F4D" strokeWidth="2" fill="none" />
          <path
            d="M164 60 C164 57, 188 57, 188 60 L190 71 C190 73, 162 73, 162 71 Z"
            fill={`url(#${baubleCapId})`}
          />
          <rect x="164" y="61" width="24" height="2" rx="1" fill="#FFF3C4" fillOpacity="0.45" />

          {/* Esfera vermelha 3D com reflexo especular realista */}
          <circle cx="176" cy="114" r="46" fill={`url(#${baubleBodyId})`} />
          <ellipse
            cx="158"
            cy="95"
            rx="16"
            ry="11"
            transform="rotate(-28 158 95)"
            fill={`url(#${baubleSpecId})`}
          />
          <ellipse
            cx="150"
            cy="88"
            rx="5"
            ry="3.2"
            transform="rotate(-28 150 88)"
            fill="#FFFFFF"
            fillOpacity="0.68"
          />
          <path
            d="M148 148 C164 157, 188 156, 202 145"
            stroke="#DF4E55"
            strokeOpacity="0.28"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Ondas orgânicas verde e vermelha com linha dourada na extremidade inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 w-full select-none leading-none"
      >
        <svg
          viewBox="0 0 1440 190"
          preserveAspectRatio="none"
          fill="none"
          className="block h-[84px] w-full sm:h-[112px] lg:h-[136px]"
        >
          <defs>
            <linearGradient id={goldLineId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D7B26A" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#C3984B" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#E4C684" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id={waveGreenId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10361F" />
              <stop offset="48%" stopColor="#174428" />
              <stop offset="100%" stopColor="#091E11" />
            </linearGradient>
            <linearGradient id={waveGreenFoldId} x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#081C10" />
              <stop offset="100%" stopColor="#123620" />
            </linearGradient>
            <linearGradient id={waveRedId} x1="0%" y1="50%" x2="100%" y2="30%">
              <stop offset="0%" stopColor="#A91019" />
              <stop offset="45%" stopColor="#C91922" />
              <stop offset="100%" stopColor="#8B0B13" />
            </linearGradient>
            <linearGradient id={waveRedFoldId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#72070D" />
              <stop offset="100%" stopColor="#990E16" />
            </linearGradient>
          </defs>

          {/* Fio dourado delicado acompanhando o contorno */}
          <path
            d="M0 78 C240 24, 520 96, 860 128 C1120 152, 1300 94, 1440 76"
            stroke={`url(#${goldLineId})`}
            strokeWidth="2.5"
            fill="none"
          />

          {/* Onda verde escura traseira */}
          <path
            d="M0 84 C260 32, 540 108, 860 128 C1140 144, 1300 84, 1440 68 L1440 190 L0 190 Z"
            fill={`url(#${waveGreenId})`}
          />
          <path
            d="M0 104 C280 68, 560 126, 920 162 L0 190 Z"
            fill={`url(#${waveGreenFoldId})`}
            fillOpacity="0.55"
          />

          {/* Onda vermelha frontal sobreposta em curva suave */}
          <path
            d="M0 138 C240 94, 500 108, 820 146 C1080 176, 1280 144, 1440 112 L1440 190 L0 190 Z"
            fill={`url(#${waveRedId})`}
          />
          <path
            d="M0 156 C300 132, 620 148, 1020 190 L0 190 Z"
            fill={`url(#${waveRedFoldId})`}
            fillOpacity="0.6"
          />
        </svg>
      </div>
    </>
  );
}
