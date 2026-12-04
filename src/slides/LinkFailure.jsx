import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Cable, Zap } from 'lucide-react'
import SimulationLayout, {
  SwitchNode,
  PortBadge,
  DesktopNode,
  AnimatedPacket,
} from '../components/SimulationLayout'

const steps = [
  {
    title: 'Topologie STP nominale',
    description:
      'Le réseau est convergé. SW2 et SW3 joignent SW1 via leurs Root Ports. Le lien SW2–SW3 est maintenu en réserve (Blocking) sur SW3.',
    statusBadge: (
      <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-700">
        Nominal
      </span>
    ),
  },
  {
    title: 'Panne physique SW1 – SW2',
    description:
      'La liaison directe SW1–SW2 est coupée. SW2 ne reçoit plus de BPDU sur Gi0/1 et détecte immédiatement la perte de son Root Port.',
    statusBadge: (
      <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">
        Lien DOWN
      </span>
    ),
  },
  {
    title: 'Recalcul STP & Transition',
    description:
      'SW3 reçoit la notification de changement de topologie (TCN) et fait passer son port Gi0/2 de Blocking vers Listening/Learning.',
    statusBadge: (
      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700">
        Convergence
      </span>
    ),
  },
  {
    title: 'Connectivité rétablie',
    description:
      'Le lien SW2–SW3 passe en Forwarding. Le trafic de SW2 emprunte désormais le chemin de secours SW2 → SW3 → SW1 sans aucune boucle.',
    statusBadge: (
      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
        Rétabli
      </span>
    ),
  },
]

const logsByStep = [
  [
    { level: 'success', text: 'La topologie STP est stable : SW3 garde son port Gi0/2 bloqué en réserve.' },
    { level: 'info', text: 'Le trafic entre SW2 et SW1 passe directement par le Root Port principal.' },
  ],
  [
    { level: 'error', text: 'La liaison directe entre SW1 et SW2 est coupée (panne physique).' },
    { level: 'warn', text: 'SW2 détecte la perte de son Root Port et envoie une alerte TCN vers SW3.' },
  ],
  [
    { level: 'warn', text: 'STP recalcule la topologie : le port bloqué Gi0/2 passe en Listening puis Learning.' },
    { level: 'info', text: 'SW2 sélectionne le chemin via SW3 comme nouveau chemin vers le Root Bridge.' },
  ],
  [
    { level: 'success', text: 'Le port Gi0/2 passe en Forwarding : le lien de secours devient actif.' },
    { level: 'success', text: 'La connectivité SW2 → SW3 → SW1 est rétablie automatiquement sans boucle.' },
  ],
]

function TopologyCanvas({ step, onToggleFault }) {
  const failed = step >= 1
  const transitioning = step === 2
  const recovered = step >= 3

  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <defs>
        <pattern id="grid-fail" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#F1F5F9" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="360" fill="url(#grid-fail)" />

      {/* Liens Access vers Desktop & Serveur */}
      <line x1="155" y1="245" x2="58" y2="310" stroke="#94A3B8" strokeWidth="2.5" />
      <line x1="320" y1="68" x2="545" y2="68" stroke="#94A3B8" strokeWidth="2.5" />

      {/* Lien SW1 - SW2 (cliquable pour simuler la panne) */}
      <g onClick={onToggleFault} className="cursor-pointer">
        <line
          x1="320" y1="68" x2="155" y2="245"
          stroke="transparent"
          strokeWidth="22"
        />
        <line
          x1="320" y1="68" x2="155" y2="245"
          stroke={failed ? '#EF4444' : '#0D9488'}
          strokeWidth="4.5"
          strokeDasharray={failed ? '8 7' : '0'}
          strokeLinecap="round"
        />
      </g>

      {/* Lien SW1 - SW3 */}
      <line
        x1="320" y1="68" x2="485" y2="245"
        stroke="#0D9488"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Lien SW2 - SW3 */}
      <line
        x1="155" y1="245" x2="485" y2="245"
        stroke={recovered ? '#0D9488' : transitioning ? '#F59E0B' : '#94A3B8'}
        strokeWidth="4.5"
        strokeDasharray={recovered ? '0' : '8 7'}
        strokeLinecap="round"
      />

      {/* Messages animés */}
      {!failed && (
        <AnimatedPacket
          xKeys={[58, 155, 320, 545]}
          yKeys={[310, 245, 68, 68]}
          label="DATA"
          color="#0D9488"
          duration={2.2}
        />
      )}
      {transitioning && (
        <AnimatedPacket
          xKeys={[155, 485]}
          yKeys={[245, 245]}
          label="TCN"
          color="#D97706"
          duration={1.3}
        />
      )}
      {recovered && (
        <AnimatedPacket
          xKeys={[58, 155, 485, 320, 545]}
          yKeys={[310, 245, 245, 68, 68]}
          label="DATA"
          color="#2563EB"
          duration={2.8}
        />
      )}

      {/* Icône panne sur SW1-SW2 */}
      {failed && (
        <g transform="translate(235, 156)" onClick={onToggleFault} className="cursor-pointer">
          <circle r="15" fill="#FEE2E2" stroke="#EF4444" strokeWidth="2" />
          <text x="0" y="5" textAnchor="middle" fontSize="16" fontWeight="800" fill="#DC2626">
            ×
          </text>
        </g>
      )}

      {/* Badges des 6 ports */}
      <PortBadge
        x={258}
        y={132}
        port="Gi0/1"
        role={failed ? 'DOWN' : 'DP'}
        state={failed ? 'down' : 'fwd'}
      />
      <PortBadge x={382} y={132} port="Gi0/2" role="DP" state="fwd" />
      <PortBadge
        x={212}
        y={182}
        port="Gi0/1"
        role={failed ? 'DOWN' : 'RP'}
        state={failed ? 'down' : 'fwd'}
      />
      <PortBadge x={428} y={182} port="Gi0/1" role="RP" state="fwd" />
      <PortBadge
        x={268}
        y={245}
        port="Gi0/2"
        role={recovered ? 'RP' : 'DP'}
        state="fwd"
      />
      <PortBadge
        x={372}
        y={245}
        port="Gi0/2"
        role={recovered ? 'DP' : transitioning ? 'LRN' : 'BLK'}
        state={recovered ? 'fwd' : 'blk'}
      />

      {/* Astuce interactive */}
      <text x="320" y="340" textAnchor="middle" fontSize="10" fill="#64748B">
        {failed
          ? 'Chemin de secours : PC-1 → SW2 → SW3 → SW1 → Serveur (Coût : 8)'
          : 'Astuce : cliquez sur le lien SW1–SW2 pour déclencher la panne'}
      </text>

      {/* Switches */}
      <SwitchNode
        x={320}
        y={68}
        name="SW1"
        mac="00:1A:01"
        priority="4096"
        isRoot
        cpu={failed ? 18 : 11}
        status="root"
      />
      <SwitchNode
        x={155}
        y={245}
        name="SW2"
        mac="00:1A:02"
        priority="32768"
        cpu={step === 1 ? 42 : step === 2 ? 28 : 13}
        status={step === 1 ? 'danger' : 'normal'}
      />
      <SwitchNode
        x={485}
        y={245}
        name="SW3"
        mac="00:1A:03"
        priority="32768"
        cpu={step === 2 ? 32 : 12}
        status={transitioning ? 'warning' : 'normal'}
      />

      {/* Desktop & Serveur */}
      <DesktopNode x={58} y={310} name="PC-1" sub="VLAN 10" active={!failed || recovered} />
      <DesktopNode x={545} y={68} name="Serveur" sub="VLAN 30" variant="server" active={!failed || recovered} />
    </svg>
  )
}

export default function LinkFailure({ onComplete, onPreviousSlide }) {
  const [step, setStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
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
  }, [])

  const toggleFault = useCallback(() => {
    setIsPlaying(false)
    setStep((prev) => (prev === 0 ? 1 : 0))
  }, [])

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

  const metrics = [
    {
      label: 'Lien SW1–SW2',
      value: step >= 1 ? 'DOWN (Panne)' : 'UP (Actif)',
      color: step >= 1 ? 'text-red-600' : 'text-teal-700',
    },
    {
      label: 'Lien SW2–SW3',
      value: step <= 1 ? 'Blocking' : step === 2 ? 'Learning' : 'Forwarding',
      color: step <= 1 ? 'text-amber-600' : step === 2 ? 'text-blue-600' : 'text-emerald-600',
    },
    {
      label: 'Coût SW2 → Root',
      value: step >= 2 ? '8 (via SW3)' : '4 (Direct)',
      color: 'text-slate-900',
    },
    {
      label: 'Connectivité',
      value: step === 1 ? 'Interrompue' : 'Opérationnelle',
      color: step === 1 ? 'text-red-600' : 'text-emerald-600',
    },
  ]

  return (
    <SimulationLayout
      section="Simulation 03 · Tolérance aux pannes"
      title="Réaction de STP à une panne de liaison"
      subtitle="Basculement automatique vers le chemin de secours sans intervention manuelle"
      accent="blue"
      slideNumber={20}
      steps={steps}
      step={step}
      onStepSelect={(i) => { setIsPlaying(false); setStep(i) }}
      onNext={nextStep}
      onPrev={prevStep}
      onReset={reset}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      icon={Cable}
      badge={
        <div className="flex items-center gap-2">
          {/* Comparaison STP vs RSTP */}
          <span className="hidden items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 sm:flex">
            <span className="text-amber-600">STP ~30s</span>
            <span className="text-slate-400">vs</span>
            <span className="text-teal-600">RSTP ~2s</span>
          </span>
          <button
            type="button"
            onClick={toggleFault}
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
              step === 0
                ? 'bg-red-50 text-red-700 hover:bg-red-100'
                : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
            }`}
          >
            {step === 0 ? 'Simuler la panne' : 'Restaurer le lien'}
          </button>
        </div>
      }
      diagram={
        <div className="relative h-full w-full">
          <TopologyCanvas step={step} onToggleFault={toggleFault} />
          {step >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-2 right-2 z-20 flex gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-xs shadow-md backdrop-blur-sm"
            >
              <div className="flex flex-col items-center gap-0.5">
                <span className="font-bold text-amber-600">STP</span>
                <span className="text-[10px] text-slate-500">30 – 50 s</span>
              </div>
              <div className="flex items-center text-slate-300">|</div>
              <div className="flex flex-col items-center gap-0.5">
                <span className="font-bold text-teal-600">RSTP</span>
                <span className="text-[10px] text-slate-500">~1 – 2 s</span>
              </div>
            </motion.div>
          )}
        </div>
      }
      legend={
        <>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-4 rounded bg-teal-600" /> Lien actif (FWD)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-4 border-t-2 border-dashed border-red-500" /> Lien en panne
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-4 border-t-2 border-dashed border-slate-400" /> Port bloqué
          </span>
        </>
      }
      metrics={metrics}
      logs={logsByStep[step]}
    />
  )
}
