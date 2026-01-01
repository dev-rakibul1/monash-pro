// Clothing specific fields

type enumSizes = 'S' | 'M' | 'L' | 'XL' | 'XXL'

export interface IClothingDetails {
  colors: string[]
  sizes: enumSizes[] // e.g., ['S', 'M', 'L']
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
