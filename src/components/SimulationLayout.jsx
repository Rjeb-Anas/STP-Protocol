import SlideLayout from './SlideLayout'
import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Link2Off,
  Maximize2,
  Minimize2,
  Network,
  Pause,
  Play,
  Power,
  RotateCcw,
} from 'lucide-react'
import Topology from '../simulation/Network'
import '../simulation/simulation.css'

// Les diapositives de cours conservent leurs symboles d’origine.
export { SwitchNode, PortBadge } from './SlideNodes'

function Metrics({ metrics, values }) {
  return (
    <dl className="lab-metrics">
      {metrics.map(([Icon, label], index) => {
        const [value, tone] = values[index]
        return (
          <div key={label} data-tone={tone}>
            <dt>
              <span>
                <Icon size={15} />
              </span>
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        )
      })}
    </dl>
  )
}

function StepControls({ steps, step, select, playing, speed, menuOpen }) {
  const previous = step ? 'Étape précédente' : 'Diapositive précédente'
  const next = step < steps.length - 1 ? 'Étape suivante' : 'Diapositive suivante'
  return (
    <nav className="lab-steps" aria-label="Étapes de la simulation">
      <button type="button" title={previous} aria-label={previous} onClick={() => select(step - 1)}>
        <ArrowLeft size={16} />
      </button>
      {steps.map((item, i) => (
        <button
          type="button"
          className="lab-step-number"
          key={item.title}
          title={item.title}
          aria-label={`Étape ${i + 1} sur ${steps.length}. ${item.title}`}
          aria-current={step === i ? 'step' : undefined}
          onClick={() => select(i)}
        >
          {i + 1}
        </button>
      ))}
      <button type="button" title={next} aria-label={next} onClick={() => select(step + 1)}>
        <ArrowRight size={16} />
      </button>
      {playing && !menuOpen && (
        <div
          key={step + '-' + speed}
          className="lab-play-progress"
          style={{ animationDuration: 5.2 / speed + 's' }}
        />
      )}
    </nav>
  )
}

export default function SimulationLayout({
  section,
  title,
  subtitle,
  steps,
  metrics,
  stp = true,
  fault,
  onComplete,
  onPreviousSlide,
  menuOpen,
  slideNumber,
}) {
  const [step, setStep] = useState(0)
  const [playback, setPlayback] = useState('manual')
  const playing = playback === 'playing'
  const [speed, setSpeed] = useState(1)
  const [expanded, setExpanded] = useState(false)
  const current = steps[step]
  const stepLabel = `Étape ${step + 1} sur ${steps.length}`
  const last = step === steps.length - 1
  const rootFault = fault === 'root'
  const FaultIcon = step ? RotateCcw : rootFault ? Power : Link2Off
  const faultLabel = rootFault
    ? step
      ? 'Rétablir SW1'
      : 'Couper SW1'
    : step
      ? 'Restaurer le lien'
      : 'Simuler la panne'

  function select(index) {
    setPlayback('manual')
    if (index < 0) onPreviousSlide()
    else if (index >= steps.length) onComplete()
    else setStep(index)
  }

  function togglePlay() {
    if (last) setStep(0)
    setPlayback(playing ? 'paused' : 'playing')
  }

  useEffect(() => {
    if (!playing || menuOpen) return
    const timer = window.setTimeout(() => {
      setStep(step + 1)
      if (step + 1 === steps.length - 1) setPlayback('manual')
    }, 5200 / speed)
    return () => window.clearTimeout(timer)
  }, [step, steps.length, playing, speed, menuOpen])

  useEffect(() => {
    if (menuOpen) return
    function onKey(event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      if (event.target.closest('select, input, textarea, [contenteditable]')) return
      if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(event.key)) select(step + 1)
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key)) select(step - 1)
      else if (event.key === ' ' && !event.target.closest('button, [role=button]')) togglePlay()
      else if (event.key === 'Escape' && expanded) setExpanded(false)
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const ExpandIcon = expanded ? Minimize2 : Maximize2
  const PlayIcon = playing ? Pause : last ? RotateCcw : Play
  const expandLabel = expanded ? 'Réduire la topologie' : 'Agrandir la topologie'

  return (
    <div className={'stp-lab' + (expanded ? ' lab-expanded' : '')}>
      <SlideLayout
        section={section}
        title={title}
        subtitle={subtitle}
        slideNumber={slideNumber}
        accent={!stp ? 'red' : fault === 'link' ? 'blue' : 'teal'}
      >
        <div className="lab-controls">
          <button
            className="lab-btn lab-square"
            type="button"
            title="Réinitialiser"
            aria-label="Réinitialiser"
            onClick={() => select(0)}
          >
            <RotateCcw size={15} />
          </button>
          <div className="lab-playback">
            <button type="button" onClick={togglePlay} title="Lecture automatique des étapes">
              <PlayIcon size={14} fill={last ? 'none' : 'currentColor'} />
              {playing ? 'Pause' : last ? 'Rejouer' : playback === 'paused' ? 'Reprendre' : 'Lecture'}
            </button>
            <label>
              {String(speed).replace('.', ',')}×<ChevronDown size={14} />
              <select
                aria-label="Vitesse de lecture"
                value={speed}
                onChange={(event) => {
                  setSpeed(Number(event.target.value))
                  event.target.blur()
                }}
              >
                <option value="0.5">0,5×</option>
                <option value="1">1×</option>
                <option value="2">2×</option>
              </select>
            </label>
          </div>
          <StepControls
            steps={steps}
            step={step}
            select={select}
            playing={playing}
            speed={speed}
            menuOpen={menuOpen}
          />
        </div>

        <div className="lab-grid">
          {!expanded && (
            <div className="lab-note" aria-live="polite" aria-atomic="true">
              <div className="lab-note-step">{stepLabel}</div>
              {current.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          )}
          <div className="lab-board lab-panel">
            <div className="lab-board-head">
              <h2>
                <Network />
                Topologie interactive
              </h2>
              <span className="lab-status" data-tone={stp ? 'green' : 'amber'}>
                <i />
                {current.badge ??
                  (fault ? (rootFault ? 'STP ~50s vs RSTP ~2s' : 'STP ~30s vs RSTP ~2s') : 'STP Désactivé')}
              </span>
              <div className="lab-board-tools">
                {fault && (
                  <button
                    type="button"
                    className="lab-fault"
                    data-tone={step ? 'green' : 'red'}
                    onClick={() => select(step ? 0 : 1)}
                  >
                    <FaultIcon size={13} />
                    {faultLabel}
                  </button>
                )}
                <button
                  type="button"
                  className="lab-zoom"
                  title={expandLabel}
                  aria-label={expandLabel}
                  onClick={() => setExpanded(!expanded)}
                >
                  <ExpandIcon size={15} />
                </button>
              </div>
            </div>
            <Topology
              network={current.network}
              caption={expanded ? current.caption : undefined}
              stp={stp}
              fault={fault}
              faultLabel={faultLabel}
              onToggleFault={() => select(step ? 0 : 1)}
              speed={speed}
              suspended={menuOpen || playback === 'paused'}
            />
            <Metrics metrics={metrics} values={current.values} />
          </div>
        </div>
        {expanded && (
          <span className="sr-only" role="status">
            {stepLabel}
          </span>
        )}
      </SlideLayout>
    </div>
  )
}
