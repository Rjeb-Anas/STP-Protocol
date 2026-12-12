import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Crown } from 'lucide-react'
import SimulationLayout, {
  SwitchNode,
  PortBadge,
  DesktopNode,
  AnimatedPacket,
} from '../components/SimulationLayout'

const steps = [
  {
    title: 'État nominal : SW1 est Root Bridge',
    description:
      'SW1 possède la priorité la plus faible (4096). Il émet des trames BPDU Hello toutes les 2 s et relaie le trafic entre PC-1 et PC-2, tandis que SW3 bloque Gi0/2.',
    statusBadge: (
      <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-bold text-teal-700">
        Nominal
      </span>
    ),
  },
  {
    title: 'Panne du Root Bridge (SW1 DOWN)',
    description:
      'SW1 tombe brutalement hors service et cesse d’envoyer ses BPDU. SW2 et SW3 attendent l’expiration du timer Max Age (20 s) pour invalider l’ancien Root.',
    statusBadge: (
      <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">
        SW1 Hors Service
      </span>
    ),
  },
  {
    title: 'Réélection BID : SW2 bat SW3',
    description:
      'SW2 et SW3 s’échangent des trames BPDU sur le lien de secours. À priorité égale (32768), STP compare les MAC : 00:1A:02 < 00:1A:03, donc SW2 devient Root.',
    statusBadge: (
      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700">
        Réélection MAC
      </span>
    ),
  },
  {
    title: 'SW2 nouveau Root & trafic rétabli',
    description:
      'SW2 active Gi0/2 en Designated Port (FWD) et SW3 bascule son port Gi0/2 en Root Port (FWD). PC-1 et PC-2 communiquent à nouveau via SW2 ↔ SW3 sans boucle.',
    statusBadge: (
      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
        Convergé
      </span>
    ),
  },
]

const logsByStep = [
  [
    {
      level: 'success',
      text: 'En régime normal, SW1 centralise la topologie grâce à sa priorité configurée à 4096 : il diffuse ses trames BPDU Hello toutes les 2 secondes et transporte les flux entre PC-1 et PC-2.',
    },
    {
      level: 'info',
      text: 'Pour éviter toute boucle L2 sur le triangle de switches, l’interface Gi0/2 de SW3 reste maintenue à l’état Blocking en écoute passive des BPDU.',
    },
  ],
  [
    {
      level: 'error',
      text: 'Lorsque le Root Bridge SW1 tombe en panne ou perd son alimentation, les deux liaisons reliées à SW1 passent à l’état DOWN et plus aucune trame BPDU racine n’arrive aux voisins.',
    },
    {
      level: 'warn',
      text: 'SW2 et SW3 ne peuvent pas encore savoir si un chemin alternatif existe vers SW1 : en STP classique, ils attendent la fin du timer Max Age (20 secondes) avant de déclencher une nouvelle élection.',
    },
  ],
  [
    {
      level: 'warn',
      text: 'Une fois le délai Max Age expiré, SW2 et SW3 se déclarent chacun candidat Root Bridge et s’échangent leurs propres Bridge ID via des trames BPDU sur le segment SW2–SW3.',
    },
    {
      level: 'info',
      text: 'Leurs priorités étant identiques (32768), STP départage les deux commutateurs par adresse MAC : 00:1A:02 étant inférieure à 00:1A:03, SW2 remporte l’élection pendant la phase Learning.',
    },
  ],
  [
    {
      level: 'success',
      text: 'SW2 prend officiellement le rôle de nouveau Root Bridge et maintient son port Gi0/2 en Designated Port (FWD), tandis que SW3 désigne Gi0/2 comme son nouveau Root Port vers la racine.',
    },
    {
      level: 'success',
      text: 'La connectivité entre PC-1 et PC-2 est intégralement rétablie via la liaison directe SW2 ↔ SW3, avec une topologie sans boucle prête à rester stable jusqu’au rétablissement de SW1.',
    },
  ],
]

function TopologyCanvas({ step, onToggleFault }) {
  const rootDown = step >= 1
  const electing = step === 2
  const sw2IsRoot = step >= 2
  const recovered = step >= 3

  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <defs>
        <pattern id="grid-root-fail" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#F1F5F9" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="360" fill="url(#grid-root-fail)" />

      {/* Liens Access vers Desktops */}
      <line x1="155" y1="245" x2="58" y2="310" stroke="#94A3B8" strokeWidth="2.5" />
      <line x1="485" y1="245" x2="582" y2="310" stroke="#94A3B8" strokeWidth="2.5" />

      {/* Lien SW1 - SW2 */}
      <line
        x1="320" y1="68" x2="155" y2="245"
        stroke={rootDown ? '#EF4444' : '#0D9488'}
        strokeWidth="4.5"
        strokeDasharray={rootDown ? '8 7' : '0'}
        strokeLinecap="round"
      />

      {/* Lien SW1 - SW3 */}
      <line
        x1="320" y1="68" x2="485" y2="245"
        stroke={rootDown ? '#EF4444' : '#0D9488'}
        strokeWidth="4.5"
        strokeDasharray={rootDown ? '8 7' : '0'}
        strokeLinecap="round"
      />

      {/* Lien SW2 - SW3 */}
      <line
        x1="155" y1="245" x2="485" y2="245"
        stroke={recovered ? '#0D9488' : electing ? '#F59E0B' : '#94A3B8'}
        strokeWidth="4.5"
        strokeDasharray={recovered ? '0' : '8 7'}
        strokeLinecap="round"
      />

      {/* Paquets animés */}
      {!rootDown && (
        <AnimatedPacket
          xKeys={[58, 155, 320, 485, 582]}
          yKeys={[310, 245, 68, 245, 310]}
          label="DATA"
          color="#0D9488"
          duration={2.8}
        />
      )}
      {electing && (
        <>
          <AnimatedPacket
            xKeys={[155, 485]}
            yKeys={[245, 245]}
            label="BPDU"
            color="#0D9488"
            duration={1.4}
          />
          <AnimatedPacket
            xKeys={[485, 155]}
            yKeys={[245, 245]}
            label="BPDU"
            color="#D97706"
            duration={1.4}
            delay={0.45}
          />
        </>
      )}
      {recovered && (
        <AnimatedPacket
          xKeys={[58, 155, 485, 582]}
          yKeys={[310, 245, 245, 310]}
          label="DATA"
          color="#2563EB"
          duration={2.2}
        />
      )}

      {/* Indicateurs de coupure sur SW1 - SW2 et SW1 - SW3 */}
      {rootDown && (
        <>
          <g transform="translate(235, 157)" onClick={onToggleFault} className="cursor-pointer">
            <circle r="11" fill="#FEE2E2" stroke="#EF4444" strokeWidth="2" />
            <text x="0" y="4.5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#DC2626">
              ×
            </text>
          </g>
          <g transform="translate(405, 157)" onClick={onToggleFault} className="cursor-pointer">
            <circle r="11" fill="#FEE2E2" stroke="#EF4444" strokeWidth="2" />
            <text x="0" y="4.5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#DC2626">
              ×
            </text>
          </g>
        </>
      )}

      {/* Badges des 6 ports placés à côté des câbles */}
      <PortBadge
        x={206}
        y={128}
        port="Gi0/1"
        role={rootDown ? 'DOWN' : 'DP'}
        state={rootDown ? 'down' : 'fwd'}
      />
      <PortBadge
        x={434}
        y={128}
        port="Gi0/2"
        role={rootDown ? 'DOWN' : 'DP'}
        state={rootDown ? 'down' : 'fwd'}
      />
      <PortBadge
        x={156}
        y={180}
        port="Gi0/1"
        role={rootDown ? 'DOWN' : 'RP'}
        state={rootDown ? 'down' : 'fwd'}
      />
      <PortBadge
        x={484}
        y={180}
        port="Gi0/1"
        role={rootDown ? 'DOWN' : 'RP'}
        state={rootDown ? 'down' : 'fwd'}
      />
      <PortBadge
        x={272}
        y={268}
        port="Gi0/2"
        role="DP"
        state="fwd"
      />
      <PortBadge
        x={368}
        y={268}
        port="Gi0/2"
        role={recovered ? 'RP' : electing ? 'LRN' : 'BLK'}
        state={recovered ? 'fwd' : 'blk'}
      />

      {/* Astuce interactive */}
      <text x="320" y="340" textAnchor="middle" fontSize="10" fill="#64748B">
        {rootDown
          ? 'Nouveau chemin actif : PC-1 → SW2 (Nouveau Root) ↔ SW3 → PC-2'
          : 'Astuce : cliquez sur SW1 pour simuler la panne du Root Bridge'}
      </text>

      {/* Switches */}
      <g onClick={onToggleFault} className="cursor-pointer">
        <SwitchNode
          x={320}
          y={68}
          name="SW1"
          mac="00:1A:01"
          priority="4096"
          isRoot={!rootDown}
          cpu={rootDown ? 0 : 11}
          status={rootDown ? 'danger' : 'root'}
        />
      </g>
      <SwitchNode
        x={155}
        y={245}
        name="SW2"
        mac="00:1A:02"
        priority="32768"
        isRoot={sw2IsRoot}
        cpu={step === 1 ? 44 : step === 2 ? 29 : 13}
        status={sw2IsRoot ? 'root' : step === 1 ? 'danger' : 'normal'}
      />
      <SwitchNode
        x={485}
        y={245}
        name="SW3"
        mac="00:1A:03"
        priority="32768"
        cpu={electing ? 31 : 12}
        status={electing ? 'warning' : 'normal'}
      />

      {/* Postes clients */}
      <DesktopNode x={58} y={310} name="PC-1" sub="VLAN 10" active={!rootDown || recovered} />
      <DesktopNode x={582} y={310} name="PC-2" sub="VLAN 10" active={!rootDown || recovered} />
    </svg>
  )
}

export default function RootBridgeFailure({ onComplete, onPreviousSlide }) {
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
      label: 'Root Bridge',
      value: step === 0 ? 'SW1 (4096)' : step === 1 ? 'Aucun (Max Age)' : 'SW2 (32768)',
      color: step === 1 ? 'text-red-600' : 'text-teal-700',
    },
    {
      label: 'Critère BID',
      value: step >= 2 ? 'MAC :02 < :03' : 'Priorité 4096',
      color: 'text-slate-900',
    },
    {
      label: 'Lien SW2–SW3',
      value: step <= 1 ? 'Blocking' : step === 2 ? 'Learning' : 'Forwarding',
      color: step <= 1 ? 'text-amber-600' : step === 2 ? 'text-blue-600' : 'text-emerald-600',
    },
    {
      label: 'Connectivité',
      value: step === 1 ? 'Interrompue' : step === 2 ? 'Réélection...' : 'Opérationnelle',
      color: step === 1 ? 'text-red-600' : step === 2 ? 'text-amber-600' : 'text-emerald-600',
    },
  ]

  return (
    <SimulationLayout
      section="Simulation 04 · Panne du Root Bridge"
      title="Panne du Root Bridge & Réélection STP"
      subtitle="Basculement automatique et élection d’un nouveau Root lorsque SW1 tombe en panne"
      accent={step === 1 ? 'red' : 'teal'}
      slideNumber={21}
      steps={steps}
      step={step}
      onStepSelect={(i) => { setIsPlaying(false); setStep(i) }}
      onNext={nextStep}
      onPrev={prevStep}
      onReset={reset}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      icon={Crown}
      badge={
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 sm:flex">
            <span className="text-amber-600">STP ~50s</span>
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
            {step === 0 ? 'Couper SW1' : 'Rétablir SW1'}
          </button>
        </div>
      }
      diagram={
        <div className="relative h-full w-full">
          <TopologyCanvas step={step} onToggleFault={toggleFault} />
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-2 right-2 z-20 flex gap-2 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-xs shadow-md backdrop-blur-sm"
            >
              <div className="flex flex-col items-center gap-0.5">
                <span className="font-bold text-amber-600">Max Age + STP</span>
                <span className="text-[10px] text-slate-500">20 s + 30 s (~50 s)</span>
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
            <span className="h-1 w-4 border-t-2 border-dashed border-red-500" /> SW1 hors service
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
