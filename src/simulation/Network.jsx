import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { DesktopPC, DevicePaints, Server, SwitchHardware } from './Devices'

const cable = {
  active: '#316bfa',
  access: '#94a6c5',
  blocked: '#e49519',
  learning: '#e49519',
  down: '#e43c51',
  loop: '#ee8b12',
  storm: '#e43c51',
}

const messages = {
  arp: ['ARP', '#dc6709'],
  storm: ['ARP', '#ce1742'],
  bpdu: ['BPDU', '#7348de'],
  election: ['BPDU', '#7348de'],
  tcn: ['TCN', '#c26705'],
}

function clickable(label, action) {
  return !action
    ? {}
    : {
        role: 'button',
        tabIndex: 0,
        'aria-label': label,
        className: 'lab-trigger',
        onClick: action,
        onKeyDown(event) {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            action()
          }
        },
      }
}

function Wire({ a, b, state, action, label }) {
  const color = cable[state]
  const dashed = ['down', 'blocked', 'learning'].includes(state)
  const d = 'M' + a + 'L' + b
  return (
    <g {...clickable(label, action)} strokeLinecap="round">
      {action && <path d={d} stroke="transparent" strokeWidth="32" />}
      <path
        className="lab-wire-glow"
        d={d}
        stroke={color}
        strokeOpacity=".1"
        strokeWidth={state === 'access' ? 5 : 11}
      />
      <path
        d={d}
        stroke={color}
        strokeWidth={state === 'access' ? 2.5 : 4}
        strokeDasharray={dashed ? '9 10' : undefined}
      />
      {dashed && (
        <g transform={`translate(${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2})`}>
          <circle r="16" fill={color} stroke="white" strokeWidth="3" />
          <path
            d={state === 'down' ? 'M-5-5 5 5M5-5-5 5' : state === 'learning' ? 'M0-7V0L5 3' : 'M-5 5 5-5'}
            stroke="white"
            fill="none"
            strokeWidth="3"
          />
        </g>
      )}
    </g>
  )
}

function Port({ x, y, number, role, compact }) {
  const [color, bg] =
    role === 'DOWN'
      ? ['#ba1636', '#ffe6ed']
      : role === 'BLK' || role === 'LRN'
        ? ['#a15108', '#fff1d0']
        : role === 'RP'
          ? ['#1e50c8', '#e4edff']
          : ['#057358', '#d8f8ec']
  const width = role ? 104 : 60
  return (
    <g transform={`translate(${x} ${y}) scale(${compact ? 0.85 : 1})`} className="lab-port">
      <rect x={-width / 2} y="-14" width={width} height="28" rx="7" fill="#fff" stroke="#d6e0ef" />
      <text
        x={role ? -22 : 0}
        y="5"
        fontSize="14"
        fontFamily="Consolas, monospace"
        fontWeight="bold"
        fill="#40506c"
      >
        Gi0/{number}
      </text>
      {role && (
        <>
          <rect x="5" y="-10.5" width="43" height="21" rx="5" fill={bg} />
          <text x="26.5" y="4.5" fontSize="12" fontWeight="850" fill={color}>
            {role}
          </text>
        </>
      )}
    </g>
  )
}

function Switch({ at, index, cpu, stp, root, fault, action, label, compact }) {
  const priority = index === 1 && stp ? '4 096' : '32 768'
  const mac = '00:1A:0' + index
  const offline = cpu === 0
  const led = offline || cpu > 80 ? '#ef304a' : cpu > 45 ? '#ffac17' : '#08bd8a'
  const info =
    !stp || fault === 'link'
      ? 'CPU ' + cpu + ' %'
      : fault === 'root' && index !== 1
        ? mac
        : 'Priorité ' + priority
  return (
    <g transform={`translate(${at}) scale(${compact ? 0.83 : 1})`} {...clickable(label, action)}>
      <title>{`SW${index} · MAC ${mac} · Priorité ${priority} · CPU ${cpu} %`}</title>
      <rect x="-76" y="-70" width="152" height="110" fill="transparent" />
      <g transform="translate(0 -51)">
        {root ? (
          <g transform="translate(-55 0)">
            <path
              d="M-10-6-5-2 0-9 5-2 10-6 7 5H-7Z M-6 8H6"
              stroke="#cb8100"
              strokeWidth="2"
              strokeLinejoin="round"
              fill="#ffbf36"
            />
            <text x="89" y="5" fontSize="13" fontWeight="850" fill="#9c6500">
              ROOT
            </text>
          </g>
        ) : (
          <circle cx="-29" r="5" fill={led} stroke="white" strokeWidth="1.4" />
        )}
        <text x={root ? -16 : 6} y="7" fill={offline ? '#c7213e' : '#132547'} fontWeight="850" fontSize="21">
          SW{index}
        </text>
      </g>
      <g transform="scale(0.86)">
        <SwitchHardware offline={offline} led={led === '#08bd8a' ? '#42ffb7' : led} />
      </g>
      <text
        y="55"
        fill={offline || cpu > 80 ? '#ce183f' : '#536680'}
        fontSize="15"
        fontWeight="700"
        className="lab-svg-text"
      >
        {offline ? 'Hors service' : info}
      </text>
    </g>
  )
}

function Endpoint({ at, server, second, compact }) {
  return (
    <g transform={`translate(${at}) scale(${compact ? 0.84 : 1})`}>
      {server ? <Server /> : <DesktopPC flip={second} />}
      <text y="-52" fontSize="19" fontWeight="800" fill="#1a2c48" className="lab-svg-text">
        {server ? 'Serveur' : second ? 'PC-2' : 'PC-1'}
      </text>
      <text y="60" fill="#536680" fontSize="15" fontWeight="700" className="lab-svg-text">
        VLAN {server ? 30 : 10}
      </text>
    </g>
  )
}

function Traffic({ name, nodes, wires, speed, still }) {
  const [a, b, c, pc, end] = nodes
  const [[left, sw2], [right, sw3]] = wires
  const paths = {
    arp: [
      [pc, b, sw2, left, right, sw3, c, b],
      [left, sw2, b, c, sw3, right, left],
    ],
    storm: [
      [left, sw2, b, c, sw3, right, left],
      [c, b, sw2, left, right, sw3, c],
      [b, sw2, left, right, sw3, c, b],
      [pc, b, c, sw3, right, left, sw2, b],
    ],
    bpdu: [
      [left, sw2],
      [right, sw3],
      [c, b],
    ],
    viaRoot: [[pc, b, sw2, left, right, sw3, c, end]],
    server: [[pc, b, sw2, left, a, end]],
    tcn: [[b, c]],
    detour: [[pc, b, c, sw3, right, a, end]],
    election: [
      [b, c],
      [c, b],
    ],
    direct: [[pc, b, c, end]],
  }
  const [text, color] = messages[name] || ['DATA', '#00896e']
  return paths[name].map((points, i) => {
    const duration = (name === 'storm' ? 1.65 : points.length === 2 ? 2.1 : 3.6) / speed
    const segment = points[0] !== pc ? 0 : name === 'viaRoot' || name === 'server' || name === 'arp' ? 2 : 1
    const start = points[segment]
    const finish = points[segment + 1]
    return (
      <g
        key={i}
        pointerEvents="none"
        transform={
          still ? `translate(${(start[0] + finish[0]) / 2} ${(start[1] + finish[1]) / 2})` : undefined
        }
      >
        {!still && (
          <animateMotion
            path={'M' + points.join('L')}
            dur={duration + 's'}
            begin={-duration * (0.18 + i * 0.12) + 's'}
            repeatCount="indefinite"
          />
        )}
        <rect x="-25" y="-12" width="50" height="24" rx="7" fill={color} stroke="white" strokeWidth="2.5" />
        <text y="4" fontWeight="850" fontSize="12" fill="#fff">
          {text}
        </text>
      </g>
    )
  })
}

// Order of the edges and their port pairs: SW1–SW2, SW1–SW3, SW2–SW3.
function portRoles(stp, [left, right, base]) {
  if (!stp) return Array(3).fill(['FWD', 'FWD'])
  const branch = (state) => (state === 'down' ? ['DOWN', 'DOWN'] : ['DP', 'RP'])
  const bottom =
    base === 'blocked'
      ? ['DP', 'BLK']
      : [right === 'down' ? 'DP' : 'RP', base === 'learning' ? 'LRN' : right === 'down' ? 'RP' : 'DP']
  return [branch(left), branch(right), bottom]
}

function Legend({ stp, fault, caption }) {
  const items = fault
    ? [
        ['active', 'Lien actif (FWD)'],
        ['down', fault === 'root' ? 'SW1 hors service' : 'Lien en panne'],
        ['blocked', 'Port bloqué'],
      ]
    : stp
      ? [
          ['active', 'Lien actif (RP / DP)'],
          ['blocked', 'Port bloqué (BLK)'],
          ['bpdu', 'Trame BPDU'],
        ]
      : [
          ['active', 'Lien actif (FWD)'],
          ['loop', 'Trame Broadcast'],
          ['storm', 'Tempête (Saturation)'],
        ]
  return (
    <div className="lab-annotations">
      {caption && <p>{caption}</p>}
      <div className="lab-legend">
        {items.map(([type, text]) => (
          <span key={type}>
            <i data-kind={type} style={{ color: cable[type] ?? messages.bpdu[1] }} />
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Topology({
  network,
  stp,
  fault,
  faultLabel,
  onToggleFault,
  speed,
  suspended,
  caption,
}) {
  const { cpu = [11, 12, 10], root, links = ['active', 'active', 'active'], traffic, costs } = network
  const roles = network.roles || portRoles(stp, links)
  const svg = useRef(null)
  const [size, setSize] = useState({ compact: false, height: 410 })
  const still = useReducedMotion()
  const { compact, height } = size

  useEffect(() => {
    const observer = new ResizeObserver(
      ([
        {
          contentRect: { width, height: h },
        },
      ]) => {
        if (!width) return
        const small = width < 445 || (width < 580 && h > width * 0.92)
        setSize({
          compact: small,
          height: small ? 480 : Math.min(540, Math.max(360, Math.round((h * 920) / width))),
        })
      },
    )
    observer.observe(svg.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (suspended) svg.current.pauseAnimations()
    else svg.current.unpauseAnimations()
  }, [suspended])

  const w = compact ? 456 : 920
  const top = compact ? 65 : 79
  const bottom = compact ? 251 : height - 77
  const side = compact ? 73 : 270
  const server = fault === 'link'
  const a = [w / 2, top],
    b = [side, bottom],
    c = [w - side, bottom]
  const pc = compact ? [side, 421] : [66, bottom]
  const end = server ? [w - 64, top] : [w - pc[0], pc[1]]
  // Décaler les jonctions pour garder les noms et les priorités hors des câbles.
  const offset = compact ? 41 : 52
  const wires = [
    [
      [w / 2 - offset, top + 19],
      [side + offset, bottom - 10],
    ],
    [
      [w / 2 + offset, top + 19],
      [w - side - offset, bottom - 10],
    ],
    [b, c],
  ]
  const gap = compact ? 46 : 66
  const upperPort = compact ? 90 : 304
  const lowerPort = compact ? 58 : side
  const ports = [
    [upperPort, top + (compact ? 50 : 62), 1],
    [lowerPort, bottom - (compact ? 85 : 94), 1],
    [w - upperPort, top + (compact && server ? 79 : compact ? 50 : 62), 2],
    [w - lowerPort, bottom - (compact && server ? 77 : compact ? 85 : 94), 1],
    [w / 2 - gap, bottom + 34, 2],
    [w / 2 + gap, bottom + 34, 2],
  ]
  return (
    <>
      <div className="lab-canvas">
        <svg
          ref={svg}
          viewBox={`0 0 ${w} ${height}`}
          textAnchor="middle"
          aria-label="Topologie des commutateurs SW1, SW2 et SW3"
        >
          <DevicePaints />
          <Wire a={pc} b={b} state="access" />
          <Wire a={server ? a : c} b={end} state="access" />
          {wires.map(([from, to], i) => (
            <Wire
              key={i}
              a={from}
              b={to}
              state={links[i]}
              label={faultLabel}
              action={
                (server && i === 0) || (fault === 'root' && i < 2 && !cpu[0]) ? onToggleFault : undefined
              }
            />
          ))}
          {traffic && (
            <Traffic
              key={traffic + speed}
              name={traffic}
              nodes={[a, b, c, pc, end]}
              wires={wires}
              speed={speed}
              still={still}
            />
          )}
          {ports.map(([x, y, number], i) => (
            <Port
              key={i}
              x={x}
              y={y}
              number={number}
              compact={compact}
              role={roles[Math.floor(i / 2)][i % 2]}
            />
          ))}
          {costs &&
            [-1, 1].map((sign) => (
              <text
                key={sign}
                className="lab-svg-text"
                x={w / 2 + sign * (compact ? 28 : 38)}
                y={(top + bottom) / 2 + (compact ? 28 : 17)}
                fill="#1e54da"
                fontWeight="750"
                fontSize="14"
              >
                Cost: 4
              </text>
            ))}
          {[a, b, c].map((at, i) => (
            <Switch
              key={i}
              at={at}
              cpu={cpu[i]}
              index={i + 1}
              root={root === i + 1}
              stp={stp}
              fault={fault}
              compact={compact}
              action={i === 0 && fault === 'root' ? onToggleFault : undefined}
              label={faultLabel}
            />
          ))}
          <Endpoint at={pc} compact={compact} />
          <Endpoint at={end} server={server} second compact={compact} />
        </svg>
      </div>
      <Legend stp={stp} fault={fault} caption={caption} />
    </>
  )
}
