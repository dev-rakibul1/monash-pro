'use client'

import { useLanguage } from '@/context/LanguageContext'
import { TranslationKey, translations } from '@/utils/translations'

export const useTranslation = () => {
    const { language } = useLanguage()

    // Map the context language string to the dictionary keys
    // Our context uses "English", "Bangla" etc. Our dictionary might use "en", "bn" or "English", "Bangla"
    // Let's stick to the full names as keys for simplicity if that's what Context uses.

    const t = (key: TranslationKey): string => {
        const langData = translations[language] || translations['English']
        return langData[key] || key
    }

    return { t }
}
