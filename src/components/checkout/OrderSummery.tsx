import { useAppSelector } from '@/redux/hooks'
import { Button, Divider, message } from 'antd'
import React from 'react'
import CouponInput from './CuponInput'

type TotalsShape = {
  subtotal?: number
  sale?: number
  shipping?: number
  total?: number
  totalNet?: number
  itemDiscounts?: number
  orderDiscount?: number
  totalDiscount?: number
  paid?: number
  due?: number
}

interface OrderSummaryProps {
  totals?: TotalsShape
  promoCode?: string
  setPromoCode?: (code: string) => void
  currentStep: number
  nextStep: () => void
  prevStep: () => void
  disableNext?: boolean
  // isTermsAccepted: boolean
  // setIsTermsAccepted: (v: boolean) => void
  handlePlaceOrder: () => Promise<void> | void
}

const fmt = (value?: number, label = 'TK') =>
  (Number.isFinite(Number(value)) ? Number(value) : 0).toLocaleString(
    undefined,
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  ) + ` ${label}`

const OrderSummary: React.FC<OrderSummaryProps> = ({
  totals: totalsProp,
  // promoCode,
  setPromoCode,
  currentStep,
  nextStep,
  prevStep,
  disableNext = false,
  // isTermsAccepted,
  // setIsTermsAccepted,
  handlePlaceOrder,
}) => {
  const totalAmount = useAppSelector((s) => s?.cart?.totalAmount ?? 0)
  // @ts-ignore
  const totalsFromState = useAppSelector((s) => s?.cart?.totals)

  const totals = {
    subtotal:
      totalsProp?.subtotal ?? totalsFromState?.subtotal ?? totalAmount ?? 0,
    sale: totalsProp?.sale ?? totalsFromState?.sale ?? 0,
    shipping: totalsProp?.shipping ?? totalsFromState?.shipping ?? 0,
    total: totalsProp?.total ?? totalsFromState?.total ?? totalAmount ?? 0,
    totalNet:
      totalsProp?.totalNet ??
      totalsFromState?.totalNet ??
      totalsFromState?.subtotal ??
      totalAmount ??
      0,
    itemDiscounts:
      totalsProp?.itemDiscounts ?? totalsFromState?.itemDiscounts ?? 0,
    orderDiscount:
      totalsProp?.orderDiscount ?? totalsFromState?.orderDiscount ?? 0,
    totalDiscount:
      totalsProp?.totalDiscount ?? totalsFromState?.totalDiscount ?? 0,
    paid: totalsProp?.paid ?? totalsFromState?.paid ?? 0,
    due: totalsProp?.due ?? totalsFromState?.due ?? 0,
  }

  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === 1

  const onPrimaryClick = async () => {
    if (!isLastStep) {
      nextStep()
      return
    }
    // if (!isTermsAccepted) {
    //   message.warning(
    //     'Please accept the Terms & Conditions before placing the order.'
    //   )
    //   return
    // }
    try {
      await Promise.resolve(handlePlaceOrder())
    } catch (err) {
      console.error('handlePlaceOrder failed:', err)
      message.error('Failed to place order. Please try again.')
    }
  }

  return (
    <aside className='sticky top-4 space-y-4'>
      <div className='shadow-sm rounded-sm bg-white border border-gray-100'>
        <div className='p-4'>
          <CouponInput
            onApply={(code) => {
              setPromoCode?.(code)
            }}
          />

          <Divider className='my-2' />

          <div className='space-y-2 text-gray-700 text-sm'>
            <div className='flex justify-between'>
              <span>Total Net:</span>
              <span>{fmt(totals.totalNet)}</span>
            </div>

            <div className='flex justify-between'>
              <span>Item Discounts:</span>
              <span className='text-red-600'>
                - {fmt(totals.itemDiscounts)}
              </span>
            </div>

            <div className='flex justify-between'>
              <span>Order Discount:</span>
              <span className='text-red-600'>
                - {fmt(totals.orderDiscount)}
              </span>
            </div>

            <div className='flex justify-between'>
              <span>Total Discount:</span>
              <span className='text-red-600'>
                - {fmt(totals.totalDiscount)}
              </span>
            </div>

            <div className='flex justify-between'>
              <span>Shipping:</span>
              <span className='text-gray-600'>
                {totals.shipping && totals.shipping > 0
                  ? fmt(totals.shipping)
                  : '0.00 TK'}
              </span>
            </div>
          </div>

          <Divider className='my-2' />

          <div className='flex justify-between items-center pt-2 pb-2 font-extrabold text-lg text-gray-900'>
            <span>Grand Total:</span>
            <span className='text-blue-600'>{fmt(totals.total)}</span>
          </div>

          <div className='mt-2 text-sm text-gray-600'>
            <div className='flex justify-between'>
              <span>Paid:</span>
              <span>{fmt(totals.paid)}</span>
            </div>
            <div className='flex justify-between'>
              <span>Due:</span>
              <span>{fmt(totals.totalNet)}</span>
            </div>
          </div>

          {/* <div className='mt-4'>
            <Checkbox
              checked={isTermsAccepted}
              onChange={(e) => setIsTermsAccepted(e.target.checked)}
            >
              I accept the{' '}
              <a href='/terms' target='_blank' rel='noreferrer'>
                Terms & Conditions
              </a>
            </Checkbox>
          </div> */}

          <div className='mt-4 flex gap-3'>
            <div className='flex-1'>
              {!isFirstStep ? (
                <Button
                  block
                  onClick={prevStep}
                  className='!rounded!'
                  type='default'
                >
                  ← Back
                </Button>
              ) : (
                <div />
              )}
            </div>

            <div className='flex-1'>
              <Button
                block
                type='primary'
                onClick={onPrimaryClick}
                disabled={disableNext}
                className='!rounded!'
              >
                {isFirstStep
                  ? 'Continue to Payment →'
                  : isLastStep
                  ? 'Place order'
                  : 'Continue'}
              </Button>
            </div>
          </div>

          <Button
            type='link'
            className='mt-3 p-0 text-gray-500 text-sm hover:!text-gray-700! w-full text-center'
            onClick={() => {
              if (typeof window !== 'undefined') {
                // optionally navigate to cart
              }
            }}
          >
            View / Edit Shopping Cart
          </Button>
        </div>
      </div>
    </aside>
  )
}

export default OrderSummary
