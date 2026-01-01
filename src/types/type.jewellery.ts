// Jewellery specific fields
export interface IJewelleryDetails {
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
