import { NetworkFigure } from '../simulation/Network'
import { AlertTriangle, ArrowRight, Check, Network, ShieldCheck, Timer, X } from 'lucide-react'
import SlideLayout from '../components/SlideLayout'
import { DevicePaints } from '../simulation/Devices'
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
    metric: 'Charge CPU',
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
    metric: 'Charge CPU',
    load: 12,
    stp: true,
  },
]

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
          <NetworkFigure mode={stp ? 'tree' : 'loop'} className="analysis-network" mini />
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
        <div className="analysis-track" role="meter" aria-label={metric} aria-valuemin={0} aria-valuemax={100} aria-valuenow={load}>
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
