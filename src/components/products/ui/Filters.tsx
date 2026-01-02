import { cate } from '@/constant/constant'
import { Checkbox, Collapse } from 'antd'
import { useState } from 'react'

const { Panel } = Collapse

// Fake data (paste the array above here, without products)

// Interface for category
interface Category {
  id: string
  name: string
  nameBangla: string
  slug: string
  parentId: string | null
  level: number
  isActive: boolean
  createdAt: string
  updatedAt: string
  parent?: Category | null
  children?: Category[] // Added for tree structure
}

// Function to build tree from flat list
const buildCategoryTree = (categories: Category[]): Category[] => {
  const categoryMap: { [key: string]: Category } = {}
  const roots: Category[] = []

  // Create map and add children array
  categories.forEach((cat) => {
    categoryMap[cat.id] = { ...cat, children: [] }
  })

  // Build tree
  categories.forEach((cat) => {
    if (cat.parentId) {
      const parent = categoryMap[cat.parentId]
      if (parent) {
        parent.children!.push(categoryMap[cat.id])
      }
    } else {
      roots.push(categoryMap[cat.id])
    }
  })

  return roots
}

// Recursive component for nested collapse
const NestedCategoryPanel: React.FC<{
  category: Category
  onFilterChange: (categoryId: string, checked: boolean) => void
}> = ({ category, onFilterChange }) => {
  const hasChildren = category.children && category.children.length > 0

  return (
    <Collapse accordion>
      <Panel header={category.nameBangla} key={category.id}>
        {/* Checkbox for this category */}
        <Checkbox
          onChange={(e) => onFilterChange(category.id, e.target.checked)}
        >
          {category.nameBangla} (ফিল্টার করুন)
        </Checkbox>

        {/* Render children recursively */}
        {hasChildren && (
          <div style={{ marginLeft: 20 }}>
            {category.children!.map((child) => (
              <NestedCategoryPanel
                key={child.id}
                category={child}
                onFilterChange={onFilterChange}
              />
            ))}
          </div>
        )}
      </Panel>
    </Collapse>
  )
}

// Main Component
const CategoryFilterAccordion: React.FC = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  console.log(selectedCategories)

  const handleFilterChange = (categoryId: string, checked: boolean) => {
    setSelectedCategories((prev) =>
      checked ? [...prev, categoryId] : prev.filter((id) => id !== categoryId)
    )
    // Here, trigger product filter logic (e.g., API call with selectedCategories)
    //console.log('Selected Categories:', selectedCategories)
  }

  const categoryTree = buildCategoryTree(cate)

  return (
    <div
      style={{
        maxWidth: 400,
        margin: '20px auto',
        fontFamily: 'Noto Sans Bengali, sans-serif',
      }}
    >
      <h2>ক্যাটাগরি ফিল্টার</h2>
      {categoryTree.map((root) => (
        <NestedCategoryPanel
          key={root.id}
          category={root}
          onFilterChange={handleFilterChange}
        />
      ))}
    </div>
  )
}

export default CategoryFilterAccordion
