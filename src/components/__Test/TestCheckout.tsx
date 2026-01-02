// import ProductCard from '@/components/products/Cart'
// import { useGetAllProductQuery } from '@/redux/APIs/products/ProductsAPIs'
// import { IProduct } from '@/types/Common'
// import { Spin, Typography } from 'antd'

// const { Title, Paragraph } = Typography

// const HomeContent = () => {
//   const path = '/shopping/details/'
//   const { data, isLoading } = useGetAllProductQuery({})
//   const products = Array.isArray(data?.data) ? data.data : []

//   return (
//     <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
//       {/* Header with highlighted title */}
//       <div style={{ textAlign: 'center', marginBottom: '40px' }}>
//         <Title level={1} style={{ color: '#1f1f1f', marginBottom: '16px' }}>
//           Discover{' '}
//           <span style={{ color: '#1890ff', fontWeight: 'bolder' }}>
//             Exclusive
//           </span>{' '}
//           Collections
//         </Title>
//         <Paragraph
//           style={{
//             fontSize: '16px',
//             color: '#595959',
//             maxWidth: '600px',
//             margin: '0 auto',
//           }}
//         >
//           Explore our carefully curated selection of premium products designed
//           to elevate your lifestyle.
//         </Paragraph>
//       </div>

//       {/* All products section */}
//       {/* Product cart */}
//       <div>
//         {isLoading ? (
//           <div>
//             <Spin size='small' className='flex items-center justify-center' />
//           </div>
//         ) : (
//           <div className='cart-small-grid'>
//             {products.map((product: IProduct) => (
//               <div className='' key={product.id}>
//                 {' '}
//                 <ProductCard product={product} path={path} />
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default HomeContent
