'use client'

import HomeCategories from '@/components/home/categories/HomeCategories'
import HomeCategoryGrid from '@/components/home/categories/HomeCategoryGrid'
import HomeContent from '@/components/home/HomeContent/HomeContent'
import { default as FarmerMotionSlider } from '@/components/home/slider/HomeTopSlider'
import { useAppSelector } from '@/redux/hooks'

// নোট: Next.js 'use client' কম্পোনেন্টে সরাসরি Metadata এক্সপোর্ট করা যায় না।
// আপনাকে এই Metadata টি মূলত layout.tsx অথবা একটি আলাদা Server Component (page.tsx) এ রাখতে হবে।
// যদি এটি আপনার প্রধান page.tsx হয়, তবে 'use client' সরিয়ে লজিকগুলো ছোট কম্পোনেন্টে ভাগ করা ভালো।

const HomePage = () => {
  const { products } = useAppSelector(state => state.cart)
  return (
    <main role="main" aria-label="Monash Lite Home Page">
      {/* <div>
        <div className="flex-1 mx-8">
          <MiniSearch
            data={products}
            placeholder="Search brands, categories..."
          />
        </div>
      </div> */}

      {/* ১. স্লাইডার সেকশন: এখানে সাধারণত হিরো কন্টেন্ট থাকে */}
      <section aria-label="Featured Products Slider">
        <FarmerMotionSlider />
      </section>

      {/* ২. ক্যাটাগরি সেকশন: এসইও এর জন্য কিওয়ার্ড সমৃদ্ধ টাইটেল ব্যবহার করুন */}
      <section
        className="container mx-auto py-10"
        aria-label="Product Categories"
      >
        <h1 className="sr-only">
          Welcome to Monash Lite - Your Premium eCommerce Store
        </h1>
        <HomeCategories />
      </section>

      {/* ৩. গ্রিড এবং মেইন কন্টেন্ট */}
      <section
        className="container mx-auto py-8"
        aria-label="Category Highlights"
      >
        <HomeCategoryGrid />
      </section>

      <article className="home-content-wrapper">
        <HomeContent />
      </article>
    </main>
  )
}

export default HomePage
