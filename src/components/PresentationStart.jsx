import { NetworkFigure } from '../simulation/Network'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ShieldCheck,
  Layers,
  Cpu,
  GitBranch,
  Wifi,
  Play,
} from 'lucide-react'

const features = [
  { icon: Layers,      label: 'VLAN & Trunk',         sub: 'Segmentation 802.1Q',       color: 'from-blue-500 to-blue-600' },
  { icon: ShieldCheck, label: 'Protocole STP',         sub: 'BPDU, Root Bridge & rôles', color: 'from-teal-500 to-teal-600' },
  { icon: Cpu,         label: 'Simulations live',      sub: '4 simulations interactives', color: 'from-violet-500 to-violet-600' },
  { icon: GitBranch,   label: 'Tolérance aux pannes',  sub: 'Convergence & failover',    color: 'from-amber-500 to-orange-500' },
]

export default function PresentationStart({ onStart }) {

  return (
    <main className="presentation-start fixed inset-0 z-[9999] flex min-h-dvh overflow-hidden bg-white">

      {/* ── LEFT PANEL (decorative) ── */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-white border-r border-slate-200 p-10 lg:flex lg:w-1/2">

        {/* Animated mesh background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(#14B8A6 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Glow blobs */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-slate-100/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-slate-100/50 blur-3xl" />

        {/* Top: logo + institution */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 flex items-center gap-4"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white p-1.5 backdrop-blur-sm">
            <img
              src={`${import.meta.env.BASE_URL}fst-fes-logo.png`}
              alt="Logo FST Fès"
              className="h-full w-full object-contain"
              onError={(e) => { e.currentTarget.style.display = 'none' }}
            />
          </div>
          <div>
            <p className="text-sm font-black tracking-[0.2em] text-slate-900">FST FÈS · USMBA</p>
            <p className="text-[14px] font-medium tracking-widest text-slate-600">
              Faculté des Sciences et Techniques
            </p>
          </div>
        </motion.div>

        {/* Center: animated SVG topology */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-10 mx-auto w-full max-w-lg"
        >
          <NetworkFigure mode="tree" />

          <p className="mt-4 text-center text-xs font-semibold tracking-widest text-slate-600">
            TOPOLOGIE STP · SANS BOUCLE
          </p>
        </motion.div>

        {/* Bottom: feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="relative z-10 grid grid-cols-2 gap-2.5"
        >
          {features.map(({ icon: Icon, label, sub, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 backdrop-blur-sm"
            >
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${color}`}>
                <Icon size={15} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">{label}</p>
                <p className="text-[13px] text-slate-400">{sub}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── RIGHT PANEL (form) ── */}
      <div className="relative flex flex-1 flex-col items-center justify-center overflow-y-auto bg-white px-6 py-10 sm:px-10 lg:px-16">

        {/* Subtle top-right decoration */}
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-teal-50 opacity-60 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 rounded-full bg-blue-50 opacity-70 blur-3xl" />

        <div className="relative z-10 w-full max-w-sm">

          {/* Mobile logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex items-center gap-3 lg:hidden"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-1">
              <img
                src={`${import.meta.env.BASE_URL}fst-fes-logo.png`}
                alt="Logo FST Fès"
                className="h-full w-full object-contain"
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
            </div>
            <div>
              <p className="text-sm font-black tracking-widest text-slate-900">FST FÈS</p>
              <p className="text-[13px] text-slate-500">Faculté des Sciences et Techniques</p>
            </div>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5"
          >
            <Wifi size={13} className="text-teal-600" />
            <span className="text-[14px] font-bold uppercase tracking-[0.2em] text-teal-700">
              Réseaux & Commutation · 2026–2027
            </span>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-slate-900 sm:text-5xl">
              Architecture
              <br />
              <span className="text-blue-600">VLAN</span>
              <span className="mx-2.5 font-thin text-slate-300">&</span>
              <span className="bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">
                STP
              </span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Étude complète du protocole Spanning Tree, de la segmentation
              VLAN et de la tolérance aux pannes en environnement commuté.
            </p>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="my-8 h-px w-full origin-left bg-gradient-to-r from-slate-200 to-transparent"
          />

          {/* Direct launch */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-2">
                <Play size={14} className="text-teal-600" />
                23 diapositives · Plein écran interactif
              </span>
              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[13px] font-bold text-teal-700">
                Accès libre
              </span>
            </div>

            <motion.button
              type="button"
              onClick={onStart}
              autoFocus
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-slate-800 hover:bg-slate-700 px-6 py-4 text-sm font-black tracking-wide text-white shadow-lg shadow-slate-900/10 transition"
            >
              {/* shimmer */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              Accéder à la présentation
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </motion.button>
          </motion.div>

          {/* Footer info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-5 text-[14px] text-slate-400"
          >
            <span>Département Informatique · Réseaux</span>
            <span className="flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 font-medium">
              ↑ ↓ Navigation clavier
            </span>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
