'use client'

import { useGetOrderAllGroupQuery } from '@/redux/APIs/orderGroup/orderGroupApis'
import { Skeleton, Switch, Table, Tag } from 'antd'
import { motion } from 'framer-motion'
import { ChevronDown, Clock, Eye, Package } from 'lucide-react'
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

  const { data, isLoading } = useGetOrderAllGroupQuery({
    pollingInterval: 60000,
  })

  const filteredData = useMemo(() => {
    const list = Array.isArray(data) ? data : data?.data || []
    return activeTab === 'all'
      ? list
      : list.filter((o: any) => o.status === activeTab)
  }, [data, activeTab])

  useEffect(() => {
    if (showProducts) {
      setExpandedRowKeys(filteredData.map((item: any) => item.id))
    } else {
      setExpandedRowKeys([])
    }
  }, [showProducts, filteredData])

  const onExpand = (expanded: boolean, record: any) => {
    const keys = [...expandedRowKeys]
    if (expanded) {
      keys.push(record.id)
    } else {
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
      className="bg-gray-50/40 p-3 rounded-sm border-x border-b border-gray-100/50 overflow-hidden"
    >
      <div className="grid grid-cols-1 gap-2">
        {record.products?.map((item: any, idx: number) => (
          <div
            key={idx}
            className="flex items-center justify-between bg-white px-3 py-2 rounded-sm border border-gray-100 hover:border-blue-100 transition-all duration-300 shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 border border-gray-100 rounded-sm overflow-hidden bg-gray-50">
                <Image
                  src={item.product?.images?.[0] || '/placeholder.jpg'}
                  alt="product"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-0.5">
                <p className="text-[11px] font-bold text-gray-800 uppercase tracking-tight leading-none">
                  {item.product?.name}
                </p>
                <div className="flex items-center gap-2 mt-1">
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
                <p className="text-[10px] text-gray-600 font-bold">
                  ${item.priceAtPurchase}
                </p>
              </div>
              <div>
                <p className="text-[8px] text-gray-400 font-black uppercase">
                  Qty
                </p>
                <p className="text-[10px] text-gray-800 font-black">
                  x{item.quantity}
                </p>
              </div>
              <div className="min-w-[50px]">
                <p className="text-[8px] text-blue-400 font-black uppercase">
                  Total
                </p>
                <p className="text-[11px] text-blue-600 font-black">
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
      width: 130,
      render: (id: string) => (
        <span className="text-[10px] font-bold text-gray-800 uppercase tracking-tighter">
          {id}
        </span>
      ),
    },
    {
      title: 'DATE & TIME', // Title updated
      dataIndex: 'createdAt',
      width: 160, // Width increased for time
      render: (date: string) => {
        const d = new Date(date)
        return (
          <div className="flex flex-col leading-tight">
            <span className="text-[10px] font-bold text-gray-800">
              {d.toLocaleDateString('en-GB')}
            </span>
            <span className="text-[9px] text-gray-400 font-medium flex items-center gap-1">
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
        <span className="text-[11px] font-black text-gray-900">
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
          className="text-[9px] px-2 py-0 border-none uppercase font-black m-0 rounded-sm"
        >
          {STATUS_MAP[s]?.label}
        </Tag>
      ),
    },
    {
      title: '',
      key: 'action',
      align: 'right' as const,
      width: 60,
      render: (_: any, record: any) => (
        <Link
          href={`/dashboard/orders/${record.id}`}
          className="p-1.5 hover:bg-blue-50 rounded-full transition-all duration-300 inline-block text-gray-300 hover:text-blue-600"
        >
          <Eye size={15} />
        </Link>
      ),
    },
  ]

  if (isLoading)
    return <Skeleton active paragraph={{ rows: 12 }} className="p-6 mt-4" />

  return (
    <div className="font-sans antialiased space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="space-y-1">
          <h2 className="text-[16px] font-black uppercase tracking-tighter text-gray-900">
            Purchase History
          </h2>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            Detailed order tracking & logs
          </p>
        </div>
        <div className="flex items-center gap-3 bg-gray-50/50 px-4 py-2 rounded-sm border border-gray-100">
          <label className="text-[10px] font-black text-gray-500 uppercase cursor-pointer select-none flex items-center gap-2">
            <Package
              size={14}
              className={showProducts ? 'text-blue-600' : 'text-gray-300'}
            />
            Detailed View
          </label>
          <Switch
            size="small"
            checked={showProducts}
            onChange={setShowProducts}
          />
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto no-scrollbar border-b border-gray-50">
        <button
          onClick={() => setActiveTab('all')}
          className={`pb-3 text-[10px] font-bold uppercase tracking-widest transition-all border-b-2 whitespace-nowrap ${
            activeTab === 'all'
              ? 'border-gray-900 text-gray-900'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          Overview
        </button>
        {Object.entries(STATUS_MAP).map(([key, value]) => (
          <button
            key={key}
            onClick={() => setActiveTab(Number(key))}
            className={`pb-3 text-[10px] font-bold uppercase tracking-widest transition-all border-b-2 whitespace-nowrap ${
              activeTab === Number(key)
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            {value.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-sm border border-gray-100 overflow-hidden shadow-sm">
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          size="small"
          expandable={{
            expandedRowRender,
            expandedRowKeys: expandedRowKeys,
            onExpand: onExpand,
            expandIcon: ({ expanded, onExpand, record }) => (
              <button
                onClick={e => onExpand(record, e)}
                className={`transition-all duration-300 transform ${
                  expanded
                    ? 'text-blue-600 rotate-180'
                    : 'text-gray-300 hover:text-blue-400'
                }`}
              >
                <ChevronDown size={16} strokeWidth={3} />
              </button>
            ),
          }}
          pagination={{
            pageSize: 10,
            hideOnSinglePage: true,
            className: 'p-4 text-[10px] font-bold uppercase tracking-tight',
            showTotal: total => (
              <span className="text-gray-400">Total {total} Orders Found</span>
            ),
          }}
          scroll={{ x: 800 }}
          bordered={false}
        />
      </div>
    </div>
  )
}

export default OrderHistory
