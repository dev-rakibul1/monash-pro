// lib/NotificationContext.tsx
'use client'

import { notification } from 'antd'
import { createContext, ReactNode, useContext } from 'react'

type NotificationType = 'success' | 'info' | 'warning' | 'error'

// Define the configuration interface for notifications
interface NotificationConfig {
  type: NotificationType
  title: string
  message?: string // Optional message (description in Ant Design terms)
  placement?:
    | 'top'
    | 'topLeft'
    | 'topRight'
    | 'bottom'
    | 'bottomLeft'
    | 'bottomRight'
  duration?: number // Optional duration in seconds
}

interface NotificationContextType {
  openNotification: (config: NotificationConfig) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
)

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [api, contextHolder] = notification.useNotification()

  const openNotification = ({
    type,
    title,
    message,
    placement,
    duration,
  }: NotificationConfig) => {
    api[type]({
      message: title, // Maps to Ant Design's 'message'
      description: message, // Maps to Ant Design's 'description'
      placement, // Optional placement
      duration, // Optional duration
    })
  }

  return (
    <NotificationContext.Provider value={{ openNotification }}>
      {contextHolder}
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error(
      'useNotification must be used within a NotificationProvider'
    )
  }
  return context
}
