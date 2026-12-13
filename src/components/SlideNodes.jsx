import { motion } from 'framer-motion'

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
