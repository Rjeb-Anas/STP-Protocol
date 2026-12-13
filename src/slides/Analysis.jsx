import { useReducedMotion } from 'framer-motion'
import { AlertTriangle, ArrowRight, Check, Crown, Network, ShieldCheck, Timer, X } from 'lucide-react'
import SlideLayout from '../components/SlideLayout'
import { DevicePaints, SwitchHardware } from '../simulation/Devices'
import './analysis.css'

const scenarios = [
  {
    title: 'Sans STP',
    status: 'Critique',
    points: [
      'Boucles de niveau 2 actives',
      'Tempête de broadcast & CPU 99 %',
      'Perte totale de connectivité',
    ],
    metric: 'Risque & Saturation',
    load: 99,
    stp: false,
  },
  {
    title: 'Avec STP (802.1D)',
    status: 'Protégé',
    points: [
      'Élection Root Bridge & ports BLK',
      'Zéro boucle, trafic fluide',
      'Reprise auto en cas de panne',
    ],
    metric: 'Charge CPU stable',
    load: 12,
    stp: true,
  },
]

const switches = [
  [155, 47],
  [51, 172],
  [259, 172],
]
const branches = 'M51 172 L155 47 L259 172'

function ComparisonNetwork({ stp }) {
  const reducedMotion = useReducedMotion()
  const route = stp ? branches : branches + ' Z'
  return (
    <svg className="analysis-network" viewBox="0 0 310 204" aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={route} stroke="currentColor" strokeWidth="12" opacity=".1" />
        <path d={route} stroke="currentColor" strokeWidth="4.5" />
        {!stp && !reducedMotion && (
          <path d={route} stroke="white" opacity=".65" strokeWidth="3" strokeDasharray="14 164">
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-178"
              dur="1.25s"
              repeatCount="indefinite"
            />
          </path>
        )}
      </g>
      {stp ? (
        <>
          <path
            d="M51 172H259"
            stroke="#db8a12"
            strokeWidth="4"
            strokeDasharray="8 9"
            strokeLinecap="round"
          />
          <circle cx="155" cy="172" r="15" fill="#df8b10" stroke="white" strokeWidth="3" />
          <path d="M149 178L161 166" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
          <Crown x="143" y="0" size={24} strokeWidth={1.8} fill="#ffc64c" stroke="#b56d03" />
        </>
      ) : (
        [
          [103, 109, -50],
          [207, 109, 50],
          [155, 172, 180],
        ].map(([x, y, angle]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) rotate(${angle})`}
            d="M-9-10L13 0 -9 10-5 0Z"
            fill="currentColor"
            stroke="white"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        ))
      )}
      {stp && !reducedMotion && (
        <circle r="6" fill="currentColor" stroke="white" strokeWidth="2">
          <animateMotion path={branches + ' L155 47 L51 172'} dur="4.2s" repeatCount="indefinite" />
        </circle>
      )}
      {switches.map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(.55)`}>
          <SwitchHardware led={stp ? '#42ffb7' : '#ff586b'} />
        </g>
      ))}
    </svg>
  )
}

function Scenario({ scenario }) {
  const { title, status, points, metric, load, stp } = scenario
  const StatusIcon = stp ? ShieldCheck : AlertTriangle
  const PointIcon = stp ? Check : X
  return (
    <article className="analysis-side" data-state={stp ? 'protected' : 'critical'}>
      <div className="analysis-heading">
        <h2>{title}</h2>
        <span>
          <StatusIcon size={18} aria-hidden="true" />
          {status}
        </span>
      </div>
      <div className="analysis-detail">
        <div className="analysis-figure">
          <ComparisonNetwork stp={stp} />
        </div>
        <ul>
          {points.map((point) => (
            <li key={point}>
              <PointIcon size={17} strokeWidth={2.7} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="analysis-meter">
        <span>{metric}</span>
        <div className="analysis-track" aria-hidden="true">
          <div style={{ width: load + '%' }} />
        </div>
        <strong>
          {stp && '~'}
          {load} <small>%</small>
        </strong>
      </div>
    </article>
  )
}

export default function Analysis() {
  return (
    <SlideLayout
      section="Partie 03 · Analyse"
      badge="Bilan visuel"
      title="Comparaison : avec et sans STP"
      subtitle="Synthèse rapide des performances et de l’évolution vers RSTP."
      slideNumber={22}
    >
      <div className="stp-analysis">
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <DevicePaints />
        </svg>
        <p className="analysis-intro">
          Les simulations montrent que la redondance physique paralyse le réseau sans contrôle, alors que{' '}
          <strong>STP</strong> assure un fonctionnement stable et résilient.
        </p>
        <div className="analysis-comparison">
          {scenarios.map((scenario) => (
            <Scenario key={scenario.title} scenario={scenario} />
          ))}
          <div className="analysis-timing">
            <Timer size={30} aria-hidden="true" />
            <div className="analysis-explanation">
              <p>Limite 802.1D : convergence lente (30–50 s)</p>
              <p>Résolue par RSTP (802.1w) en moins d’une seconde</p>
            </div>
            <div className="analysis-times">
              <span>
                STP <strong>30–50 s</strong>
              </span>
              <ArrowRight size={26} aria-hidden="true" />
              <span>
                RSTP <strong>&lt; 1 s</strong>
              </span>
            </div>
          </div>
        </div>
        <p className="analysis-result">
          <Network size={21} aria-hidden="true" />
          <span>STP = zéro boucle + redondance active.</span>
        </p>
      </div>
    </SlideLayout>
  )
}
