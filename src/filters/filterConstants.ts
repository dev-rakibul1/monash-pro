// utils/filterConstants.ts
import { ENUM_PRODUCT_TYPE } from '@/lib/role'
// Make sure this path matches where your ProductType enum is defined

export type FilterOption = {
  label: string
  value: string | number
}

export type FilterConfig = {
  key: string // matches the field name in your Prisma schema or frontend state
  label: string // UI Display Name
  options: FilterOption[]
}

// =========================================================
// 1. ELECTRONICS & COMPUTING CONSTANTS
// =========================================================

const RAM_OPTIONS = [
  { label: '2GB', value: '2GB' },
  { label: '4GB', value: '4GB' },
  { label: '8GB', value: '8GB' },
  { label: '16GB', value: '16GB' },
  { label: '32GB', value: '32GB' },
  { label: '64GB', value: '64GB' },
]

const STORAGE_OPTIONS = [
  { label: '64GB', value: '64GB' },
  { label: '128GB', value: '128GB' },
  { label: '256GB', value: '256GB' },
  { label: '512GB', value: '512GB' },
  { label: '1TB', value: '1TB' },
  { label: '2TB', value: '2TB' },
]

const PROCESSOR_OPTIONS = [
  { label: 'Intel Core i3', value: 'Intel Core i3' },
  { label: 'Intel Core i5', value: 'Intel Core i5' },
  { label: 'Intel Core i7', value: 'Intel Core i7' },
  { label: 'Intel Core i9', value: 'Intel Core i9' },
  { label: 'AMD Ryzen 3', value: 'AMD Ryzen 3' },
  { label: 'AMD Ryzen 5', value: 'AMD Ryzen 5' },
  { label: 'AMD Ryzen 7', value: 'AMD Ryzen 7' },
  { label: 'Apple M1', value: 'Apple M1' },
  { label: 'Apple M2', value: 'Apple M2' },
  { label: 'Apple M3', value: 'Apple M3' },
]

const OS_OPTIONS = [
  { label: 'Windows', value: 'Windows' },
  { label: 'macOS', value: 'macOS' },
  { label: 'Linux', value: 'Linux' },
  { label: 'Android', value: 'Android' },
  { label: 'iOS', value: 'iOS' },
]

const SCREEN_SIZE_OPTIONS = [
  { label: '13-14 inch', value: '13-14 inch' },
  { label: '15-16 inch', value: '15-16 inch' },
  { label: '17+ inch', value: '17+ inch' },
]

const NETWORK_OPTIONS = [
  { label: '4G', value: '4G' },
  { label: '5G', value: '5G' },
]

const POWER_SOURCE_OPTIONS = [
  { label: 'Battery', value: 'Battery' },
  { label: 'Electric (Corded)', value: 'Electric' },
  { label: 'Solar', value: 'Solar' },
]

// =========================================================
// 2. FASHION (CLOTHING, SHOES, JEWELLERY)
// =========================================================

const SIZE_CLOTHING_OPTIONS = [
  { label: 'XS', value: 'XS' },
  { label: 'S', value: 'S' },
  { label: 'M', value: 'M' },
  { label: 'L', value: 'L' },
  { label: 'XL', value: 'XL' },
  { label: 'XXL', value: 'XXL' },
]

const SIZE_SHOE_OPTIONS = [
  { label: '38', value: '38' },
  { label: '39', value: '39' },
  { label: '40', value: '40' },
  { label: '41', value: '41' },
  { label: '42', value: '42' },
  { label: '43', value: '43' },
  { label: '44', value: '44' },
]

const GENDER_OPTIONS = [
  { label: 'Men', value: 'Men' },
  { label: 'Women', value: 'Women' },
  { label: 'Kids', value: 'Kids' },
  { label: 'Unisex', value: 'Unisex' },
]

const MATERIAL_CLOTHING_OPTIONS = [
  { label: 'Cotton', value: 'Cotton' },
  { label: 'Polyester', value: 'Polyester' },
  { label: 'Silk', value: 'Silk' },
  { label: 'Denim', value: 'Denim' },
  { label: 'Leather', value: 'Leather' },
  { label: 'Wool', value: 'Wool' },
]

const SEASON_OPTIONS = [
  { label: 'Summer', value: 'Summer' },
  { label: 'Winter', value: 'Winter' },
  { label: 'Spring', value: 'Spring' },
  { label: 'All Season', value: 'All Season' },
]

const JEWELLERY_TYPE_OPTIONS = [
  { label: 'Gold', value: 'Gold' },
  { label: 'Silver', value: 'Silver' },
  { label: 'Diamond', value: 'Diamond' },
  { label: 'Platinum', value: 'Platinum' },
]

// =========================================================
// 3. HOME, FURNITURE, GARDEN
// =========================================================

const FURNITURE_MATERIAL_OPTIONS = [
  { label: 'Wood', value: 'Wood' },
  { label: 'Metal', value: 'Metal' },
  { label: 'Glass', value: 'Glass' },
  { label: 'Engineered Wood', value: 'Engineered Wood' },
]

const ROOM_TYPE_OPTIONS = [
  { label: 'Living Room', value: 'Living Room' },
  { label: 'Bedroom', value: 'Bedroom' },
  { label: 'Office', value: 'Office' },
  { label: 'Dining', value: 'Dining' },
]

// =========================================================
// 4. BEAUTY, HEALTH & GROCERY
// =========================================================

const SKIN_TYPE_OPTIONS = [
  { label: 'Oily', value: 'Oily' },
  { label: 'Dry', value: 'Dry' },
  { label: 'Combination', value: 'Combination' },
  { label: 'Normal', value: 'Normal' },
  { label: 'Sensitive', value: 'Sensitive' },
]

const DIETARY_OPTIONS = [
  { label: 'Organic', value: 'true' }, // Boolean string mapping
  { label: 'Vegan', value: 'true' },
  { label: 'Gluten Free', value: 'true' },
]

// =========================================================
// 5. BOOKS & STATIONERY
// =========================================================

const BOOK_GENRE_OPTIONS = [
  { label: 'Fiction', value: 'Fiction' },
  { label: 'Non-Fiction', value: 'Non-Fiction' },
  { label: 'Educational', value: 'Educational' },
  { label: 'Thriller', value: 'Thriller' },
  { label: 'Romance', value: 'Romance' },
]

const BOOK_FORMAT_OPTIONS = [
  { label: 'Hardcover', value: 'Hardcover' },
  { label: 'Paperback', value: 'Paperback' },
  { label: 'E-Book', value: 'E-Book' },
]

// === MAIN CONFIG FUNCTION ===
export const getDynamicFilters = (productType: string): FilterConfig[] => {
  switch (productType) {
    // ----------------------------
    // 📱 MOBILE PHONES
    // ----------------------------
    case ENUM_PRODUCT_TYPE.MOBILE_PHONES:
      return [
        { key: 'ram', label: 'RAM', options: RAM_OPTIONS },
        { key: 'rom', label: 'Storage', options: STORAGE_OPTIONS },
        { key: 'networkTech', label: 'Network', options: NETWORK_OPTIONS },
        {
          key: 'operatingSystem',
          label: 'OS',
          options: [
            { label: 'Android', value: 'Android' },
            { label: 'iOS', value: 'iOS' },
          ],
        },
        {
          key: 'simType',
          label: 'SIM Type',
          options: [
            { label: 'Nano', value: 'Nano' },
            { label: 'eSIM', value: 'eSIM' },
            { label: 'Dual SIM', value: 'Dual SIM' },
          ],
        },
      ]

    // ----------------------------
    // 💻 COMPUTER & LAPTOP
    // ----------------------------
    case ENUM_PRODUCT_TYPE.COMPUTERS_LAPTOPS:
      return [
        { key: 'processor', label: 'Processor', options: PROCESSOR_OPTIONS },
        { key: 'ram', label: 'RAM', options: RAM_OPTIONS },
        { key: 'storage', label: 'Storage', options: STORAGE_OPTIONS },
        { key: 'os', label: 'Operating System', options: OS_OPTIONS },
        {
          key: 'screenSize',
          label: 'Screen Size',
          options: SCREEN_SIZE_OPTIONS,
        },
        {
          key: 'gpu',
          label: 'Graphics',
          options: [
            { label: 'NVIDIA', value: 'NVIDIA' },
            { label: 'AMD', value: 'AMD' },
            { label: 'Integrated', value: 'Integrated' },
          ],
        },
      ]

    // ----------------------------
    // ⌚ SMART WATCHES
    // ----------------------------
    case ENUM_PRODUCT_TYPE.SMART_WATCHES:
      return [
        {
          key: 'os',
          label: 'OS',
          options: [
            { label: 'WatchOS', value: 'WatchOS' },
            { label: 'WearOS', value: 'WearOS' },
          ],
        },
        {
          key: 'strapWidth',
          label: 'Strap Width',
          options: [
            { label: '20mm', value: '20mm' },
            { label: '22mm', value: '22mm' },
            { label: '24mm', value: '24mm' },
          ],
        },
        {
          key: 'waterResistance',
          label: 'Water Resistance',
          options: [
            { label: 'IP67', value: 'IP67' },
            { label: 'IP68', value: 'IP68' },
            { label: '5ATM', value: '5ATM' },
          ],
        },
      ]

    // ----------------------------
    // 👕 CLOTHING
    // ----------------------------
    case ENUM_PRODUCT_TYPE.CLOTHING:
      return [
        { key: 'sizes', label: 'Size', options: SIZE_CLOTHING_OPTIONS },
        {
          key: 'material',
          label: 'Material',
          options: MATERIAL_CLOTHING_OPTIONS,
        },
        { key: 'season', label: 'Season', options: SEASON_OPTIONS },
        {
          key: 'fit',
          label: 'Fit',
          options: [
            { label: 'Slim', value: 'Slim' },
            { label: 'Regular', value: 'Regular' },
            { label: 'Oversized', value: 'Oversized' },
          ],
        },
      ]

    // ----------------------------
    // 👟 SHOES & FOOTWEAR
    // ----------------------------
    case ENUM_PRODUCT_TYPE.SHOES_FOOTWEAR:
      return [
        { key: 'sizes', label: 'Size', options: SIZE_SHOE_OPTIONS },
        {
          key: 'material',
          label: 'Material',
          options: [
            { label: 'Leather', value: 'Leather' },
            { label: 'Synthetic', value: 'Synthetic' },
            { label: 'Canvas', value: 'Canvas' },
          ],
        },
        { key: 'gender', label: 'Gender', options: GENDER_OPTIONS },
        {
          key: 'closureType',
          label: 'Closure',
          options: [
            { label: 'Lace-Up', value: 'Lace-Up' },
            { label: 'Slip-On', value: 'Slip-On' },
            { label: 'Velcro', value: 'Velcro' },
          ],
        },
      ]

    // ----------------------------
    // 💄 BEAUTY & COSMETICS
    // ----------------------------
    case ENUM_PRODUCT_TYPE.BEAUTY_COSMETICS:
      return [
        { key: 'skinType', label: 'Skin Type', options: SKIN_TYPE_OPTIONS },
        {
          key: 'vegan',
          label: 'Vegan',
          options: [
            { label: 'Yes', value: 'true' },
            { label: 'No', value: 'false' },
          ],
        },
        {
          key: 'crueltyFree',
          label: 'Cruelty Free',
          options: [
            { label: 'Yes', value: 'true' },
            { label: 'No', value: 'false' },
          ],
        },
      ]

    // ----------------------------
    // 📚 BOOKS & STATIONERY
    // ----------------------------
    case ENUM_PRODUCT_TYPE.BOOKS_STATIONERY:
      return [
        { key: 'genre', label: 'Genre', options: BOOK_GENRE_OPTIONS },
        { key: 'format', label: 'Format', options: BOOK_FORMAT_OPTIONS },
        {
          key: 'language',
          label: 'Language',
          options: [
            { label: 'English', value: 'English' },
            { label: 'Bengali', value: 'Bengali' },
          ],
        },
      ]

    // ----------------------------
    // 🪑 FURNITURE
    // ----------------------------
    case ENUM_PRODUCT_TYPE.FURNITURE:
      return [
        {
          key: 'materialType',
          label: 'Material',
          options: FURNITURE_MATERIAL_OPTIONS,
        },
        { key: 'roomType', label: 'Room', options: ROOM_TYPE_OPTIONS },
        {
          key: 'upholstery',
          label: 'Upholstery',
          options: [
            { label: 'Fabric', value: 'Fabric' },
            { label: 'Leather', value: 'Leather' },
          ],
        },
      ]

    // ----------------------------
    // 💍 JEWELLERY
    // ----------------------------
    case ENUM_PRODUCT_TYPE.JEWELLERY:
      return [
        { key: 'metalType', label: 'Metal', options: JEWELLERY_TYPE_OPTIONS },
        {
          key: 'gemstone',
          label: 'Gemstone',
          options: [
            { label: 'Ruby', value: 'Ruby' },
            { label: 'Sapphire', value: 'Sapphire' },
            { label: 'Emerald', value: 'Emerald' },
          ],
        },
        {
          key: 'designStyle',
          label: 'Style',
          options: [
            { label: 'Modern', value: 'Modern' },
            { label: 'Traditional', value: 'Traditional' },
          ],
        },
      ]

    // ----------------------------
    // 🍎 GROCERIES
    // ----------------------------
    case ENUM_PRODUCT_TYPE.GROCERIES:
      return [
        {
          key: 'organic',
          label: 'Organic',
          options: [
            { label: 'Yes', value: 'true' },
            { label: 'No', value: 'false' },
          ],
        },
        {
          key: 'glutenFree',
          label: 'Gluten Free',
          options: [
            { label: 'Yes', value: 'true' },
            { label: 'No', value: 'false' },
          ],
        },
        {
          key: 'vegan',
          label: 'Vegan',
          options: [
            { label: 'Yes', value: 'true' },
            { label: 'No', value: 'false' },
          ],
        },
      ]

    // ----------------------------
    // 💊 MEDICINE
    // ----------------------------
    case ENUM_PRODUCT_TYPE.MEDICINE_PHARMACY:
      return [
        {
          key: 'prescriptionRequired',
          label: 'Prescription Required',
          options: [
            { label: 'Yes', value: 'true' },
            { label: 'No', value: 'false' },
          ],
        },
        {
          key: 'form',
          label: 'Form',
          options: [
            { label: 'Tablet', value: 'Tablet' },
            { label: 'Syrup', value: 'Syrup' },
            { label: 'Injection', value: 'Injection' },
          ],
        },
      ]

    // ----------------------------
    // 🛠️ GADGETS & TOOLS (Gardening/Automotive)
    // ----------------------------
    case ENUM_PRODUCT_TYPE.GADGET_TOOLS:
    case ENUM_PRODUCT_TYPE.GARDENING_TOOLS:
    case ENUM_PRODUCT_TYPE.AUTOMOTIVE_ACCESSORIES:
      return [
        {
          key: 'powerSource',
          label: 'Power Source',
          options: POWER_SOURCE_OPTIONS,
        },
        {
          key: 'waterproof',
          label: 'Waterproof',
          options: [
            { label: 'Yes', value: 'true' },
            { label: 'No', value: 'false' },
          ],
        },
        {
          key: 'material',
          label: 'Material',
          options: [
            { label: 'Steel', value: 'Steel' },
            { label: 'Plastic', value: 'Plastic' },
          ],
        },
      ]

    // ----------------------------
    // 🏀 SPORTS & TOYS
    // ----------------------------
    case ENUM_PRODUCT_TYPE.SPORTS_FITNESS:
      return [
        {
          key: 'sportType',
          label: 'Sport Type',
          options: [
            { label: 'Cricket', value: 'Cricket' },
            { label: 'Football', value: 'Football' },
            { label: 'Gym', value: 'Gym' },
          ],
        },
      ]

    case ENUM_PRODUCT_TYPE.TOYS_GAMES:
      return [
        {
          key: 'ageGroup',
          label: 'Age Group',
          options: [
            { label: '0-2 Yrs', value: '0-2 Yrs' },
            { label: '3-5 Yrs', value: '3-5 Yrs' },
            { label: '6+ Yrs', value: '6+ Yrs' },
          ],
        },
        {
          key: 'educational',
          label: 'Educational',
          options: [
            { label: 'Yes', value: 'true' },
            { label: 'No', value: 'false' },
          ],
        },
      ]

    default:
      return []
  }
}
