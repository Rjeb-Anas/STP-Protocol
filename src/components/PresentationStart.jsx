import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Network,
  ShieldCheck,
  Layers,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Cpu,
  GitBranch,
  Wifi,
} from 'lucide-react'

const EXPECTED_HASH = (import.meta.env.VITE_SECRET_HASH || '').trim().toLowerCase()

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

const features = [
  { icon: Layers,      label: 'VLAN & Trunk',         sub: 'Segmentation 802.1Q',       color: 'from-blue-500 to-blue-600' },
  { icon: ShieldCheck, label: 'Protocole STP',         sub: 'BPDU, Root Bridge & rôles', color: 'from-teal-500 to-teal-600' },
  { icon: Cpu,         label: 'Simulations live',      sub: '3 topologies interactives', color: 'from-violet-500 to-violet-600' },
  { icon: GitBranch,   label: 'Tolérance aux pannes',  sub: 'Convergence & failover',    color: 'from-amber-500 to-orange-500' },
]

// Animated node positions for the decorative SVG topology
const nodes = [
  { x: 50,  y: 30,  r: 22, label: 'ROOT',  fill: '#0D9488' },
  { x: 20,  y: 70,  r: 18, label: 'SW2',   fill: '#1E40AF' },
  { x: 80,  y: 70,  r: 18, label: 'SW3',   fill: '#1E40AF' },
]
const links = [
  { x1: 50, y1: 30, x2: 20, y2: 70, active: true },
  { x1: 50, y1: 30, x2: 80, y2: 70, active: true },
  { x1: 20, y1: 70, x2: 80, y2: 70, dashed: true },
]

export default function PresentationStart({ onStart }) {
  const [code, setCode]         = useState('')
  const [showCode, setShowCode] = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 350)) // small UX delay
    if (!EXPECTED_HASH) {
      setError("Code d'accès non configuré (VITE_SECRET_HASH manquant).")
      setLoading(false)
      return
    }
    const inputHash = await sha256Hex(code.trim())
    if (inputHash === EXPECTED_HASH) {
      setError('')
      onStart()
    } else {
      setError('Code secret incorrect. Accès refusé.')
    }
    setLoading(false)
  }

  return (
    <main className="fixed inset-0 z-[9999] flex min-h-dvh overflow-hidden bg-slate-950">

      {/* ── LEFT PANEL (decorative) ── */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 p-10 lg:flex lg:w-1/2">

        {/* Animated mesh background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(#14B8A6 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Glow blobs */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />

        {/* Top: logo + institution */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 flex items-center gap-4"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-sm">
            <img
              src={`${import.meta.env.BASE_URL}fst-fes-logo.png`}
              alt="Logo FST Fès"
              className="h-full w-full object-contain"
              onError={(e) => { e.currentTarget.style.display = 'none' }}
            />
          </div>
          <div>
            <p className="text-sm font-black tracking-[0.2em] text-white">FST FÈS · USMBA</p>
            <p className="text-[11px] font-medium tracking-widest text-teal-400/80">
              Faculté des Sciences et Techniques
            </p>
          </div>
        </motion.div>

        {/* Center: animated SVG topology */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-10 mx-auto w-full max-w-xs"
        >
          <svg viewBox="0 0 100 100" className="w-full drop-shadow-2xl">
            {/* Grid */}
            <defs>
              <pattern id="bg-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#ffffff08" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#bg-grid)" />

            {/* Links */}
            {links.map((l, i) => (
              <motion.line
                key={i}
                x1={`${l.x1}%`} y1={`${l.y1}%`}
                x2={`${l.x2}%`} y2={`${l.y2}%`}
                stroke={l.dashed ? '#F59E0B' : '#14B8A6'}
                strokeWidth={l.dashed ? 1.5 : 2.5}
                strokeDasharray={l.dashed ? '4 3' : '0'}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.15 }}
              />
            ))}

            {/* Animated packet on active links */}
            <motion.circle
              r="2.5"
              fill="#5EEAD4"
              animate={{
                cx: ['50%', '20%', '80%', '50%'],
                cy: ['30%', '70%', '70%', '30%'],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear', delay: 1.2 }}
            />

            {/* Nodes */}
            {nodes.map((n, i) => (
              <motion.g
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.6 + i * 0.1 }}
              >
                <circle cx={`${n.x}%`} cy={`${n.y}%`} r={`${n.r * 0.95}%`} fill={n.fill} opacity="0.15" />
                <circle cx={`${n.x}%`} cy={`${n.y}%`} r={`${n.r * 0.65}%`} fill={n.fill} />
                <text
                  x={`${n.x}%`} y={`${n.y}%`}
                  textAnchor="middle" dominantBaseline="middle"
                  fontSize="4.5" fontWeight="800" fill="white"
                >
                  {n.label}
                </text>
                {/* BLK badge on SW3-SW2 link */}
                {i === 2 && (
                  <g>
                    <rect x="47%" y="66%" width="11%" height="6%" rx="1.5%" fill="#FEF3C7" />
                    <text x="52.5%" y="69.5%" textAnchor="middle" dominantBaseline="middle" fontSize="3.2" fontWeight="800" fill="#B45309">BLK</text>
                  </g>
                )}
              </motion.g>
            ))}
          </svg>

          <p className="mt-4 text-center text-xs font-semibold tracking-widest text-teal-400/60">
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
              className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/5 px-3 py-2.5 backdrop-blur-sm"
            >
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${color}`}>
                <Icon size={15} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">{label}</p>
                <p className="text-[10px] text-slate-400">{sub}</p>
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
              <p className="text-[10px] text-slate-500">Faculté des Sciences et Techniques</p>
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
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal-700">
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

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="secret-code"
                className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-500"
              >
                <Lock size={12} className="text-teal-600" />
                Code d&apos;accès
              </label>

              <div className="relative">
                <input
                  id="secret-code"
                  type={showCode ? 'text' : 'password'}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="••••••"
                  autoComplete="off"
                  autoFocus
                  className={`w-full rounded-2xl border-2 bg-slate-50 py-4 pl-5 pr-12 text-base font-semibold text-slate-900 placeholder:tracking-widest placeholder:text-slate-300 transition focus:bg-white focus:outline-none ${
                    error
                      ? 'border-red-300 focus:border-red-400'
                      : 'border-slate-200 focus:border-teal-500'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowCode((v) => !v)}
                  aria-label={showCode ? 'Masquer' : 'Afficher'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:text-slate-700"
                >
                  {showCode ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-2.5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600"
                  >
                    <AlertCircle size={14} />
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              type="submit"
              disabled={loading || !code}
              whileHover={{ scale: loading ? 1 : 1.015 }}
              whileTap={{ scale: loading ? 1 : 0.985 }}
              className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-teal-600 to-teal-500 px-6 py-4 text-sm font-black tracking-wide text-white shadow-lg shadow-teal-500/30 transition disabled:opacity-50"
            >
              {/* shimmer */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              {loading ? (
                <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              ) : (
                <>
                  Accéder à la présentation
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </>
              )}
            </motion.button>
          </motion.form>

          {/* Footer info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-5 text-[11px] text-slate-400"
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
