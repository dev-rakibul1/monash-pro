'use client'

import { IProduct } from '@/types/type.product'
import { Collapse, Empty, Typography } from 'antd'

const { Title } = Typography

type FAQItem = {
  question: string
  answer: string
}

type IProps = {
  data?: IProduct // single product
}

const ProductFAQ = ({ data }: IProps) => {
  const faqs = data?.faqs as FAQItem[] | undefined

  //console.log(faqs)

  return (
    <div className='max-w-3xl mx-auto p-4'>
      <Title level={5} style={{ fontWeight: 'bold' }}>
        Frequently Asked Questions
      </Title>

      {faqs?.length ? (
        <Collapse
          accordion
          items={faqs.map((faq, index) => ({
            key: String(index),
            label: faq.question,
            children: (
              <div className='text-sm text-gray-700 space-y-2'>
                <p>{faq.answer}</p>
              </div>
            ),
          }))}
          expandIconPosition='end'
        />
      ) : (
        <Empty description='No FAQs available for this product' />
      )}
    </div>
  )
}

export default ProductFAQ
