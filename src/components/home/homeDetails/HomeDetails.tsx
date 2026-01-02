'use client'

import { useGetSingleProductQuery } from '@/redux/APIs/products/ProductsAPIs'
import { IProduct } from '@/types/type.product'
import { Spin } from 'antd'
import HomeProductDetailsPage from '../HomeProductDetails'

const HomeDetails = ({ id }: { id: string }) => {
  const { data, isLoading } = useGetSingleProductQuery(id)

  const product = data?.data as IProduct

  return (
    <div className="box-container">
      {isLoading ? (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
          }}
        >
          <Spin size="small" />
        </div>
      ) : (
        <HomeProductDetailsPage product={product} />
      )}
    </div>
  )
}

export default HomeDetails
