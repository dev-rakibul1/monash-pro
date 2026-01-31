'use client'

import { useAppSelector } from '@/redux/hooks'
import { Heart, Package, ShoppingCart } from 'lucide-react'
import Link from 'next/link'

import { useGetAllOrdersQuery } from '@/redux/APIs/order/orderAPIs'

const CustomerDashboardHome = () => {
  const { products } = useAppSelector(state => state.cart)
  const { wishlistItems } = useAppSelector(state => state.wishlist)
  // Fetching orders
  const { data: orderData } = useGetAllOrdersQuery({})

  const cartCount = products?.reduce((total, product) => total + (product.quantity || 1), 0) || 0
  const wishlistCount = wishlistItems?.length || 0
  const currentOrdersCount = orderData?.data?.length || 0

  return (
    <div className="min-h-[calc(100vh-120px)] bg-white px-4 sm:px-6 lg:px-10 py-10">
      {/* ===== Welcome Section ===== */}
      <section className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-3">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto">
          Track your shopping activity and manage your lists.
        </p>
      </section>

      {/* ===== Quick Overview Cards ===== */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            title: 'Current Order',
            value: currentOrdersCount,
            desc: 'Processing orders',
            icon: <Package className="w-6 h-6 text-blue-600" />,
            color: 'bg-blue-50',
            borderColor: 'border-blue-100',
            link: '/dashboard/orders'
          },
          {
            title: 'Cart Count',
            value: cartCount,
            desc: 'Items in your cart',
            icon: <ShoppingCart className="w-6 h-6 text-green-600" />,
            color: 'bg-green-50',
            borderColor: 'border-green-100',
            link: '/cart' // Assuming cart page exists
          },
          {
            title: 'Wishlist Count',
            value: wishlistCount,
            desc: 'Saved items',
            icon: <Heart className="w-6 h-6 text-pink-600" />,
            color: 'bg-pink-50',
            borderColor: 'border-pink-100',
            link: '/dashboard/wishlist'
          },
        ].map((item, i) => (
          <Link
            href={item.link}
            key={i}
            className={`rounded-lg p-6 ${item.color} border ${item.borderColor} hover:shadow-md transition duration-300 flex flex-col justify-between cursor-pointer`}
          >
            <div className="flex justify-between items-center mb-4">
              <div className="p-3 bg-white rounded-full shadow-sm">{item.icon}</div>
              <span className="text-gray-500 text-sm font-medium">View</span>
            </div>

            <div>
              <h3 className="text-gray-700 font-semibold text-lg">
                {item.title}
              </h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {item.value}
              </p>
              <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* ===== CTA Section ===== */}
      <section className="mt-14 bg-gray-50 rounded-lg border border-gray-100 p-8 sm:p-10 text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-3">
          Continue Shopping
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-6">
          Explore our latest collections and find your next favorite item.
        </p>
        <Link href='/home'>
            <button className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-md text-sm sm:text-base transition-colors duration-300 font-medium">
            Browse Products
            </button>
        </Link>
      </section>
    </div>
  )
}

export default CustomerDashboardHome
