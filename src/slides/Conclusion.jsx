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
      'Les VLAN isolent les domaines de broadcast et séparent les flux par service. Associés aux liens Trunk 802.1Q, ils renforcent la sécurité et optimisent la bande passante.',
    metric: 'Sécurité & performance',
    color: 'blue',
  },
  {
    icon: ShieldCheck,
    tag: '802.1D / w',
    title: 'Zéro boucle L2',
    description:
      'Grâce aux trames BPDU, STP élit un Root Bridge et bloque logiquement les ports redondants. Cela évite les tempêtes de broadcast et l’instabilité des tables MAC.',
    metric: 'Topologie stable',
    color: 'teal',
  },
  {
    icon: GitBranch,
    tag: 'Failover',
    title: 'Haute disponibilité',
    description:
      'En cas de coupure d’un lien principal, STP réactive automatiquement le chemin de secours. Avec RSTP (802.1w), la reprise s’effectue en moins d’une seconde.',
    metric: 'RSTP : < 1 seconde',
    color: 'emerald',
  },
]

const bestPractices = [
  { label: 'RSTP (802.1w)', detail: 'Convergence rapide', icon: Zap },
  { label: 'PortFast', detail: 'Accès immédiat PC', icon: Sparkles },
  { label: 'BPDU Guard', detail: 'Protection accès', icon: Lock },
  { label: 'Root Guard', detail: 'Verrou Root Bridge', icon: ShieldCheck },
]

const cardStyles = {
  blue: {
    box: 'border-blue-200/90 bg-blue-50/45',
    icon: 'border-blue-200 bg-blue-100 text-blue-700',
    tag: 'bg-blue-100 text-blue-800',
    metric: 'text-blue-700',
  },
  teal: {
    box: 'border-teal-200/90 bg-teal-50/45',
    icon: 'border-teal-200 bg-teal-100 text-teal-700',
    tag: 'bg-teal-100 text-teal-800',
    metric: 'text-teal-700',
  },
  emerald: {
    box: 'border-emerald-200/90 bg-emerald-50/45',
    icon: 'border-emerald-200 bg-emerald-100 text-emerald-700',
    tag: 'bg-emerald-100 text-emerald-800',
    metric: 'text-emerald-700',
  },
}

export default function Conclusion() {
  return (
    <SlideLayout
      section="Fin de présentation · Bilan"
      badge="Synthèse"
      title="Conclusion & Bonnes pratiques"
      subtitle="Un réseau commuté performant, sécurisé et tolérant aux pannes."
      slideNumber={22}
    >
      {/* Message clé court */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="mb-4 shrink-0 rounded-2xl border border-teal-200/80 bg-gradient-to-r from-teal-50 via-white to-blue-50 p-4 sm:p-5"
      >
        <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-teal-700">
          À retenir
        </p>
        <h2 className="text-sm font-extrabold leading-relaxed text-slate-900 sm:text-base">
          Les <span className="text-blue-600">VLAN (802.1Q)</span> structurent et isolent les flux du réseau local, tandis que{' '}
          <span className="text-teal-600">STP</span> élimine les boucles tout en préservant la tolérance aux pannes.
        </h2>
      </motion.div>

      {/* 3 Piliers animés */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3.5 md:grid-cols-3">
        {pillars.map((item, index) => {
          const Icon = item.icon
          const s = cardStyles[item.color]

          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.08 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className={`flex flex-col justify-between rounded-2xl border p-4 transition-shadow hover:shadow-sm ${s.box}`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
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

              <div className={`mt-3 flex items-center gap-1.5 border-t border-slate-200/70 pt-2.5 text-[11px] font-bold ${s.metric}`}>
                <CheckCircle2 size={14} />
                <span>{item.metric}</span>
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Bonnes pratiques */}
      <div className="mt-3.5 grid shrink-0 grid-cols-2 gap-2.5 sm:grid-cols-4">
        {bestPractices.map(({ label, detail, icon: Icon }, idx) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 + idx * 0.06 }}
            className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
              <Icon size={15} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-900">{label}</p>
              <p className="truncate text-[10px] text-slate-500">{detail}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Remerciements & Logo FST */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.42 }}
        className="mt-3.5 flex shrink-0 flex-col items-start justify-between gap-2 rounded-2xl border border-teal-200 bg-teal-50/70 px-4 py-3 sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs"
          >
            <MessageSquare size={18} />
          </motion.div>
          <div>
            <p className="text-sm font-extrabold text-teal-950">
              Merci pour votre attention
            </p>
            <p className="text-xs font-medium text-teal-700">
              Place aux questions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-left sm:text-right">
            <p className="text-xs font-extrabold tracking-widest text-teal-800">
              FST FÈS · USMBA
            </p>
            <p className="text-[10px] font-semibold text-teal-700/80">
              Pr. Mrabti Fatiha · 2026–2027
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-200/80 bg-white p-1.5 shadow-xs">
            <img
              src={`${import.meta.env.BASE_URL}fst-fes-logo.png`}
              alt="Logo USMBA FST Fès"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </motion.div>
    </SlideLayout>
  )
}
