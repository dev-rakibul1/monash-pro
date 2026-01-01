// computer and laptop details can be added similarly
// types/computer.ts

/* --- Option unions (keeps select values type-safe) --- */
export type OS =
  | 'windows'
  | 'macos'
  | 'linux'
  | 'chromeos'
  | 'freedos'
  | 'unknown'

export type Processor =
  | 'intel_i3'
  | 'intel_i5'
  | 'intel_i7'
  | 'intel_i9'
  | 'intel_pentium'
  | 'intel_celeron'
  | 'intel_xeon'
  | 'amd_ryzen_3'
  | 'amd_ryzen_5'
  | 'amd_ryzen_7'
  | 'amd_ryzen_9'
  | 'apple_m1'
  | 'apple_m2'
  | 'apple_m3'
  | 'unknown'

export type RAM = 'gb4' | 'gb8' | 'gb16' | 'gb32' | 'gb64' | 'gb128'

export type Storage =
  | 'hdd_500gb'
  | 'hdd_1tb'
  | 'ssd_128gb'
  | 'ssd_256gb'
  | 'ssd_512gb'
  | 'ssd_1tb'
  | 'ssd_2tb'

export type GPU =
  | 'integrated'
  | 'nvidia_gtx_1650'
  | 'nvidia_rtx_3050'
  | 'nvidia_rtx_3060'
  | 'nvidia_rtx_3070'
  | 'nvidia_rtx_3080'
  | 'nvidia_rtx_4060'
  | 'nvidia_rtx_4070'
  | 'amd_radeon_rx_5500'
  | 'amd_radeon_rx_5600'
  | 'apple_m_series'
  | 'unknown'

export type ScreenSize = 'inch13' | 'inch14' | 'inch15' | 'inch16' | 'inch17'

export type DisplayType = 'ips' | 'tn' | 'oled' | 'retina' | 'lcd'

export type RefreshRate =
  | 'hz60'
  | 'hz90'
  | 'hz120'
  | 'hz144'
  | 'hz165'
  | 'hz240'

export type KeyboardType = 'membrane' | 'mechanical' | 'chiclet' | 'backlit'

export type ConnectivityOption =
  | 'bluetooth'
  | 'wifi'
  | 'wifi6'
  | 'wifi6e'
  | 'ethernet'
  | 'five_g'

export type BuildMaterial =
  | 'plastic'
  | 'aluminum'
  | 'magnesium_alloy'
  | 'carbon_fiber'

/* --- Nested types --- */
export interface Dimensions {
  length?: number // cm
  width?: number // cm
  height?: number // cm
}

/* --- Main form values interface --- */
export interface IComputerLaptopFormValues {
  os?: OS | (string & {}) // allow custom strings if needed
  processor?: Processor | (string & {})
  ram?: RAM | (string & {})
  storage?: Storage | (string & {})
  gpu?: GPU | (string & {})

  // ports is Select mode="tags" -> free-form strings (USB-C, HDMI, etc.)
  ports?: string[]

  screenSize?: ScreenSize | (string & {})
  battery?: string // e.g., "56 Wh, 5000 mAh"
  warranty?: string // e.g., "1 year"

  // features is Select mode="tags" -> free-form strings
  features?: string[]

  displayType?: DisplayType | (string & {})
  refreshRate?: RefreshRate | (string & {})

  keyboardType?: KeyboardType | (string & {})
  weight?: number // kg

  dimensions?: Dimensions

  // connectivity is mode="multiple"
  connectivity?: ConnectivityOption[] | string[]

  cameraQuality?: string // e.g., "1080p"
  microphone?: string // e.g., "dual-array mic"
  buildMaterial?: BuildMaterial | (string & {})

  // boolean checkbox
  touchScreen?: boolean
}
