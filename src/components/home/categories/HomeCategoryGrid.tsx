'use client'

import { useHomeProductGroupQuery } from '@/redux/APIs/products/ProductsAPIs'
import Image from 'next/image'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/navigation'
import { Autoplay } from 'swiper/modules'

// Interfaces and Data (from your original code - kept here for completeness)
export type GroupType = 'grid' | 'single' | 'kitchen' | 'carousel' | 'list'

export interface ProductItem {
  imageUrl: string
  caption: string
  url: string
  price?: string
  badge?: string
  author?: string
  rating?: number
}

export interface ProductGroup {
  title: string
  linkText: string
  linkUrl: string
  type: GroupType
  items: ProductItem[]
}

// Enhanced Component Implementation - Simple, Lightweight, Small Font

import { useTranslation } from '@/hooks/useTranslation'

export default function HomeCategoryGrid() {
  const { t } = useTranslation()
  const { data } = useHomeProductGroupQuery({ pollingInerval: 3000 })

  // console.log(data)

  // -------------------------------------------

  const apiResponse = data?.data?.data || []

  // ----------------END TESTING----------------

  return (
    // Minimalist container styling
    <div className="bg-gray-100 py-4 box-container">
      {/* Header - Minimalist & Bold */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="w-10 h-[1.5px] bg-blue-600"></span>
            <span className="text-blue-600 text-[10px] font-black uppercase tracking-[0.4em]">
              {t('curated_for_you')}
            </span>
          </div>

          <h2 className="text-xl mt-3 font-black text-gray-900 uppercase tracking-tighter leading-none">
            {t('explore_collections')}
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {apiResponse?.map((group: ProductGroup) => (
          // Minimalist card style: flat, no shadow, small padding
          <div
            key={group.title}
            className="flex h-full flex-col bg-white p-4 border border-gray-200"
          >
            {/* Title: Small but bold */}
            <h2 className="text-base font-bold text-gray-900 mb-3 border-b border-gray-100 pb-2">
              {group.title}
            </h2>

            <div className="flex-grow">
              {/* ================= GRID ================= */}
              {group.type === 'grid' && (
                <div className="grid grid-cols-2 gap-x-3 gap-y-4">
                  {/* @ts-ignore */}
                  {group.items.map((item: ProductItem) => (
                    <Link
                      key={item.caption}
                      href={item.url}
                      className="group block" // Removed hover background change
                    >
                      {/* Image: No hover scale for lightweight feel */}
                      <div className="aspect-square overflow-hidden">
                        <Image
                          src={item.imageUrl}
                          alt={item.caption}
                          width={300}
                          height={300}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      {/* Caption: Extra small font for high density */}
                      <p className="mt-1.5 text-xs font-medium text-gray-800 group-hover:underline group-hover:text-red-700">
                        {item.caption}
                      </p>
                      {item.price && (
                        <p className="text-[10px] font-bold text-gray-600 mt-0.5">
                          {' '}
                          {/* Smallest possible text */}
                          {item.price}
                        </p>
                      )}
                    </Link>
                  ))}
                </div>
              )}

              {/* ================= SINGLE ================= */}
              {group?.type === 'single' && (
                <Link href={group?.items[0].url} className="group block h-full">
                  <div className="h-full overflow-hidden">
                    <Image
                      src={group?.items[0].imageUrl}
                      alt={group.title}
                      width={600}
                      height={600}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Link>
              )}

              {/* ================= KITCHEN ================= */}
              {group.type === 'kitchen' && (
                <div className="flex flex-col gap-y-3">
                  <Link href={group.items[0].url} className="group">
                    <div className="aspect-video overflow-hidden">
                      <Image
                        src={group.items[0].imageUrl}
                        alt={group.items[0].caption}
                        width={600}
                        height={400}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-2 text-sm font-semibold text-gray-900 group-hover:underline group-hover:text-red-700">
                      {group.items[0].caption}
                    </p>
                    {group.items[0].price && (
                      <p className="text-xs font-bold text-gray-600 mt-0.5">
                        {group.items[0].price}
                      </p>
                    )}
                  </Link>

                  <div className="grid grid-cols-3 gap-x-3 pt-3 border-t border-gray-100">
                    {group.items.slice(1).map(item => (
                      <Link
                        key={item.caption}
                        href={item.url}
                        className="group block"
                      >
                        <div className="aspect-square overflow-hidden">
                          <Image
                            src={item.imageUrl}
                            alt={item.caption}
                            width={200}
                            height={200}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="mt-1 text-xs text-gray-700 group-hover:underline">
                          {item.caption}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* ================= CLEAN AUTO SLIDER (NO EXTRA SPACE) ================= */}
              {group.type === 'carousel' && (
                <div className="space-y-2">
                  {/* TOP: 2 static images */}
                  <div className="grid grid-cols-2 gap-2">
                    {group.items.slice(0, 2).map(item => (
                      <Link
                        key={item.caption}
                        href={item.url}
                        className="block"
                      >
                        <div className="aspect-square overflow-hidden border border-gray-200">
                          <Image
                            src={item.imageUrl}
                            alt={item.caption}
                            width={300}
                            height={150}
                            className="w-full h-[150px]"
                          />
                        </div>

                        <p className="mt-1 text-xs font-medium text-gray-800 line-clamp-2">
                          {item.caption}
                        </p>

                        {item.price && (
                          <p className="text-[11px] font-semibold text-gray-600">
                            {item.price}
                          </p>
                        )}
                      </Link>
                    ))}
                  </div>

                  {/* BOTTOM: AUTO SLIDER */}
                  <Swiper
                    modules={[Autoplay]}
                    autoplay={{
                      delay: 2500,
                      disableOnInteraction: false,
                    }}
                    spaceBetween={8}
                    slidesPerView={1}
                    breakpoints={{
                      0: { slidesPerView: 1 },
                      640: { slidesPerView: 1 },
                    }}
                  >
                    {group.items.slice(2).map(item => (
                      <SwiperSlide key={item.caption}>
                        <Link
                          href={item.url}
                          className="block border border-gray-200 bg-white"
                        >
                          <div className="relative aspect-square overflow-hidden">
                            {item.badge && (
                              <span className="absolute left-1 top-1 z-10 rounded bg-gray-900 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                                {item.badge}
                              </span>
                            )}

                            <Image
                              src={item.imageUrl}
                              alt={item.caption}
                              width={200}
                              height={200}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <div className="p-1.5">
                            <p className="text-xs font-medium text-gray-800 line-clamp-2">
                              {item.caption}
                            </p>

                            {item.price && (
                              <p className="text-[11px] font-semibold text-gray-700">
                                {item.price}
                              </p>
                            )}
                          </div>
                        </Link>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              )}

              {/* ================= LIST ================= */}
              {group.type === 'list' && (
                <div className="space-y-3">
                  {group.items.map(item => (
                    <Link
                      key={item.caption}
                      href={item.url}
                      className="flex gap-3 group border-b border-gray-100 pb-3 last:border-b-0"
                    >
                      <div className="h-16 w-16 overflow-hidden flex-shrink-0">
                        <Image
                          src={item.imageUrl}
                          alt={item.caption}
                          width={64}
                          height={64}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex flex-col justify-center">
                        <p className="text-xs font-semibold text-gray-800 group-hover:underline group-hover:text-red-700">
                          {item.caption}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {item.author}
                        </p>
                        {item.price && (
                          <p className="text-[10px] font-bold text-gray-600 mt-0.5">
                            {item.price}
                          </p>
                        )}
                        {/* Rating: Minimalist star display */}
                        {item.rating && (
                          <p className="text-xs text-gray-500 mt-0.5">
                            {'★'.repeat(Math.floor(item.rating))}
                            <span className="text-gray-300">
                              {'★'.repeat(5 - Math.floor(item.rating))}
                            </span>
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Call to action: Simple text link with small font */}
            <Link
              href={group.linkUrl}
              className="mt-4 text-xs font-semibold text-gray-700 hover:text-red-700 hover:underline"
            >
              {group.linkText}
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
