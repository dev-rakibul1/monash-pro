'use client'

import { useGetAllCategoryQuery } from '@/redux/APIs/categories/categoriesAPIs'
import { ICategory } from '@/types/Common'
import { Skeleton } from 'antd'
import Image from 'next/image'
import Link from 'next/link'

import { useTranslation } from '@/hooks/useTranslation'

const HomeCategories = () => {
  const { t } = useTranslation()
  const { data, isLoading } = useGetAllCategoryQuery(1)
  const categories: ICategory[] = data?.data

  // Enhanced Skeleton Loader for better UX
  if (isLoading) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 py-12">
        <div className="flex gap-6 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-4">
              <Skeleton.Avatar
                active
                size={100}
                shape="square"
                className="!rounded-sm"
              />
              <Skeleton.Input active size="small" style={{ width: 80 }} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <section className="pt-16 bg-[#FCFCFD] box-container">
      {/* Header - Minimalist & Bold */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="w-10 h-[1.5px] bg-blue-600"></span>
            <span className="text-blue-600 text-[10px] font-black uppercase tracking-[0.4em]">
              {t('curated_collections')}
            </span>
          </div>

          <h2 className="text-xl mt-3 font-black text-gray-900 uppercase tracking-tighter leading-none">
            {t('shop_by_category')}
          </h2>
        </div>
        <Link
          href="/categories"
          className="group flex items-center gap-2 text-xs font-bold text-gray-900 uppercase tracking-widest hover:text-blue-600 transition-all"
        >
          <span>{t('view_all')}</span>
          <div className="w-8 h-[1px] bg-gray-300 group-hover:w-12 group-hover:bg-blue-600 transition-all duration-300"></div>
        </Link>
      </div>
      <div className=" px-4">
        {/* Categories Container */}
        <div className="flex overflow-x-auto gap-4 md:gap-8 pb-8 scrollbar-hide snap-x select-none">
          {categories?.map((category: ICategory) => (
            <Link
              href={`/category/${category.id}`}
              key={category.id}
              className="group flex-shrink-0 snap-start"
            >
              <div className="flex flex-col items-center w-28 md:w-32">
                {/* Visual Container */}
                <div className="relative w-full aspect-square rounded-sm bg-white border border-gray-100 flex items-center justify-center transition-all duration-500 group-hover:border-blue-500/20 group-hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.1)] overflow-hidden">
                  {/* Subtle Gradient Background on Hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b from-blue-50/50 to-transparent transition-opacity duration-500"></div>

                  <div className="relative w-2/3 h-2/3 transition-transform duration-500 group-hover:scale-110">
                    <Image
                      src={category?.image || '/placeholder.jpg'}
                      alt={category.name}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100px, 120px"
                    />
                  </div>

                  {/* "Quick Link" Icon or Label */}
                  <div className="absolute bottom-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[9px] font-black text-blue-600 uppercase tracking-tighter">
                      {t('shop_now')}
                    </span>
                  </div>
                </div>

                {/* Text Label */}
                <div className="mt-4 text-center px-1">
                  <h3 className="text-[11px] md:text-xs font-bold text-gray-800 uppercase tracking-wider group-hover:text-blue-600 transition-colors duration-300">
                    {category.name}
                  </h3>
                  {/* Optional: Static Item Count or Placeholder */}
                  <span className="text-[9px] text-gray-400 font-medium tracking-tighter opacity-70">
                    {t('new_arrivals')}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  )
}

export default HomeCategories
