'use client'

import { ENUM_USER_ROLE } from '@/lib/role'
import {
  BankOutlined,
  BookOutlined,
  BugOutlined,
  BulbOutlined,
  CameraOutlined,
  CarOutlined,
  ClockCircleOutlined,
  CoffeeOutlined,
  CrownOutlined,
  DesktopOutlined,
  EuroOutlined,
  FireOutlined,
  ForkOutlined,
  GiftOutlined,
  HeartOutlined,
  HomeOutlined,
  ManOutlined,
  MedicineBoxOutlined,
  MobileOutlined,
  ReadOutlined,
  ShoppingCartOutlined,
  ShoppingOutlined,
  SkinOutlined,
  SmileOutlined,
  SoundOutlined,
  SwapRightOutlined,
  TabletOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  TrophyOutlined,
  WomanOutlined,
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import { MenuDividerType } from 'antd/es/menu/interface'
import Link from 'next/link'

// =======================================================
// 1. TYPES AND INTERFACES
// =======================================================

type AntdMenuItem = Exclude<MenuProps['items'], undefined>[number]

type ObjectMenuItem = Exclude<AntdMenuItem, null | MenuDividerType>

type CustomMenuItem = ObjectMenuItem & {
  children?: CustomMenuItem[]
}

// interface CustomMenuItem extends AntdMenuItem {
//   children?: CustomMenuItem[]
// }

type IconType = React.ReactNode

interface Category {
  id: string
  name: string
  slug: string
  parentId: string | null
  level: number
  isActive: boolean
  createdAt: string
  updatedAt: string
  products: Array<{ id: string; name: string; slug: string }>
  parent?: Category | null
  children?: Category[]
}

type Role = (typeof ENUM_USER_ROLE)[keyof typeof ENUM_USER_ROLE]

// =======================================================
// 2. ICON MAP (No Changes)
// =======================================================

const iconMap: Record<string, IconType> = {
  // Core Categories
  electronics: <ThunderboltOutlined />,
  mobile: <MobileOutlined />,
  watch: <ClockCircleOutlined />,
  fashion: <GiftOutlined />,
  sports: <TrophyOutlined />,
  cloth: <SkinOutlined />,
  jewellery: <CrownOutlined />,
  furniture: <ShoppingOutlined />,
  appliances: <FireOutlined />,
  books: <BookOutlined />,
  automotive: <CarOutlined />,
  health: <MedicineBoxOutlined />,
  beauty: <SmileOutlined />,
  toys: <TrophyOutlined />,
  outdoors: <HeartOutlined />,
  pets: <BugOutlined />,

  // Sub-Categories / Specific Items
  smartphones: <MobileOutlined />,
  laptops: <DesktopOutlined />,
  tablets: <TabletOutlined />,
  cameras: <CameraOutlined />,
  headphones: <SoundOutlined />,
  audio: <SoundOutlined />,
  tvs: <DesktopOutlined />,
  gaming: <TrophyOutlined />,
  drones: <ThunderboltOutlined />,
  wearables: <ClockCircleOutlined />,
  accessories: <ShoppingOutlined />,

  // Fashion / Apparel
  menswear: <ManOutlined />,
  womenswear: <WomanOutlined />,
  shoes: <SkinOutlined />,
  bags: <GiftOutlined />,
  apparel: <SkinOutlined />,
  clothing: <SkinOutlined />,
  dresses: <WomanOutlined />,
  shirts: <ManOutlined />,
  tshirts: <ManOutlined />,
  jackets: <SkinOutlined />,
  sweaters: <SkinOutlined />,
  cosmetics: <SmileOutlined />,
  skincare: <SmileOutlined />,
  fragrances: <GiftOutlined />,

  // Home & Kitchen
  kitchen: <ForkOutlined />,
  decor: <BulbOutlined />,
  lighting: <BulbOutlined />,
  bedding: <HomeOutlined />,
  bathroom: <HomeOutlined />,
  storage: <BankOutlined />,
  dining: <ForkOutlined />,
  cookware: <ForkOutlined />,
  tools: <ToolOutlined />,
  hardware: <ToolOutlined />,
  gardening: <ToolOutlined />,
  homeimprovement: <ToolOutlined />,

  // Books & Media
  fiction: <ReadOutlined />,
  nonfiction: <ReadOutlined />,
  textbooks: <ReadOutlined />,
  movies: <CameraOutlined />,
  music: <SoundOutlined />,
  comics: <ReadOutlined />,
  magazines: <ReadOutlined />,

  // Sports & Outdoors
  fitness: <TrophyOutlined />,
  yoga: <TrophyOutlined />,
  running: <TrophyOutlined />,
  camping: <HeartOutlined />,
  cycling: <CarOutlined />,
  fishing: <TrophyOutlined />,

  // Kids & Baby
  babygear: <GiftOutlined />,
  kidsclothing: <SkinOutlined />,
  diapers: <MedicineBoxOutlined />,
  strollers: <CarOutlined />,

  // Food & Beverages
  groceries: <ShoppingOutlined />,
  coffee: <CoffeeOutlined />,
  tea: <CoffeeOutlined />,
  snacks: <ShoppingOutlined />,
  beverages: <ShoppingOutlined />,

  // Services / Other
  insurance: <EuroOutlined />,
  realestate: <BankOutlined />,
  education: <ReadOutlined />,
  travel: <CarOutlined />,
  business: <TeamOutlined />,
  office: <DesktopOutlined />,

  // Fallback
  default: <ShoppingOutlined />,
}

// =======================================================
// 3. CORE LOGIC FUNCTIONS
// =======================================================

/**
 * Applies active state styling directly to the category name span.
 * This styling is only for text color/boldness, Ant Design handles the selection bar.
 */
const getLabelStyle = (
  pathname: string,
  path: string,
  categoryName: string
) => {
  // Check for exact match or if pathname starts with path (for nested routes)
  // This is now redundant since Ant Design's Menu handles highlighting via selectedKeys,
  // but we keep the logic to ensure the text remains bold on nested routes.
  const isActive =
    pathname === path || (pathname.startsWith(path) && path !== '/')
  const activeClass = isActive
    ? 'font-bold text-blue-600'
    : 'text-gray-900 hover:text-blue-600'

  return (
    <span className={`transition-colors ${activeClass}`}>{categoryName}</span>
  )
}

// Tree build function (No change)
const buildCategoryTree = (categories: Category[]): Category[] => {
  const map: Record<string, Category> = {}
  const roots: Category[] = []

  categories.forEach((cat) => {
    map[cat.id] = { ...cat, children: [] }
  })

  categories.forEach((cat) => {
    if (cat.parentId && map[cat.parentId]) {
      map[cat.parentId].children?.push(map[cat.id])
    } else if (!cat.parentId) {
      roots.push(map[cat.id])
    }
  })

  return roots
}

// Path generation function (No change)
const getCategoryPath = (
  category: Category,
  categories: Category[]
): string => {
  const path: string[] = [category.slug]
  let current = category

  while (current.parentId) {
    const parent = categories.find((cat) => cat.id === current.parentId)
    if (parent) {
      path.unshift(parent.slug)
      current = parent
    } else {
      break
    }
  }

  return `/categories/${path.join('/')}`
}

// Menu item build function (Stable Version)
const buildMenuItems = (
  categories: Category[],
  role: Role,
  allCategories: Category[],
  currentPathname: string
): CustomMenuItem[] => {
  return categories
    .filter((cat) => cat.isActive)
    .map((cat) => {
      const icon = iconMap[cat.slug.toLowerCase()] || iconMap.default
      const path = getCategoryPath(cat, allCategories)

      const hasChildren = cat.children && cat.children.length > 0

      // Simple Link wrapping the styled label for stability
      const labelContent: React.ReactNode = (
        <Link href={path}>
          {getLabelStyle(currentPathname, path, cat.name)}
        </Link>
      )

      // Define the base menu item
      const itemBase: AntdMenuItem = {
        label: labelContent,
        key: path,
        icon,
      }

      const item: CustomMenuItem = itemBase as CustomMenuItem

      if (hasChildren) {
        // Recursively build children
        item.children = buildMenuItems(
          cat.children!,
          role,
          allCategories,
          currentPathname
        ).map((child) => ({
          ...child,
          // Use SwapRightOutlined for all sub-menu items
          icon: <SwapRightOutlined />,
        })) as CustomMenuItem[]
      }

      return item
    }) as CustomMenuItem[]
}

// =======================================================
// 4. MAIN EXPORT FUNCTION (FIXED DEFAULT LINKS)
// =======================================================

const sidebarItems = (
  role: Role = ENUM_USER_ROLE.VISITOR,
  categories: Category[] = [],
  currentPathname: string = '/'
) => {
  const categoryTree = buildCategoryTree(categories)
  const dynamicItems = buildMenuItems(
    categoryTree,
    role,
    categories,
    currentPathname
  )

  const homePath = '/'
  const shoppingPath = '/shoping'

  const defaultHomePage: CustomMenuItem[] = [
    {
      label: (
        <Link href={homePath}>
          {getLabelStyle(currentPathname, homePath, 'Home')}
        </Link>
      ),
      key: homePath,
      icon: <HomeOutlined />,
    } as CustomMenuItem,
    {
      label: (
        <Link href={shoppingPath}>
          {getLabelStyle(currentPathname, shoppingPath, 'Shopping')}
        </Link>
      ),
      key: shoppingPath,
      icon: <ShoppingCartOutlined />,
    } as CustomMenuItem,
  ]

  let items: CustomMenuItem[] = [...defaultHomePage, ...dynamicItems]

  // Role-based filtering logic (kept as is)
  if (role === ENUM_USER_ROLE.VISITOR) {
    items = [
      ...defaultHomePage,
      ...dynamicItems.filter((item) =>
        categories.some(
          (cat) =>
            getCategoryPath(cat, categories) === item.key &&
            cat.products.length > 0
        )
      ),
    ]
  } else if (
    role === ENUM_USER_ROLE.ADMIN ||
    role === ENUM_USER_ROLE.SUPER_ADMIN
  ) {
    items = [...defaultHomePage, ...dynamicItems]
  } else if (role === ENUM_USER_ROLE.MODERATOR) {
    items = [...defaultHomePage, ...dynamicItems.slice(0, 7)]
  }

  // Handle case with no categories
  if (dynamicItems.length === 0) {
    items.push({
      label: 'No Categories Available',
      key: '/no-categories',
      icon: <ShoppingOutlined />,
      disabled: true,
    } as CustomMenuItem)
  }

  return items as MenuProps['items']
}

export default sidebarItems
