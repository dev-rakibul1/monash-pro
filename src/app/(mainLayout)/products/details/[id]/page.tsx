import ProductDetailsCom from '@/components/productDetails/ProductDetails'

type IProps = {
  params: Promise<{
    id: string
  }>
}

const ProductDetails = async ({ params }: IProps) => {
  const { id } = await params

  return (
    <div>
      <ProductDetailsCom id={id} />
    </div>
  )
}

export default ProductDetails
