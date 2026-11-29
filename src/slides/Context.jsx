import { motion } from 'framer-motion'
import {
  Building2,
  ShieldAlert,
  TrendingUp,
  Layers,
  Server,
  Zap,
} from 'lucide-react'
import SlideLayout from '../components/SlideLayout'

const drivers = [
  {
    num: '01',
    title: 'Croissance des flux LAN',
    description:
      'Multiplication des postes, serveurs, téléphonie IP et bornes Wi-Fi sur une même infrastructure commutée.',
    impact: 'Saturation si domaine unique',
    icon: TrendingUp,
    color: 'blue',
  },
  {
    num: '02',
    title: 'Exigence de continuité (HA)',
    description:
      'Les entreprises exigent zéro interruption : les switches sont reliés par des câbles redondants.',
    impact: 'Risque de boucle Niveau 2',
    icon: Server,
    color: 'teal',
  },
  {
    num: '03',
    title: 'Isolation & Sécurité',
    description:
      'Séparer les services (Admin, Étudiants, Invités, Serveurs) est indispensable pour limiter la surface d’attaque.',
    impact: 'Segmentation logique requise',
    icon: ShieldAlert,
    color: 'amber',
  },
]

const palette = {
  blue: {
    card: 'border-blue-200/90 bg-blue-50/60',
    icon: 'bg-blue-100 text-blue-700',
    badge: 'bg-blue-100 text-blue-800',
  },
  teal: {
    card: 'border-teal-200/90 bg-teal-50/60',
    icon: 'bg-teal-100 text-teal-700',
    badge: 'bg-teal-100 text-teal-800',
  },
  amber: {
    card: 'border-amber-200/90 bg-amber-50/60',
    icon: 'bg-amber-100 text-amber-700',
    badge: 'bg-amber-100 text-amber-800',
  },
}

export default function Context() {
  return (
    <SlideLayout
      section="Présentation · Contexte"
      badge="Enjeux Réseau"
      title="Contexte & Enjeux des réseaux d'entreprise"
      subtitle="Pourquoi la segmentation VLAN et la prévention des boucles sont indispensables dans les réseaux modernes."
      slideNumber={2}
    >
      {/* Bannière introductive */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mb-4 flex shrink-0 items-center gap-3.5 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-teal-400">
          <Building2 size={20} />
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900 sm:text-sm">
            D&apos;un réseau plat vulnérable vers une architecture commutée résiliente
          </p>
          <p className="mt-0.5 text-xs text-slate-600">
            Dans un campus universitaire ou une entreprise, un simple câble mal branché ou un broadcast massif peut paralyser tout le LAN en quelques secondes.
          </p>
        </div>
      </motion.div>

      {/* 3 Enjeux majeurs */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-3">
        {drivers.map((item, idx) => {
          const Icon = item.icon
          const c = palette[item.color]

          return (
            <motion.article
              key={item.num}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`flex flex-col justify-between rounded-xl border p-4 ${c.card}`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className={`rounded-xl p-2.5 ${c.icon}`}>
                    <Icon size={20} />
                  </div>
                  <span className="text-xs font-black tracking-widest text-slate-400">
                    {item.num}
                  </span>
                </div>

                <h2 className="text-base font-extrabold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.description}
                </p>
              </div>

              <div className={`mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${c.badge}`}>
                <Zap size={12} />
                {item.impact}
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Synthèse bas de diapo */}
      <div className="mt-4 flex shrink-0 items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-900">
          <Layers size={16} className="shrink-0 text-teal-700" />
          <span>
            Réponse technique : associer <strong>VLAN (802.1Q)</strong> pour segmenter et <strong>STP (802.1D/w)</strong> pour sécuriser la redondance.
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}
