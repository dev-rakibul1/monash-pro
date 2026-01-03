'use client'

import { useGetSingleProductQuery } from '@/redux/APIs/products/ProductsAPIs'
import { IProduct } from '@/types/type.product'
import { SafetyCertificateOutlined, TruckOutlined } from '@ant-design/icons'
import { Col, Row, Space, Spin, Typography } from 'antd'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ContentTabs from './ContentTabs/ContentTabs'
import { ImagePreview } from './ImagePreview/ImagePreview'
import ProductContent from './ProductContent/ProductContent'
import ProductSlider from './SamillerSide/Slide'
const { Text } = Typography

const ProductDetails = ({ id }: { id: string }) => {
  const pathName = usePathname()
  const { data: singleProduct, isLoading } = useGetSingleProductQuery(id)
  // //console.log('ProductDetails component initialized with id:', singleProduct)

  const data = singleProduct?.data as IProduct
  // //console.log('ProductDetails component rendered with data:', data)

  const getPageTitle = () =>
    pathName?.split('/').filter(Boolean)[0] || 'products'

  return (
    <>
      {isLoading ? (
        <div>
          <Spin
            size="small"
            tip="Loading product details..."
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
          <div className="box-container mt-50">
            <Row gutter={[30, 30]}>
              <Col xs={24} sm={12} md={8} lg={8} xl={8}>
                <ImagePreview data={data} />

                <Space
                  direction="vertical"
                  size="middle"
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

            <div className="">
              {/* Header */}
              <div className="flex justify-between items-center mb-4 px-2">
                <h2 className="text-sm md:text-base font-bold text-gray-800 tracking-tight flex items-center gap-2">
                  <span className="w-1 h-4 bg-blue-600 rounded-sm inline-block"></span>
                  Products Specifications
                </h2>
                <Link
                  href={`/${getPageTitle()}`}
                  className="text-[10px] font-bold text-blue-500 hover:text-blue-700 transition-colors uppercase tracking-tighter"
                >
                  View All
                </Link>
              </div>
              <div className="flex flex-col lg:flex-row gap-8">
                {/* LEFT SIDE: Details Tabs (w-70% on Large Screens) */}
                <div className="w-full lg:w-[70%]">
                  <div className="bg-white rounded-sm  transition-all duration-300 hover: ">
                    <ContentTabs data={data} />
                  </div>
                </div>

                {/* RIGHT SIDE: Recent Visit / Sidebar (w-30% on Large Screens) */}
                <div className="w-full lg:w-[30%]">
                  <div className="lg:sticky lg:top-24 space-y-6">
                    {/* Sidebar Header */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-6 w-1 bg-blue-600 rounded-full"></div>
                      <h3 className="text-lg font-bold text-gray-800 tracking-tight">
                        Recently Viewed
                      </h3>
                    </div>

                    {/* Sidebar Content Card */}
                    <div className="bg-gray-50 rounded-sm border border-gray-100 p-6 relative overflow-hidden group">
                      {/* Subtle Background Decoration */}
                      <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500"></div>

                      <div className="relative z-10">
                        <p className="text-sm leading-relaxed text-gray-600 font-medium italic">
                          "Possimus numquam minima ex temporibus mollitia nemo
                          voluptate necessitatibus, ad adipisci nihil tenetur
                          est consequatur! Amet dicta debitis rem ipsum sit
                          architecto?"
                        </p>

                        {/* You can map your recent products here */}
                        <div className="mt-6 pt-6 border-t border-gray-200">
                          <button className="w-full py-3 px-4 bg-white border border-blue-100 text-blue-600 rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all  ">
                            Clear History
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Samiller product */}
            <ProductSlider data={data} />
          </div>
        </>
      )}
    </>
  )
}

export default ProductDetails
