import { motion } from 'framer-motion'
import {
  Lock,
  Radio,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Info,
  Network,
} from 'lucide-react'
import SlideLayout from '../components/SlideLayout'

const states = [
  {
    number: '01',
    name: 'Blocking',
    subtitle: 'Blocage',
    detail: 'Reçoit les BPDU, mais ne transmet pas les données.',
    icon: Lock,
    color: 'amber',
    timer: null,
  },
  {
    number: '02',
    name: 'Listening',
    subtitle: 'Écoute',
    detail: "Ne transmet pas de données et n'apprend pas les adresses MAC.",
    icon: Radio,
    color: 'blue',
    timer: '15 s',
  },
  {
    number: '03',
    name: 'Learning',
    subtitle: 'Apprentissage',
    detail: 'Apprend les adresses MAC, sans transmettre les trames.',
    icon: BookOpen,
    color: 'violet',
    timer: '15 s',
  },
  {
    number: '04',
    name: 'Forwarding',
    subtitle: 'Transmission',
    detail: 'Transmet les trames et apprend les adresses MAC.',
    icon: CheckCircle2,
    color: 'teal',
    timer: null,
  },
]

const styles = {
  amber: {
    card: 'border-amber-200 bg-amber-50/70',
    icon: 'bg-amber-100 text-amber-700',
    number: 'text-amber-700',
    line: 'bg-amber-400',
  },
  blue: {
    card: 'border-blue-200 bg-blue-50/70',
    icon: 'bg-blue-100 text-blue-700',
    number: 'text-blue-700',
    line: 'bg-blue-500',
  },
  violet: {
    card: 'border-violet-200 bg-violet-50/70',
    icon: 'bg-violet-100 text-violet-700',
    number: 'text-violet-700',
    line: 'bg-violet-500',
  },
  teal: {
    card: 'border-teal-200 bg-teal-50/70',
    icon: 'bg-teal-100 text-teal-700',
    number: 'text-teal-700',
    line: 'bg-teal-600',
  },
}

export default function PortStates() {
  return (
    <SlideLayout
      section="Partie 01 · Fonctionnement"
      badge="IEEE 802.1D"
      title="Les états des ports STP"
      subtitle="STP contrôle la transition des ports pour garantir une topologie sans boucle."
      slideNumber={13}
    >
      {/* Diagramme de transition visuel */}
      <section className="mb-4 shrink-0">
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-800">
            Diagramme de transition d'un port
          </h2>
          <span className="text-[13px] font-semibold text-slate-400">
            STP CLASSIQUE · 802.1D
          </span>
        </div>

        {/* Timeline horizontale avec chronomètres */}
        <div className="relative flex items-center justify-between gap-0 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
          {states.map((state, index) => {
            const Icon = state.icon
            const color = styles[state.color]
            return (
              <div key={state.name} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.12 }}
                  className={`relative flex flex-col items-center rounded-xl border px-3 py-2.5 text-center ${color.card}`}
                  style={{ minWidth: 90 }}
                >
                  <div className={`mb-1.5 rounded-lg p-1.5 ${color.icon}`}>
                    <Icon size={16} />
                  </div>
                  <p className="text-xs font-extrabold text-slate-900">{state.name}</p>
                  <p className={`mt-0.5 text-[12px] font-bold ${color.number}`}>{state.subtitle}</p>
                  <div className={`mt-2 h-1 w-full rounded-full ${color.line}`} />
                </motion.div>
                {index < states.length - 1 && (
                  <div className="flex flex-col items-center px-1">
                    <ArrowRight size={18} className="text-slate-400" />
                    {state.timer && (
                      <span className="mt-0.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[11px] font-bold text-amber-700">
                        {state.timer}
                      </span>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Explications */}
      <section className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-3 flex items-center gap-2">
            <Network size={17} className="text-teal-600" />
            <h2 className="text-sm font-bold text-slate-900">
              Rôle de chaque état
            </h2>
          </div>

          <div className="space-y-3">
            {states.map((state) => {
              const Icon = state.icon
              const color = styles[state.color]

              return (
                <div key={state.name} className="flex items-start gap-3">
                  <div className={`mt-0.5 rounded-lg p-1.5 ${color.icon}`}>
                    <Icon size={15} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      {state.name}
                    </p>
                    <p className="text-xs text-slate-500">{state.detail}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-white">
            <h2 className="text-sm font-bold">Temps de convergence STP vs RSTP</h2>
            <div className="mt-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300">STP (802.1D)</span>
                <span className="text-sm font-extrabold text-amber-400">30 – 50 s</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10">
                <div className="h-1.5 w-[90%] rounded-full bg-amber-400" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300">RSTP (802.1w)</span>
                <span className="text-sm font-extrabold text-teal-400">~1 – 2 s</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10">
                <div className="h-1.5 w-[6%] rounded-full bg-teal-400" />
              </div>
            </div>
            <p className="mt-2.5 text-[12px] leading-relaxed text-slate-400">
              Listening (15s) + Learning (15s) pour STP classique.
            </p>
          </div>

          <div className="flex-1 rounded-xl border border-blue-200 bg-blue-50/70 p-4">
            <div className="flex items-center gap-2">
              <Info size={16} className="text-blue-700" />
              <h2 className="text-sm font-bold text-blue-900">
                À ne pas confondre
              </h2>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-blue-900/80">
              <strong>Disabled :</strong> port désactivé administrativement ou
              lien débranché.
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-blue-900/80">
              <strong>RSTP (802.1w) :</strong> simplifie en 3 états :
              Discarding, Learning et Forwarding.
            </p>
          </div>
        </div>
      </section>
    </SlideLayout>
  )
}
