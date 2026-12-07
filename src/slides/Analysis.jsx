import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ShieldCheck,
  Zap,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
} from 'lucide-react'
import SlideLayout from '../components/SlideLayout'

const kpis = [
  {
    id: 'sans',
    title: 'Sans STP',
    subtitle: 'Topologie non protégée',
    value: '99%',
    label: 'Saturation CPU',
    percent: 99,
    ringColor: '#EF4444',
    trackColor: '#FEE2E2',
    cardClass: 'border-red-200/90 bg-red-50/40',
    badgeClass: 'bg-red-100 text-red-700',
    badgeText: 'Critique',
    valueClass: 'text-red-600',
    icon: AlertTriangle,
    points: [
      'Boucles de niveau 2 actives',
      'Tempête de broadcast continue',
      'Perte totale de connectivité',
    ],
    pointIcon: XCircle,
    pointColor: 'text-red-500',
  },
  {
    id: 'avec',
    title: 'Avec STP (802.1D)',
    subtitle: 'Arbre logique sans boucle',
    value: '12%',
    label: 'Charge CPU',
    percent: 12,
    ringColor: '#0D9488',
    trackColor: '#CCFBF1',
    cardClass: 'border-teal-200/90 bg-teal-50/40',
    badgeClass: 'bg-teal-100 text-teal-700',
    badgeText: 'Optimal',
    valueClass: 'text-teal-700',
    icon: ShieldCheck,
    points: [
      'Root Bridge élu via BPDU',
      'Lien redondant bloqué (BLK)',
      'Reprise auto en cas de panne',
    ],
    pointIcon: CheckCircle2,
    pointColor: 'text-teal-600',
  },
  {
    id: 'rstp',
    title: 'Rapid STP (802.1w)',
    subtitle: 'Évolution moderne',
    value: '<1s',
    label: 'Reconvergence',
    percent: 92,
    ringColor: '#2563EB',
    trackColor: '#DBEAFE',
    cardClass: 'border-blue-200/90 bg-blue-50/40',
    badgeClass: 'bg-blue-100 text-blue-700',
    badgeText: 'Recommandé',
    valueClass: 'text-blue-600',
    icon: Zap,
    points: [
      'Contre 30–50 s en STP classique',
      'Négociation directe entre voisins',
      'Zéro interruption perceptible',
    ],
    pointIcon: ArrowUpRight,
    pointColor: 'text-blue-600',
  },
]

const RADIUS = 38
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function Analysis() {
  return (
    <SlideLayout
      section="Partie 03 · Analyse"
      badge="Indicateurs & Bilan"
      title="Analyse comparative : avec et sans STP"
      subtitle="Évaluation par indicateurs de performance, stabilité et temps de reconvergence."
      slideNumber={21}
    >
      {/* 3 Cartes avec jauge circulaire SVG animée */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-3">
        {kpis.map((item, idx) => {
          const Icon = item.icon
          const PointIcon = item.pointIcon
          const targetOffset = CIRCUMFERENCE * (1 - item.percent / 100)

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-shadow hover:shadow-md ${item.cardClass}`}
            >
              {/* En-tête carte */}
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${item.badgeClass}`}>
                      <Icon size={17} />
                    </span>
                    <div>
                      <h2 className="text-sm font-extrabold text-slate-900 sm:text-base">
                        {item.title}
                      </h2>
                      <p className="text-[11px] font-medium text-slate-500">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${item.badgeClass}`}>
                    {item.badgeText}
                  </span>
                </div>

                {/* Jauge circulaire animée */}
                <div className="my-4 flex flex-col items-center justify-center rounded-2xl border border-slate-200/70 bg-white/90 py-4">
                  <div className="relative flex h-24 w-24 items-center justify-center">
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 96 96">
                      <circle
                        cx="48"
                        cy="48"
                        r={RADIUS}
                        fill="none"
                        stroke={item.trackColor}
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="48"
                        cy="48"
                        r={RADIUS}
                        fill="none"
                        stroke={item.ringColor}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={CIRCUMFERENCE}
                        initial={{ strokeDashoffset: CIRCUMFERENCE }}
                        animate={{ strokeDashoffset: targetOffset }}
                        transition={{ duration: 0.9, delay: 0.25 + idx * 0.12, ease: 'easeOut' }}
                      />
                    </svg>
                    <span className={`absolute text-xl font-black tabular-nums ${item.valueClass}`}>
                      {item.value}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </p>
                </div>
              </div>

              {/* 3 Points clés */}
              <ul className="space-y-2 border-t border-slate-200/70 pt-3">
                {item.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <PointIcon size={15} className={`shrink-0 ${item.pointColor}`} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          )
        })}
      </div>

      {/* Verdict final compact */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-4 flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-2.5"
      >
        <p className="text-xs font-bold text-slate-800 sm:text-sm">
          Verdict : <span className="text-teal-700">STP</span> élimine les boucles tout en préservant la redondance ;{' '}
          <span className="text-blue-700">RSTP</span> garantit une reprise quasi instantanée.
        </p>
        <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-700">
          802.1D → 802.1w
        </span>
      </motion.div>
    </SlideLayout>
  )
}
