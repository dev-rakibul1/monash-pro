'use client'

import HomeCategories from '@/components/home/categories/HomeCategories'
import HomeCategoryGrid from '@/components/home/categories/HomeCategoryGrid'
import HomeContent from '@/components/home/HomeContent/HomeContent'
import { default as FarmerMotionSlider } from '@/components/home/slider/HomeTopSlider'

const HomePage = () => {
  // const { data } = useGetAllProductQuery({ limit: 100 })
  //console.log('data from product api', data)
  return (
    <div>
      {/* <MegaMenuWrapper /> */}
      <FarmerMotionSlider />
      {/* <HomeProductSlider/> */}
      <HomeCategories />
      <HomeCategoryGrid />
      <HomeContent />
      {/* <DailyOffer /> */}
    </div>
  )
}

export default HomePage
