import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
  }, [pathname])

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 360)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  if (!visible) return null

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Til toppen"
      title="Til toppen"
      className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-white/20 bg-[#173a2d] text-white shadow-[0_12px_32px_-12px_rgba(0,0,0,.5)] transition duration-200 hover:-translate-y-1 hover:bg-[#138347] focus:outline-none focus:ring-4 focus:ring-[#168348]/30 sm:bottom-7 sm:right-7"
    >
      <ArrowUp size={20} />
    </button>
  )
}
