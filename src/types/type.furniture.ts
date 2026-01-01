// Furniture specific fields
export interface IFurnitureDetails {
  colors?: string[]
  weightCapacity?: number
  upholstery?: string // e.g., 'leather', 'fabric'
  furnitureStyle?: 'modern' | 'traditional' | 'contemporary'
  sizes?: string // 'small' | 'medium' | 'large'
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
