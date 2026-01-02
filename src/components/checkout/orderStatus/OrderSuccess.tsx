'use client'

import { Variant } from '@/types/base'
import { ICustomer } from '@/types/Common'
import { useNotification } from '@/utils/Notify'
import { getRTKErrorMessage } from '@/utils/rtkError'
import {
  DownloadOutlined,
  FileTextOutlined,
  PrinterOutlined,
} from '@ant-design/icons'
import { Button, Card, message, Space, Table, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import Image from 'next/image'
import React, { useMemo, useRef } from 'react'

/** Interfaces */
interface IOrderProduct {
  id: string
  orderId: string
  productId: string
  quantity: number
  priceAtPurchase: number
  variant?: Variant
  subtotal: number
  discountAmount?: number | null
  discountPct?: number | null
  product?: {
    id: string
    name?: string | null
    brand?: string | null
    model?: string | null
    thumbnail?: string | null
    images?: string[]
  }
}

interface IEnrichedProduct extends IOrderProduct {
  key: string
  perItemDiscount: number
  perItemDiscountPct: number | null
  total: number
}

interface APIOrderGroup {
  id: string
  uniqueId?: string
  status?: number
  expectedDeliveryDate?: string | null
  paymentMethod?: string | null
  paymentStatus?: string | null
  transactionId?: string | null
  paymentAmount?: number | null
  paymentCurrency?: string | null
  shippingCost?: number | null
  discountAmount?: number | null
  discountPct?: number | null
  shippingFullName?: string
  shippingPhone?: string
  shippingStreet?: string
  shippingCity?: string
  shippingPostalCode?: string
  shippingCountry?: string
  note?: string | null
  createdAt?: string
  updatedAt?: string
  products?: IOrderProduct[]
  address?: {
    name?: string
    phone?: string
    street?: string
    city?: string
    zip?: string
  }
  PaymentInfo?: Array<{
    id: string
    method?: string
    status?: string
    transactionId?: string | null
    amount?: number | null
    currency?: string | null
    orderId?: string
  }>
  customer?: ICustomer
}

interface APIEnvelope {
  statusCode?: number
  success: boolean
  message?: string
  data: APIOrderGroup
}

interface OrderTotals {
  totalQuantity: number
  itemsTotal: number
  totalItemDiscounts: number
  orderLevelDiscount: number
  totalDiscount: number
  shipping: number
  grand: number
  paid: number
  due: number
}

const { Title, Text } = Typography
const LOGO_PATH = '/mnt/data/order info.png'

const formatCurrency = (v?: number | null): string => {
  const n = Number(v ?? 0)
  return n.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

const OrderSuccessInvoice: React.FC<{ response: APIEnvelope }> = ({
  response,
}) => {
  const printableRef = useRef<HTMLDivElement | null>(null)
  const { openNotification } = useNotification()
  const order = response?.data

  // 1. Enrich items with calculations (Logic moved inside to fix ESLint warning)
  const enrichedItems = useMemo<IEnrichedProduct[]>(() => {
    const products = order?.products ?? []
    return products.map(it => {
      const subtotal = Number(it.subtotal ?? it.priceAtPurchase ?? 0)
      const pct =
        typeof it.discountPct === 'number' ? Number(it.discountPct) : null
      const explicitAmt = Number(it.discountAmount ?? 0)

      const perItemDiscount =
        pct !== null && !Number.isNaN(pct)
          ? +(subtotal * (pct / 100))
          : explicitAmt

      const total = subtotal - perItemDiscount

      return {
        ...it,
        key: it.id,
        subtotal,
        perItemDiscount,
        total,
        perItemDiscountPct: pct,
      }
    })
  }, [order?.products])

  // 2. Calculate Order Totals
  const totals = useMemo<OrderTotals>(() => {
    const totalQuantity = enrichedItems.reduce(
      (s, i) => s + Number(i.quantity || 0),
      0
    )
    const itemsTotal = enrichedItems.reduce(
      (s, i) => s + Number(i.subtotal || 0),
      0
    )
    const totalItemDiscounts = enrichedItems.reduce(
      (s, i) => s + Number(i.perItemDiscount || 0),
      0
    )

    let orderLevelDiscount = 0
    if (
      typeof order?.discountPct === 'number' &&
      !Number.isNaN(order.discountPct)
    ) {
      orderLevelDiscount = +(itemsTotal * (Number(order.discountPct) / 100))
    } else {
      orderLevelDiscount = Number(order?.discountAmount ?? 0)
    }

    const totalDiscount = totalItemDiscounts + orderLevelDiscount
    const shipping = Number(order?.shippingCost ?? 0)
    const grand = itemsTotal + shipping - totalDiscount
    const paid = Number(
      order?.PaymentInfo?.[0]?.amount ?? order?.paymentAmount ?? 0
    )
    const due = grand - paid

    return {
      totalQuantity,
      itemsTotal,
      totalItemDiscounts,
      orderLevelDiscount,
      totalDiscount,
      shipping,
      grand,
      paid,
      due,
    }
  }, [
    enrichedItems,
    order?.discountPct,
    order?.discountAmount,
    order?.shippingCost,
    order?.PaymentInfo,
    order?.paymentAmount,
  ])

  const columns: ColumnsType<IEnrichedProduct> = [
    {
      title: 'PRODUCT',
      key: 'productInfo',
      render: (_, rec) => (
        <div>
          <div style={{ fontWeight: 600 }}>
            {rec.product?.name || rec.productId}
          </div>
          <div style={{ fontSize: 12, color: '#666' }}>
            {rec.product?.model}
          </div>
          <div style={{ fontSize: 12, color: '#666' }}>
            {rec.product?.brand}
          </div>
        </div>
      ),
      width: 300,
    },
    {
      title: 'VARIANTS',
      dataIndex: 'variant',
      key: 'variant',
      render: (v: Variant) => (
        <div style={{ fontSize: 12 }}>{v ? JSON.stringify(v) : '-'}</div>
      ),
      width: 220,
    },
    {
      title: 'PRODUCT P.',
      dataIndex: 'priceAtPurchase',
      key: 'priceAtPurchase',
      render: (v: number) => (
        <div style={{ textAlign: 'right' }}>{formatCurrency(v)} TK</div>
      ),
      width: 120,
    },
    { title: 'QTY', dataIndex: 'quantity', key: 'quantity', width: 100 },
    {
      title: 'AMOUNT',
      dataIndex: 'subtotal',
      key: 'subtotal',
      render: (v: number) => (
        <div style={{ textAlign: 'right' }}>{formatCurrency(v)} TK</div>
      ),
      width: 120,
    },
    {
      title: 'DIS (%)',
      dataIndex: 'perItemDiscountPct',
      key: 'perItemDiscountPct',
      render: (v: number | null) =>
        v !== null ? (
          <div style={{ textAlign: 'center' }}>{v.toFixed(2)}%</div>
        ) : (
          <div style={{ textAlign: 'center' }}>-</div>
        ),
      width: 110,
    },
    {
      title: 'DIS A.',
      dataIndex: 'perItemDiscount',
      key: 'perItemDiscount',
      render: (v: number) =>
        v > 0 ? (
          <div style={{ textAlign: 'right' }}>- {formatCurrency(v)} TK</div>
        ) : (
          <div style={{ textAlign: 'right' }}>-</div>
        ),
      width: 140,
    },
    {
      title: 'TOTAL',
      dataIndex: 'total',
      key: 'total',
      render: (v: number) => (
        <div style={{ textAlign: 'right', fontWeight: 700 }}>
          {formatCurrency(v)} TK
        </div>
      ),
      width: 140,
    },
  ]

  if (!order) return null

  const handleDownloadJSON = () => {
    try {
      const blob = new Blob([JSON.stringify(response, null, 2)], {
        type: 'application/json',
      })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `invoice_${order.uniqueId || order.id || Date.now()}.json`
      a.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      openNotification({
        type: 'error',
        title: 'Could not download JSON',
        message: getRTKErrorMessage(error!),
      })
    }
  }

  const handleDownloadCSV = () => {
    const header = [
      'Product',
      'Quantity',
      'UnitPrice',
      'Subtotal',
      'DiscountAmt',
      'Total',
    ]
    const rows = enrichedItems.map(it => [
      `"${it.product?.name || it.productId}"`,
      it.quantity,
      it.priceAtPurchase,
      it.subtotal,
      it.perItemDiscount,
      it.total,
    ])
    const csvContent = [header, ...rows].map(r => r.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `invoice_${order.uniqueId}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handlePrint = () => {
    const html = printableRef.current?.innerHTML ?? ''
    const newWin = window.open('', '_blank', 'width=900,height=700')
    if (!newWin) return message.error('Could not open print window.')
    newWin.document.write(
      `<html><head><title>Invoice</title><style>body{font-family:sans-serif;padding:20px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #eee;padding:8px}</style></head><body>${html}</body></html>`
    )
    newWin.document.close()
    setTimeout(() => {
      newWin.print()
      newWin.close()
    }, 500)
  }

  return (
    <div style={{ background: '#f5f6f8', padding: 24, minHeight: '100vh' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Card style={{ marginBottom: 16 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              position: 'relative',
            }}
          >
            <div style={{ textAlign: 'center', width: '100%' }}>
              <Image
                width={140}
                height={60}
                src={LOGO_PATH}
                alt="logo"
                style={{ objectFit: 'contain', marginBottom: 6 }}
              />
              <div style={{ fontWeight: 700, fontSize: 18 }}>E-Shop LLC</div>
              <div style={{ fontSize: 13, color: '#666' }}>
                Email: business@eshop.com | Phone: 01792502722
              </div>
              <Title level={4} style={{ marginTop: 12 }}>
                SELLING INVOICE
              </Title>
            </div>
            <Space style={{ position: 'absolute', right: 0, top: 0 }}>
              <Button icon={<DownloadOutlined />} onClick={handleDownloadJSON}>
                JSON
              </Button>
              <Button icon={<FileTextOutlined />} onClick={handleDownloadCSV}>
                CSV
              </Button>
              <Button icon={<PrinterOutlined />} onClick={handlePrint}>
                Print
              </Button>
            </Space>
          </div>
        </Card>

        <div
          ref={printableRef}
          style={{
            border: '1px solid #e6e6e6',
            padding: 20,
            borderRadius: 4,
            background: '#fff',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 20,
            }}
          >
            <div>
              <Text strong>Customer Information</Text>
              <div style={{ marginTop: 8, fontSize: 13 }}>
                <div>
                  Name:{' '}
                  {order.address?.name || order.customer?.firstName || 'N/A'}
                </div>
                <div>
                  Phone:{' '}
                  {order.address?.phone || order.customer?.phoneNo || 'N/A'}
                </div>
                <div>
                  Address:{' '}
                  {`${order.address?.street || ''}, ${
                    order.address?.city || ''
                  }`}
                </div>
              </div>
            </div>
            <div style={{ width: 300 }}>
              <Text strong>Invoice Info</Text>
              <div style={{ marginTop: 8, fontSize: 13 }}>
                <div>Invoice No: {order.uniqueId || order.id}</div>
                <div>
                  Date:{' '}
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString()
                    : '-'}
                </div>
                <div>
                  Status:{' '}
                  <Text color="blue">
                    {order.status === 1 ? 'Pending' : 'Processed'}
                  </Text>
                </div>
              </div>
            </div>
          </div>

          <Table
            dataSource={enrichedItems}
            columns={columns}
            pagination={false}
            bordered
            size="small"
          />

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginTop: 20,
            }}
          >
            <div
              style={{
                width: 300,
                border: '1px solid #eee',
                padding: 15,
                borderRadius: 4,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 5,
                }}
              >
                <span>Subtotal:</span>
                <span>{formatCurrency(totals.itemsTotal)} TK</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 5,
                  color: 'red',
                }}
              >
                <span>Discount:</span>
                <span>- {formatCurrency(totals.totalDiscount)} TK</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 5,
                }}
              >
                <span>Shipping:</span>
                <span>{formatCurrency(totals.shipping)} TK</span>
              </div>
              <hr />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                <span>Total:</span>
                <span>{formatCurrency(totals.grand)} TK</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccessInvoice
