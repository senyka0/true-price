'use client'

import { useLanguage } from '@/hooks/use-language'
import type { Language } from '@/lib/translations'
import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Globe } from 'lucide-react'

const languages: { code: Language; label: string; short: string }[] = [
  { code: 'uk', label: 'Українська', short: 'UA' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'pl', label: 'Polski', short: 'PL' },
]

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('pointerdown', handleClickOutside)
    return () => document.removeEventListener('pointerdown', handleClickOutside)
  }, [isOpen])

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') setIsOpen(false)
  }

  const current = languages.find(l => l.code === language) ?? languages[0]

  return (
    <div ref={ref} className="relative" onKeyDown={handleKeyDown}>
      <button
        onClick={() => setIsOpen(o => !o)}
        className="flex items-center gap-1 px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-xs sm:text-sm font-medium text-foreground"
        aria-label={`Select language. Current: ${current.label}`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" aria-hidden="true" />
        <span>{current.short}</span>
        <ChevronDown className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-36 sm:w-40 bg-card border border-border rounded-xl shadow-xl overflow-hidden z-50"
          role="listbox"
          aria-label="Available languages"
        >
          {languages.map(lang => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code)
                setIsOpen(false)
              }}
              className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-left transition-colors flex items-center gap-2 sm:gap-3 ${
                language === lang.code
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-secondary'
              }`}
              aria-selected={language === lang.code}
              role="option"
            >
              <span className="w-5 sm:w-6 text-center font-semibold text-xs opacity-70">{lang.short}</span>
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
