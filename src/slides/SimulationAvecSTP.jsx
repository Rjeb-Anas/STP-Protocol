import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Timer } from 'lucide-react'
import SimulationLayout, {
  SwitchNode,
  PortBadge,
  DesktopNode,
  AnimatedPacket,
} from '../components/SimulationLayout'

const steps = [
  {
    title: 'Échange des trames BPDU',
    description:
      'Au démarrage, chaque switch envoie des trames BPDU contenant son Bridge ID (Priorité + MAC) sur tous ses ports pour découvrir la topologie.',
    statusBadge: (
      <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
        Échange BPDU
      </span>
    ),
  },
  {
    title: 'Élection du Root Bridge',
    description:
      'SW1 possède la priorité configurée la plus faible (4096 contre 32768 par défaut). Tous les switches reconnaissent SW1 comme Root Bridge.',
    statusBadge: (
      <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-700">
        SW1 = Root Bridge
      </span>
    ),
  },
  {
    title: 'Sélection des Root & Designated Ports',
    description:
      'SW2 et SW3 élisent leur lien direct vers SW1 (Coût = 4) comme Root Port (RP). Les ports de SW1 deviennent Designated Ports (DP).',
    statusBadge: (
      <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-700">
        Coût chemin = 4
      </span>
    ),
  },
  {
    title: 'Blocage du lien redondant',
    description:
      'Entre SW2 et SW3, SW3 possède le Bridge ID le plus élevé. Son port Gi0/2 passe en état Blocking (BLK) pour casser la boucle logique.',
    statusBadge: (
      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
        Boucle éliminée
      </span>
    ),
  },
]

const logsByStep = [
  [
    { level: 'info', text: 'Chaque switch envoie des trames BPDU pour annoncer son Bridge ID.' },
    { level: 'info', text: 'SW2 et SW3 comparent la priorité reçue depuis SW1 (4096) à la leur (32768).' },
    { level: 'info', text: 'Les commutateurs identifient quel équipement possède le plus petit identifiant.' },
  ],
  [
    { level: 'success', text: 'SW1 possède la priorité la plus faible (4096) et devient le Root Bridge.' },
    { level: 'info', text: 'SW2 et SW3 enregistrent SW1 comme référence centrale de la topologie.' },
  ],
  [
    { level: 'success', text: 'SW2 et SW3 choisissent leur lien direct vers SW1 comme Root Port (coût = 4).' },
    { level: 'info', text: 'Les ports de SW1 deviennent des Designated Ports en état Forwarding.' },
  ],
  [
    { level: 'warn', text: 'Sur le lien redondant SW2–SW3, SW3 a le Bridge ID le plus élevé.' },
    { level: 'warn', text: 'Le port Gi0/2 de SW3 passe en état Blocking (Alternate) pour couper la boucle.' },
    { level: 'success', text: 'Le réseau est convergé : aucune boucle et trafic parfaitement stable.' },
  ],
]

function TopologyCanvas({ step }) {
  const showBPDU = step === 0
  const rootElected = step >= 1
  const rolesAssigned = step >= 2
  const blocked = step >= 3

  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <defs>
        <pattern id="grid-avec" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#F1F5F9" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="360" fill="url(#grid-avec)" />

      {/* Liens Access vers Desktops */}
      <line x1="155" y1="245" x2="58" y2="310" stroke="#94A3B8" strokeWidth="2.5" />
      <line x1="485" y1="245" x2="582" y2="310" stroke="#94A3B8" strokeWidth="2.5" />

      {/* Liens SW1 - SW2 et SW1 - SW3 */}
      <line
        x1="320" y1="68" x2="155" y2="245"
        stroke={rolesAssigned ? '#0D9488' : '#3B82F6'}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <line
        x1="320" y1="68" x2="485" y2="245"
        stroke={rolesAssigned ? '#0D9488' : '#3B82F6'}
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Lien redondant SW2 - SW3 */}
      <line
        x1="155" y1="245" x2="485" y2="245"
        stroke={blocked ? '#F59E0B' : '#94A3B8'}
        strokeWidth="4.5"
        strokeDasharray={blocked ? '9 7' : '0'}
        strokeLinecap="round"
      />

      {/* Messages BPDU animés à l'étape 0 */}
      {showBPDU && (
        <>
          <AnimatedPacket xKeys={[320, 155]} yKeys={[68, 245]} label="BPDU" color="#0D9488" duration={1.5} />
          <AnimatedPacket xKeys={[320, 485]} yKeys={[68, 245]} label="BPDU" color="#0D9488" duration={1.5} delay={0.25} />
          <AnimatedPacket xKeys={[155, 485]} yKeys={[245, 245]} label="BPDU" color="#2563EB" duration={1.8} delay={0.5} />
        </>
      )}

      {/* Trafic utilisateur sans boucle une fois convergé */}
      {blocked && (
        <AnimatedPacket
          xKeys={[58, 155, 320, 485, 582]}
          yKeys={[310, 245, 68, 245, 310]}
          label="DATA"
          color="#0D9488"
          duration={3.0}
        />
      )}

      {/* Badges des 6 ports */}
      {rolesAssigned && (
        <>
          <PortBadge x={258} y={132} port="Gi0/1" role="DP" state="fwd" />
          <PortBadge x={382} y={132} port="Gi0/2" role="DP" state="fwd" />
          <PortBadge x={212} y={182} port="Gi0/1" role="RP" state="fwd" />
          <PortBadge x={428} y={182} port="Gi0/1" role="RP" state="fwd" />
          <PortBadge x={268} y={245} port="Gi0/2" role="DP" state="fwd" />
        </>
      )}

      {blocked && (
        <PortBadge x={372} y={245} port="Gi0/2" role="BLK" state="blk" />
      )}

      {/* Coûts de lien */}
      {rolesAssigned && (
        <>
          <text x="165" y="148" fontSize="10" fontWeight="700" fill="#0F766E">Cost: 4</text>
          <text x="475" y="148" textAnchor="end" fontSize="10" fontWeight="700" fill="#0F766E">Cost: 4</text>
        </>
      )}

      {/* Switches */}
      <SwitchNode
        x={320}
        y={68}
        name="SW1"
        mac="00:1A:01"
        priority="4096"
        isRoot={rootElected}
        cpu={11}
        status={rootElected ? 'root' : 'normal'}
      />
      <SwitchNode
        x={155}
        y={245}
        name="SW2"
        mac="00:1A:02"
        priority="32768"
        cpu={12}
        status="normal"
      />
      <SwitchNode
        x={485}
        y={245}
        name="SW3"
        mac="00:1A:03"
        priority="32768"
        cpu={10}
        status="normal"
      />

      {/* Desktops */}
      <DesktopNode x={58} y={310} name="PC-1" sub="VLAN 10" active={blocked} />
      <DesktopNode x={582} y={310} name="PC-2" sub="VLAN 10" active={blocked} />
    </svg>
  )
}

export default function SimulationAvecSTP({ onComplete, onPreviousSlide }) {
  const [step, setStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const timerRef = useRef(null)
  const lastStep = steps.length - 1

  const nextStep = useCallback(() => {
    setIsPlaying(false)
    if (step < lastStep) setStep((v) => v + 1)
    else onComplete?.()
  }, [step, lastStep, onComplete])

  const prevStep = useCallback(() => {
    setIsPlaying(false)
    if (step > 0) setStep((v) => v - 1)
    else onPreviousSlide?.()
  }, [step, onPreviousSlide])

  const reset = useCallback(() => {
    setIsPlaying(false)
    setStep(0)
    setElapsed(0)
  }, [])

  // Chronomètre de convergence
  useEffect(() => {
    if (step === 0) setElapsed(0)
  }, [step])

  useEffect(() => {
    if (!isPlaying) {
      clearInterval(timerRef.current)
      return
    }
    timerRef.current = setInterval(() => {
      setElapsed((e) => e + 1)
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [isPlaying])

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= lastStep) {
          setIsPlaying(false)
          return prev
        }
        return prev + 1
      })
    }, 2600)
    return () => clearInterval(timer)
  }, [isPlaying, lastStep])

  // Temps attendu par étape (approximation STP classique)
  const stepTimes = [0, 2, 7, 11]
  const displayTime = isPlaying ? elapsed : stepTimes[step] ?? elapsed

  const metrics = [
    {
      label: 'Root Bridge',
      value: step >= 1 ? 'SW1 (4096)' : 'Élection...',
      color: step >= 1 ? 'text-teal-700' : 'text-blue-600',
    },
    {
      label: 'Ports actifs',
      value: step >= 3 ? '5 FWD / 1 BLK' : '6 en négociation',
      color: 'text-slate-900',
    },
    {
      label: 'Convergence',
      value: step === 3 ? `~${displayTime}s ✓` : `${displayTime}s…`,
      color: step === 3 ? 'text-emerald-600' : 'text-amber-600',
    },
    {
      label: 'État STP',
      value: step === 3 ? 'Convergé' : 'Calcul...',
      color: step === 3 ? 'text-emerald-600' : 'text-amber-600',
    },
  ]

  return (
    <SimulationLayout
      section="Simulation 02 · Avec STP"
      title="Élimination des boucles — Avec STP activé"
      subtitle="Élection du Root Bridge, attribution des rôles et blocage logique du lien redondant"
      accent="teal"
      slideNumber={19}
      steps={steps}
      step={step}
      onStepSelect={(i) => { setIsPlaying(false); setStep(i) }}
      onNext={nextStep}
      onPrev={prevStep}
      onReset={reset}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      icon={ShieldCheck}
      badge={
        <span className="flex items-center gap-1.5 rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-700">
          <Timer size={12} />
          {step === 3 ? `Convergé en ~${displayTime}s` : `Convergence : ${displayTime}s`}
        </span>
      }
      diagram={<TopologyCanvas step={step} />}
      legend={
        <>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-4 rounded bg-teal-600" /> Lien actif (RP / DP)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-4 border-t-2 border-dashed border-amber-500" /> Port bloqué (BLK)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-3.5 rounded-sm bg-teal-600" /> Trame BPDU
          </span>
        </>
      }
      metrics={metrics}
      logs={logsByStep[step]}
    />
  )
}
