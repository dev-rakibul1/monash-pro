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

// --- ১. স্মার্ট স্কেলিটন লোডার (ফন্ট সাইজের সাথে সামঞ্জস্যপূর্ণ) ---
const OrderTrackingSkeleton = () => (
  <div className="font-sans space-y-6 max-w-6xl mx-auto animate-pulse">
    <div className="flex justify-between items-end border-b border-gray-100 pb-5 px-1">
      <div className="space-y-2">
        <div className="h-5 bg-gray-100 w-40 rounded-sm" />
        <div className="flex gap-2">
          <div className="h-4 bg-gray-100 w-24 rounded-sm" />
          <div className="h-4 bg-gray-100 w-16 rounded-sm" />
        </div>
      </div>
      <div className="h-5 bg-gray-100 w-24 rounded-sm" />
    </div>
    <div className="bg-white border border-gray-50 rounded-sm py-10 px-6">
      <div className="grid grid-cols-2 md:grid-cols-7 gap-8">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="flex flex-col items-center space-y-3">
            <div className="h-11 w-11 bg-gray-100 rounded-full" />
            <div className="h-3 bg-gray-100 w-16 rounded-sm" />
          </div>
        ))}
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white border border-gray-50 rounded-sm h-72 overflow-hidden" />
      <div className="space-y-6">
        <div className="bg-white border border-gray-50 p-5 rounded-sm h-36" />
        <div className="bg-gray-100 p-5 rounded-sm h-48" />
      </div>
    </div>
  </div>
)

const steps = [
  { id: 0, label: 'Cancelled', icon: <CloseCircleOutlined /> },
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
            <Button size="middle">Back to History</Button>
          </Link>
        }
      />
    )
  }

  return (
    <div className="font-sans antialiased space-y-6 max-w-6xl mx-auto pb-10 px-4 md:px-0 text-gray-800">
      {/* ১. Header (Slightly larger) */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-100 pb-5 px-1">
        <div>
          <h2 className="text-[17px] font-black uppercase text-gray-900 leading-none">
            Order Tracking
          </h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-[12px] text-gray-500 font-bold uppercase">
              ID: #{order.uniqueId}
            </span>
            <Tag
              color="blue"
              className="text-[10px] font-black uppercase m-0 border-none rounded-sm px-2 py-0.5"
            >
              {order.paymentMethod}
            </Tag>
            <Tag
              color={order.paymentStatus === 'paid' ? 'green' : 'orange'}
              className="text-[10px] font-black uppercase m-0 border-none rounded-sm px-2 py-0.5"
            >
              {order.paymentStatus}
            </Tag>
          </div>
        </div>
        <div className="text-right leading-tight">
          <p className="text-[11px] text-gray-400 font-bold uppercase">
            Expected Arrival
          </p>
          <p className="text-[13px] font-bold text-gray-900 mt-1">
            {new Date(order.expectedDeliveryDate).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </p>
        </div>
      </div>

      {/* ২. Stepper UI (Adjusted text size) */}
      <div className="relative py-10 px-4 md:px-10 bg-white border border-gray-50 rounded-sm shadow-sm">
        <div className="absolute top-[64px] left-20 right-20 h-[2px] bg-gray-50 hidden md:block">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width:
                currentStatus === 0
                  ? '0%'
                  : `${((currentStatus - 1) / 5) * 100}%`,
            }}
            className={`h-full ${currentStatus === 0 ? 'bg-red-500' : 'bg-blue-600'}`}
            transition={{ duration: 1.5 }}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-7 gap-y-10 gap-x-4 relative z-10">
          {steps.map(step => {
            const isCancelledState = currentStatus === 0 && step.id === 0
            const isCompleted =
              currentStatus !== 0 && currentStatus >= step.id && step.id !== 0
            const isCurrent = currentStatus === step.id

            return (
              <div
                key={step.id}
                className="flex flex-col items-center text-center"
              >
                <motion.div
                  className={`h-11 w-11 rounded-full flex items-center justify-center text-xl transition-all duration-500 border-2 ${isCancelledState ? 'bg-red-500 border-red-500 text-white shadow-lg' : isCompleted ? 'bg-blue-600 border-blue-600 text-white shadow-md' : isCurrent ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-100 text-gray-200'}`}
                >
                  {isCurrent && step.id !== 6 && step.id !== 0 ? (
                    <LoadingOutlined />
                  ) : (
                    step.icon
                  )}
                </motion.div>
                <div className="mt-3 space-y-1">
                  <p
                    className={`text-[11px] font-bold uppercase ${isCancelledState ? 'text-red-500' : isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-300'}`}
                  >
                    {step.label}
                  </p>
                  {isCurrent && (
                    <span
                      className={`inline-block text-[9px] px-2 py-0.5 rounded-sm font-black uppercase ${step.id === 0 ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-600'}`}
                    >
                      Live
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ৩. Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ordered Items Table */}
        <div className="lg:col-span-2 bg-white border border-gray-50 rounded-sm overflow-hidden shadow-sm">
          <div className="p-4 border-b border-gray-50 bg-gray-50/30">
            <p className="text-[12px] font-black uppercase text-gray-800">
              Ordered Items
            </p>
          </div>
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 text-[10px] font-black text-gray-500 uppercase">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4 text-center">Qty</th>
                <th className="p-4 text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-[12px]">
              {order.products?.map((item: any) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 border border-gray-100 rounded-sm overflow-hidden bg-gray-50 flex-shrink-0">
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
                        <p className="text-[10px] text-gray-400 italic mt-1">
                          {item.product?.brand} • {item.product?.model}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center font-bold text-gray-600">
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

        {/* Sidebar Info Area */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 p-5 rounded-sm shadow-sm">
            <p className="text-[11px] text-gray-400 font-bold uppercase border-b border-gray-50 pb-2 mb-3">
              Delivery To
            </p>
            <p className="text-[13px] font-bold text-gray-800 uppercase">
              {order?.address?.name}
            </p>
            <p className="text-[12px] text-gray-500 mt-1.5 leading-relaxed">
              {order?.address?.street}, {order?.address?.city},{' '}
              {order?.address?.zip}
            </p>
            <p className="text-[12px] font-bold text-blue-600 mt-3">
              {order?.address?.phone}
            </p>
          </div>

          <div className="bg-gray-900 p-5 rounded-sm text-white shadow-xl">
            <p className="text-[11px] text-gray-500 font-bold uppercase border-b border-gray-800 pb-2 mb-4">
              Payment Summary
            </p>
            <div className="space-y-3">
              <div className="flex justify-between text-[12px]">
                <span className="text-gray-400 uppercase font-medium">
                  Subtotal
                </span>
                <span className="font-bold">
                  {subTotal.toFixed(2)} {order?.paymentCurrency}
                </span>
              </div>
              <div className="flex justify-between text-[12px]">
                <span className="text-gray-400 uppercase font-medium">
                  Shipping
                </span>
                <span className="font-bold text-green-400">
                  {shipping > 0
                    ? `${shipping.toFixed(2)} ${order?.paymentCurrency}`
                    : 'FREE'}
                </span>
              </div>
              <div className="flex justify-between text-[12px] border-b border-gray-800 pb-3">
                <span className="text-gray-400 uppercase font-medium">
                  Method
                </span>
                <span className="font-bold uppercase text-blue-400 italic">
                  {order?.paymentMethod}
                </span>
              </div>
              <div className="pt-1 flex justify-between items-end">
                <span className="text-[11px] font-black uppercase text-gray-400">
                  Grand Total
                </span>
                <span className="text-[19px] font-black text-white leading-none">
                  {grandTotal.toFixed(2)}{' '}
                  <span className="text-[11px] text-blue-400 uppercase">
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
