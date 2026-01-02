// 'use client'

// import { useGetAllProductsQuery } from '@/redux/BaseQuery'
// import { IProduct } from '@/types/type.product'
// import { Spin } from 'antd'
// import ProductCard from '../products/Cart'
// import SectionTItle from '../shared/sectionTitle/SectionTItle'

// const HomeProductListCart = () => {
//   const { data, isLoading } = useGetAllProductsQuery({
//     pollingInterval: 30000,
//   })

//   return (
//     <div>
//       <div className='box-container mt-80'>
//         {/* section title */}
//         <SectionTItle
//           title='Grab the best deal on'
//           titleColor='Smartphones'
//           btn='View'
//         />
//         <div className='cart-grid'>
//           {isLoading ? (
//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 height: '100vh',
//               }}
//             >
//               <Spin size='small' className='flex items-center justify-center' />
//             </div>
//           ) : (
//             data?.data?.map((product: IProduct) => (
//               <ProductCard key={product.id} product={product} />
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default HomeProductListCart
