import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Layers,
  GitBranch,
  Zap,
  Sparkles,
  Lock,
  MessageSquare,
  CheckCircle2,
  UserCheck,
} from 'lucide-react'

const takeaways = [
  {
    num: '01',
    icon: Layers,
    tag: '802.1Q',
    title: 'Segmentation VLAN',
    description:
      'Les VLAN isolent les domaines de broadcast et cloisonnent les flux par service sur des liens Trunk.',
    badge: 'bg-blue-50 text-blue-700 border-blue-200/80',
    iconBox: 'bg-blue-100/80 text-blue-700',
  },
  {
    num: '02',
    icon: ShieldCheck,
    tag: '802.1D',
    title: 'Élimination des boucles L2',
    description:
      'STP élit un Root Bridge via les trames BPDU et bloque logiquement les ports redondants excédentaires.',
    badge: 'bg-teal-50 text-teal-700 border-teal-200/80',
    iconBox: 'bg-teal-100/80 text-teal-700',
  },
  {
    num: '03',
    icon: GitBranch,
    tag: 'Failover',
    title: 'Haute disponibilité',
    description:
      'En cas de coupure d’un lien actif, STP bascule vers le chemin de secours (en moins de 1 s avec RSTP).',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    iconBox: 'bg-emerald-100/80 text-emerald-700',
  },
]

const bestPractices = [
  { label: 'RSTP (802.1w)', detail: 'Convergence < 1 s', icon: Zap },
  { label: 'PortFast', detail: 'Accès immédiat PC', icon: Sparkles },
  { label: 'BPDU Guard', detail: 'Protection ports', icon: Lock },
  { label: 'Root Guard', detail: 'Verrou Root Bridge', icon: ShieldCheck },
]

const team = [
  'Rjeb Anass',
  'Kazzaz Youssef',
  'Ibourk Meryem',
  'Ismaili Alaoui Wijdane',
]

export default function Conclusion() {
  return (
    <section className="relative flex min-h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-slate-800 shadow-sm sm:p-8 lg:h-full lg:p-9">
      {/* Accent supérieur fin */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-400 via-teal-400 to-emerald-400" />

      {/* Halos clairs */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />

      {/* En-tête minimal */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5"
      >
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-7 rounded-full bg-teal-500" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-teal-700">
            Fin de présentation · Conclusion
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-0.5 text-[11px] font-bold text-teal-700">
            Synthèse &amp; Perspectives
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-slate-500">
            22 / 22
          </span>
        </div>
      </motion.header>

      {/* Corps principal 2 colonnes */}
      <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-6 py-4 lg:grid-cols-[1.28fr_1fr] lg:gap-8">
        {/* Colonne gauche : Synthèse & Bonnes pratiques */}
        <div className="flex flex-col gap-3.5">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-2xl font-black leading-tight tracking-tight text-slate-900 sm:text-3xl">
              Un réseau commuté{' '}
              <span className="text-blue-600">segmenté</span>,{' '}
              <span className="text-teal-600">sans boucle</span> et résilient
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              L’association des VLAN (802.1Q) et du protocole STP répond à la problématique initiale : offrir une haute disponibilité physique sans jamais paralyser le réseau.
            </p>
          </motion.div>

          {/* 3 points clés structurés */}
          <div className="space-y-2.5">
            {takeaways.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ x: 3 }}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3 transition hover:border-teal-200 hover:bg-white hover:shadow-xs"
                >
                  <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.iconBox}`}>
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-xs font-extrabold text-slate-900 sm:text-sm">
                        {item.title}
                      </h2>
                      <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${item.badge}`}>
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* 4 Bonnes pratiques */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {bestPractices.map(({ label, detail, icon: Icon }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28 + idx * 0.05 }}
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 shadow-2xs"
              >
                <div className="mb-1 flex items-center gap-1.5 text-teal-700">
                  <Icon size={13} className="shrink-0" />
                  <span className="truncate text-[11px] font-extrabold text-slate-900">{label}</span>
                </div>
                <p className="truncate text-[10px] text-slate-500">{detail}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Colonne droite : Carte Merci + Logo FST + Équipe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.14 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50/75 via-white to-blue-50/75 p-5 shadow-xs sm:p-6"
        >
          {/* Motif discret à points */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(#0D9488 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-200 bg-white p-2 shadow-sm"
            >
              <img
                src={`${import.meta.env.BASE_URL}fst-fes-logo.png`}
                alt="Logo USMBA FST Fès"
                className="h-full w-full object-contain"
              />
            </motion.div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
              <CheckCircle2 size={12} />
              FST Fès · USMBA · 2026–2027
            </span>

            <h2 className="mt-3 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
              Merci pour votre attention
            </h2>

            <div className="mt-2 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white shadow-xs">
              <MessageSquare size={15} />
              <span>Place aux questions</span>
            </div>
          </div>

          <div className="relative z-10 mt-5 space-y-2.5 border-t border-teal-200/60 pt-4">
            <div className="rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
                Présenté par
              </p>
              <ul className="mt-1 space-y-0.5 text-xs font-semibold text-slate-800">
                {team.map((name) => (
                  <li key={name} className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <UserCheck size={14} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-blue-700">
                  Encadré par
                </p>
                <p className="text-xs font-bold text-slate-900">
                  Pr. Mrabti Fatiha
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
