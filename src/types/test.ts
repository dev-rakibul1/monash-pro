// 2. Common product type categories
export type ProductType =
  | 'electronics'
  | 'furniture'
  | 'clothing'
  | 'toys'
  | 'jewellery'
  | 'sports'
  | 'watch'

// 3. Base product interface (all common fields)
export interface IProduct {
  filter(arg0: (p: IProduct) => boolean): unknown
  // common fields
  id: string
  name: string
  brand: string
  model: string

  slug: string
  hasFaqs?: boolean

  price: number
  originalPrice?: number
  discount?: number
  vats?: number
  rating: number
  reviewsCount: number
  stock: number
  description?: string

  categoryId: string
  categoryName?: string
  category?: Category

  tags: string[]
  features?: string[]
  images?: string[]
  thumbnail?: string

  isNew: boolean
  isFeatured: boolean
  isBestSeller: boolean

  status: ProductStatus
  processor?: string
  unit?: string
  reOrderAlert: number
  uniqueId: string
  othersStock?: number

  // relations
  variants?: Variant[]
  reviews?: Review[]
  faqs?: FAQ[]

  // generic
  material?: string
  productType: ProductType

  // category-specific attributes
  specs?: Record<string, unknown>

  // Nested specific details
  clothingDetails?: ClothingDetails
  watchDetails?: WatchDetails
  jewelleryDetails?: JewelleryDetails
  furnitureDetails?: FurnitureDetails
  sportsDetails?: SportsDetails
  toyDetails?: ToyDetails
}

// Clothing specific fields
export interface ClothingDetails {
  colors: string[]
  sizes: 'S' | 'M' | 'L' | 'XL' | 'XXL' | string[] // e.g., ['S', 'M', 'L']
  type:
    | 'shirt'
    | 'pants'
    | 'dress'
    | 'jacket'
    | 'sweater'
    | 'skirt'
    | 'shorts'
    | 'blouse'
    | 'coat'
    | 'hoodie'
    | 'sweatshirt'
    | 't-shirt'
    | 'jeans'
    | 'activewear'
    | 'loungewear'
    | 'casual'
    | 'formal'
    | 'sporty'
    | 'business'
    | 'party'
    | 'vintage'

  material: string // e.g., 'cotton', 'wool', 'polyester
  season: 'summer' | 'winter' | 'all-season' | 'spring' | 'autumn' | 'regular'
  fit: 'regular' | 'slim' | 'loose'
  closureType?: 'zipper' | 'button' | 'snap' | 'hook and eye' | 'elastic'
  clotheLength?: 'short' | 'knee-length' | 'long' | 'maxi' | 'mini'
}

// Watch specific fields
export interface WatchDetails {
  type: 'smartwatch' | 'analog' | 'digital' | 'hybrid' | 'luxury'
  os: string
  cellular?: boolean
  batteryLife?: number // in hours
  colors?: string[]
  waterResistance?: string // e.g., '50m', '100m'
  strapWidth?: string // e.g., '20mm', '22mm'
  warranty?: string // e.g., '2 years', '1 year'
  sizes?: string[] // e.g., 'small', 'medium', 'large'
}

// Jewellery specific fields
export interface JewelleryDetails {
  type:
    | 'ring'
    | 'necklace'
    | 'bracelet'
    | 'earrings'
    | 'pendant'
    | 'anklet'
    | 'brooch'
    | 'bangle'
    | 'cufflinks'
    | 'toeRing'
    | 'charm'
    | 'tiara'
    | 'chain'
    | 'noseRing'
    | 'waistChain'
  gemstone?: string
  metalType:
    | 'gold'
    | 'silver'
    | 'platinum'
    | 'diamond'
    | 'rose_gold'
    | 'white_gold'
    | 'titanium'
    | 'stainless_steel'
    | 'brass'
    | 'copper'
    | 'palladium'
    | 'tungsten'

  caratWeight?: number
  designStyle?:
    | 'modern'
    | 'vintage'
    | 'classic'
    | 'minimalist'
    | 'bohemian'
    | 'artDeco'
    | 'contemporary'
    | 'traditional'
    | 'rustic'
    | 'ethnic'
    | 'luxury'
    | 'casual'
  occasion?: string
  engraving?: string
  chainLength?: string // e.g., '16 inches', '18 inches'
  colors: string[] // e.g., 'gold', 'silver', 'rose gold'
}

// Furniture specific fields
export interface FurnitureDetails {
  colors?: string[]
  weightCapacity?: number
  upholstery?: string // e.g., 'leather', 'fabric'
  furnitureStyle?: 'modern' | 'traditional' | 'contemporary'
  sizes?: 'small' | 'medium' | 'large'
  materialType?:
    | 'wood'
    | 'metal'
    | 'glass'
    | 'plastic'
    | 'bamboo'
    | 'leather'
    | 'fabric'
    | 'marble'
    | 'other'
  dimensions?: string // e.g. "200cm x 150cm x 100cm"
  weight?: string // e.g. "25kg"
  style?:
    | 'modern'
    | 'contemporary'
    | 'vintage'
    | 'classic'
    | 'rustic'
    | 'industrial'
    | 'scandinavian'
    | 'minimalist'
    | 'bohemian'
    | 'other'
  warranty?: string // e.g. "2 years"
  roomType?:
    | 'living room'
    | 'bedroom'
    | 'dining room'
    | 'office'
    | 'outdoor'
    | 'kitchen'
    | 'bathroom'
    | 'kids room'
    | 'other'
  usage?: 'indoor' | 'outdoor' | 'both'

  furnitureType?:
    | 'table'
    | 'chair'
    | 'sofa'
    | 'bed'
    | 'cabinet'
    | 'shelf'
    | 'desk'
    | 'wardrobe'
    | 'bench'
    | 'dresser'
    | 'stool'
    | 'armchair'
    | 'recliner'
    | 'ottoman'
    | 'bookcase'
    | 'tv stand'
    | 'coffee table'
    | 'side table'
    | 'console table'
    | 'nightstand'
}

// Sports specific fields
export interface SportsDetails {
  safetyStandards?: string
  materialSafety?: string
  brandSafety?: string
  sportType:
    | 'football'
    | 'basketball'
    | 'tennis'
    | 'cricket'
    | 'golf'
    | 'swimming'
    | 'running'
    | 'cycling'
    | 'hiking'
    | 'yoga'
    | 'gymnastics'
    | 'boxing'
    | 'martial arts'
    | 'skateboarding'
    | 'snowboarding'
    | 'skiing'
    | 'surfing'
    | 'fishing'
    | 'hunting'
    | 'outdoor adventure'
  equipmentType?:
    | 'ball'
    | 'racket'
    | 'club'
    | 'bat'
    | 'glove'
    | 'helmet'
    | 'pad'
    | 'shoe'
    | 'apparel'
    | 'accessory'
    | 'gear'
    | 'tent'
    | 'backpack'
    | 'sleeping bag'
    | 'camping gear'
    | 'fishing rod'
    | 'kayak'
    | 'bicycle'
    | 'skateboard'
    | 'rollerblades'
    | 'surfboard'
    | 'snowboard'
    | 'ski'
}

export interface ToyDetails {
  toyType:
    | 'action figure'
    | 'doll'
    | 'puzzle'
    | 'board game'
    | 'building block'
    | 'vehicle'
    | 'educational toy'
    | 'outdoor toy'
    | 'robotic toy'
    | 'playset'
  ageGroup?: string // প্রযোজ্য বয়সের রেঞ্জ
  safetyStandards?: string // নিরাপত্তা স্ট্যান্ডার্ড, যেমন ASTM, EN71
  material?: 'plastic' | 'wood' | 'fabric' | 'rubber' // মেটেরিয়াল, যেমন plastic, wood, fabric
  interactive?: boolean // ইলেকট্রনিক বা ইন্টারেক্টিভ খেলনা কিনা
  educational?: boolean // শিক্ষামূলক খেলনা কিনা
  colorOptions?: string[] // রঙের অপশন, যেমন ['red', 'blue']
  recommendedAge?: string // প্রস্তাবিত বয়স, যেমন '3-5 years'
}

// Common status type
export type ProductStatus = 'ACTIVE' | 'INACTIVE' | 'DRAFT' | 'OUT_OF_STOCK'

// Category
export interface Category {
  id: string
  name: string
  slug: string
  parentId?: string
  children?: Category[]
}

// Variant
export interface Variant {
  id: string
  sku?: string
  imeiNumber?: string
  color?: string
  size?: string
  ram?: string
  rom?: string
  price: number
  stock: number
}

// Review
export interface Review {
  id: string
  user: string
  avatar: string
  rating: number
  date: string
  title: string
  content: string
  verified: boolean
}

// Answer
export interface Answer {
  id: string
  user: string
  answer: string
  date: string
}

// FAQ
export interface FAQ {
  id: string
  user: string
  question: string
  answers: Answer[]
  date: string
}
