import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ShieldCheck,
  Zap,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Network,
} from 'lucide-react'
import SlideLayout from '../components/SlideLayout'

const cards = [
  {
    title: 'Sans STP',
    badge: 'Critique',
    icon: AlertTriangle,
    points: [
      'Boucles de niveau 2 actives',
      'Tempête de broadcast & CPU 99 %',
      'Perte totale de connectivité',
    ],
    theme: {
      border: 'border-red-200 bg-red-50/50',
      iconBox: 'bg-red-100 text-red-600',
      badge: 'bg-red-100 text-red-700',
      title: 'text-red-900',
      pointIcon: XCircle,
      pointColor: 'text-red-500',
      barColor: 'bg-red-500',
      barWidth: '98%',
      barLabel: 'Risque & Saturation : 99 %',
    },
  },
  {
    title: 'Avec STP (802.1D)',
    badge: 'Protégé',
    icon: ShieldCheck,
    points: [
      'Élection Root Bridge & ports BLK',
      'Zéro boucle, trafic fluide',
      'Reprise auto en cas de panne',
    ],
    theme: {
      border: 'border-teal-200 bg-teal-50/50',
      iconBox: 'bg-teal-100 text-teal-700',
      badge: 'bg-teal-100 text-teal-700',
      title: 'text-teal-900',
      pointIcon: CheckCircle2,
      pointColor: 'text-teal-600',
      barColor: 'bg-teal-500',
      barWidth: '15%',
      barLabel: 'Charge CPU stable : ~12 %',
    },
  },
]

export default function Analysis() {
  return (
    <SlideLayout
      section="Partie 03 · Analyse"
      badge="Bilan visuel"
      title="Comparaison : avec et sans STP"
      subtitle="Synthèse rapide des performances et de l’évolution vers RSTP."
      slideNumber={21}
    >
      {/* Petit texte introductif */}
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mb-3 shrink-0 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm"
      >
        Les simulations montrent que la redondance physique paralyse le réseau sans contrôle, alors que{' '}
        <span className="font-semibold text-teal-700">STP</span> assure un fonctionnement stable et résilient.
      </motion.p>

      {/* Deux cartes animées : Sans STP vs Avec STP */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-2">
        {cards.map((card, idx) => {
          const HeaderIcon = card.icon
          const PointIcon = card.theme.pointIcon
          return (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-shadow hover:shadow-md ${card.theme.border}`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={idx === 0 ? { scale: [1, 1.1, 1] } : { rotate: [0, 6, -6, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2 }}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.theme.iconBox}`}
                    >
                      <HeaderIcon size={20} />
                    </motion.div>
                    <h2 className={`text-base font-extrabold sm:text-lg ${card.theme.title}`}>
                      {card.title}
                    </h2>
                  </div>

                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${card.theme.badge}`}>
                    {card.badge}
                  </span>
                </div>

                <ul className="space-y-3">
                  {card.points.map((pt, pIdx) => (
                    <motion.li
                      key={pt}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + idx * 0.12 + pIdx * 0.08 }}
                      className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 sm:text-sm"
                    >
                      <PointIcon size={17} className={`shrink-0 ${card.theme.pointColor}`} />
                      <span>{pt}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Jauge animée */}
              <div className="mt-5 rounded-xl border border-slate-200/70 bg-white/80 p-3">
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold text-slate-600">
                  <span>{card.theme.barLabel}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: card.theme.barWidth }}
                    transition={{ duration: 0.9, delay: 0.35 + idx * 0.15, ease: 'easeOut' }}
                    className={`h-full rounded-full ${card.theme.barColor}`}
                  />
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Transition animée STP -> RSTP */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.35 }}
        className="mt-4 flex shrink-0 flex-col items-start justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3 sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-2.5">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700"
          >
            <Zap size={17} />
          </motion.div>
          <div>
            <p className="text-xs font-extrabold text-amber-950 sm:text-sm">
              Limite 802.1D : convergence lente (30–50 s)
            </p>
            <p className="text-[11px] text-amber-800">
              Résolue par RSTP (802.1w) en moins d’une seconde
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <span className="rounded-lg border border-amber-200 bg-white px-2.5 py-1 text-xs font-bold text-amber-800">
            STP : 30–50 s
          </span>
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="text-teal-600"
          >
            <ArrowRight size={16} />
          </motion.span>
          <span className="rounded-lg bg-teal-600 px-2.5 py-1 text-xs font-bold text-white shadow-xs">
            RSTP : &lt; 1 s
          </span>
        </div>
      </motion.div>

      {/* Conclusion courte */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-3 flex shrink-0 items-center gap-3 rounded-xl border border-slate-200 border-l-4 border-l-teal-600 bg-slate-50 px-4 py-2.5"
      >
        <Network size={18} className="shrink-0 text-teal-600" />
        <p className="text-xs font-bold text-slate-800 sm:text-sm">
          STP = zéro boucle + redondance active.
        </p>
      </motion.div>
    </SlideLayout>
  )
}
