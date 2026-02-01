'use client'

import { useAppSelector } from '@/redux/hooks'
import { useMemo } from 'react'

export const useCartTotals = () => {
  const { products } = useAppSelector(state => state.cart)

  // ✅ Shipping calculation (memoized)
  const getShipping = useMemo(() => {
    const logistricPrice = 80
    let shipping = 0

    if (products.length > 1) {
      const productShippingValues = products.map(p => p.shippingCharge ?? 0)

      const maxProductShipping = Math.max(...productShippingValues)
      shipping = Math.max(maxProductShipping, logistricPrice)
    } else if (products.length === 1) {
      const singleShipping = products[0]?.shippingCharge
      shipping = singleShipping ? singleShipping : logistricPrice
    }

    return shipping
  }, [products])

  // ✅ Cart totals calculation
  return useMemo(() => {
    if (!products?.length) {
      return {
        items: [],
        totalSelling: 0,
        totalSaved: 0,
        couponDiscount: 0,
        shipping: 0,
        netPayable: 0,
        itemCount: 0,
        subtotal: 0,
      }
    }

    const items = products.map(p => {
      const qty = p.quantity ?? 1
      const discount = p.discount ?? 0

      const selling = p.sellingPrice * qty
      const saved = (selling * discount) / 100

      return {
        id: p.id,
        name: p.name,
        qty,
        sellingPrice: p.sellingPrice,
        discountPercent: discount,
        lineTotal: selling,
        saved,
      }
    })

    const totalSelling = items.reduce((sum, i) => sum + i.lineTotal, 0)
    const totalSaved = items.reduce((sum, i) => sum + i.saved, 0)

    // @ts-ignore (existing logic preserved)
    const couponDiscount = products.reduce(
      // @ts-ignore
      (sum, p) => sum + (p?.cupon ?? 0),
      0,
    )

    const subtotal = totalSelling - totalSaved - couponDiscount
    const shipping = subtotal > 0 ? getShipping : 0
    const netPayable = subtotal + shipping

    return {
      items,
      totalSelling,
      totalSaved,
      couponDiscount,
      subtotal,
      shipping,
      netPayable,
      itemCount: products.length,
    }
  }, [products, getShipping])
}

// 'use client'

// import { useAppSelector } from '@/redux/hooks'
// import { useMemo } from 'react'

// export const useCartTotals = () => {
//   const { products } = useAppSelector(state => state.cart)

//   const logistricPrice = 80
//   let getShipping = 0

//   if (products.length > 1) {
//     const productShippingValues = products.map(p => p.shippingCharge ?? 0)

//     const maxProductShipping = Math.max(...productShippingValues)

//     getShipping = Math.max(maxProductShipping, logistricPrice)
//   } else if (products.length === 1) {
//     const singleShipping = products[0]?.shippingCharge
//     getShipping = singleShipping ? singleShipping : logistricPrice
//   }

//   return useMemo(() => {
//     if (!products?.length) {
//       return {
//         items: [],
//         totalSelling: 0,
//         totalSaved: 0,
//         couponDiscount: 0,
//         shipping: 0,
//         netPayable: 0,
//         itemCount: 0,
//         subtotal: 0,
//       }
//     }

//     const items = products.map(p => {
//       const qty = p.quantity ?? 1
//       const discount = p.discount ?? 0

//       const selling = p.sellingPrice * qty
//       const saved = (selling * discount) / 100

//       return {
//         id: p.id,
//         name: p.name,
//         qty,
//         sellingPrice: p.sellingPrice,
//         discountPercent: discount,
//         lineTotal: selling,
//         saved,
//       }
//     })

//     const totalSelling = items.reduce((sum, i) => sum + i.lineTotal, 0)
//     const totalSaved = items.reduce((sum, i) => sum + i.saved, 0)
//     // @ts-ignore
//     const couponDiscount = products.reduce((sum, p) => sum + (p?.cupon ?? 0), 0)

//     const subtotal = totalSelling - totalSaved - couponDiscount
//     const shipping = subtotal > 0 ? getShipping : 0
//     const netPayable = subtotal + shipping

//     return {
//       items,
//       totalSelling,
//       totalSaved,
//       couponDiscount,
//       subtotal,
//       shipping,
//       netPayable,
//       itemCount: products.length,
//     }
//   }, [products])
// }
