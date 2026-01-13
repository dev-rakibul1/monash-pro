'use client'

import { CartSyncComponent } from '@/hooks/useCartSync'
import { UserSyncComponent } from '@/hooks/useUserSync'
import { store } from '@/redux/store'
import { NotificationProvider } from '@/utils/Notify'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import React from 'react'
import { Provider } from 'react-redux'
import { AntDesignThemeProvider } from './ConfigProvider'

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <AntDesignThemeProvider>
        <AntdRegistry>
          <NotificationProvider>
            <UserSyncComponent />
            <CartSyncComponent />
            {children}
          </NotificationProvider>
        </AntdRegistry>
      </AntDesignThemeProvider>
    </Provider>
  )
}

export default Providers
