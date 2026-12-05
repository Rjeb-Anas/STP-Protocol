
import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronUp,
  ChevronDown,
  Minimize,
  Presentation,
  Menu,
} from 'lucide-react'

import PresentationStart from './components/PresentationStart'

// Import des 22 diapositives
import Introduction from './slides/Introduction'
import Context from './slides/Context'
import Objectives from './slides/Objectives'
import Problem from './slides/Problem'
import VLAN from './slides/VLAN'
import VLANExample from './slides/VLANExample'
import Trunk from './slides/Trunk'
import Layer2Loops from './slides/Layer2Loops'
import STPExplanation from './slides/STPExplanation'
import BPDU from './slides/BPDU'
import RootBridge from './slides/RootBridge'
import PortRoles from './slides/PortRoles'
import PortStates from './slides/PortStates'
import STPCost from './slides/STPCost'
import Topology from './slides/Topology'
import VLANConfiguration from './slides/VLANConfiguration'
import STPConfiguration from './slides/STPConfiguration'
import SimulationSansSTP from './slides/SimulationSansSTP'
import SimulationAvecSTP from './slides/SimulationAvecSTP'
import LinkFailure from './slides/LinkFailure'
import Analysis from './slides/Analysis'
import Conclusion from './slides/Conclusion'
import PacketTracerDemo from './slides/PacketTracerDemo'

// Liste des diapositives avec leur titre affiché dans le footer
const slides = [
  { component: Introduction,       title: 'Introduction' },
  { component: Context,            title: 'Contexte & Enjeux' },
  { component: Objectives,         title: 'Objectifs' },
  { component: Problem,            title: 'Problématique & Plan' },
  { component: VLAN,               title: 'Les VLAN' },
  { component: VLANExample,        title: 'Exemple VLAN' },
  { component: Trunk,              title: 'Lien Trunk 802.1Q' },
  { component: Layer2Loops,        title: 'Boucles Niveau 2' },
  { component: STPExplanation,     title: 'STP — Principe' },
  { component: BPDU,               title: 'Trames BPDU' },
  { component: RootBridge,         title: 'Root Bridge' },
  { component: PortRoles,          title: 'Rôles des ports' },
  { component: PortStates,         title: 'États des ports' },
  { component: STPCost,            title: 'Coût de chemin' },
  { component: Topology,           title: 'Topologie réseau' },
  { component: VLANConfiguration,  title: 'Config. VLAN' },
  { component: STPConfiguration,   title: 'Config. STP' },
  { component: SimulationSansSTP,  title: 'Simulation — Sans STP' },
  { component: SimulationAvecSTP,  title: 'Simulation — Avec STP' },
  { component: LinkFailure,        title: 'Simulation — Panne' },
  { component: Analysis,           title: 'Analyse comparative' },
  { component: Conclusion,         title: 'Conclusion' },
  { component: PacketTracerDemo,   title: 'Simulation Packet Tracer' },
]

// Indices des diapositives qui possèdent leurs propres étapes
const simulationSlides = [17, 18, 19]

export default function App() {
  const [started, setStarted] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuIndex, setMenuIndex] = useState(0)
  const menuItemRefs = useRef([])

  const totalSlides = slides.length
  const { component: CurrentSlide, title: currentTitle } = slides[currentSlide]

  // Diapositive suivante
  const nextSlide = useCallback(() => {
    setCurrentSlide((current) =>
      Math.min(current + 1, totalSlides - 1)
    )
  }, [totalSlides])

  // Diapositive précédente
  const previousSlide = useCallback(() => {
    setCurrentSlide((current) =>
      Math.max(current - 1, 0)
    )
  }, [])

  // Démarrer la présentation (plein écran si supporté)
  const startPresentation = async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen()
      }
    } catch {
      // Sur mobile / certains navigateurs, le plein écran peut être bloqué :
      // on démarre la présentation normalement sans bloquer l'utilisateur.
    }
    setCurrentSlide(0)
    setStarted(true)
  }

  // Quitter la présentation
  const exitPresentation = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
    }

    setStarted(false)
    setCurrentSlide(0)
  }

  // Détecter l'état du plein écran
  useEffect(() => {
    const handleFullscreenChange = () => {
      const fullscreen = Boolean(document.fullscreenElement)

      setIsFullscreen(fullscreen)

      if (!fullscreen && started) {
        setStarted(false)
        setCurrentSlide(0)
      }
    }

    document.addEventListener(
      'fullscreenchange',
      handleFullscreenChange
    )

    return () => {
      document.removeEventListener(
        'fullscreenchange',
        handleFullscreenChange
      )
    }
  }, [started])

  // Navigation clavier pour les diapositives normales + touches B et : pour le menu
  useEffect(() => {
    if (!started) return

    const handleKeyDown = (event) => {
      const tag = event.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (event.key === 'b' || event.key === 'B' || event.key === ':') {
        event.preventDefault()
        event.stopPropagation()
        if (menuOpen) {
          setCurrentSlide(menuIndex)
          setMenuOpen(false)
        } else {
          setMenuIndex(currentSlide)
          setMenuOpen(true)
        }
        return
      }

      if (menuOpen) {
        event.stopPropagation()
        if (event.key === 'Escape') {
          event.preventDefault()
          setMenuOpen(false)
        } else if (
          event.key === 'ArrowDown' ||
          event.key === 'ArrowRight' ||
          event.key === 'PageDown'
        ) {
          event.preventDefault()
          setMenuIndex((prev) => (prev + 1) % totalSlides)
        } else if (
          event.key === 'ArrowUp' ||
          event.key === 'ArrowLeft' ||
          event.key === 'PageUp'
        ) {
          event.preventDefault()
          setMenuIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
        } else if (event.key === 'Enter') {
          event.preventDefault()
          setCurrentSlide(menuIndex)
          setMenuOpen(false)
        }
        return
      }

      // Les simulations gèrent elles-mêmes les flèches et PageUp/PageDown
      if (simulationSlides.includes(currentSlide)) return

      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowRight' ||
        event.key === 'PageDown'
      ) {
        event.preventDefault()
        nextSlide()
      }

      if (
        event.key === 'ArrowUp' ||
        event.key === 'ArrowLeft' ||
        event.key === 'PageUp'
      ) {
        event.preventDefault()
        previousSlide()
      }
    }

    window.addEventListener('keydown', handleKeyDown, true)

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [started, currentSlide, menuOpen, menuIndex, totalSlides, nextSlide, previousSlide])

  // Faire défiler l'élément sélectionné dans le menu
  useEffect(() => {
    if (!menuOpen) return
    const el = menuItemRefs.current[menuIndex]
    if (el) {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [menuOpen, menuIndex])

  // Écran de démarrage
  if (!started) {
    return (
      <PresentationStart onStart={startPresentation} />
    )
  }

  return (
    <main className="fixed inset-0 flex h-dvh w-screen flex-col overflow-hidden bg-slate-100">

      {/* Barre supérieure */}
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-3 text-slate-800 sm:px-5 md:px-8">

        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
            <Presentation size={16} />
          </div>

          <span className="truncate text-xs font-bold tracking-wide text-slate-900 sm:text-sm">
            VLAN & PROTOCOLE STP
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="hidden text-xs font-medium text-slate-500 sm:inline">
            FST Fès · 2026–2027
          </span>

          <button
            onClick={() =>
              setMenuOpen((prev) => {
                if (!prev) setMenuIndex(currentSlide)
                return !prev
              })
            }
            title="Ouvrir le menu des diapositives (touche B ou :)"
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <Menu size={15} />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
              B / :
            </kbd>
          </button>

          <button
            onClick={exitPresentation}
            title="Quitter la présentation"
            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <Minimize size={16} />
          </button>
        </div>
      </header>

      {/* Zone des diapositives */}
      <section className="relative min-h-0 flex-1 overflow-hidden bg-slate-100 p-2 sm:p-3 md:p-5">

        {/* Menu rapide des diapositives (touche B) */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30, mass: 0.75 }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[82vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-2xl backdrop-blur-md"
              >
                <div className="grid max-h-[74vh] grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3 md:grid-cols-4">
                  {slides.map((slide, index) => {
                    const isActive = index === currentSlide
                    const isFocused = index === menuIndex
                    return (
                      <motion.button
                        key={slide.title}
                        ref={(el) => {
                          menuItemRefs.current[index] = el
                        }}
                        type="button"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.18,
                          delay: 0.02 + index * 0.01,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        onMouseEnter={() => setMenuIndex(index)}
                        onClick={() => {
                          setCurrentSlide(index)
                          setMenuOpen(false)
                        }}
                        className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                          isFocused
                            ? 'border-teal-600 bg-teal-600 text-white shadow-sm'
                            : isActive
                            ? 'border-teal-300 bg-teal-50/80 text-teal-900'
                            : 'border-slate-200/80 bg-slate-50/70 text-slate-700 hover:border-teal-300 hover:bg-white'
                        }`}
                      >
                        <span
                          className={`flex h-6 min-w-6 shrink-0 items-center justify-center rounded-lg px-1 text-[11px] font-extrabold tabular-nums ${
                            isFocused
                              ? 'bg-white/20 text-white'
                              : isActive
                              ? 'bg-teal-600 text-white'
                              : 'border border-slate-200 bg-white text-slate-600'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate text-xs font-semibold">
                          {slide.title}
                        </span>
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="mx-auto h-full w-full max-w-7xl overflow-y-auto overflow-x-hidden"
          >
    {simulationSlides.includes(currentSlide) ? (
              <CurrentSlide
                onComplete={nextSlide}
                onPreviousSlide={previousSlide}
              />
            ) : (
              <CurrentSlide />
            )}
          </motion.div>
        </AnimatePresence>

      </section>

      {/* Barre inférieure */}
      <footer className="flex h-13 shrink-0 items-center justify-between border-t border-slate-200 bg-white px-3 text-slate-800 sm:px-5 md:px-8">

        {/* Progression */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold tabular-nums text-slate-600">
            {String(currentSlide + 1).padStart(2, '0')}
            {' / '}
            {String(totalSlides).padStart(2, '0')}
          </span>

          {/* Barre de progression cliquable */}
          <div
            className="relative h-1.5 w-24 cursor-pointer overflow-hidden rounded-full bg-slate-200 md:w-44"
            title="Cliquez pour naviguer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const ratio = (e.clientX - rect.left) / rect.width
              const targetSlide = Math.round(ratio * (totalSlides - 1))
              setCurrentSlide(Math.max(0, Math.min(totalSlides - 1, targetSlide)))
            }}
          >
            <motion.div
              className="h-full rounded-full bg-teal-600"
              animate={{
                width: `${((currentSlide + 1) / totalSlides) * 100}%`,
              }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Titre de la diapo courante */}
          <span className="hidden text-[11px] font-semibold text-slate-500 md:inline truncate max-w-[180px]">
            {currentTitle}
          </span>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-2">

          <button
            onClick={previousSlide}
            disabled={currentSlide === 0}
            title="Diapositive précédente"
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronUp size={18} />
          </button>

          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            title="Diapositive suivante"
            className="rounded-lg bg-teal-600 p-2 text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronDown size={18} />
          </button>

        </div>
      </footer>
    </main>
  )
}
