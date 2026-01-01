/* eslint-disable @typescript-eslint/ban-ts-comment */
import { IProduct } from '@/types/test'
import { Col, Empty, Row } from 'antd'
import { useState } from 'react'
import FeatureSlider from '../sliders/FeatureSlider'
import Cart from './Cart'
import Aside from './ui/Aside'
import MainContent from './ui/MainContent'

type IMeta = {
  limit: number
  page: number
  total: number
}

type IProps = {
  productInfo: {
    data: IProduct[] // ✅ should be an array
    meta: IMeta
  }
  productType: string
}

const DynamicProduct = ({ productInfo, productType }: IProps) => {
  // Safely get products array with fallback
  const products = Array.isArray(productInfo?.data) ? productInfo.data : []
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000])

  const path = '/shopping/details/'

  // Featured products for carousel
  const featuredProducts = products.filter((p: IProduct) => p.isFeatured)

  // Early return if no products
  if (products.length === 0) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', height: '80vh' }}>
        <Empty description='No Products found' />
      </div>
    )
  }

  return (
    <div>
      {/* Only show slider if there are featured products */}
      {featuredProducts.length > 0 && (
        // @ts-ignorex
        <FeatureSlider featuredProducts={featuredProducts} />
      )}

      {/* Product cart */}
      <div className='cart-grid'>
        {products.map((product: IProduct) => (
          <div className='' key={product.id}>
            {' '}
            {/* @ts-ignorex */}
            <Cart product={product} path={path} />
          </div>
        ))}
      </div>

      {/* Product hightlight layout  */}
      <div style={{ marginTop: '80px' }}>
        <Row gutter={[16, 16]}>
          <Col
            xs={0}
            sm={0}
            md={0}
            lg={4}
            xl={4}
            xxl={4}
            style={{ border: '1px solid #ddd' }}
          >
            {' '}
            <aside>
              <Aside priceRange={priceRange} setPriceRange={setPriceRange} />
            </aside>
          </Col>
          <Col xs={24} sm={24} md={24} lg={20} xl={20} xxl={20}>
            <main>
              <MainContent productType={productType} product={products} />
            </main>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default DynamicProduct
