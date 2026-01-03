'use client'

import { IProduct } from '@/types/type.product'
import { buildSpecifications } from '@/utils/buildSpecifications'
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
  if (!data) return null

  const specifications = buildSpecifications(data)

  if (specifications.length === 0) return null

  return (
    <div className="w-full">
      <Title level={5}>Product Specifications</Title>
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
