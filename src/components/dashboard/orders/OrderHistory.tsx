'use client'

import { useGetProfileQuery } from '@/redux/APIs/customers/customerAPIs'
import { useGetCustomerSelfOrdersQuery } from '@/redux/APIs/orderGroup/orderGroupApis'
import { Skeleton, Switch, Table, Tag } from 'antd'
import { motion } from 'framer-motion'
import { ChevronDown, Clock, Package, Truck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

const STATUS_MAP: Record<number, { label: string; color: string }> = {
  1: { label: 'Pending', color: 'orange' },
  2: { label: 'Confirmed', color: 'blue' },
  3: { label: 'Processing', color: 'purple' },
  4: { label: 'Shipped', color: 'cyan' },
  5: { label: 'On Way', color: 'magenta' },
  6: { label: 'Delivered', color: 'green' },
  0: { label: 'Cancelled', color: 'red' },
  7: { label: 'Returned', color: 'volcano' },
  8: { label: 'Refunded', color: 'default' },
}

const OrderHistory = () => {
  const [activeTab, setActiveTab] = useState<number | 'all'>('all')
  const [showProducts, setShowProducts] = useState(false)
  const [expandedRowKeys, setExpandedRowKeys] = useState<readonly React.Key[]>(
    [],
  )

  // API Integration
  const { data: profile, isLoading: profileLoading } = useGetProfileQuery({
    pollingInterval: 60000,
  })
  const customerId = profile?.data?.id
  const { data: orders, isLoading: ordersLoading } =
    useGetCustomerSelfOrdersQuery(customerId, { skip: !customerId })

  const isLoading = profileLoading || ordersLoading

  const filteredData = useMemo(() => {
    const list = Array.isArray(orders) ? orders : orders?.data || []
    return activeTab === 'all'
      ? list
      : list.filter((o: any) => o.status === activeTab)
  }, [orders, activeTab])

  useEffect(() => {
    if (showProducts)
      setExpandedRowKeys(filteredData.map((item: any) => item.id))
    else setExpandedRowKeys([])
  }, [showProducts, filteredData])

  const onExpand = (expanded: boolean, record: any) => {
    const keys = [...expandedRowKeys]
    if (expanded) keys.push(record.id)
    else {
      const index = keys.indexOf(record.id)
      if (index !== -1) keys.splice(index, 1)
    }
    setExpandedRowKeys(keys)
    if (keys.length === 0) setShowProducts(false)
  }

  const expandedRowRender = (record: any) => (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: 'circOut' }}
      className="bg-gray-50/30 p-3 rounded-sm border-x border-b border-gray-100/50 overflow-hidden"
    >
      <div className="space-y-2">
        {record.products?.map((item: any, idx: number) => (
          <div
            key={idx}
            className="flex items-center justify-between bg-white px-3 py-2 rounded-sm border border-gray-50 shadow-sm transition-colors hover:border-blue-100"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 border border-gray-100 rounded-sm overflow-hidden bg-gray-50 flex-shrink-0">
                <Image
                  src={item.product?.images?.[0] || '/placeholder.jpg'}
                  alt="p"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-[12px] font-bold text-gray-800 leading-tight uppercase">
                  {item.product?.name}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[9px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-sm font-bold uppercase">
                    {item.product?.brand || 'N/A'}
                  </span>
                  <span className="text-[9px] text-gray-400 font-medium italic">
                    Mod: {item.product?.model || 'Generic'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6 text-right">
              <div className="hidden sm:block">
                <p className="text-[8px] text-gray-400 font-black uppercase">
                  Unit
                </p>
                <p className="text-[11px] text-gray-600 font-bold">
                  ${item.priceAtPurchase}
                </p>
              </div>
              <div>
                <p className="text-[8px] text-gray-400 font-black uppercase">
                  Qty
                </p>
                <p className="text-[11px] text-gray-800 font-black">
                  x{item.quantity}
                </p>
              </div>
              <div className="min-w-[50px]">
                <p className="text-[8px] text-blue-400 font-black uppercase">
                  Total
                </p>
                <p className="text-[12px] text-blue-600 font-black">
                  ${item.subtotal}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )

  const columns = [
    {
      title: 'ORDER ID',
      dataIndex: 'uniqueId',
      width: 120,
      render: (id: string) => (
        <span className="text-[11px] font-bold text-gray-800 uppercase">
          {id}
        </span>
      ),
    },
    {
      title: 'DATE & TIME',
      dataIndex: 'createdAt',
      width: 150,
      render: (date: string) => {
        const d = new Date(date)
        return (
          <div className="flex flex-col leading-tight">
            <span className="text-[11px] font-bold text-gray-800">
              {d.toLocaleDateString('en-GB')}
            </span>
            <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1">
              <Clock size={10} className="text-blue-400" />
              {d.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true,
              })}
            </span>
          </div>
        )
      },
    },
    {
      title: 'PAYMENT',
      dataIndex: 'paymentMethod',
      width: 100,
      render: (m: string) => (
        <span className="text-[10px] font-bold text-gray-500 uppercase italic">
          {m}
        </span>
      ),
    },
    {
      title: 'TOTAL',
      width: 100,
      render: (_: any, record: any) => (
        <span className="text-[13px] font-black text-gray-900">
          ${record.PaymentInfo?.[0]?.amount || 0}
        </span>
      ),
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      width: 120,
      render: (s: number) => (
        <Tag
          color={STATUS_MAP[s]?.color}
          className="text-[10px] px-2 py-0 border-none uppercase font-black m-0 rounded-sm"
        >
          {STATUS_MAP[s]?.label}
        </Tag>
      ),
    },
    {
      title: 'TRACK',
      key: 'action',
      width: 50,
      render: (_: any, record: any) => (
        <Link
          href={`/dashboard/orders/order-tracking/${record.id}`}
          className="text-gray-300 hover:text-blue-600 transition-colors"
        >
          <Truck size={16} />
        </Link>
      ),
    },
  ]

  if (isLoading)
    return (
      <div className="p-4 space-y-4">
        <Skeleton active paragraph={{ rows: 8 }} />
      </div>
    )

  return (
    <div className="font-sans antialiased space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4">
        <div className="space-y-0.5">
          <h2 className="text-[15px] font-black uppercase text-gray-900 leading-none">
            Purchase History
          </h2>
          <p className="text-[10px] text-gray-400 font-bold uppercase">
            Order logs & tracking
          </p>
        </div>
        <div className="flex items-center gap-3 bg-gray-50/50 px-3 py-1.5 rounded-sm border border-gray-100">
          <label className="text-[10px] font-black text-gray-500 uppercase cursor-pointer flex items-center gap-2">
            <Package
              size={13}
              className={showProducts ? 'text-blue-600' : 'text-gray-300'}
            />{' '}
            Detailed View
          </label>
          <Switch
            size="small"
            checked={showProducts}
            onChange={setShowProducts}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 overflow-x-auto no-scrollbar border-b border-gray-50">
        <button
          onClick={() => setActiveTab('all')}
          className={`pb-2 text-[11px] font-bold uppercase transition-all border-b-2 whitespace-nowrap ${
            activeTab === 'all'
              ? 'border-gray-900 text-gray-900'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          All Orders
        </button>
        {Object.entries(STATUS_MAP).map(([key, value]) => (
          <button
            key={key}
            onClick={() => setActiveTab(Number(key))}
            className={`pb-2 text-[11px] font-bold uppercase transition-all border-b-2 whitespace-nowrap ${
              activeTab === Number(key)
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            {value.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-sm border border-gray-100 overflow-hidden shadow-sm">
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          size="small"
          expandable={{
            expandedRowRender,
            expandedRowKeys,
            onExpand,
            expandIcon: ({ expanded, onExpand, record }) => (
              <button
                onClick={e => onExpand(record, e)}
                className={`transition-all duration-300 ${expanded ? 'text-blue-600 rotate-180' : 'text-gray-300 hover:text-blue-400'}`}
              >
                <ChevronDown size={18} strokeWidth={2.5} />
              </button>
            ),
          }}
          pagination={{
            pageSize: 8,
            hideOnSinglePage: true,
            className: 'p-4 text-[11px] font-bold uppercase',
            showTotal: t => (
              <span className="text-gray-400">Total {t} Orders</span>
            ),
          }}
          scroll={{ x: 850 }}
          bordered={false}
        />
      </div>
    </div>
  )
}

export default OrderHistory
