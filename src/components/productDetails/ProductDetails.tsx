'use client'

import { useGetSingleProductQuery } from '@/redux/APIs/products/ProductsAPIs'
import { IProduct } from '@/types/type.product'
import { SafetyCertificateOutlined, TruckOutlined } from '@ant-design/icons'
import { Col, Row, Space, Spin, Typography } from 'antd'
import ContentTabs from './ContentTabs/ContentTabs'
import { ImagePreview } from './ImagePreview/ImagePreview'
import ProductContent from './ProductContent/ProductContent'
import ProductSlider from './SamillerSide/Slide'
const { Text } = Typography

const ProductDetails = ({ id }: { id: string }) => {
  const { data: singleProduct, isLoading } = useGetSingleProductQuery(id)
  // //console.log('ProductDetails component initialized with id:', singleProduct)

  const data = singleProduct?.data as IProduct
  // //console.log('ProductDetails component rendered with data:', data)

  return (
    <>
      {isLoading ? (
        <div>
          <Spin
            size='small'
            tip='Loading product details...'
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 50,
              height: '50vh',
            }}
          />
        </div>
      ) : (
        <>
          <div className='box-container mt-50'>
            <Row gutter={[30, 30]}>
              <Col xs={24} sm={12} md={8} lg={8} xl={8}>
                <ImagePreview data={data} />

                <Space
                  direction='vertical'
                  size='middle'
                  style={{ width: '100%' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <SafetyCertificateOutlined
                      style={{
                        color: '#52c41a',
                        fontSize: 20,
                        marginRight: 12,
                      }}
                    />
                    <Text>Authenticity Guaranteed</Text>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <TruckOutlined
                      style={{
                        color: '#1890ff',
                        fontSize: 20,
                        marginRight: 12,
                      }}
                    />
                    <Text>Free Shipping & Returns</Text>
                  </div>
                </Space>
              </Col>
              <Col xs={24} sm={12} md={16} lg={16} xl={16}>
                <ProductContent data={data} />
              </Col>
            </Row>

            {/* Details tabs */}
            <ContentTabs data={data} />
            {/* Samiller product */}
            <ProductSlider data={data} />
          </div>
        </>
      )}
    </>
  )
}

export default ProductDetails
