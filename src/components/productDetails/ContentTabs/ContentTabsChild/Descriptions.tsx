'use client'

import { IProduct } from '@/types/type.product'
import { Empty, Typography } from 'antd'

const { Title, Paragraph } = Typography

type IProps = {
  data?: IProduct
}

const Description = ({ data }: IProps) => {
  const description = data?.description?.trim()

  return (
    <div className='max-w-3xl mx-auto p-4'>
      <Title level={5}>Product Description</Title>
      {description ? (
        <Paragraph>{description}</Paragraph>
      ) : (
        <Empty description='No description available for this product.' />
      )}
    </div>
  )
}

export default Description
