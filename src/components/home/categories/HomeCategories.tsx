'use client'

import { useGetAllCategoryQuery } from '@/redux/APIs/categories/categoriesAPIs'
import { ThemeColors } from '@/theme/color'
import { ICategory } from '@/types/Common'
import { Spin, Typography } from 'antd'
import Image from 'next/image'
// import './Home.css'

const { Text } = Typography

const HomeCategories = () => {
  // const { data, isLoading } = useGetAllCategoriesQuery({
  //   pollingInterval: 30000,
  // })

  const { data, isLoading } = useGetAllCategoryQuery(1)

  console.log('product cagegories', data?.data)

  const categories: ICategory[] = data?.data

  return (
    <div className='box-container mt-50'>
      {/* content */}
      <div className='categories-grid'>
        {isLoading ? (
          <div>
            <Spin size='small' className='flex items-center justify-center' />
          </div>
        ) : (
          categories?.map((category: ICategory) => (
            <div className='categories-child' key={category.id}>
              {/* image */}
              <div
                className='category-image-area'
                style={{
                  border: `1px solid ${ThemeColors.colorBorder}`,
                  background: ThemeColors.colorPrimaryLight,
                }}
              >
                <Image
                  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                  // @ts-ignore
                  src={category?.image}
                  alt={`Slide ${category?.id}`}
                  width={300}
                  height={150}
                  style={{ borderRadius: '8px' }}
                  priority
                />
                {/* <Image src={category?.imageUrl}  alt="categories" /> */}
              </div>

              {/* content */}
              <article
                style={{
                  fontWeight: '500',
                  fontSize: '19px',
                  marginTop: '15px',
                }}
              >
                <Text>{category.name}</Text>
              </article>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default HomeCategories
