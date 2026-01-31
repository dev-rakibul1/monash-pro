'use client'

import { useLanguage } from '@/context/LanguageContext'
import { DownOutlined, GlobalOutlined } from '@ant-design/icons'
import { Dropdown, MenuProps, Space } from 'antd'
import React from 'react'

// Icons/Flags could be images or emojis. Emojis for simplicity/performance.
const languages = [
  { key: 'English', label: 'English', icon: '🇺🇸' },
  { key: 'Bangla', label: 'Bangla', icon: '🇧🇩' },
  { key: 'Spanish', label: 'Spanish', icon: '🇪🇸' },
  { key: 'French', label: 'French', icon: '🇫🇷' },
  { key: 'Chinese', label: 'Chinese', icon: '🇨🇳' },
]

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage()

  const items: MenuProps['items'] = languages.map((lang) => {
    const isActive = language === lang.key
    return {
      key: lang.key,
      label: (
        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
            <Space>
                <span style={{ fontSize: '1.2em' }}>{lang.icon}</span>
                <span style={{ fontWeight: isActive ? 'bold' : 'normal', color: isActive ? '#10b981' : 'inherit' }}>
                    {lang.label}
                </span>
            </Space>
            {isActive && <span style={{ color: '#10b981' }}>✔</span>}
        </Space>
      ),
      onClick: () => setLanguage(lang.key as any),
      style: isActive ? { backgroundColor: '#ecfdf5' } : undefined
    }
  })

  const currentLang = languages.find((l) => l.key === language) || languages[0]

  return (
    <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
      <Space
        style={{
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: '4px',
            transition: 'all 0.3s',
        }}
        className="hover:bg-gray-100"
      >
        <GlobalOutlined style={{ fontSize: '18px', color: '#10b981' }} />
        <span className="hidden md:inline font-medium text-gray-700">
          {currentLang.label}
        </span>
        <DownOutlined style={{ fontSize: '10px', color: '#6b7280' }} />
      </Space>
    </Dropdown>
  )
}

export default LanguageSwitcher
