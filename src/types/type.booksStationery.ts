// Literal unions for selects
export type Language =
  | 'bangla'
  | 'english'
  | 'hindi'
  | 'urdu'
  | 'arabic'
  | 'french'
  | 'spanish'
  | 'german'
  | 'chinese'
  | 'japanese'

export type Genre =
  | 'novel'
  | 'thriller'
  | 'mystery'
  | 'romance'
  | 'science_fiction'
  | 'fantasy'
  | 'biography'
  | 'history'
  | 'poetry'
  | 'children'
  | 'religion'
  | 'academic'
  | 'self_help'
  | 'business'
  | 'comics'

export type BookFormat = 'paperback' | 'hardcover' | 'ebook' | 'audiobook'

export type BookType =
  | 'fiction'
  | 'nonfiction'
  | 'academic'
  | 'reference'
  | 'children'

export type Binding = 'hard_bind' | 'soft_bind' | 'spiral'

export type PrintQuality = 'standard' | 'premium' | 'newsprint'

export type Country =
  | 'bangladesh'
  | 'india'
  | 'pakistan'
  | 'sri_lanka'
  | 'nepal'
  | 'bhutan'
  | 'china'
  | 'japan'
  | 'south_korea'
  | 'usa'
  | 'uk'
  | 'germany'
  | 'france'
  | 'italy'
  | 'spain'
  | 'netherlands'
  | 'australia'

export type StationeryType =
  | 'pen'
  | 'pencil'
  | 'notebook'
  | 'diary'
  | 'marker'
  | 'stapler'
  | 'calculator'
  | 'paper_pack'
  | 'eraser'
  | 'sharpener'
  | 'file'
  | 'folder'
  | 'glue'
  | 'tape'
  | 'highlighter'
  | 'sketchbook'

export type BookMaterial =
  | 'plastic'
  | 'metal'
  | 'wood'
  | 'paper'
  | 'cardboard'
  | 'rubber'
  | 'fabric'

export type BookColor =
  | 'black'
  | 'blue'
  | 'red'
  | 'green'
  | 'yellow'
  | 'white'
  | 'pink'
  | 'purple'
  | 'brown'
  | 'grey'
  | 'multicolor'

export type RulingType = 'lined' | 'blank' | 'grid' | 'dotted'

// Main form values interface (matches AntD form fields)
export interface IBooksStationeryFormValues {
  // Book fields
  author?: string
  translator?: string
  language?: Language
  publisher?: string

  pages?: number
  genre?: Genre
  isbn?: string
  edition?: string

  format?: BookFormat
  bookType?: BookType
  binding?: Binding

  /**
   * Publication date stored as ISO string via getValueFromEvent
   * e.g. "2025-12-01T14:28:50.959Z"
   */
  publicationDate?: string

  printQuality?: PrintQuality
  dimensions?: string // "21×14×2"
  countryOfOrigin?: Country

  // Stationery fields
  stationeryType?: StationeryType
  material?: BookMaterial
  color?: BookColor
  sheetCount?: number
  rulingType?: RulingType
  gsm?: number
  inkColor?: BookColor
  packSize?: number

  // Checkboxes
  illustrated?: boolean
  refillable?: boolean
}
