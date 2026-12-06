import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Wifi } from 'lucide-react'
import SimulationLayout, {
  SwitchNode,
  PortBadge,
  DesktopNode,
  AnimatedPacket,
} from '../components/SimulationLayout'

const steps = [
  {
    title: 'Topologie redondante sans STP',
    description:
      'Trois switches sont reliés en triangle pour assurer la redondance. Sans STP, tous les ports passent immédiatement en état Forwarding.',
    statusBadge: (
      <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
        Prêt
      </span>
    ),
  },
  {
    title: 'Circulation infinie des broadcasts',
    description:
      'SW2 reçoit une requête ARP Broadcast et la diffuse sur tous ses ports. SW1 et SW3 la dupliquent à leur tour : les trames tournent en boucle.',
    statusBadge: (
      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700">
        Boucle L2 active
      </span>
    ),
  },
  {
    title: 'Tempête de broadcast (Saturation)',
    description:
      'Chaque tour duplique les trames de manière exponentielle. Les tables MAC deviennent instables (flapping) et le CPU atteint 99 %.',
    statusBadge: (
      <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">
        Broadcast Storm
      </span>
    ),
  },
]

const logsByStep = [
  [
    {
      level: 'info',
      text: 'Dans cette configuration initiale, les trois commutateurs sont reliés en triangle par des câbles redondants, mais aucun mécanisme de contrôle n’est activé sur leurs interfaces.',
    },
    {
      level: 'warn',
      text: 'Comme les trames Ethernet ne possèdent pas de compteur de durée de vie (TTL), la moindre diffusion sur ce réseau maillé risque de circuler indéfiniment.',
    },
  ],
  [
    {
      level: 'info',
      text: 'Lorsque PC-1 cherche à joindre PC-2, il émet une requête ARP en diffusion. Par défaut, un switch répercute toute trame broadcast vers l’ensemble de ses autres ports actifs.',
    },
    {
      level: 'warn',
      text: 'SW1 et SW3 reçoivent donc la même trame par deux chemins différents et la renvoient en boucle, ce qui perturbe l’apprentissage des adresses MAC sur chaque port.',
    },
  ],
  [
    {
      level: 'error',
      text: 'À chaque tour de boucle, le nombre de trames dupliquées augmente de manière exponentielle et consomme toute la bande passante disponible entre les commutateurs.',
    },
    {
      level: 'error',
      text: 'Le processeur des équipements atteint rapidement 99 % d’utilisation : les utilisateurs perdent totalement l’accès au réseau alors qu’aucun câble n’est débranché.',
    },
  ],
]

function TopologyCanvas({ step }) {
  const showLoop = step >= 1
  const showStorm = step >= 2
  const cpu = step === 0 ? 14 : step === 1 ? 68 : 99

  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <defs>
        <pattern id="grid-sans" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#F1F5F9" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="360" fill="url(#grid-sans)" />

      {/* Liens Access vers Desktops */}
      <line x1="155" y1="245" x2="58" y2="310" stroke="#94A3B8" strokeWidth="2.5" />
      <line x1="485" y1="245" x2="582" y2="310" stroke="#94A3B8" strokeWidth="2.5" />

      {/* Liens physiques */}
      <line
        x1="320" y1="68" x2="155" y2="245"
        stroke={showStorm ? '#EF4444' : showLoop ? '#F59E0B' : '#3B82F6'}
        strokeWidth={showStorm ? '6' : '4.5'}
        strokeLinecap="round"
      />
      <line
        x1="320" y1="68" x2="485" y2="245"
        stroke={showStorm ? '#EF4444' : showLoop ? '#F59E0B' : '#3B82F6'}
        strokeWidth={showStorm ? '6' : '4.5'}
        strokeLinecap="round"
      />
      <line
        x1="155" y1="245" x2="485" y2="245"
        stroke={showStorm ? '#EF4444' : showLoop ? '#F59E0B' : '#3B82F6'}
        strokeWidth={showStorm ? '6' : '4.5'}
        strokeLinecap="round"
      />

      {/* Messages ARP animés */}
      {showLoop && (
        <>
          <AnimatedPacket
            xKeys={[58, 155, 320, 485, 155]}
            yKeys={[310, 245, 68, 245, 245]}
            label="ARP"
            color="#EA580C"
            duration={showStorm ? 1.5 : 3.2}
          />
          <AnimatedPacket
            xKeys={[320, 485, 155, 320]}
            yKeys={[68, 245, 245, 68]}
            label="ARP"
            color="#F97316"
            duration={showStorm ? 1.3 : 2.8}
            delay={0.4}
          />
        </>
      )}

      {showStorm && (
        <>
          <AnimatedPacket
            xKeys={[155, 485, 320, 155]}
            yKeys={[245, 245, 68, 245]}
            label="STORM"
            color="#DC2626"
            duration={1.1}
            delay={0.2}
          />
          <AnimatedPacket
            xKeys={[485, 155, 320, 485]}
            yKeys={[245, 245, 68, 245]}
            label="STORM"
            color="#DC2626"
            duration={1.05}
            delay={0.55}
          />
        </>
      )}

      {/* Badges des 6 ports (tous en Forwarding / saturés lors de la tempête) */}
      <PortBadge x={258} y={132} port="Gi0/1" role="FWD" state={showStorm ? 'down' : 'fwd'} />
      <PortBadge x={382} y={132} port="Gi0/2" role="FWD" state={showStorm ? 'down' : 'fwd'} />
      <PortBadge x={212} y={182} port="Gi0/1" role="FWD" state={showStorm ? 'down' : 'fwd'} />
      <PortBadge x={428} y={182} port="Gi0/1" role="FWD" state={showStorm ? 'down' : 'fwd'} />
      <PortBadge x={268} y={245} port="Gi0/2" role="FWD" state={showStorm ? 'down' : 'fwd'} />
      <PortBadge x={372} y={245} port="Gi0/2" role="FWD" state={showStorm ? 'down' : 'fwd'} />

      {/* Switches */}
      <SwitchNode
        x={320}
        y={68}
        name="SW1"
        mac="00:1A:01"
        priority="32768"
        cpu={cpu}
        status={showStorm ? 'danger' : showLoop ? 'warning' : 'normal'}
      />
      <SwitchNode
        x={155}
        y={245}
        name="SW2"
        mac="00:1A:02"
        priority="32768"
        cpu={cpu}
        status={showStorm ? 'danger' : showLoop ? 'warning' : 'normal'}
      />
      <SwitchNode
        x={485}
        y={245}
        name="SW3"
        mac="00:1A:03"
        priority="32768"
        cpu={cpu}
        status={showStorm ? 'danger' : showLoop ? 'warning' : 'normal'}
      />

      {/* Desktops */}
      <DesktopNode x={58} y={310} name="PC-1" sub="VLAN 10" active={showLoop} />
      <DesktopNode x={582} y={310} name="PC-2" sub="VLAN 10" />

      {/* Alerte tempête au centre */}
      {showStorm && (
        <g transform="translate(320, 178)">
          <rect
            x="-88"
            y="-22"
            width="176"
            height="44"
            rx="10"
            fill="#FEF2F2"
            stroke="#EF4444"
            strokeWidth="2"
          />
          <text x="0" y="-3" textAnchor="middle" fontSize="11" fontWeight="800" fill="#DC2626">
            BROADCAST STORM
          </text>
          <text x="0" y="13" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#B91C1C">
            Saturation des liens · CPU 99%
          </text>
        </g>
      )}
    </svg>
  )
}

export default function SimulationSansSTP({ onComplete, onPreviousSlide }) {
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
      label: 'Trafic Broadcast',
      value: step === 0 ? '12 pps' : step === 1 ? '1 450 pps' : '> 95 000 pps',
      color: step === 2 ? 'text-red-600' : step === 1 ? 'text-amber-600' : 'text-slate-900',
    },
    {
      label: 'Charge CPU',
      value: step === 0 ? '14 %' : step === 1 ? '68 %' : '99 % (Saturé)',
      color: step === 2 ? 'text-red-600' : step === 1 ? 'text-amber-600' : 'text-teal-700',
    },
    {
      label: 'Boucle Niveau 2',
      value: step === 0 ? 'Latente' : 'Active (Critique)',
      color: step === 0 ? 'text-amber-600' : 'text-red-600',
    },
    {
      label: 'Table MAC',
      value: step === 0 ? 'Stable' : 'Instable (Flapping)',
      color: step === 0 ? 'text-teal-700' : 'text-red-600',
    },
  ]

  return (
    <SimulationLayout
      section="Simulation 01 · Sans STP"
      title="Boucle de niveau 2 — Sans protocole STP"
      subtitle="Observation d'une tempête de broadcast sur une topologie redondante non protégée"
      accent="red"
      slideNumber={18}
      steps={steps}
      step={step}
      onStepSelect={(i) => { setIsPlaying(false); setStep(i) }}
      onNext={nextStep}
      onPrev={prevStep}
      onReset={reset}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      icon={step === 2 ? AlertTriangle : Wifi}
      badge={
        <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-700">
          STP Désactivé
        </span>
      }
      diagram={<TopologyCanvas step={step} />}
      legend={
        <>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-4 rounded bg-blue-500" /> Lien actif (FWD)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-500" /> Trame Broadcast
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-600" /> Tempête (Saturation)
          </span>
        </>
      }
      metrics={metrics}
      logs={logsByStep[step]}
    />
  )
}
