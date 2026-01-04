'use client'

// import DynamicProduct from '@/components/products/DynamicProduct'
import { useGetAllProductQuery } from '@/redux/APIs/products/ProductsAPIs'
import { Spin } from 'antd'

const ShopPage = () => {
  const { data, isLoading } = useGetAllProductQuery({})

  // console.log('shopping route', data)

  return (
    <>
      <div className="box-container">
        {isLoading ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100vh',
            }}
          >
            <Spin size="small" className="flex items-center justify-center" />
          </div>
        ) : (
          <h1>Hello shoping page</h1>
          // <DynamicProduct productInfo={data} />
        )}
      </div>
    </>
  )
}

export default ShopPage
