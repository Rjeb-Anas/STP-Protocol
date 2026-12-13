/** Hardware drawn at the origin so labels, paths and hit areas share a single coordinate system. */
export function DevicePaints() {
  return (
    <defs>
      <linearGradient id="rack-lid" x1="0" x2=".8" y1="0" y2="1">
        <stop stopColor="#5199ff" />
        <stop offset=".48" stopColor="#2868f1" />
        <stop offset="1" stopColor="#1541c2" />
      </linearGradient>
      <linearGradient id="rack-edge" x1="0" x2="0" y1="0" y2="1">
        <stop stopColor="#3679f7" />
        <stop offset="1" stopColor="#102d85" />
      </linearGradient>
      <linearGradient id="rack-front" x1="0" x2="0" y1="0" y2="1">
        <stop stopColor="#324874" />
        <stop offset="1" stopColor="#0d193a" />
      </linearGradient>
      <linearGradient id="screen-glass" x1=".2" x2=".65" y1="0" y2="1">
        <stop stopColor="#061c4b" />
        <stop offset=".56" stopColor="#1751bc" />
        <stop offset="1" stopColor="#1784f7" />
      </linearGradient>
      <linearGradient id="pc-wave" x1=".2" x2=".65" y1="0" y2=".85">
        <stop stopColor="#dcffff" />
        <stop offset=".28" stopColor="#4be9fc" />
        <stop offset=".64" stopColor="#2189ff" />
        <stop offset="1" stopColor="#203dd4" />
      </linearGradient>
      <linearGradient id="pc-wave-edge" x1=".1" x2=".85" y1=".2" y2=".7">
        <stop stopColor="#c0faff" />
        <stop offset=".45" stopColor="#378eff" />
        <stop offset="1" stopColor="#082875" />
      </linearGradient>
      <linearGradient id="pc-metal">
        <stop stopColor="#596f8d" />
        <stop offset=".12" stopColor="#dce7f7" />
        <stop offset=".55" stopColor="#98afce" />
        <stop offset="1" stopColor="#496381" />
      </linearGradient>
      <linearGradient id="pc-graphite" x1="0" x2=".9" y1="0" y2=".9">
        <stop stopColor="#485e7e" />
        <stop offset=".55" stopColor="#233954" />
        <stop offset="1" stopColor="#0b1a33" />
      </linearGradient>
      <linearGradient id="aluminium" x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="#e6effc" />
        <stop offset=".6" stopColor="#abbcda" />
        <stop offset="1" stopColor="#8095b9" />
      </linearGradient>
      <pattern id="pc-keys" width="4.4" height="2.55" patternUnits="userSpaceOnUse">
        <rect width="3.65" height="1.95" rx=".35" fill="#17283f" />
      </pattern>
      <pattern id="pc-grille" width="2.8" height="2.4" patternUnits="userSpaceOnUse">
        <circle cx="1.4" cy="1.2" r=".8" fill="#051227" />
      </pattern>
      <radialGradient id="device-shadow">
        <stop stopColor="#172d61" stopOpacity=".35" />
        <stop offset="1" stopColor="#15316e" stopOpacity="0" />
      </radialGradient>
      <g id="ethernet">
        <rect width="9.8" height="11" rx="1" fill="#8298bb" />
        <path d="M.9 1H9V8H7V10H3V8H.9Z" fill="#070e23" />
        <path d="M2 1.5v2m1.4-2v2m1.4-2v2m1.4-2v2m1.4-2v2" stroke="#dfbc75" strokeWidth=".65" />
      </g>
    </defs>
  )
}

function SocketRow({ x, led }) {
  return (
    <g transform={`translate(${x} 15)`}>
      {[0, 1, 2, 3].map((index) => (
        <g key={index} transform={`translate(${index * 11} 0)`}>
          <use href="#ethernet" />
          <rect y="-3" width="3.8" height="1.45" fill={index === 2 ? '#627ea6' : led} rx=".6" />
        </g>
      ))}
    </g>
  )
}

export function SwitchHardware({ offline, led }) {
  return (
    <>
      <ellipse cy="36" rx="95" ry="14" fill="url(#device-shadow)" />
      <g className={offline ? 'lab-offline' : undefined}>
        <rect x="-63" y="25" width="126" height="12" rx="4" fill="#111e3e" />
        <path
          d="M-74 4V29Q-74 35-68 35H68Q74 35 74 29V4Z"
          fill="url(#rack-edge)"
          stroke="#182f79"
          strokeWidth="1.2"
        />
        <rect x="-70" y="7.5" width="140" height="24" rx="3.4" fill="url(#rack-front)" stroke="#4866a4" />
        <path
          d="M-74 4Q-74 7-70 7H70Q74 7 74 4L56-31Q55-34 50-34H-50Q-55-34-56-31Z"
          stroke="#2451c6"
          strokeLinejoin="round"
          strokeWidth="1.3"
          fill="url(#rack-lid)"
        />
        <path
          d="M-72 4-55-30Q-54-32-50-32H50Q54-32 55-30L72 4"
          stroke="#90caff"
          strokeWidth="1.3"
          fill="none"
          opacity=".85"
        />
        <path d="M-71 5H71" stroke="#79aaff" strokeWidth="1.5" />
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`} opacity=".6">
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={`M${38 + i * 1.3} ${-25 + i * 4}h13`}
                stroke="#1538a9"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ))}
          </g>
        ))}
        <g fill="white">
          <path d="M-25-21H8L6-26 24-19 7-12 8-17H-27Z" />
          <path d="M27-10H-8L-7-15-26-8-9-1-8-6H29Z" />
        </g>
        <rect x="-66" y="12" width="8" height="2.5" fill={led} rx="1" />
        <path d="M-66 19h8m-8 3h6m-6 3h8" stroke="#7092ba" strokeWidth="1.4" />
        <SocketRow x={-51} led={led} />
        <SocketRow x={-4} led={led} />
        <rect x="44" y="14" width="21" height="13" rx="1.5" fill="#566f98" />
        <rect x="45" y="15" width="9" height="10.8" rx=".7" fill="#09142a" />
        <rect x="55" y="15" width="9" height="10.8" rx=".7" fill="#09142a" />
        <path d="M46 24h7m3 0h7" stroke="#92a2b6" />
        <path d="M-68 33h136" stroke="#4981ef" strokeWidth=".8" />
      </g>
    </>
  )
}

function Monitor() {
  return (
    <g transform="translate(-15 -14)">
      {/* Pied en aluminium et tranche inférieure de l’écran */}
      <path d="M-6 19H6L8 33H-8Z" fill="url(#pc-metal)" stroke="#506480" />
      <path d="M-15 32H15L21 36V38H-21V36Z" fill="#435675" />
      <path d="M-14 31H14L21 36H-21Z" fill="url(#aluminium)" stroke="#91a4bc" strokeWidth=".8" />
      <path d="M-6 32H6" stroke="#526785" strokeLinecap="round" />
      <rect x="-42.5" y="-26" width="85" height="53" rx="3.6" fill="url(#pc-metal)" stroke="#4d6181" />
      <rect x="-42" y="-25.8" width="84" height="50.3" rx="3" fill="#09162c" />
      <g transform="translate(-39.5 -23.2)">
        <rect width="79" height="44.5" fill="url(#screen-glass)" rx="1" />
        <path d="M0 3C24 6 17 31 42 19S71 4 79 7V44H0Z" fill="#1744a6" />
        <path d="M0 36C42 31 32 3 79 5V44H0Z" fill="url(#pc-wave)" />
        <path d="M0 36C42 31 32 3 79 5" stroke="#8cf4ff" strokeWidth=".85" fill="none" />
        <path d="M0 44C32 41 42 12 54 13C70 14 54 36 79 39V44Z" fill="url(#pc-wave-edge)" />
        <path d="M10 44C44 33 35 11 61 15C69 16 70 23 79 24V44Z" fill="#194cc8" />
        <path d="M30 44C56 16 58 36 79 13V44Z" fill="url(#pc-wave)" />
        <path d="M35 44C51 42 60 38 79 27V44Z" fill="#0c2f86" opacity=".84" />
        <path d="M0 0H49L14 44H0Z" fill="white" opacity=".065" />
      </g>
      <path d="M-40 24H40" stroke="#6e839e" strokeWidth=".7" />
      <rect x="33" y="22.1" width="3" height="1" rx=".5" fill="#40ffd5" />
    </g>
  )
}

function Tower() {
  return (
    <g transform="translate(32 -30)">
      <path d="M0 3 6-2H26V49L21 55H1Z" fill="#12223a" stroke="#0d1b33" strokeLinejoin="round" />
      <path d="M0 3 6-2H26L21 3Z" fill="#748aa9" />
      <path d="M21 3 26-2V49L21 54Z" fill="#0b1930" />
      <rect y="3" width="21" height="51" rx="1.5" fill="url(#pc-graphite)" stroke="#3e5472" />
      <path d="M1.8 4H19" stroke="#aec1db" strokeWidth=".85" />
      <rect x="2" y="22" width="17" height="30" fill="url(#pc-grille)" rx="1" />
      <rect x="3" y="8" width="8" height="1.8" fill="#061124" rx=".6" />
      <path d="M3 14H7M3 17H7" stroke="#0a1830" strokeWidth="1.5" />
      <path d="M4 14H6M4 17H6" stroke="#60a5fa" strokeWidth=".7" />
      <circle cx="15.5" cy="9" r="2.7" fill="#092036" stroke="#9db3cc" strokeWidth=".7" />
      <circle cx="15.5" cy="9" r="1.65" fill="#47ffd3" />
      <path d="M14 17H17" stroke="#6ce5ff" strokeWidth="1.25" strokeLinecap="round" />
    </g>
  )
}

export function DesktopPC({ flip = false }) {
  return (
    <g className="lab-desktop-pc" transform={`scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx="-11" cy="23" rx="53" ry="7" fill="url(#device-shadow)" />
      <ellipse cx="41" cy="25" rx="22" ry="5" fill="url(#device-shadow)" />
      <Monitor />
      <Tower />
      {/* Clavier indépendant avec pavé numérique et souris */}
      <ellipse cy="40" rx="61" ry="5.6" fill="url(#device-shadow)" />
      <path d="M-46 28H18L24 39V41H-52V39Z" fill="#273c59" strokeLinejoin="round" stroke="#243754" />
      <path d="M-46 28H18L24 39H-52Z" fill="#9cadc2" />
      <path d="M-45 29H4L6 38H-49ZM7 29H17L21 38H9Z" fill="url(#pc-keys)" />
      <rect x="-33" y="36" width="21" height="1.8" rx=".5" fill="#0d1a32" />
      <path
        d="M35 29Q40 28 42 32L44 38Q44 42 37 42Q31 42 31 39L30 34Q30 30 35 29Z"
        fill="url(#pc-graphite)"
        stroke="#13263e"
      />
      <path d="M31 34L42 33M35 30L36 34" stroke="#91a7c5" strokeWidth=".8" />
      <path d="M35.5 31L36 33" stroke="#c6d8ea" strokeLinecap="round" />
    </g>
  )
}

export function Server() {
  return (
    <g>
      <ellipse cy="37" rx="54" ry="11" fill="url(#device-shadow)" />
      {[14, -8, -30].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="m-38 5 10-14h56L38 5Z" fill="url(#aluminium)" stroke="#7893b9" />
          <rect x="-38" y="4" width="76" height="21" rx="3" fill="url(#rack-front)" stroke="#576d97" />
          <rect x="-32" y="10" width="35" height="9" rx="1" fill="#09142a" />
          <path d="M-29 14h28" stroke="#607391" strokeDasharray="2 2" strokeWidth="5" />
          <circle cx="19" cy="14" r="2" fill="#4affe1" />
          <circle cx="27" cy="14" r="2" fill="#5a91ff" />
        </g>
      ))}
    </g>
  )
}
