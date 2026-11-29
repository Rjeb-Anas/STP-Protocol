import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Layers,
  GitBranch,
  CheckCircle2,
  Sparkles,
  Zap,
  Lock,
  MessageSquare,
} from 'lucide-react'
import SlideLayout from '../components/SlideLayout'

const pillars = [
  {
    icon: Layers,
    tag: '802.1Q',
    title: 'Segmentation VLAN',
    description:
      'Isole les domaines de broadcast, optimise la bande passante et cloisonne les flux par service.',
    metric: 'Isolation logique & sécurité',
    color: 'blue',
  },
  {
    icon: ShieldCheck,
    tag: '802.1D / w',
    title: 'Prévention des boucles',
    description:
      'Élit un Root Bridge et bloque logiquement les liens redondants pour éviter toute tempête de diffusion.',
    metric: '0 boucle · Topologie stable',
    color: 'teal',
  },
  {
    icon: GitBranch,
    tag: 'Failover',
    title: 'Haute disponibilité',
    description:
      'Détecte automatiquement les coupures de liens et bascule vers les chemins de secours sans intervention.',
    metric: 'RSTP : convergence ~1–2 s',
    color: 'violet',
  },
]

const bestPractices = [
  { label: 'RSTP (802.1w)', detail: 'Convergence rapide', icon: Zap },
  { label: 'PortFast', detail: 'Accès immédiat PC', icon: Sparkles },
  { label: 'BPDU Guard', detail: 'Protection ports accès', icon: Lock },
  { label: 'Root Guard', detail: 'Verrouillage Root Bridge', icon: ShieldCheck },
]

const cardStyles = {
  blue: {
    box: 'border-blue-200/80 bg-blue-50/40',
    icon: 'border-blue-200 bg-blue-100 text-blue-700',
    tag: 'bg-blue-100 text-blue-800',
    metric: 'text-blue-700',
  },
  teal: {
    box: 'border-teal-200/80 bg-teal-50/40',
    icon: 'border-teal-200 bg-teal-100 text-teal-700',
    tag: 'bg-teal-100 text-teal-800',
    metric: 'text-teal-700',
  },
  violet: {
    box: 'border-violet-200/80 bg-violet-50/40',
    icon: 'border-violet-200 bg-violet-100 text-violet-700',
    tag: 'bg-violet-100 text-violet-800',
    metric: 'text-violet-700',
  },
}

export default function Conclusion() {
  return (
    <SlideLayout
      section="Fin de présentation · Bilan"
      badge="Synthèse & Perspectives"
      title="Conclusion & Bonnes pratiques"
      subtitle="Concevoir un réseau commuté performant, sécurisé et tolérant aux pannes."
      slideNumber={22}
    >
      {/* Bannière exécutive */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="relative mb-3.5 shrink-0 overflow-hidden rounded-xl bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 p-4 text-white sm:p-5"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-teal-500/20 blur-2xl" />
        <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-teal-400">
          Message clé à retenir
        </p>
        <h2 className="max-w-3xl text-base font-extrabold leading-snug sm:text-xl">
          Les VLAN structurent et isolent le trafic ; STP sécurise la redondance en garantissant une topologie sans boucle.
        </h2>
      </motion.div>

      {/* 3 Piliers de synthèse */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-3">
        {pillars.map((item, index) => {
          const Icon = item.icon
          const s = cardStyles[item.color]

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`flex flex-col justify-between rounded-xl border p-4 ${s.box}`}
            >
              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <div className={`rounded-xl border p-2 ${s.icon}`}>
                    <Icon size={19} />
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${s.tag}`}>
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              <div className={`mt-3 flex items-center gap-1.5 border-t border-slate-200/70 pt-2 text-[11px] font-bold ${s.metric}`}>
                <CheckCircle2 size={13} />
                <span>{item.metric}</span>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Bonnes pratiques d'ingénierie */}
      <div className="mt-3 grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4">
        {bestPractices.map(({ label, detail, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2"
          >
            <Icon size={15} className="shrink-0 text-teal-600" />
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-900">{label}</p>
              <p className="truncate text-[10px] text-slate-500">{detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Remerciements & Questions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-3 flex shrink-0 flex-col items-start justify-between gap-2 rounded-xl border border-teal-200 bg-teal-50/80 px-4 py-3 sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
            <MessageSquare size={17} />
          </div>
          <div>
            <p className="text-sm font-extrabold text-teal-950">
              Merci pour votre attention
            </p>
            <p className="text-xs font-medium text-teal-700">
              Place aux questions et à la discussion
            </p>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <p className="text-xs font-extrabold tracking-widest text-teal-800">
            FST FÈS · USMBA
          </p>
          <p className="text-[10px] font-semibold text-teal-700/80">
            Département Informatique · 2026–2027
          </p>
        </div>
      </motion.div>
    </SlideLayout>
  )
}
