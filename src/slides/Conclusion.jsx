import { motion } from 'framer-motion'
import { MessageSquare } from 'lucide-react'

const keyPoints = [
  {
    num: '01',
    title: 'Segmentation VLAN (802.1Q)',
    detail: 'Isolation des domaines de broadcast et transport multi-VLAN sur liens Trunk.',
  },
  {
    num: '02',
    title: 'Prévention des boucles (802.1D)',
    detail: 'Élection du Root Bridge via BPDU et blocage logique des liens redondants.',
  },
  {
    num: '03',
    title: 'Résilience & évolution',
    detail: 'Reprise automatique en cas de panne et convergence rapide avec RSTP (802.1w).',
  },
]

const team = [
  'Rjeb Anass',
  'Kazzaz Youssef',
  'Ibourk Meryem',
  'Ismaili Alaoui Wijdane',
]

export default function Conclusion() {
  return (
    <section className="relative flex min-h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50/90 via-white to-teal-50/55 p-6 text-slate-800 shadow-sm sm:p-10 lg:h-full lg:p-12">
      {/* Fond très clair : motif à points discret + halos doux */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 0.8px, transparent 0.8px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-teal-100/45 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-sky-100/45 blur-3xl" />

      {/* En-tête sobre */}
      <header className="relative z-10 flex shrink-0 items-center justify-between border-b border-slate-200/70 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-6 rounded-full bg-teal-600" />
          <span className="text-[14px] font-bold uppercase tracking-[0.2em] text-slate-500">
            Conclusion
          </span>
        </div>
        <span className="text-xs font-semibold tabular-nums text-slate-400">
          23 / 23
        </span>
      </header>

      {/* Corps principal épuré */}
      <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-10 py-8 lg:grid-cols-[1.4fr_0.9fr] lg:gap-14">
        {/* Colonne gauche : Message & synthèse */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[14px] font-bold uppercase tracking-[0.22em] text-teal-700">
            Synthèse &amp; Clôture
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[47px] lg:leading-[1.12]">
            Merci pour votre attention
          </h1>

          <div className="mt-4 h-0.5 w-14 rounded-full bg-teal-600" />

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[18px]">
            L’association des VLAN et du protocole Spanning Tree garantit une architecture
            commutée segmentée, exempte de boucles et disponible en continu.
          </p>

          {/* 3 points essentiels sur filets fins */}
          <ul className="mt-7 divide-y divide-slate-100 border-y border-slate-100">
            {keyPoints.map((item) => (
              <li key={item.num} className="flex items-start gap-4 py-3.5">
                <span className="mt-0.5 font-mono text-xs font-bold tabular-nums text-teal-600">
                  {item.num}
                </span>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500 sm:text-[16px]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700">
            <MessageSquare size={14} className="text-teal-600" />
            <span>Place aux questions</span>
          </div>
        </motion.div>

        {/* Colonne droite : Fiche institutionnelle sobre */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-2xs backdrop-blur-sm sm:p-7"
        >
          {/* Institution */}
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5">
              <img
                src={`${import.meta.env.BASE_URL}fst-fes-logo.png`}
                alt="Logo USMBA FST Fès"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold tracking-[0.16em] text-slate-900">
                FST FÈS · USMBA
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Département Informatique
              </p>
              <p className="text-[14px] font-medium text-slate-400">
                Année universitaire 2026–2027
              </p>
            </div>
          </div>

          {/* Présenté par */}
          <div className="border-t border-slate-200/80 pt-5">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Présenté par
            </p>
            <ul className="mt-2.5 space-y-1.5 text-sm font-semibold text-slate-800">
              {team.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>

          {/* Encadré par */}
          <div className="border-t border-slate-200/80 pt-5">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Encadré par
            </p>
            <p className="mt-1.5 text-sm font-bold text-slate-900">
              Pr. Mrabti Fatiha
            </p>
          </div>
        </motion.aside>
      </div>

      {/* Pied de page sobre */}
      <footer className="relative z-10 flex shrink-0 items-center justify-between border-t border-slate-200/70 pt-3.5 text-[14px] text-slate-400">
        <span className="font-medium tracking-wider">VLAN &amp; PROTOCOLE STP</span>
        <span>Faculté des Sciences et Techniques · Fès</span>
      </footer>
    </section>
  )
}
