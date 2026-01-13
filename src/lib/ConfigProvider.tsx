import { ThemeColors } from '@/theme/color'
import { ConfigProvider } from 'antd'

export function AntDesignThemeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: ThemeColors.primary,
          colorSuccess: ThemeColors.success,
          colorError: ThemeColors.error,
          colorWarning: ThemeColors.warning,
          colorInfo: ThemeColors.info,

          colorText: ThemeColors.textPrimary,
          colorBgBase: ThemeColors.bgBase,
          colorBorder: ThemeColors.borderColor,

          borderRadius: ThemeColors.borderRadiusSm,
          controlHeight: ThemeColors.controlHeightMd,
          fontSize: 14,
        },

        components: {
          Button: {
            borderRadius: ThemeColors.borderRadiusSm,
            controlHeight: ThemeColors.controlHeightMd,
            paddingInline: 16,
            fontWeight: 500,
          },
          Input: {
            borderRadius: ThemeColors.borderRadiusSm,
            controlHeight: ThemeColors.controlHeightMd,
            paddingInline: 12,

            // @ts-ignore
            borderColor: '#d1d5db',
            hoverBorderColor: '#d1d5db',
            activeBorderColor: '#d1d5db',
            activeShadow: 'none',
            hoverShadow: 'none',
          },

          Card: {
            borderRadius: ThemeColors.borderRadiusSm,
            boxShadow: ThemeColors.shadowMd,
          },
          Tag: {
            borderRadius: ThemeColors.borderRadiusSm,
          },
          Modal: {
            borderRadius: ThemeColors.borderRadiusSm,
            padding: 24,
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
