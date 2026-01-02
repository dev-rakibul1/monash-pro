import { cate } from '@/constant/constant'
import { Checkbox, Collapse, Slider } from 'antd'
import Filters from './Filters'

type IProps = {
  priceRange: [number, number]
  setPriceRange: (value: [number, number]) => void
}

const Aside = ({ priceRange, setPriceRange }: IProps) => {
  const data = [
    {
      title: 'Brands',
      items: [
        { name: 'Apple', description: '' },
        { name: 'Goald', description: '' },
      ],
    },
    {
      title: 'Materials',
      items: [
        { name: 'Material', description: '' },
        { name: 'Wood', description: '' },
      ],
    },
  ]

  return (
    <div>
      <h3 style={{ padding: '10px', textAlign: 'center' }}>Filter Products</h3>

      <div style={{ marginBottom: 20 }}>
        <p>Price Range</p>
        <Slider
          range
          min={0}
          max={500000}
          step={50}
          value={priceRange}
          onChange={(value) => setPriceRange(value as [number, number])}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      <Collapse accordion size='small' expandIconPosition='end'>
        {data.map((group, index) => (
          <Collapse.Panel
            header={group.title}
            key={index}
            style={{ fontWeight: 600 }}
          >
            {group.items.map((item, idx) => (
              <div key={idx} style={{ marginBottom: 8, fontWeight: 400 }}>
                <Checkbox>{item.name}</Checkbox>
              </div>
            ))}
          </Collapse.Panel>
        ))}
      </Collapse>
      {/* @ts-ignore */}
      <Filters categories={cate} />
    </div>
  )
}

export default Aside
