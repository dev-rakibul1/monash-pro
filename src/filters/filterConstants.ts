// utils/filterConstants.ts

// আপনার প্রোজেক্টে যেখানে ProductType Enum আছে সেখান থেকে ইমপোর্ট করুন
// অথবা ম্যানুয়ালি ডিফাইন করুন যদি টাইপ ফাইলে থাকে
export enum ENUM_PRODUCT_TYPE {
  ELECTRONICS = 'electronics',
  MOBILE_PHONES = 'mobile_phones',
  COMPUTERS_LAPTOPS = 'computers_laptops',
  SMART_WATCHES = 'smart_watches',
  CLOTHING = 'clothing',
  SHOES_FOOTWEAR = 'shoes_footwear',
  FURNITURE = 'furniture',
  HOME_APPLIANCES = 'home_appliances',
  KITCHEN_APPLIANCES = 'kitchen_appliances',
  JEWELLERY = 'jewellery',
  SPORTS_FITNESS = 'sports_fitness',
  TOYS_GAMES = 'toys_games',
  BEAUTY_COSMETICS = 'beauty_cosmetics',
  HEALTH_PERSONAL_CARE = 'health_personal_care',
  GROCERIES = 'groceries',
  MEDICINE_PHARMACY = 'medicine_pharmacy',
  BOOKS_STATIONERY = 'books_stationery',
  AUTOMOTIVE_ACCESSORIES = 'automotive_accessories',
  PET_SUPPLIES = 'pet_supplies',
  GARDENING_TOOLS = 'gardening_tools',
  GADGET_TOOLS = 'gadget_tools',
}

export type FilterOption = {
  label: string
  value: string | number
}

export type FilterConfig = {
  key: string // এটি আপনার স্কিমা/সার্ভিসের ফিল্ডের নামের সাথে মিলতে হবে
  label: string
  options: FilterOption[]
}

// =========================================================
// 1. TECH & ELECTRONICS CONSTANTS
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
  { label: 'AMD Ryzen 3', value: 'AMD Ryzen 3' },
  { label: 'AMD Ryzen 5', value: 'AMD Ryzen 5' },
  { label: 'Apple M1', value: 'Apple M1' },
  { label: 'Apple M2', value: 'Apple M2' },
]

const OS_OPTIONS = [
  { label: 'Windows', value: 'Windows' },
  { label: 'macOS', value: 'macOS' },
  { label: 'Linux', value: 'Linux' },
  { label: 'Android', value: 'Android' },
  { label: 'iOS', value: 'iOS' },
]

const DISPLAY_OPTIONS = [
  { label: 'IPS', value: 'ips' },
  { label: 'OLED', value: 'oled' },
  { label: 'AMOLED', value: 'amoled' },
  { label: 'Retina', value: 'retina' },
]

const NETWORK_OPTIONS = [
  { label: '4G', value: '4G' },
  { label: '5G', value: '5G' },
]

const POWER_SOURCE_OPTIONS = [
  { label: 'Battery', value: 'battery' },
  { label: 'Electric', value: 'electric' },
  { label: 'Solar', value: 'solar' },
  { label: 'Manual', value: 'manual' },
]

// =========================================================
// 2. FASHION & LIFESTYLE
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

const MATERIAL_OPTIONS = [
  { label: 'Cotton', value: 'Cotton' },
  { label: 'Polyester', value: 'Polyester' },
  { label: 'Silk', value: 'Silk' },
  { label: 'Leather', value: 'Leather' },
  { label: 'Wool', value: 'Wool' },
  { label: 'Plastic', value: 'plastic' },
  { label: 'Metal', value: 'metal' },
  { label: 'Wood', value: 'wood' },
]

const SEASON_OPTIONS = [
  { label: 'Summer', value: 'summer' },
  { label: 'Winter', value: 'winter' },
  { label: 'Rainy', value: 'rainy' },
  { label: 'All Season', value: 'all_season' },
]

// =========================================================
// 3. HOME, BEAUTY, HEALTH
// =========================================================
const SKIN_TYPE_OPTIONS = [
  { label: 'Oily', value: 'oily' },
  { label: 'Dry', value: 'dry' },
  { label: 'Normal', value: 'normal' },
  { label: 'Sensitive', value: 'sensitive' },
]

const BOOLEAN_OPTIONS = [
  { label: 'Yes', value: 'true' },
  { label: 'No', value: 'false' },
]

// =========================================================
// 4. MAIN FUNCTION (getDynamicFilters)
// =========================================================
export const getDynamicFilters = (productType: string): FilterConfig[] => {
  switch (productType) {
    // --- TECH ---
    case ENUM_PRODUCT_TYPE.MOBILE_PHONES:
      return [
        { key: 'ram', label: 'RAM', options: RAM_OPTIONS },
        { key: 'rom', label: 'Storage', options: STORAGE_OPTIONS },
        { key: 'networkTech', label: 'Network', options: NETWORK_OPTIONS },
        { key: 'operatingSystem', label: 'OS', options: OS_OPTIONS },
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

    case ENUM_PRODUCT_TYPE.COMPUTERS_LAPTOPS:
      return [
        { key: 'processor', label: 'Processor', options: PROCESSOR_OPTIONS },
        { key: 'ram', label: 'RAM', options: RAM_OPTIONS },
        { key: 'storage', label: 'Storage', options: STORAGE_OPTIONS },
        {
          key: 'gpu',
          label: 'Graphics',
          options: [
            { label: 'NVIDIA', value: 'nvidia' },
            { label: 'AMD', value: 'amd' },
            { label: 'Integrated', value: 'integrated' },
          ],
        },
        {
          key: 'screenSize',
          label: 'Screen Size',
          options: [
            { label: '13"', value: 'inch13' },
            { label: '14"', value: 'inch14' },
            { label: '15.6"', value: 'inch15' },
          ],
        },
      ]

    case ENUM_PRODUCT_TYPE.SMART_WATCHES:
      return [
        { key: 'operatingSystem', label: 'OS', options: OS_OPTIONS },
        {
          key: 'strapWidth',
          label: 'Strap Width',
          options: [
            { label: '20mm', value: '20mm' },
            { label: '22mm', value: '22mm' },
          ],
        },
        {
          key: 'waterResistance',
          label: 'Water Proof',
          options: BOOLEAN_OPTIONS,
        },
      ]

    // --- FASHION ---
    case ENUM_PRODUCT_TYPE.CLOTHING:
      return [
        { key: 'sizes', label: 'Size', options: SIZE_CLOTHING_OPTIONS },
        { key: 'material', label: 'Material', options: MATERIAL_OPTIONS },
        { key: 'season', label: 'Season', options: SEASON_OPTIONS },
        {
          key: 'fit',
          label: 'Fit',
          options: [
            { label: 'Slim', value: 'Slim' },
            { label: 'Regular', value: 'Regular' },
          ],
        },
      ]

    case ENUM_PRODUCT_TYPE.SHOES_FOOTWEAR:
      return [
        { key: 'sizes', label: 'Size', options: SIZE_SHOE_OPTIONS },
        {
          key: 'soleMaterial',
          label: 'Sole Material',
          options: [
            { label: 'Rubber', value: 'rubber' },
            { label: 'Leather', value: 'leather' },
          ],
        },
        {
          key: 'closureType',
          label: 'Closure',
          options: [
            { label: 'Lace', value: 'lace' },
            { label: 'Slip On', value: 'slip_on' },
          ],
        },
      ]

    case ENUM_PRODUCT_TYPE.JEWELLERY:
      return [
        {
          key: 'metalType',
          label: 'Metal',
          options: [
            { label: 'Gold', value: 'Gold' },
            { label: 'Silver', value: 'Silver' },
          ],
        },
        {
          key: 'gemstone',
          label: 'Gemstone',
          options: [
            { label: 'Diamond', value: 'Diamond' },
            { label: 'Ruby', value: 'Ruby' },
          ],
        },
      ]

    // --- HOME & TOOLS ---
    case ENUM_PRODUCT_TYPE.FURNITURE:
      return [
        { key: 'material', label: 'Material', options: MATERIAL_OPTIONS },
        {
          key: 'roomType',
          label: 'Room',
          options: [
            { label: 'Living', value: 'Living' },
            { label: 'Bedroom', value: 'Bedroom' },
          ],
        },
      ]

    case ENUM_PRODUCT_TYPE.GARDENING_TOOLS:
    case ENUM_PRODUCT_TYPE.GADGET_TOOLS:
    case ENUM_PRODUCT_TYPE.AUTOMOTIVE_ACCESSORIES:
      return [
        {
          key: 'powerSource',
          label: 'Power Source',
          options: POWER_SOURCE_OPTIONS,
        },
        { key: 'waterproof', label: 'Waterproof', options: BOOLEAN_OPTIONS },
        { key: 'material', label: 'Material', options: MATERIAL_OPTIONS },
      ]

    // --- HEALTH & BEAUTY ---
    case ENUM_PRODUCT_TYPE.BEAUTY_COSMETICS:
      return [
        { key: 'skinType', label: 'Skin Type', options: SKIN_TYPE_OPTIONS },
        { key: 'organic', label: 'Organic', options: BOOLEAN_OPTIONS },
        { key: 'vegan', label: 'Vegan', options: BOOLEAN_OPTIONS },
      ]

    case ENUM_PRODUCT_TYPE.MEDICINE_PHARMACY:
      return [
        {
          key: 'prescriptionRequired',
          label: 'Prescription Need',
          options: BOOLEAN_OPTIONS,
        },
        {
          key: 'form',
          label: 'Form',
          options: [
            { label: 'Tablet', value: 'tablet' },
            { label: 'Syrup', value: 'syrup' },
          ],
        },
      ]

    case ENUM_PRODUCT_TYPE.GROCERIES:
      return [
        { key: 'organic', label: 'Organic', options: BOOLEAN_OPTIONS },
        { key: 'glutenFree', label: 'Gluten Free', options: BOOLEAN_OPTIONS },
      ]

    // --- BOOKS ---
    case ENUM_PRODUCT_TYPE.BOOKS_STATIONERY:
      return [
        {
          key: 'genre',
          label: 'Genre',
          options: [
            { label: 'Fiction', value: 'fiction' },
            { label: 'Thriller', value: 'thriller' },
          ],
        },
        {
          key: 'format',
          label: 'Format',
          options: [
            { label: 'Hardcover', value: 'hardcover' },
            { label: 'Paperback', value: 'paperback' },
          ],
        },
        {
          key: 'language',
          label: 'Language',
          options: [
            { label: 'English', value: 'english' },
            { label: 'Bangla', value: 'bangla' },
          ],
        },
      ]

    default:
      return []
  }
}
