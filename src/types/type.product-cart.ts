// types/cart.ts
export interface CartItem {
  id: string
  name: string
  slug: string
  basePrice: number
  sellingPrice: number // এটাই discounted price (প্রোডাক্ট লেভেল ডিসকাউন্ট কাটা)
  discount: number // % হিসেবে
  quantity: number
  vats?: number
  // অন্যান্য ফিল্ড যা দরকার...
  [key: string]: any // ফ্লেক্সিবল রাখার জন্য (অপশনাল)
}

export interface AppliedCoupon {
  code: string
  discountAmount: number // ফ্ল্যাট অ্যামাউন্ট বা % এর পর ক্যালকুলেটেড অ্যামাউন্ট
  type: 'flat' | 'percentage'
  minOrderValue?: number
  // আরও ফিল্ড যদি থাকে...
}

export interface CartTotals {
  subTotal: number // সব প্রোডাক্টের sellingPrice × quantity যোগফল
  productDiscountTotal: number // basePrice - sellingPrice এর যোগফল (দেখানোর জন্য)
  cartDiscount: number // অতিরিক্ত কার্ট লেভেল ডিসকাউন্ট (যদি থাকে)
  couponDiscount: number
  shipping: number
  netPayable: number
  itemCount: number
  // অপশনাল: আরও ব্রেকডাউন চাইলে যোগ করতে পারো
}
