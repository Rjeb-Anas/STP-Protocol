import { NetworkFigure } from '../simulation/Network'
import { motion } from 'framer-motion'
import { Layers, ShieldCheck, Cpu, Calendar, Users, UserCheck } from 'lucide-react'

const highlights = [
  {
    num: '01',
    title: 'VLAN & 802.1Q',
    desc: 'Segmentation logique et transport Trunk multi-VLAN',
    icon: Layers,
    card: 'border-blue-200/80 bg-blue-50/50',
    iconBox: 'bg-blue-100 text-blue-600',
    numColor: 'text-blue-500',
  },
  {
    num: '02',
    title: 'Protocole STP',
    desc: 'BPDU, Root Bridge et prévention des boucles L2',
    icon: ShieldCheck,
    card: 'border-teal-200/80 bg-teal-50/50',
    iconBox: 'bg-teal-100 text-teal-700',
    numColor: 'text-teal-600',
  },
  {
    num: '03',
    title: 'Simulations Live',
    desc: 'Tempête broadcast, convergence et failover',
    icon: Cpu,
    card: 'border-slate-200 bg-slate-50/80',
    iconBox: 'bg-slate-200/80 text-slate-700',
    numColor: 'text-slate-500',
  },
]

const team = [
  'Rjeb Anass',
  'Kazzaz Youssef',
  'Ibourk Meryem',
  'Ismaili Alaoui Wijdane',
]

export default function Introduction() {
  return (
    <section className="relative flex min-h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-slate-800 shadow-sm sm:p-8 lg:h-full lg:p-10">
      {/* Accent supérieur léger */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-400 via-teal-400 to-emerald-400" />

      {/* Halos clairs subtils */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />

      {/* En-tête institutionnel */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50/60 p-1.5 sm:h-14 sm:w-14">
            <img
              src={`${import.meta.env.BASE_URL}fst-fes-logo.png`}
              alt="Logo USMBA FST Fès"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="text-xs font-extrabold tracking-[0.2em] text-teal-700">
              FST FÈS · USMBA
            </p>
            <p className="text-xs font-medium text-slate-500">
              Faculté des Sciences et Techniques · Département Informatique
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[14px] font-bold uppercase tracking-wider text-blue-700">
            <Calendar size={12} />
            Année 2026–2027
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[14px] font-bold tabular-nums text-slate-500">
            01 / 23
          </span>
        </div>
      </motion.header>

      {/* Corps principal */}
      <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-7 py-5 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
        {/* Colonne gauche : Titre & points clés */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.32, delay: 0.06 }}
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
            <span className="text-[14px] font-bold uppercase tracking-[0.15em] text-teal-700">
              Réseaux &amp; Commutation Niveau 2
            </span>
          </div>

          <h1 className="text-3xl font-black leading-[1.1] tracking-tight text-slate-900 sm:text-4xl xl:text-5xl">
            Architecture <span className="text-blue-600">VLAN</span>
            <span className="mx-2 font-light text-slate-300">&amp;</span>
            <br className="hidden sm:block" />
            <span className="text-teal-600">Protocole STP</span>
          </h1>

          <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
            Présentation de la segmentation des réseaux locaux par VLAN (802.1Q),
            du mécanisme anti-boucle Spanning Tree Protocol (802.1D) et de la
            continuité de service face aux pannes.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {highlights.map(({ num, title, desc, icon: Icon, card, iconBox, numColor }) => (
              <div
                key={num}
                className={`rounded-xl border p-3 transition hover:shadow-xs ${card}`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${iconBox}`}>
                    <Icon size={15} />
                  </span>
                  <span className={`text-[13px] font-extrabold tracking-widest ${numColor}`}>
                    {num}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-900">{title}</p>
                <p className="mt-0.5 text-[14px] leading-snug text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Colonne droite : Schéma clair et épuré */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          className="hidden sm:block"
        >
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[14px] font-bold uppercase tracking-wider text-slate-500">
                Architecture étudiée · 802.1D / 802.1Q
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[13px] font-bold text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                Sans boucle
              </span>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-2.5">
              <NetworkFigure mode="tree" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Pied de page : Intervenants & Encadrant */}
      <motion.footer
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.16 }}
        className="relative z-10 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-[1.6fr_1fr]"
      >
        <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-2.5">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-100/80 text-teal-700">
            <Users size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-extrabold uppercase tracking-wider text-teal-700">
              Présenté par
            </p>
            <ul className="mt-1 space-y-0.5 text-xs font-semibold text-slate-800">
              {team.map((member) => (
                <li key={member} className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                  <span>{member}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100/80 text-blue-700">
            <UserCheck size={16} />
          </div>
          <div>
            <p className="text-[13px] font-extrabold uppercase tracking-wider text-blue-700">
              Encadré par
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              Pr. Mrabti Fatiha
            </p>
          </div>
        </div>
      </motion.footer>
    </section>
  )
}
