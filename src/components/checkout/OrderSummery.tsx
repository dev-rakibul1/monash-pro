import { Button, Divider } from 'antd'
import CouponInput from './CuponInput'
import { useCartTotals } from './summeryCalculation/useCartTotals'

interface OrderSummaryProps {
  currentStep: number
  nextStep: () => void
  prevStep: () => void
  handlePlaceOrder: () => void
  isStepValid: boolean
}

const formatCurrency = (v: number) =>
  new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    minimumFractionDigits: 0,
  })
    .format(v)
    .replace('BDT', 'TK')

const OrderSummary: React.FC<OrderSummaryProps> = ({
  currentStep,
  nextStep,
  prevStep,
  handlePlaceOrder,
  isStepValid,
}) => {
  const {
    totalSelling,
    totalSaved,
    shipping,
    couponDiscount,
    netPayable,
    subtotal,
  } = useCartTotals()

  const isPaymentStep = currentStep === 1

  return (
    <aside className="lg:sticky lg:top-8">
      <div className="bg-white border border-gray-200 rounded-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-medium text-gray-800 tracking-tight">
            Checkout Summary
          </h2>
          <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded font-bold">
            {isPaymentStep ? 'STEP 2/2' : 'STEP 1/2'}
          </span>
        </div>

        <div className="space-y-4">
          {/* Selling Amount */}
          <div className="flex justify-between">
            <span className="text-sm text-gray-500 font-medium">
              Total Amount
            </span>
            <span className="text-sm font-semibold">
              {formatCurrency(totalSelling)}
            </span>
          </div>

          {/* You Saved */}
          {totalSaved > 0 && (
            <div className="flex justify-between">
              <span className="text-sm text-gray-500 font-medium">
                You Saved
              </span>
              <span className="text-sm text-emerald-600 font-bold">
                -{formatCurrency(totalSaved)}
              </span>
            </div>
          )}

          <Divider className="my-2 border-gray-50" />

          {/* Total After Save */}
          <div className="flex justify-between">
            <span className="text-sm text-gray-500 font-medium">Total</span>
            <span className="text-sm font-semibold">
              {formatCurrency(subtotal)}
            </span>
          </div>

          {/* Shipping */}
          <div className="flex justify-between">
            <span className="text-sm text-gray-500 font-medium">Shipping</span>
            <span className="text-sm font-semibold">
              {shipping > 0 ? (
                formatCurrency(shipping)
              ) : (
                <span className="text-green-600">Free</span>
              )}
            </span>
          </div>

          {/* Coupon Discount (Now Above Net Payable) */}
          {couponDiscount > 0 && (
            <div className="flex justify-between">
              <span className="text-sm text-gray-500 font-medium">
                Coupon Discount
              </span>
              <span className="text-sm text-rose-600 font-bold">
                -{formatCurrency(couponDiscount)}
              </span>
            </div>
          )}

          {/* Coupon Input field (just below shipping) */}
          <div className="pt-2">
            <CouponInput onApply={code => console.log(code)} />
          </div>

          <Divider className="my-4 border-gray-100" />

          {/* Final Payable */}
          <div className="flex justify-between items-center py-2">
            <span className="text-sm font-semibold text-gray-900">
              Net Payable
            </span>
            <span className="text-sm font-semibold text-gray-900">
              {formatCurrency(netPayable)}
            </span>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <Button
            type="primary"
            block
            size="large"
            onClick={isPaymentStep ? handlePlaceOrder : nextStep}
            className="h-12 font-bold"
            disabled={!isStepValid}
          >
            {isPaymentStep ? 'Confirm & Place Order' : 'Continue to Payment'}
          </Button>

          {currentStep > 0 && (
            <button
              onClick={prevStep}
              className="w-full text-xs text-gray-400 hover:text-gray-600 font-semibold uppercase tracking-widest"
            >
              ← Back to Details
            </button>
          )}
        </div>
      </div>
    </aside>
  )
}

export default OrderSummary
