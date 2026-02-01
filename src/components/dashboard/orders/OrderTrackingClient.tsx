'use client'

import { useGetSingleOrderGroupsQuery } from '@/redux/APIs/orderGroup/orderGroupApis'
import {
  CheckCircleFilled,
  ClockCircleOutlined,
  CloseCircleOutlined,
  DeploymentUnitOutlined,
  EnvironmentOutlined,
  LoadingOutlined,
  RollbackOutlined,
  SafetyCertificateOutlined,
  TransactionOutlined,
  TruckOutlined,
} from '@ant-design/icons'
import { Button, Result, Tag } from 'antd'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useMemo } from 'react'

// --- ১. স্মার্ট স্কেলিটন লোডার ---
const OrderTrackingSkeleton = () => (
  <div className="font-sans space-y-6 max-w-6xl mx-auto animate-pulse">
    <div className="flex justify-between items-end border-b border-gray-100 pb-5">
      <div className="space-y-2">
        <div className="h-4 bg-gray-100 w-32 rounded-sm" />
        <div className="flex gap-2">
          <div className="h-3 bg-gray-100 w-24 rounded-sm" />
          <div className="h-3 bg-gray-100 w-16 rounded-sm" />
        </div>
      </div>
      <div className="h-4 bg-gray-100 w-24 rounded-sm" />
    </div>
    <div className="bg-white border border-gray-50 rounded-sm py-10 px-6">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex flex-col items-center space-y-3">
            <div className="h-11 w-11 bg-gray-100 rounded-full" />
            <div className="h-2 bg-gray-100 w-14 rounded-sm" />
          </div>
        ))}
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white border border-gray-50 rounded-sm h-64 overflow-hidden" />
      <div className="space-y-6">
        <div className="bg-white border border-gray-50 p-5 rounded-sm h-32" />
        <div className="bg-gray-100 p-5 rounded-sm h-44" />
      </div>
    </div>
  </div>
)

const steps = [
  { id: 1, label: 'Pending', icon: <ClockCircleOutlined /> },
  { id: 2, label: 'Confirmed', icon: <SafetyCertificateOutlined /> },
  { id: 3, label: 'Processing', icon: <DeploymentUnitOutlined /> },
  { id: 4, label: 'Shipped', icon: <TruckOutlined /> },
  { id: 5, label: 'On Way', icon: <EnvironmentOutlined /> },
  { id: 6, label: 'Delivered', icon: <CheckCircleFilled /> },
]

const OrderTrackingClient = ({ orderId }: { orderId: string }) => {
  const {
    data: res,
    isLoading,
    isError,
  } = useGetSingleOrderGroupsQuery(orderId)

  const order = useMemo(() => res?.data || res, [res])
  const currentStatus = order?.status ?? 1
  const isSpecialStatus = [0, 7, 8].includes(currentStatus)

  // Calculations for Payment Summary
  const grandTotal = Number(order?.PaymentInfo?.[0]?.amount || 0)
  const shipping = Number(order?.shippingCost || 0)
  const subTotal = grandTotal - shipping

  const getSpecialInfo = () => {
    if (currentStatus === 0)
      return {
        label: 'Cancelled',
        color: '#ff4d4f',
        icon: <CloseCircleOutlined />,
      }
    if (currentStatus === 7)
      return { label: 'Returned', color: '#faad14', icon: <RollbackOutlined /> }
    if (currentStatus === 8)
      return {
        label: 'Refunded',
        color: '#8c8c8c',
        icon: <TransactionOutlined />,
      }
    return null
  }

  const special = getSpecialInfo()

  if (isLoading) return <OrderTrackingSkeleton />

  if (isError || !order) {
    return (
      <Result
        status="404"
        title="Order Not Found"
        extra={
          <Link href="/dashboard/orders">
            <Button size="small">Back to History</Button>
          </Link>
        }
      />
    )
  }

  return (
    <div className="font-sans antialiased space-y-6 max-w-6xl mx-auto pb-10">
      {/* ১. Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-100 pb-5 px-1">
        <div>
          <h2 className="text-[15px] font-black uppercase text-gray-900 leading-none">
            Order Tracking
          </h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-[11px] text-gray-400 font-bold uppercase">
              ID: #{order.uniqueId}
            </span>
            <Tag
              color="blue"
              className="text-[9px] font-black uppercase m-0 border-none rounded-sm px-2"
            >
              {order.paymentMethod}
            </Tag>
            <Tag
              color={order.paymentStatus === 'paid' ? 'green' : 'orange'}
              className="text-[9px] font-black uppercase m-0 border-none rounded-sm px-2"
            >
              {order.paymentStatus}
            </Tag>
          </div>
        </div>
        <div className="text-right leading-tight">
          <p className="text-[10px] text-gray-400 font-black uppercase">
            Expected Arrival
          </p>
          <p className="text-[12px] font-bold text-gray-800 mt-1">
            {new Date(order.expectedDeliveryDate).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </p>
        </div>
      </div>

      {/* ২. Special Alert */}
      {isSpecialStatus && special && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 p-4 rounded-sm bg-red-50/30 border border-red-100/50 text-red-500"
        >
          <span className="text-xl">{special.icon}</span>
          <div>
            <p className="text-[13px] font-black uppercase">
              Order {special.label}
            </p>
            <p className="text-[11px] opacity-80 font-medium">
              Processed as {special.label.toLowerCase()} by the system.
            </p>
          </div>
        </motion.div>
      )}

      {/* ৩. Visual Stepper */}
      <div
        className={`relative py-10 px-4 md:px-10 bg-white border border-gray-50 rounded-sm shadow-sm ${isSpecialStatus ? 'opacity-30 grayscale' : ''}`}
      >
        <div className="absolute top-[64px] left-20 right-20 h-[2px] bg-gray-50 hidden md:block">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${Math.min(((currentStatus - 1) / 5) * 100, 100)}%`,
            }}
            className="h-full bg-blue-600"
            transition={{ duration: 1.5, ease: 'circOut' }}
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-y-10 gap-x-4 relative z-10">
          {steps.map(step => (
            <div
              key={step.id}
              className="flex flex-col items-center text-center"
            >
              <motion.div
                className={`h-11 w-11 rounded-full flex items-center justify-center text-lg transition-all duration-500 border-2 ${currentStatus >= step.id ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-gray-100 text-gray-200'}`}
              >
                {currentStatus === step.id && step.id !== 6 ? (
                  <LoadingOutlined />
                ) : (
                  step.icon
                )}
              </motion.div>
              <div className="mt-3 space-y-1">
                <p
                  className={`text-[10px] font-black uppercase ${currentStatus >= step.id ? 'text-gray-900' : 'text-gray-300'}`}
                >
                  {step.label}
                </p>
                {currentStatus === step.id && (
                  <span className="inline-block text-[8px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-sm font-black uppercase">
                    Live
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ৪. Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table Area */}
        <div className="lg:col-span-2 bg-white border border-gray-50 rounded-sm overflow-hidden shadow-sm">
          <div className="p-4 border-b border-gray-50 bg-gray-50/30">
            <p className="text-[11px] font-black uppercase text-gray-800">
              Ordered Items
            </p>
          </div>
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 text-[9px] font-black text-gray-400 uppercase">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4 text-center">Qty</th>
                <th className="p-4 text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-[11px]">
              {order.products?.map((item: any) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 border border-gray-100 rounded-sm overflow-hidden bg-gray-50 flex-shrink-0">
                        <Image
                          src={item.product?.images?.[0] || '/placeholder.jpg'}
                          alt="p"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="leading-tight">
                        <p className="font-bold text-gray-800 uppercase line-clamp-1">
                          {item.product?.name}
                        </p>
                        <p className="text-[9px] text-gray-400 italic mt-0.5">
                          {item.product?.brand} • {item.product?.model}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center font-bold text-gray-500">
                    x{item.quantity}
                  </td>
                  <td className="p-4 text-right font-black text-gray-900">
                    {item.subtotal} {order.paymentCurrency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Info Area */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 p-5 rounded-sm shadow-sm">
            <p className="text-[10px] text-gray-400 font-black uppercase border-b border-gray-50 pb-2 mb-3">
              Delivery Address
            </p>
            <p className="text-[12px] font-bold text-gray-800 uppercase">
              {order?.address?.name}
            </p>
            <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
              {order?.address?.street}, {order?.address?.city},{' '}
              {order?.address?.zip}
            </p>
            <p className="text-[11px] font-bold text-blue-600 mt-3">
              {order?.address?.phone}
            </p>
          </div>

          <div className="bg-gray-900 p-5 rounded-sm text-white shadow-xl">
            <p className="text-[10px] text-gray-500 font-black uppercase border-b border-gray-800 pb-2 mb-4">
              Payment Summary
            </p>
            <div className="space-y-2.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-gray-400 uppercase">Subtotal</span>
                <span className="font-bold">
                  {subTotal.toFixed(2)} {order?.paymentCurrency}
                </span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-gray-400 uppercase">Shipping Fee</span>
                <span className="font-bold text-green-400">
                  {shipping > 0
                    ? `${shipping.toFixed(2)} ${order?.paymentCurrency}`
                    : 'FREE'}
                </span>
              </div>
              <div className="flex justify-between text-[11px] border-b border-gray-800 pb-2">
                <span className="text-gray-400 uppercase">Method</span>
                <span className="font-bold uppercase text-blue-400 italic">
                  {order?.paymentMethod}
                </span>
              </div>
              <div className="pt-1 flex justify-between items-end">
                <span className="text-[10px] font-black uppercase text-gray-400 leading-none">
                  Grand Total
                </span>
                <span className="text-lg font-black text-white leading-none">
                  {grandTotal.toFixed(2)}{' '}
                  <span className="text-[10px] text-blue-400 uppercase">
                    {order?.paymentCurrency}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderTrackingClient
