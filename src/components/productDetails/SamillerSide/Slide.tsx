'use client'

import { useGetRendomCatagoryProductQuery } from '@/redux/APIs/products/ProductsAPIs'
import { IProduct } from '@/types/type.product'
import { ShoppingCartOutlined } from '@ant-design/icons'
import { Button, Card, Typography } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import styles from './ProductSlider.module.css'

const { Title } = Typography

const fallbackImg =
  'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg'

type IProps = {
  data?: IProduct
}

const ProductSlider = ({ data }: IProps) => {
  // Redux query to get random category products
  const categoryId = data?.categoryId as string
  // //console.log(categoryId)
  const { data: productData } = useGetRendomCatagoryProductQuery(categoryId)
  const products = (productData?.data as IProduct[]) || []

  const swiperRef = React.useRef<SwiperType>(undefined)
  const pathName = usePathname()

  const getPageTitle = () => {
    const segments = pathName!.split('/').filter(Boolean)
    return segments[0] || 'products'
  }

  // if (!filteredProducts.length) {
  //   return (
  //     <div className={styles.container}>
  //       <Title level={3}>You may also like</Title>
  //       <p>No products found in this category.</p>
  //     </div>
  //   )
  // }

  return (
    <div className={styles.container}>
      <Title level={3}>You may also like</Title>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={4}
        navigation
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        speed={800}
        pagination={{ clickable: true }}
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 10 },
          480: { slidesPerView: 2, spaceBetween: 15 },
          768: { slidesPerView: 3, spaceBetween: 20 },
          1024: { slidesPerView: 4, spaceBetween: 30 },
        }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className={styles.swiperContainer}
      >
        {products.map((item: IProduct) => (
          <SwiperSlide key={item.id} className={styles.slide}>
            <Link href={`/${getPageTitle()}/details/${item?.id}`}>
              <Card
                hoverable
                cover={
                  item.images && item.images.length > 0 ? (
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      width={200}
                      height={297}
                      style={{
                        width: '100%',
                        height: '297px',
                        objectFit: 'cover',
                      }}
                    />
                  ) : (
                    <Image
                      src={fallbackImg}
                      alt='Fallback'
                      width={200}
                      height={297}
                      style={{
                        width: '100%',
                        height: '297px',
                        objectFit: 'cover',
                      }}
                    />
                  )
                }
              >
                <Card.Meta
                  title={item.name}
                  description={
                    <>
                      <div style={{ marginBottom: 8 }}>
                        {item?.sellingPrice !== null &&
                        item?.sellingPrice !== null ? (
                          <span
                            style={{
                              fontSize: 16,
                              fontWeight: 'bold',
                              color: '#1890ff',
                            }}
                          >
                            ${item.sellingPrice.toFixed(2)}
                          </span>
                        ) : (
                          <span style={{ color: '#888' }}>
                            Price not available
                          </span>
                        )}
                        {item?.sellingPrice && (
                          <span
                            style={{
                              textDecoration: 'line-through',
                              color: '#888',
                              marginLeft: 8,
                            }}
                          >
                            ${item.sellingPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <Button
                        type='primary'
                        block
                        icon={<ShoppingCartOutlined />}
                      >
                        Add to Cart
                      </Button>
                    </>
                  }
                />
              </Card>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default ProductSlider
