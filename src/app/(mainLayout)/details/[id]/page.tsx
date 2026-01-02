import HomeDetails from '@/components/home/homeDetails/HomeDetails'

type IProps = {
  params: Promise<{
    id: string
  }>
}

const HomeProductDetails = async ({ params }: IProps) => {
  const { id } = await params

  return (
    <div>
      <HomeDetails id={id} />
    </div>
  )
}

export default HomeProductDetails

// 'use client'

// import HomeProductDetailsPage from '@/components/home/HomeProductDetails'
// import { useGetSingleProductQuery } from '@/redux/APIs/products/ProductsAPIs'
// import { IProduct } from '@/types/type.product'
// import { Spin } from 'antd'
// import HomeDetails from '@/components/home/homeDetails/HomeDetails'

// type IProps = {
//   params: Promise<{
//     id: string
//   }>
// }

// const HomeProductDetails = async ({ params }: IProps) => {
//   const { id } = await params

//   const { data, isLoading } = useGetSingleProductQuery(id)

//   const product = data?.data as IProduct

//   return (
//     <div className="box-container">
//       {isLoading ? (
//         <div
//           style={{
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'center',
//             height: '100vh',
//           }}
//         >
//           <Spin size="small" />
//         </div>
//       ) : (
//         <HomeProductDetailsPage product={product} />
//       )}
//     </div>
//   )
// }

// export default HomeProductDetails
