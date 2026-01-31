'use client'

import { useLanguage } from '@/context/LanguageContext'
import { useEffect } from 'react'

interface FontManagerProps {
  englishFont: string
  banglaFont: string
}

const FontManager = ({ englishFont, banglaFont }: FontManagerProps) => {
  const { language } = useLanguage()

  useEffect(() => {
    if (language === 'Bangla') {
      document.body.classList.add(banglaFont)
      document.body.classList.remove(englishFont)
    } else {
      document.body.classList.add(englishFont)
      document.body.classList.remove(banglaFont)
    }
  }, [language, englishFont, banglaFont])

  return null
}

export default FontManager
