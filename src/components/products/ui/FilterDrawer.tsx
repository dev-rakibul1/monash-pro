'use client'

import { Drawer } from 'antd'
import React from 'react'

interface FilterDrawerProps {
  open: boolean
  onClose: () => void
}

const FilterDrawer: React.FC<FilterDrawerProps> = ({ open, onClose }) => {
  return (
    <Drawer
      title='Filter Options'
      closable={{ 'aria-label': 'Close Button' }}
      onClose={onClose}
      open={open}
      placement='left'
    >
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis
        ipsum veniam est officia eum illo! Consequatur laudantium ad corporis
        praesentium libero, magni, beatae quia dicta aliquam deserunt laborum
        facere alias.
      </p>
    </Drawer>
  )
}

export default FilterDrawer
