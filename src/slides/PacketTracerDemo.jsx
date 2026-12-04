import { motion } from 'framer-motion'
import {
  PlayCircle,
  Network,
  Crown,
  ShieldCheck,
  Cable,
  Terminal,
} from 'lucide-react'
import SlideLayout from '../components/SlideLayout'

const demoSteps = [
  {
    num: '01',
    title: 'Topologie & Câblage (VLAN 1)',
    desc: '3 switches Cisco 2960 (SW1, SW2, SW3) reliés en triangle + PC1 et PC2 sur le VLAN 1 par défaut.',
    icon: Network,
    accent: 'border-blue-200 bg-blue-50/70 text-blue-700',
  },
  {
    num: '02',
    title: 'Élection du Root Bridge',
    desc: 'Configuration de la priorité 4096 sur SW1 pour le désigner comme Root Bridge du VLAN 1.',
    icon: Crown,
    accent: 'border-teal-200 bg-teal-50/70 text-teal-700',
  },
  {
    num: '03',
    title: 'Blocage & Vérification STP',
    desc: 'Observation des LEDs (vert = Forwarding, orange = Blocking) et commande show spanning-tree vlan 1.',
    icon: ShieldCheck,
    accent: 'border-emerald-200 bg-emerald-50/70 text-emerald-700',
  },
  {
    num: '04',
    title: 'Test de panne (Failover)',
    desc: 'Coupure du lien SW1 ↔ SW3 et basculement automatique du port bloqué pour restaurer le ping.',
    icon: Cable,
    accent: 'border-amber-200 bg-amber-50/70 text-amber-700',
  },
]

export default function PacketTracerDemo() {
  return (
    <SlideLayout
      section="Démonstration pratique"
      badge="Cisco Packet Tracer"
      title="Simulation en direct sur Packet Tracer"
      subtitle="Mise en pratique des mécanismes VLAN 1 & STP sur une topologie commutée redondante."
      slideNumber={23}
      accent="blue"
    >
      {/* Bannière principale */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="mb-5 flex shrink-0 flex-col items-start justify-between gap-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 p-5 text-white shadow-sm sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/30">
            <PlayCircle size={26} />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300">
              Étape suivante · Travaux pratiques
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold sm:text-xl">
              Nous allons maintenant passer à la simulation sur Cisco Packet Tracer
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-slate-100">
          <Terminal size={15} className="text-teal-300" />
          <span>Cisco IOS · VLAN 1</span>
        </div>
      </motion.div>

      {/* 4 étapes de la démonstration */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
        {demoSteps.map((step, idx) => {
          const Icon = step.icon
          return (
            <motion.article
              key={step.num}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + idx * 0.08 }}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-blue-200 hover:bg-white"
            >
              <div className="flex items-start justify-between gap-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${step.accent}`}>
                  <Icon size={19} />
                </div>
                <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-extrabold tabular-nums text-slate-500">
                  {step.num}
                </span>
              </div>

              <div className="mt-3">
                <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {step.desc}
                </p>
              </div>
            </motion.article>
          )
        })}
      </div>
    </SlideLayout>
  )
}
