import { ArrowLeftOutlined, CreditCardOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import React from 'react'
// @ts-ignore
import { ShippingAddress } from '../CheckoutCoordinator'

// Import payment logos (use actual SVGs or icon components if available)

interface PaymentStepProps {
  prevStep: () => void
  currentStep: number
  currentAddress: ShippingAddress | undefined
  selectedPaymentMethod: string
  setSelectedPaymentMethod: (method: string) => void
  // isTermsAccepted: boolean
  // setIsTermsAccepted: (accepted: boolean) => void
  handlePlaceOrder: () => void
  total: number
}

const PaymentStep: React.FC<PaymentStepProps> = ({
  prevStep,
  currentStep,
  currentAddress,
  selectedPaymentMethod,
  setSelectedPaymentMethod,
  // isTermsAccepted,
  // setIsTermsAccepted,
  // handlePlaceOrder,
  // total,
}) => {
  return (
    <div className='max-w-2xl mx-auto space-y-8 py-6'>
      {/* Header */}
      <div className='flex justify-between items-center'>
        <h2 className='text-xl font-bold text-gray-900'>Payment Method</h2>
        {currentStep > 0 && (
          <Button
            size='large'
            className='hidden md:flex items-center gap-2 text-gray-600 border-gray-300'
            onClick={prevStep}
            icon={<ArrowLeftOutlined />}
          >
            Back
          </Button>
        )}
      </div>

      {/* Payment Options - Card Style with Icons */}
      <div className='grid gap-3'>
        {/* Credit/Debit Card */}
        <label
          className={`flex items-center p-4 rounded-sm border-2 cursor-pointer transition-all ${
            selectedPaymentMethod === 'card'
              ? 'border-blue-600 bg-blue-50 shadow-sm'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
          onClick={() => setSelectedPaymentMethod('card')}
        >
          <input
            type='radio'
            name='payment'
            value='card'
            checked={selectedPaymentMethod === 'card'}
            onChange={() => {}}
            className='sr-only'
          />
          <div className='flex items-center w-full justify-between'>
            <div className='flex items-center gap-3'>
              <div className='w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white shadow-md'>
                <CreditCardOutlined className='text-xl' />
              </div>
              <div>
                <p className='font-semibold text-gray-900'>
                  Credit / Debit Card
                </p>
                <p className='text-sm text-gray-500'>Visa, MasterCard, AMEX</p>
              </div>
            </div>
            <div className='w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center'>
              {selectedPaymentMethod === 'card' && (
                <div className='w-3 h-3 rounded-full bg-blue-600'></div>
              )}
            </div>
          </div>
        </label>

        {/* PayPal */}
        <label
          className={`flex items-center p-4 rounded-sm border-2 cursor-pointer transition-all ${
            selectedPaymentMethod === 'paypal'
              ? 'border-blue-600 bg-blue-50 shadow-sm'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
          onClick={() => setSelectedPaymentMethod('paypal')}
        >
          <input
            type='radio'
            name='payment'
            value='paypal'
            checked={selectedPaymentMethod === 'paypal'}
            onChange={() => {}}
            className='sr-only'
          />
          <div className='flex items-center w-full justify-between'>
            <div className='flex items-center gap-3'>
              <div className='w-12 h-12 bg-[#003087] rounded-lg flex items-center justify-center p-1 shadow-md'>
                {/* Replace with actual PayPal SVG or use text fallback */}
                <span className='text-white font-bold text-xs'>PayPal</span>
              </div>
              <div>
                <p className='font-semibold text-gray-900'>PayPal</p>
                <p className='text-sm text-gray-500'>
                  Pay with your PayPal account
                </p>
              </div>
            </div>
            <div className='w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center'>
              {selectedPaymentMethod === 'paypal' && (
                <div className='w-3 h-3 rounded-full bg-blue-600'></div>
              )}
            </div>
          </div>
        </label>

        {/* cod on Delivery */}
        <label
          className={`flex items-center p-4 rounded-sm border-2 cursor-pointer transition-all ${
            selectedPaymentMethod === 'cod'
              ? 'border-blue-600 bg-blue-50 shadow-sm'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
          onClick={() => setSelectedPaymentMethod('cod')}
        >
          <input
            type='radio'
            name='payment'
            value='cod'
            checked={selectedPaymentMethod === 'cod'}
            onChange={() => {}}
            className='sr-only'
          />
          <div className='flex items-center w-full justify-between'>
            <div className='flex items-center gap-3'>
              <div className='w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center text-white shadow-md'>
                <span className='text-lg font-bold'>COD</span>
              </div>
              <div>
                <p className='font-semibold text-gray-900'>cod on Delivery</p>
                <p className='text-sm text-gray-500'>Pay when you receive</p>
              </div>
            </div>
            <div className='w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center'>
              {selectedPaymentMethod === 'cod' && (
                <div className='w-3 h-3 rounded-full bg-blue-600'></div>
              )}
            </div>
          </div>
        </label>
      </div>

      {/* Review Section */}
      <div className='space-y-4'>
        <h3 className='text-lg font-bold text-gray-900'>Review Order</h3>
        <div className='bg-gray-50 rounded-sm p-4 space-y-2'>
          <div className='flex justify-between text-sm'>
            <span className='text-gray-600'>Shipping to:</span>
            <span className='font-medium text-gray-900'>
              {currentAddress?.name}
            </span>
          </div>
          <p className='text-sm text-gray-600 pl-20'>
            {currentAddress?.street}, {currentAddress?.city}
          </p>
        </div>
      </div>

      {/* Terms */}
      {/* <Checkbox
        checked={isTermsAccepted}
        onChange={(e) => setIsTermsAccepted(e.target.checked)}
        className='text-sm font-medium text-gray-700'
      >
        I agree to the{' '}
        <a href='#' className='text-blue-600 underline'>
          Terms & Conditions
        </a>
        . All details are correct.
      </Checkbox> */}

      {/* Action Buttons */}
      {/* <div className='flex flex-col-reverse md:flex-row justify-between items-center gap-3 pt-4'>
        
        <Button
          size='large'
          className='md:hidden w-full md:w-auto flex items-center justify-center gap-2 text-gray-700 border-gray-300'
          onClick={prevStep}
          icon={<ArrowLeftOutlined />}
        >
          Back
        </Button>


        <button
          className='bg-blue-600 text-white hover:!bg-blue-700 !border-blue-600 !h-auto py-3 px-8 font-semibold text-lg shadow-sm'
          onClick={handlePlaceOrder}
          disabled={!isTermsAccepted}
        >
          PAY {total.toFixed(3)} <RightOutlined />
        </button>
      </div> */}
    </div>
  )
}

export default PaymentStep
