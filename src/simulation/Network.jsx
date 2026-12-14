import { switchMac } from './switchMac.js'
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
  const d = 'M' + [a, b].join('L')
  const marker = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  return (
    <g {...clickable(label, action)} strokeLinecap="round">
      {action && <path d={d} fill="none" stroke="transparent" strokeWidth="32" />}
      <path
        fill="none"
        className="lab-wire-glow"
        d={d}
        stroke={color}
        strokeOpacity=".1"
        strokeWidth={state === 'access' ? 5 : 11}
      />
      <path
        fill="none"
        d={d}
        stroke={color}
        strokeWidth={state === 'access' ? 2.5 : 4}
        strokeDasharray={dashed ? '9 10' : undefined}
      />
      {dashed && (
        <g transform={`translate(${marker})`}>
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
        fontSize="16.4"
        fontFamily="Consolas, monospace"
        fontWeight="bold"
        fill="#40506c"
      >
        Gi0/{number}
      </text>
      {role && (
        <>
          <rect x="5" y="-10.5" width="43" height="21" rx="5" fill={bg} />
          <text x="26.5" y="4.5" fontSize="14.2" fontWeight="850" fill={color}>
            {role}
          </text>
        </>
      )}
    </g>
  )
}

function Switch({ at, index, cpu, stp, root, fault, action, label, compact, uplink }) {
  const priority = index === 1 && stp ? '4 096' : '32 768'
  const mac = switchMac['SW' + index]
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
        <rect x={root ? -72 : -43} y="-17" width={root ? 144 : 86} height="34" rx="12" fill={root ? "#fff4ce" : "#f8fafc"} />
        {root ? (
          <g transform="translate(-58 0)">
            <path
              d="M-10-6-5-2 0-9 5-2 10-6 7 5H-7Z M-6 8H6"
              stroke="#cb8100"
              strokeWidth="2"
              strokeLinejoin="round"
              fill="#ffbf36"
            />
            <text x="101" y="5" fontSize="15.3" fontWeight="850" fill="#9c6500">
              ROOT
            </text>
          </g>
        ) : (
          <circle cx="-29" r="5" fill={led} stroke="white" strokeWidth="1.4" />
        )}
        <text x={root ? -14 : 6} y="7" fill={offline ? '#c7213e' : '#132547'} fontWeight="850" fontSize="24">
          SW{index}
        </text>
      </g>
      <g transform="scale(0.86)">
        <SwitchHardware offline={offline} led={led === '#08bd8a' ? '#42ffb7' : led} />
      </g>
      <text
        y="55" fontFamily={info === mac ? "monospace" : undefined}
        fill={offline || cpu > 80 ? '#ce183f' : '#536680'}
        fontSize="17.5"
        fontWeight="700"
        className="lab-svg-text"
      >
        {offline ? 'Hors service' : uplink || info}
      </text>
    </g>
  )
}

function Endpoint({ at, server, number, compact }) {
  return (
    <g transform={`translate(${at}) scale(${compact ? 0.84 : 1})`}>
      {server ? <Server /> : <DesktopPC flip={number % 2 === 0} />}
      <rect x="-45" y="-72" width="90" height="26" rx="8" fill="white" />
      <text y="-52" fontSize="21.8" fontWeight="800" fill="#1a2c48" className="lab-svg-text">
        {server ? 'Serveur' : 'PC-' + number}
      </text>
      <text y="60" fill="#536680" fontSize="17.5" fontWeight="700" className="lab-svg-text">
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
      [b, pc], [c, end],
      [pc, b, sw2, left, right, sw3, c, b],
      [left, sw2, b, c, sw3, right, left],
    ],
    storm: [
      [b, pc], [c, end],
      [b, pc], [c, end],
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
    const segment = points.length === 3 ? 1 : points.length > 5 ? 2 : 0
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
        <text y="4" fontWeight="850" fontSize="14.2" fill="#fff">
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
  overview = false,
}) {
  const { cpu = [11, 12, 10], root, links = ['active', 'active', 'active'], traffic, costs } = network
  const roles = network.roles || portRoles(stp, links)
  const svg = useRef(null)
  const [size, setSize] = useState({ compact: false, height: 440 })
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
          height: small ? 540 : Math.min(540, Math.max(440, Math.round((h * 920) / width))),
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

  const w = compact ? 660 : 920
  const top = 72
  const bottom = Math.round(height * 0.53)
  const server = fault === 'link'
  const a = [w / 2, top]
  const b = [w / 4, bottom]
  const c = [3 * w / 4, bottom]
  const pc = [w / 8, height - 61]
  const end = server ? [w - 63, top] : [w - pc[0], pc[1]]
  const accessState = stp ? 'active' : links[0]
  const wires = [
    [[a[0] - 37, top + 14], [b[0] + 38, bottom - 8]],
    [[a[0] + 37, top + 14], [c[0] - 38, bottom - 8]],
    [b, c],
  ]
  const ports = [
    [b[0] + (compact ? 50 : 69), bottom - 82, 1, roles[0][1]],
    [c[0] - (compact ? 50 : 69), bottom - 82, 1, roles[1][1]],
    [a[0] - 50, bottom + 36, 2, roles[2][0]],
    [a[0] + 50, bottom + 36, 2, roles[2][1]],
  ]
  return (
    <>
      <div className="lab-canvas">
        <svg
          ref={svg}
          viewBox={`0 0 ${w} ${height}`}
          textAnchor="middle"
          aria-label={server ? 'PC-1 sur SW2 et serveur sur SW1' : 'SW1, SW2 et SW3 en triangle · PC-1 sur SW2 et PC-2 sur SW3'}
        >
          <DevicePaints />
          <Wire a={b} b={pc} state={stp || !traffic ? 'access' : accessState} />
          <Wire a={server ? a : c} b={end} state={stp || !traffic ? 'access' : accessState} />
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
          {!overview && ports.map(([x, y, number, role], i) => (
            <Port
              key={i}
              x={x}
              y={y}
              number={number}
              compact
              role={role}
            />
          ))}
          {!overview && costs && (
            <text x={a[0]} y={bottom - 30} fill="#1e54da" fontSize="17.7" fontWeight="700">
              Coût par lien : 4
            </text>
          )}
          {[a, b, c].map((at, i) => (
            <Switch
              key={i}
              at={at}
              cpu={cpu[i]}
              index={i + 1}
              root={root === i + 1}
              stp={stp}
              fault={fault}
              compact={i !== 0}
              uplink={overview && i > 0 ? 'RP → SW1' : undefined}
              action={i === 0 && fault === 'root' ? onToggleFault : undefined}
              label={faultLabel}
            />
          ))}
          <Endpoint at={pc} number={1} compact />
          <Endpoint at={end} server={server} number={2} compact />
        </svg>
      </div>
      {!overview && <Legend stp={stp} fault={fault} caption={caption} />}
    </>
  )
}

// Keep the same hardware and link symbols as the interactive simulations.
export function NetworkFigure({ mode = 'tree', className = 'w-full', mini = false }) {
  const still = useReducedMotion()
  const loop = mode === 'loop'
  const roles = mode === 'roles'
  const bpdu = mode === 'bpdu'
  const label = {
    tree: 'SW1 racine, liens actifs vers SW2 et SW3, port de secours bloqué sur SW3',
    loop: 'Sans STP, les trames circulent en boucle entre SW1, SW2 et SW3',
    bpdu: 'Diffusion des BPDU de SW1 vers SW2 et SW3, puis de SW2 vers SW3',
    roles: 'SW1 racine, ports racine sur SW2 et SW3, Gi0/2 bloqué sur SW3',
  }[mode]
  const nodes = [[310, 68], [96, 258], [524, 258]]
  const edges = [
    [[267, 82], [126, 250]],
    [[353, 82], [494, 250]],
    [nodes[1], nodes[2]],
  ]
  const ports = [
    [192, 134, 1, 'DP'], [428, 134, 2, 'DP'],
    [150, 182, 1, 'RP'], [470, 182, 1, 'RP'],
    [218, 258, 2, 'DP'], [402, 258, 2, 'BLK'],
  ]
  return (
    <svg className={'network-figure ' + className} viewBox={mini ? "0 0 620 310" : "0 0 620 322"}
      role="img" aria-label={label} textAnchor="middle">
      {!mini && <DevicePaints />}
      {edges.map(([a, b], i) => (
        <Wire key={i} a={a} b={b} state={loop ? 'storm' : i === 2 && !bpdu ? 'blocked' : 'active'} />
      ))}
      {loop && !still && (
        <path d="M267 82L126 250L96 258H524L494 250L353 82Z" fill="none"
          stroke="white" strokeWidth="2.5" strokeDasharray="12 42">
          <animate attributeName="stroke-dashoffset" from="0" to="-54" dur=".8s" repeatCount="indefinite" />
        </path>
      )}
      {nodes.map((at, i) => mini ? (
        <g key={i} transform={`translate(${at})`}>
          <g transform="scale(1.12)"><SwitchHardware led={loop ? '#ff586b' : '#42ffb7'} /></g>
          <text y={i ? -60 : 82} fontSize="41.6" fontWeight="850" fill="#182841"
            className="lab-svg-text">SW{i + 1}</text>
        </g>
      ) : (
        <Switch key={i} at={at} index={i + 1} cpu={loop ? 99 : 12}
          stp={!loop} root={!loop && i === 0} compact={i !== 0}
          uplink={i && !loop && !roles && !bpdu ? 'RP → SW1' : undefined} />
      ))}
      {roles && ports.map(([x, y, number, role]) => (
        <Port key={x} x={x} y={y} number={number} role={role} />
      ))}
      {bpdu && [[194, 164], [426, 164], [310, 258]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <rect x="-42" y="-16" width="84" height="32" rx="10" fill={messages.bpdu[1]} />
          <text y="6" fill="white" fontSize="18.7" fontWeight="800">BPDU</text>
        </g>
      ))}
      {bpdu && !still && edges.map(([from, to], i) => (
        <circle key={i} r="6" fill={messages.bpdu[1]} stroke="white" strokeWidth="2">
          <animateMotion path={'M' + from + 'L' + to} dur="2s" repeatCount="indefinite" />
        </circle>
      ))}
      {loop && [[193, 170, -50], [427, 170, 50], [310, 258, 180]].map(([x,y,angle]) => (
        <path key={x} transform={`translate(${x} ${y}) rotate(${angle})`}
          d="M-13-12L15 0 -13 12 -8 0Z" fill={cable.storm} stroke="white" strokeWidth="2" />
      ))}
      {!mini && <text x="310" y="201" fontSize="19.8" fontWeight="800"
        fill={loop ? '#b91c36' : bpdu ? '#6440bc' : '#92520b'}>
        {loop ? 'Boucle L2' : bpdu ? 'Toutes les 2 s' : 'Port bloqué'}
      </text>}
    </svg>
  )
}
