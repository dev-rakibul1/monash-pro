'use client'

import { IProduct } from '@/types/type.product'
import { useBuildSpecifications } from '@/utils/buildSpecifications'
import { Table, Typography } from 'antd'

const { Title } = Typography

const columns = [
  {
    title: 'Specification',
    dataIndex: 'attribute',
    key: 'attribute',
    width: '40%',
    render: (text: string) => <strong>{text}</strong>,
  },
  {
    title: 'Details',
    dataIndex: 'value',
    key: 'value',
  },
]

const ProductSpecifications = ({ data }: { data?: IProduct }) => {
  const specifications = useBuildSpecifications(data as IProduct)

  if (!data || specifications.length === 0) {
    return null
  }

  return (
    <div className="w-full">
      <Table
        columns={columns}
        dataSource={specifications}
        pagination={false}
        bordered
        rowKey="key"
      />
    </div>
  )
}

export default ProductSpecifications
