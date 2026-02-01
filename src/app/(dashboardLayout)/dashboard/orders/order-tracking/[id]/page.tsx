// page.tsx (Server Component)

import OrderTrackingClient from '@/components/dashboard/orders/OrderTrackingClient'

export default async function OrderTrackingPage({
  params,
}: {
  params: { id: string }
}) {
  // উদাহরণস্বরূপ: এখানে আপনি API থেকে অর্ডারের ডেটা নিয়ে আসবেন
  // const order = await getOrderAction(params.id)

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <OrderTrackingClient orderId={params.id} />
    </div>
  )
}
