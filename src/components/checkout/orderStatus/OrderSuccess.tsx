'use client'

import {
  DownloadOutlined,
  FilePdfOutlined,
  FileTextOutlined,
  PrinterOutlined,
} from '@ant-design/icons'
import { Button, Card, message, Space, Table, Typography } from 'antd'
import React, { useMemo, useRef } from 'react'

// Types that match your API shape (simplified)
type APIOrderGroup = {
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
  // order-level discount amount OR percent (we support both)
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
  products?: Array<{
    id: string
    orderId: string
    productId: string
    quantity: number
    priceAtPurchase: number
    variant?: any
    subtotal: number
    // support per-item discount percent or absolute amount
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
  }>
  address?: any
  PaymentInfo?: Array<{
    id: string
    method?: string
    status?: string
    transactionId?: string | null
    amount?: number | null
    currency?: string | null
    orderId?: string
  }>
  customer?: any
}

type APIEnvelope = {
  statusCode?: number
  success: boolean
  message?: string
  data: APIOrderGroup
}

const { Title, Text, Paragraph } = Typography
const LOGO_PATH = '/mnt/data/order info.png' // adjust to your project public path

const formatCurrency = (v?: number | null) => {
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
  if (!response || !response.data) return null

  const order = response.data as APIOrderGroup

  // Items (from API)
  const items = order.products ?? []

  // Enrich items: compute subtotal, perItemDiscount (from pct or amount) and per-item total (subtotal - perItemDiscount)
  const enrichedItems = useMemo(() => {
    return items.map((it) => {
      const subtotal = Number(it.subtotal ?? it.priceAtPurchase ?? 0)
      const pct =
        typeof it.discountPct === 'number' ? Number(it.discountPct) : null
      const explicitAmt = Number(it.discountAmount ?? 0)
      // If pct provided use pct, else use explicit amount
      const perItemDiscount =
        pct !== null && !Number.isNaN(pct)
          ? +(subtotal * (pct / 100))
          : explicitAmt
      const total = subtotal - perItemDiscount
      return {
        ...it,
        subtotal,
        perItemDiscount,
        total,
        perItemDiscountPct: pct,
      }
    })
  }, [items])

  // Totals: total quantity, itemsTotal, discounts (per-item total & order-level based on pct or amount), shipping, grand, paid, due
  const totals = useMemo(() => {
    const totalQuantity = enrichedItems.reduce(
      (s, i) => s + Number(i.quantity || 0),
      0
    )
    const itemsTotal = enrichedItems.reduce(
      (s, i) => s + Number(i.subtotal || 0),
      0
    )
    // total of per-item discounts (calculated)
    const totalItemDiscounts = enrichedItems.reduce(
      (s, i) => s + Number(i.perItemDiscount || 0),
      0
    )

    // order-level discount - prefer percentage discount if provided, else explicit amount
    let orderLevelDiscount = 0
    if (
      typeof order.discountPct === 'number' &&
      !Number.isNaN(order.discountPct)
    ) {
      orderLevelDiscount = +(itemsTotal * (Number(order.discountPct) / 100))
    } else {
      orderLevelDiscount = Number(order.discountAmount ?? 0)
    }

    // total discount displayed = per-item discounts + order-level discount
    const totalDiscount = totalItemDiscounts + orderLevelDiscount

    const shipping = Number(order.shippingCost ?? 0)
    const grand = itemsTotal + shipping - totalDiscount

    const paid = Number(
      order.PaymentInfo?.[0]?.amount ?? order.paymentAmount ?? 0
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
  }, [enrichedItems, order])

  const columns = [
    {
      title: 'PRODUCT',
      dataIndex: 'productId',
      key: 'productId',
      render: (_: any, rec: any) => (
        <div>
          <div style={{ fontWeight: 600 }}>
            {rec.product?.name || rec.productId}
          </div>
          <div style={{ fontSize: 12, color: '#666' }}>
            {rec?.product?.model}
          </div>
          <div style={{ fontSize: 12, color: '#666' }}>
            {rec?.product?.brand}
          </div>
        </div>
      ),
      width: 300,
    },
    {
      title: 'VARIANTS',
      dataIndex: 'variant',
      key: 'variant',
      render: (v: any) => (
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
      render: (v: number, rec: any) =>
        typeof v === 'number' && !Number.isNaN(v) ? (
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
        v && v > 0 ? (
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
      render: (_: any, rec: any) => (
        <div style={{ textAlign: 'right', fontWeight: 700 }}>
          {formatCurrency(rec.total)} TK
        </div>
      ),
      width: 140,
    },
  ]

  // Downloads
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
    } catch (err) {
      message.error('Could not download JSON')
    }
  }

  const convertOrderItemsToCSV = (itemsToConvert: any[]) => {
    const header = [
      'Product',
      'OrderItemId',
      'Quantity',
      'UnitPrice',
      'Subtotal',
      'DiscountPct',
      'DiscountAmt',
      'Total',
    ]
    const rows = itemsToConvert.map((it) => [
      `"${it.product?.name || it.productId}"`,
      `"${it.id}"`,
      String(it.quantity),
      String(it.priceAtPurchase),
      String(it.subtotal),
      String(it.perItemDiscountPct ?? ''),
      String(it.perItemDiscount ?? 0),
      String(it.total),
    ])
    return [header, ...rows].map((r) => r.join(',')).join('\n')
  }

  const handleDownloadCSV = () => {
    try {
      const csv = convertOrderItemsToCSV(enrichedItems)
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `invoice_items_${
        order.uniqueId || order.id || Date.now()
      }.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      message.error('Could not download CSV')
    }
  }

  // PDF export using html2pdf CDN
  const loadScript = (src: string) =>
    new Promise<void>((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve()
      const s = document.createElement('script')
      s.src = src
      s.onload = () => resolve()
      s.onerror = () => reject()
      document.body.appendChild(s)
    })

  const handleDownloadPDF = async () => {
    if (!printableRef.current) return
    try {
      await loadScript(
        'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.9.3/html2pdf.bundle.min.js'
      )
      // @ts-ignore
      window
        .html2pdf()
        .set({
          filename: `invoice_${order.uniqueId || order.id || Date.now()}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2 },
        })
        .from(printableRef.current)
        .save()
    } catch (err) {
      console.error('PDF export failed', err)
      message.error('PDF export failed. Try Print instead.')
    }
  }

  const handlePrint = () => {
    const html = printableRef.current?.innerHTML ?? ''
    const newWin = window.open('', '_blank', 'width=900,height=700')
    if (!newWin)
      return message.error('Could not open print window. Allow popups.')
    newWin.document.open()
    newWin.document.write(
      `<!doctype html><html><head><meta charset="utf-8"/><title>Invoice</title><meta name="viewport" content="width=device-width,initial-scale=1"/><style>body{font-family:Arial,Helvetica,sans-serif;padding:20px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #eaeaea;padding:8px;text-align:left}th{background:#f7f7f7}</style></head><body>${html}</body></html>`
    )
    newWin.document.close()
    newWin.focus()
    setTimeout(() => newWin.print(), 300)
  }

  return (
    <div style={{ background: '#f5f6f8', padding: 24, minHeight: '100vh' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Card style={{ marginBottom: 16 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}
          >
            <div style={{ textAlign: 'center', width: '100%' }}>
              <img
                src={LOGO_PATH}
                alt='logo'
                style={{ width: 140, objectFit: 'contain', marginBottom: 6 }}
              />
              <div style={{ fontWeight: 700, fontSize: 18 }}>E-Shop LLC</div>
              <div style={{ fontSize: 13, color: '#666' }}>
                Email: bussiness@eshop.com | Phone: 01792502722
              </div>
              <div style={{ fontSize: 13, color: '#666', marginTop: 6 }}>
                Address: Dhaka 1212, Bangladesh
              </div>

              <Title level={4} style={{ marginTop: 12 }}>
                SELLING INVOICE
              </Title>
            </div>

            <Space style={{ position: 'absolute', right: 16, top: 16 }}>
              <Button icon={<DownloadOutlined />} onClick={handleDownloadJSON}>
                JSON
              </Button>
              <Button icon={<FileTextOutlined />} onClick={handleDownloadCSV}>
                CSV
              </Button>
              <Button icon={<FilePdfOutlined />} onClick={handleDownloadPDF}>
                PDF
              </Button>
              <Button icon={<PrinterOutlined />} onClick={handlePrint}>
                Print
              </Button>
            </Space>
          </div>
        </Card>

        <div
          ref={printableRef as any}
          style={{
            border: '1px solid #e6e6e6',
            padding: 12,
            borderRadius: 4,
            background: '#fff',
          }}
        >
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ flex: 1 }}>
              <Text strong>Customer information</Text>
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
                  {(order.address?.street || '-') +
                    (order.address?.city ? `, ${order.address?.city}` : '')}
                </div>
                <div>{order.address?.zip || ''}</div>
              </div>
            </div>

            <div style={{ width: 360 }}>
              <Text strong>Invoice Info</Text>
              <div style={{ marginTop: 8, fontSize: 13 }}>
                <div>Invoice No: {order.uniqueId || order.id}</div>
                <div>
                  Invoice Date:{' '}
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleString()
                    : new Date().toLocaleString()}
                </div>
                <div>
                  Status:{' '}
                  {order.status === 1 ? 'Pending' : String(order.status)}
                </div>
                <div style={{ marginTop: 8 }}>
                  Total Qty: {totals.totalQuantity}
                </div>
                <div style={{ marginTop: 6 }}>
                  Order Discount:{' '}
                  {typeof order.discountPct === 'number' &&
                  !Number.isNaN(order.discountPct)
                    ? `${order.discountPct}%`
                    : order.discountAmount
                    ? `- ${formatCurrency(Number(order.discountAmount))} TK`
                    : '-'}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 14,
            background: '#fff',
            padding: 8,
            borderRadius: 4,
          }}
        >
          <Table
            dataSource={enrichedItems.map((i) => ({ key: i.id, ...i }))}
            columns={columns}
            pagination={false}
            bordered
          />

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 12,
            }}
          >
            <div style={{ width: '65%' }}>
              <Title level={5}>Payment / Order notes</Title>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ flex: 1, border: '1px solid #eee', padding: 12 }}>
                  <div style={{ fontSize: 12, color: '#777' }}>
                    Payment date
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {order.updatedAt
                      ? new Date(order.updatedAt).toLocaleString()
                      : '-'}
                  </div>
                </div>

                <div style={{ flex: 1, border: '1px solid #eee', padding: 12 }}>
                  <div style={{ fontSize: 12, color: '#777' }}>
                    Payment method
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {order.paymentMethod ||
                      order.PaymentInfo?.[0]?.method ||
                      '-'}
                  </div>
                </div>

                <div style={{ flex: 1, border: '1px solid #eee', padding: 12 }}>
                  <div style={{ fontSize: 12, color: '#777' }}>Total paid</div>
                  <div style={{ marginTop: 6 }}>
                    {formatCurrency(
                      order.PaymentInfo?.[0]?.amount ?? order.paymentAmount ?? 0
                    )}{' '}
                    TK
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                width: '32%',
                border: '1px solid #eee',
                padding: 12,
                borderRadius: 4,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <div>Total Net:</div>
                <div>{formatCurrency(totals.itemsTotal)} TK</div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <div>Item Discounts:</div>
                <div>- {formatCurrency(totals.totalItemDiscounts)} TK</div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <div>Order Discount:</div>
                <div>- {formatCurrency(totals.orderLevelDiscount)} TK</div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <div>Total Discount:</div>
                <div>- {formatCurrency(totals.totalDiscount)} TK</div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <div>Shipping:</div>
                <div>{formatCurrency(totals.shipping)} TK</div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 700,
                  marginTop: 6,
                }}
              >
                <div>Grand Total:</div>
                <div>{formatCurrency(totals.grand)} TK</div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: 6,
                }}
              >
                <div>Paid:</div>
                <div>{formatCurrency(totals.paid)} TK</div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: 6,
                }}
              >
                <div>Due:</div>
                <div>{formatCurrency(totals.due)} TK</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 18, textAlign: 'center' }}>
          <Title level={4}>Order placed successfully</Title>
          <Paragraph>
            Thank you for shopping with E-Shop LLC. We have accepted your order
            and will process it shortly.
          </Paragraph>
          <div style={{ color: '#888', fontSize: 13 }}>
            If you have any questions, contact us at bussiness@eshop.com
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccessInvoice
