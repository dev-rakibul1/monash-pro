export enum TagTypes {
  user = 'user',
  login = 'login',
  addToCart = 'addToCart',
  products = 'products',
  customer = 'customer',
  categories = 'categories',
  visitor = 'visitor',
  address = 'address',
  order = 'order',
  slider = 'slider',
  forgotPassword = 'forgotPassword',
  brands = 'brands',
}

export const TagTypesList = [
  TagTypes.user,
  TagTypes.login,
  TagTypes.addToCart,
  TagTypes.products,
  TagTypes.categories,
  TagTypes.customer,
  TagTypes.visitor,
  TagTypes.address,
  TagTypes.order,
  TagTypes.slider,
  TagTypes.forgotPassword,
  TagTypes.brands,
] as const
