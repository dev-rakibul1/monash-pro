'use client'

import { useGetAllCategoryQuery } from '@/redux/APIs/categories/categoriesAPIs'
import {
  CloseOutlined,
  DownOutlined,
  LeftOutlined,
  MenuOutlined,
  RightOutlined,
} from '@ant-design/icons'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'

/* ================= TYPES ================= */

export interface Category {
  id: string
  name: string
  slug: string
  image?: string | null
  level: number
  children: Category[]
}

/* ================= DESKTOP RECURSIVE TREE ================= */

function DesktopCategoryTree({
  category,
  navigate,
  depth = 0,
}: {
  category: Category
  navigate: (item: Category) => void
  depth?: number
}) {
  return (
    <div className={depth === 0 ? 'space-y-3' : 'ml-3'}>
      <div
        onClick={() => navigate(category)}
        className={`cursor-pointer transition ${
          depth === 0 ? 'font-bold text-gray-800' : 'text-sm text-gray-600'
        } hover:text-[--primary]`}
      >
        {category.name}
      </div>

      {category.children?.length > 0 && (
        <ul className='space-y-1'>
          {category.children.map((child) => (
            <li key={child.id}>
              <DesktopCategoryTree
                category={child}
                navigate={navigate}
                depth={depth + 1}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ================= DESKTOP MEGA DROPDOWN ================= */

function MegaMenuDropdown({
  active,
  category,
  navigate,
  onLeave,
}: {
  active: boolean
  category: Category
  navigate: (item: Category) => void
  onLeave: () => void
}) {
  if (!active || category.children.length === 0) return null

  return (
    <div
      onMouseLeave={onLeave}
      className='absolute left-0 top-full w-full bg-white shadow-xl border-t z-50'
    >
      <div className='container mx-auto px-10 py-8 grid grid-cols-4 gap-8'>
        {/* LEFT IMAGE / INFO */}
        <div>
          {category.image && (
            <Image
              width={300}
              height={300}
              src={category.image}
              alt={category.name}
              className='rounded mb-4 aspect-video object-cover'
            />
          )}
          <h3 className='text-xl font-bold text-[--primary] mb-3'>
            {category.name}
          </h3>
          <button
            onClick={() => navigate(category)}
            className='bg-[--primary] text-white px-5 py-2 rounded hover:opacity-90'
          >
            Shop All
          </button>
        </div>

        {/* RIGHT LINKS */}
        <div className='col-span-3 grid grid-cols-3 gap-8'>
          {category.children.map((level2) => (
            <DesktopCategoryTree
              key={level2.id}
              category={level2}
              navigate={navigate}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ================= MOBILE RECURSIVE MENU ================= */

function MobileCategoryTree({
  category,
  navigate,
}: {
  category: Category
  navigate: (item: Category) => void
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className='border-l border-gray-200'>
      <div
        onClick={() =>
          category.children.length ? setOpen(!open) : navigate(category)
        }
        className='pl-4 pr-3 py-2 flex justify-between items-center cursor-pointer hover:bg-gray-50'
      >
        <span className='text-sm'>{category.name}</span>
        {category.children.length > 0 && (
          <RightOutlined
            className={`text-xs transition-transform ${
              open ? 'rotate-90' : ''
            }`}
          />
        )}
      </div>

      {open &&
        category.children.map((child) => (
          <MobileCategoryTree
            key={child.id}
            category={child}
            navigate={navigate}
          />
        ))}
    </div>
  )
}

/* ================= MAIN COMPONENT ================= */

export default function CategoryMegaMenu() {
  const router = useRouter()
  const scrollRef = useRef<HTMLDivElement>(null)

  const { data, isLoading, error } = useGetAllCategoryQuery(undefined)

  const categories: Category[] = data?.data ?? []

  const [activeId, setActiveId] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  const navigate = (cat: Category) => {
    router.push(`/category/${cat.slug}`)
    setActiveId(null)
    setMobileOpen(false)
  }

  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({
      left: dir === 'left' ? -250 : 250,
      behavior: 'smooth',
    })
  }

  if (isLoading) return <div className='p-4'>Loading...</div>
  if (error) return <div className='p-4 text-red-500'>Failed to load</div>

  return (
    <nav className='relative bg-white border-b'>
      {/* DESKTOP */}
      <div className=' lg:flex items-center container mx-auto'>
        <button onClick={() => scroll('left')} className='p-2'>
          <LeftOutlined />
        </button>

        <div
          ref={scrollRef}
          className='flex overflow-x-auto whitespace-nowrap flex-grow'
        >
          {categories.map((cat) => (
            <div
              key={cat.id}
              onMouseEnter={() => cat.children.length && setActiveId(cat.id)}
              onMouseLeave={() => setActiveId(null)}
              className='relative px-4 py-3 font-semibold cursor-pointer'
            >
              <div
                onClick={() => !cat.children.length && navigate(cat)}
                className='flex items-center gap-1 hover:text-[--primary]'
              >
                {cat.name}
                {cat.children.length > 0 && (
                  <DownOutlined className='text-xs' />
                )}
              </div>

              <MegaMenuDropdown
                active={activeId === cat.id}
                category={cat}
                navigate={navigate}
                onLeave={() => setActiveId(null)}
              />
            </div>
          ))}
        </div>

        <button onClick={() => scroll('right')} className='p-2'>
          <RightOutlined />
        </button>
      </div>

      {/* MOBILE */}
      <div className='lg:hidden flex justify-between items-center p-3'>
        <span className='font-bold'>Categories</span>
        <MenuOutlined onClick={() => setMobileOpen(true)} />
      </div>

      {mobileOpen && (
        <div className='fixed inset-0 bg-black/50 z-50'>
          <div className='w-4/5 h-full bg-white p-4 overflow-y-auto'>
            <div className='flex justify-between mb-4'>
              <h3 className='text-lg font-bold'>Menu</h3>
              <CloseOutlined onClick={() => setMobileOpen(false)} />
            </div>

            {categories.map((cat) => (
              <MobileCategoryTree
                key={cat.id}
                category={cat}
                navigate={navigate}
              />
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
