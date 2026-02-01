import OrderTrackingClient from '@/components/dashboard/orders/OrderTrackingClient'

export default async function OrderTrackingPage({
  params,
}: {
  params: { id: string }
}) {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <OrderTrackingClient orderId={params.id} />
    </div>
  )
}
