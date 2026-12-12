import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Play,
  Pause,
  FileText,
} from 'lucide-react'

/**
 * Shared Switch SVG node for network topology simulations.
 */
export function SwitchNode({
  x,
  y,
  name,
  mac,
  priority,
  isRoot = false,
  cpu = 12,
  status = 'normal', // 'normal' | 'root' | 'warning' | 'danger'
}) {
  const styles = {
    root: {
      fill: '#0F766E',
      stroke: '#0D9488',
      text: '#FFFFFF',
      subText: '#CCFBF1',
      iconBg: '#115E59',
      badgeBg: '#CCFBF1',
      badgeText: '#0F766E',
    },
    normal: {
      fill: '#FFFFFF',
      stroke: '#CBD5E1',
      text: '#0F172A',
      subText: '#64748B',
      iconBg: '#EFF6FF',
      badgeBg: '#F1F5F9',
      badgeText: '#334155',
    },
    warning: {
      fill: '#FFFBEB',
      stroke: '#F59E0B',
      text: '#78350F',
      subText: '#B45309',
      iconBg: '#FEF3C7',
      badgeBg: '#FDE68A',
      badgeText: '#92400E',
    },
    danger: {
      fill: '#FEF2F2',
      stroke: '#EF4444',
      text: '#7F1D1D',
      subText: '#DC2626',
      iconBg: '#FEE2E2',
      badgeBg: '#FECACA',
      badgeText: '#991B1B',
    },
  }

  const s = styles[status] || styles.normal
  const isDark = status === 'root'

  return (
    <g transform={`translate(${x - 68}, ${y - 31})`}>
      {/* Halo pour Root Bridge */}
      {isRoot && (
        <motion.rect
          x="-5"
          y="-5"
          width="146"
          height="72"
          rx="14"
          fill="none"
          stroke="#14B8A6"
          strokeWidth="2"
          strokeDasharray="6 4"
          animate={{ opacity: [0.35, 0.9, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />
      )}

      {/* Carte simple et claire (comme PC-1 / PC-2) */}
      <rect
        x="0"
        y="0"
        width="136"
        height="62"
        rx="10"
        fill={s.fill}
        stroke={s.stroke}
        strokeWidth="1.8"
        filter="drop-shadow(0 3px 6px rgba(15, 23, 42, 0.07))"
      />

      {/* Icône simple de Switch (flèches ↔) */}
      <g transform="translate(10, 10)">
        <rect x="0" y="0" width="26" height="20" rx="5" fill={s.iconBg} stroke={s.stroke} strokeWidth="1" />
        <path
          d="M5 7 H19 M16 4.5 L19.5 7 L16 9.5"
          fill="none"
          stroke={isDark ? '#5EEAD4' : '#0D9488'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 13 H7 M10 10.5 L6.5 13 L10 15.5"
          fill="none"
          stroke={isDark ? '#99F6E4' : '#2563EB'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Nom du switch */}
      <text
        x="43"
        y="24"
        fontSize="13.5"
        fontWeight="900"
        fill={s.text}
      >
        {name}
      </text>

      {/* Badge ROOT ou Priorité */}
      <rect
        x="82"
        y="11"
        width="45"
        height="16"
        rx="5"
        fill={s.badgeBg}
      />
      <text
        x="104.5"
        y="22"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="800"
        fill={s.badgeText}
      >
        {isRoot ? 'ROOT' : `P:${priority}`}
      </text>

      {/* MAC & CPU en bas */}
      <text
        x="10"
        y="46"
        fontSize="8.5"
        fontWeight="600"
        fontFamily="monospace"
        fill={s.subText}
      >
        {mac}
      </text>
      <text
        x="126"
        y="46"
        textAnchor="end"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="monospace"
        fill={cpu > 80 ? '#DC2626' : s.subText}
      >
        CPU {cpu}%
      </text>

      {/* Barre CPU fine */}
      <rect
        x="10"
        y="52"
        width="116"
        height="4"
        rx="2"
        fill={isDark ? 'rgba(255,255,255,0.22)' : '#E2E8F0'}
      />
      <motion.rect
        x="10"
        y="52"
        height="4"
        rx="2"
        fill={cpu > 80 ? '#EF4444' : cpu > 45 ? '#F59E0B' : isDark ? '#5EEAD4' : '#0D9488'}
        animate={{ width: Math.max(8, (116 * Math.min(cpu, 100)) / 100) }}
        transition={{ duration: 0.45 }}
      />
    </g>
  )
}

/**
 * Port role/state pill rendered on SVG topology links.
 */
export function PortBadge({ x, y, port, role, state = 'fwd' }) {
  const palette = {
    fwd: {
      border: '#A7F3D0',
      dot: '#10B981',
      roleBg: '#ECFDF5',
      roleBorder: '#6EE7B7',
      roleText: '#047857',
    },
    blk: {
      border: '#FCD34D',
      dot: '#F59E0B',
      roleBg: '#FFFBEB',
      roleBorder: '#FBBF24',
      roleText: '#B45309',
    },
    down: {
      border: '#FCA5A5',
      dot: '#EF4444',
      roleBg: '#FEF2F2',
      roleBorder: '#F87171',
      roleText: '#B91C1C',
    },
    neutral: {
      border: '#CBD5E1',
      dot: '#64748B',
      roleBg: '#F1F5F9',
      roleBorder: '#CBD5E1',
      roleText: '#334155',
    },
  }
  const c = palette[state] || palette.neutral

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Capsule blanche épurée */}
      <rect
        x="-41"
        y="-10.5"
        width="82"
        height="21"
        rx="10.5"
        fill="#FFFFFF"
        stroke={c.border}
        strokeWidth="1.2"
        filter="drop-shadow(0 2px 5px rgba(15, 23, 42, 0.08))"
      />

      {/* Indicateur LED + halo */}
      <circle cx={role ? -31 : -20} cy="0" r="4.2" fill={c.dot} fillOpacity="0.2" />
      <circle cx={role ? -31 : -20} cy="0" r="2.2" fill={c.dot} />

      {/* Nom d'interface (Gi0/1, Gi0/2...) */}
      <text
        x={role ? -24 : 5}
        y="3"
        textAnchor={role ? 'start' : 'middle'}
        fontSize="8.5"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fill="#334155"
      >
        {port}
      </text>

      {/* Pastille rôle / état STP */}
      {role && (
        <>
          <rect
            x="4"
            y="-7.5"
            width="34"
            height="15"
            rx="7.5"
            fill={c.roleBg}
            stroke={c.roleBorder}
            strokeWidth="0.8"
          />
          <text
            x="21"
            y="2.7"
            textAnchor="middle"
            fontSize="7.4"
            fontWeight="800"
            letterSpacing="0.03em"
            fill={c.roleText}
          >
            {role}
          </text>
        </>
      )}
    </g>
  )
}

/**
 * Desktop / Server endpoint SVG node for topology simulations.
 */
export function DesktopNode({ x, y, name, sub, variant = 'pc', active = false }) {
  const isServer = variant === 'server'
  const strokeColor = active ? '#0D9488' : '#64748B'

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Carte légère autour du poste */}
      <rect
        x="-34"
        y="-24"
        width="68"
        height="52"
        rx="9"
        fill="#FFFFFF"
        stroke={active ? '#0D9488' : '#CBD5E1'}
        strokeWidth="1.5"
        filter="drop-shadow(0 2px 4px rgba(15, 23, 42, 0.05))"
      />

      {isServer ? (
        <g transform="translate(-11, -18)">
          <rect x="0" y="0" width="22" height="10" rx="2" fill="#EFF6FF" stroke={strokeColor} strokeWidth="1.5" />
          <rect x="0" y="12" width="22" height="10" rx="2" fill="#EFF6FF" stroke={strokeColor} strokeWidth="1.5" />
          <circle cx="5" cy="5" r="1.3" fill="#22C55E" />
          <circle cx="5" cy="17" r="1.3" fill="#22C55E" />
        </g>
      ) : (
        <g transform="translate(-14, -18)">
          {/* Écran Desktop */}
          <rect x="0" y="0" width="28" height="18" rx="3" fill="#F8FAFC" stroke={strokeColor} strokeWidth="1.7" />
          <rect x="3" y="3" width="22" height="11" rx="1.5" fill={active ? '#CCFBF1' : '#E2E8F0'} />
          {/* Pied */}
          <line x1="14" y1="18" x2="14" y2="22" stroke={strokeColor} strokeWidth="1.8" />
          <line x1="8" y1="22" x2="20" y2="22" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      <text x="0" y="15" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">
        {name}
      </text>
      {sub && (
        <text x="0" y="24" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#64748B">
          {sub}
        </text>
      )}
    </g>
  )
}

/**
 * Animated message / packet icon (envelope + protocol label) moving along a path.
 */
export function AnimatedPacket({
  xKeys,
  yKeys,
  label = 'MSG',
  color = '#0D9488',
  duration = 2.2,
  delay = 0,
}) {
  return (
    <motion.g
      animate={{ x: xKeys, y: yKeys }}
      transition={{ duration, repeat: Infinity, ease: 'linear', delay }}
    >
      <rect
        x="-18"
        y="-12"
        width="36"
        height="24"
        rx="6"
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="1.8"
        filter="drop-shadow(0 2px 4px rgba(15, 23, 42, 0.12))"
      />
      {/* Icône enveloppe */}
      <rect x="-13" y="-6" width="12" height="9" rx="1.5" fill="none" stroke={color} strokeWidth="1.3" />
      <path d="M-13 -6 L-7 -1 L-1 -6" fill="none" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
      {/* Libellé message */}
      <text
        x="8"
        y="2.5"
        textAnchor="middle"
        fontSize="6.5"
        fontWeight="800"
        fontFamily="monospace"
        fill={color}
      >
        {label}
      </text>
    </motion.g>
  )
}

/**
 * Unified, responsive layout for interactive network simulation slides.
 */
export default function SimulationLayout({
  section,
  title,
  subtitle,
  badge,
  accent = 'teal', // 'teal' | 'red' | 'blue'
  slideNumber,
  totalSlides = 23,
  steps,
  step,
  onStepSelect,
  onNext,
  onPrev,
  onReset,
  isPlaying,
  onTogglePlay,
  icon: HeaderIcon,
  diagram,
  legend,
  metrics = [],
  logs = [],
}) {
  const themes = {
    teal: {
      bar: 'bg-teal-600',
      text: 'text-teal-700',
      iconBox: 'border-teal-200 bg-teal-50 text-teal-700',
      pill: 'bg-teal-100 text-teal-700',
      progress: 'bg-teal-600',
      activeCard: 'border-teal-300 bg-teal-50/70',
      activeBtn: 'bg-teal-600 hover:bg-teal-700',
    },
    red: {
      bar: 'bg-red-600',
      text: 'text-red-600',
      iconBox: 'border-red-200 bg-red-50 text-red-600',
      pill: 'bg-red-100 text-red-700',
      progress: 'bg-red-600',
      activeCard: 'border-red-300 bg-red-50/70',
      activeBtn: 'bg-red-600 hover:bg-red-700',
    },
    blue: {
      bar: 'bg-blue-600',
      text: 'text-blue-700',
      iconBox: 'border-blue-200 bg-blue-50 text-blue-700',
      pill: 'bg-blue-100 text-blue-700',
      progress: 'bg-blue-600',
      activeCard: 'border-blue-300 bg-blue-50/70',
      activeBtn: 'bg-blue-600 hover:bg-blue-700',
    },
  }

  const t = themes[accent] || themes.teal
  const currentStep = steps[step]

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        e.stopPropagation()
        onNext()
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        e.stopPropagation()
        onPrev()
      }
    }
    window.addEventListener('keydown', handleKeyDown, true)
    return () => window.removeEventListener('keydown', handleKeyDown, true)
  }, [onNext, onPrev])

  return (
    <section className="flex min-h-full w-full flex-col rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-sm sm:p-5">
      {/* En-tête */}
      <header className="mb-3 shrink-0 border-b border-slate-100 pb-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className={`h-1.5 w-6 rounded-full ${t.bar}`} />
              <span className={`text-[11px] font-bold uppercase tracking-[0.18em] ${t.text}`}>
                {section}
              </span>
            </div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl md:text-2xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
            )}
          </div>
          {HeaderIcon && (
            <div className={`hidden rounded-xl border p-2.5 sm:block ${t.iconBox}`}>
              <HeaderIcon size={20} />
            </div>
          )}
        </div>
      </header>

      {/* Barre de progression interactive */}
      <div className="mb-3 flex shrink-0 gap-1.5">
        {steps.map((s, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onStepSelect(index)}
            title={s.title}
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              index <= step ? t.progress : 'bg-slate-200 hover:bg-slate-300'
            }`}
          />
        ))}
      </div>

      {/* Contenu principal */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3.5 lg:grid-cols-[1fr_1.55fr]">
        {/* Colonne gauche : Étape + Points clés + Timeline */}
        <div className="flex min-h-0 flex-col gap-2.5">
          {/* Explication de l'étape */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className={`shrink-0 rounded-xl border p-3.5 ${t.activeCard}`}
            >
              <div className="mb-1 flex items-center justify-between">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${t.text}`}>
                  Étape {step + 1} / {steps.length}
                </span>
                {currentStep.statusBadge}
              </div>
              <h2 className="text-sm font-bold text-slate-900">
                {currentStep.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {currentStep.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Paragraphes détaillés à lire */}
          <div className="flex min-h-[120px] flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-slate-50/70 px-3.5 py-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                <FileText size={14} className={t.text} />
                <span>Explication à lire</span>
              </div>
              <span className={`h-2 w-2 rounded-full ${t.bar}`} />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="flex-1 space-y-2.5 overflow-y-auto p-3.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]"
              >
                {logs.map((log, i) => {
                  const borderAccent =
                    log.level === 'error'
                      ? 'border-l-red-500 bg-red-50/40 text-red-950'
                      : log.level === 'warn'
                      ? 'border-l-amber-500 bg-amber-50/40 text-amber-950'
                      : log.level === 'success'
                      ? 'border-l-emerald-500 bg-emerald-50/40 text-emerald-950'
                      : 'border-l-slate-300 bg-slate-50/50 text-slate-700'
                  return (
                    <p
                      key={i}
                      className={`rounded-r-lg border-l-2 px-3 py-2 text-justify ${borderAccent}`}
                    >
                      {log.text}
                    </p>
                  )
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Liste cliquable des étapes */}
          <div className="shrink-0 space-y-1">
            {steps.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => onStepSelect(index)}
                className={`flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-1.5 text-left text-xs transition ${
                  index === step
                    ? `${t.activeCard} font-bold text-slate-900`
                    : index < step
                    ? 'border-slate-200 bg-slate-50 text-slate-700'
                    : 'border-slate-200/70 bg-white text-slate-400 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                    index < step
                      ? 'bg-teal-600 text-white'
                      : index === step
                      ? `${t.progress} text-white`
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {index < step ? '✓' : index + 1}
                </span>
                <span className="truncate">{item.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Colonne droite : Topologie + Télémétrie */}
        <div className="flex min-h-[290px] flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
          <div className="flex shrink-0 items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              Topologie interactive
            </span>
            <div className="flex items-center gap-2">
              {badge}
            </div>
          </div>

          {/* Canvas SVG */}
          <div className="relative flex aspect-[16/10] min-h-[200px] w-full flex-1 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-white sm:aspect-auto sm:min-h-[250px]">
            {diagram}
          </div>

          {/* Légende */}
          {legend && (
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-3 text-[11px] text-slate-500">
              {legend}
            </div>
          )}

          {/* Télémétrie en direct */}
          {metrics.length > 0 && (
            <div className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4">
              {metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {m.label}
                  </p>
                  <p className={`mt-0.5 text-xs font-extrabold tabular-nums ${m.color || 'text-slate-900'}`}>
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Barre de contrôles */}
      <footer className="mt-3 flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onPrev}
            className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
          >
            <ArrowUp size={14} />
            <span className="hidden sm:inline">Précédent</span>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            <span>{isPlaying ? 'Pause' : 'Lecture'}</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold text-white transition ${t.activeBtn}`}
          >
            <span className="hidden sm:inline">Suivant</span>
            <ArrowDown size={14} />
          </button>

          <button
            type="button"
            onClick={onReset}
            title="Réinitialiser la simulation"
            className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-600 transition hover:bg-slate-100"
          >
            <RotateCcw size={14} />
          </button>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-slate-500">
          <span className="font-bold tabular-nums text-slate-700">
            Étape {step + 1} / {steps.length}
          </span>
          <span className="hidden font-semibold tracking-widest text-slate-400 sm:inline">
            SIMULATION · {String(slideNumber).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </div>
      </footer>
    </section>
  )
}
