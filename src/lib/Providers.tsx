'use client'

import { CartSyncComponent } from '@/hooks/useCartSync'
import { UserSyncComponent } from '@/hooks/useUserSync'
import { store } from '@/redux/store'
import { ThemeColors } from '@/theme/color'
import { NotificationProvider } from '@/utils/Notify'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { ConfigProvider } from 'antd'
import React from 'react'
import { Provider } from 'react-redux'

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <ConfigProvider theme={{ token: ThemeColors }}>
        <AntdRegistry>
          <NotificationProvider>
            <UserSyncComponent />
            <CartSyncComponent />
            {children}
          </NotificationProvider>
        </AntdRegistry>
      </ConfigProvider>
    </Provider>
  )
}

export default Providers

// 'use client'

// import { CartSyncComponent } from '@/hooks/useCartSync'
// import { UserSyncComponent } from '@/hooks/useUserSync'
// import { store } from '@/redux/store'
// import { ThemeColors } from '@/theme/color'
// import { NotificationProvider } from '@/utils/Notify'
// import { AntdRegistry } from '@ant-design/nextjs-registry'
// import { ConfigProvider } from 'antd'
// import React from 'react'
// import { Provider } from 'react-redux'

// const Providers = ({
//   children,
// }: {
//   children: React.ReactNode | React.ReactElement
// }) => {
//   return (
//     <>
//       <ConfigProvider theme={{ token: ThemeColors }}>
//         <AntdRegistry>
//           <NotificationProvider>
//             <Provider store={store}>
//               <UserSyncComponent />
//               <CartSyncComponent />
//               {children}
//             </Provider>
//           </NotificationProvider>
//         </AntdRegistry>
//       </ConfigProvider>
//     </>
//   )
// }

// export default Providers
