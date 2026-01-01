export interface IToyDetails {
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
