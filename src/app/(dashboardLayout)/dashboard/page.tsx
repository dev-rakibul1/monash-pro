'use client'

import { Heart, MessageSquare, Package, ShieldCheck } from 'lucide-react'

const CustomerDashboardHome = () => {
  return (
    <div className='min-h-[calc(100vh-120px)] bg-gradient-to-br from-green-50 via-white to-green-100 px-4 sm:px-6 lg:px-10 py-10'>
      {/* ===== Welcome Section ===== */}
      <section className='text-center mb-12'>
        <h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-green-700 mb-3'>
          Welcome Back, <span className='text-green-600'>Customer 👋</span>
        </h1>
        <p className='text-gray-600 text-base sm:text-lg max-w-2xl mx-auto'>
          Manage your orders, wishlist, and messages — everything you need to
          stay connected with your favorite products is right here.
        </p>
      </section>

      {/* ===== Quick Overview Cards ===== */}
      <section className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
        {[
          {
            title: 'My Orders',
            value: '24',
            desc: 'Total purchases made',
            icon: <Package className='w-6 h-6 text-green-600' />,
            color: 'from-green-100 to-green-200',
          },
          {
            title: 'Wishlist',
            value: '8',
            desc: 'Saved for later',
            icon: <Heart className='w-6 h-6 text-pink-600' />,
            color: 'from-pink-100 to-pink-200',
          },
          {
            title: 'Messages',
            value: '3',
            desc: 'Unread notifications',
            icon: <MessageSquare className='w-6 h-6 text-blue-600' />,
            color: 'from-blue-100 to-blue-200',
          },
          {
            title: 'Account Status',
            value: 'Verified',
            desc: 'Your profile is secure',
            icon: <ShieldCheck className='w-6 h-6 text-purple-600' />,
            color: 'from-purple-100 to-purple-200',
          },
        ].map((item, i) => (
          <div
            key={i}
            className={`rounded-2xl p-6 bg-gradient-to-br ${item.color} border border-gray-100 shadow-md hover:shadow-lg transition duration-300 flex flex-col justify-between`}
          >
            <div className='flex justify-between items-center mb-4'>
              <div className='p-3 bg-white rounded-sm shadow-sm'>
                {item.icon}
              </div>
              <span className='text-gray-500 text-sm font-medium'>Now</span>
            </div>

            <div>
              <h3 className='text-gray-700 font-semibold text-lg'>
                {item.title}
              </h3>
              <p className='text-2xl sm:text-3xl font-bold text-gray-800 mt-1'>
                {item.value}
              </p>
              <p className='text-gray-500 text-sm mt-1'>{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ===== CTA Section ===== */}
      <section className='mt-14 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10 text-center'>
        <h2 className='text-2xl sm:text-3xl font-semibold text-green-700 mb-3'>
          Enjoy a Seamless Shopping Experience 🌱
        </h2>
        <p className='text-gray-600 max-w-2xl mx-auto mb-6'>
          Browse new arrivals, check your latest orders, or contact support —
          your dashboard keeps it simple and intuitive.
        </p>
        <button className='bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-sm text-sm sm:text-base transition-colors duration-300'>
          Shop Now
        </button>
      </section>
    </div>
  )
}

export default CustomerDashboardHome
