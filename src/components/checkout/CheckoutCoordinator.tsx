'use client'

import { SafetyOutlined } from '@ant-design/icons'
import { message } from 'antd'
import React, { useCallback, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

import {
  useCreateAddressMutation,
  useGetAllAddressesQuery,
} from '@/redux/APIs/address/addressAPIs'
import {
  useGetOrderGroupQuery,
  usePlaceOrderMutation,
} from '@/redux/APIs/order/orderAPIs'
import { useSetVisitorCartMutation } from '@/redux/APIs/visitor/visitorAPIs'
import { clearCart } from '@/redux/features/cart'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { CreateAddressPayload, NewAddressFormValues } from '@/types/Common'
import { useNotification } from '@/utils/Notify'

import { getRTKErrorMessage } from '@/utils/rtkError'
import EmptyCartBlock from '../guard/EmptyCartBlock'
import CartItems from './CartItems'
import NewAddressModal from './Modals/NewAddressModal'
import OrderFailure from './orderStatus/OrderFailure'
import OrderSuccessInvoice from './orderStatus/OrderSuccess'
import OrderSummary from './OrderSummery'
import PaymentStep from './Steps/PaymentStep'
import ShippingStep from './Steps/ShippingStep'

// --- CONSTANTS & MOCK DATA ---
const shippingTimeSlots = [
  { value: '11:00-12:00', label: '11:00 AM - 12:00 PM' },
  { value: '12:00-13:00', label: '12:00 PM - 01:00 PM (Recommended)' },
  { value: '13:00-14:00', label: '01:00 PM - 02:00 PM' },
]

const mockCartItemsForTotal = [
  { price: 8.0, oldPrice: 8.0, quantity: 1 },
  { price: 18.0, oldPrice: 20.0, quantity: 1 },
  { price: 2.0, oldPrice: 2.0, quantity: 2 },
]

const calculateTotals = () => {
  const subtotal = mockCartItemsForTotal.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const oldTotal = mockCartItemsForTotal.reduce(
    (sum, item) => sum + item.oldPrice * item.quantity,
    0
  )
  return { subtotal, sale: oldTotal - subtotal, shipping: 0, total: subtotal }
}
const totals = calculateTotals()

const sleep = (ms: number) => new Promise(res => setTimeout(res, ms))

const CheckoutCoordinator: React.FC = () => {
  const { openNotification } = useNotification()
  const dispatch = useAppDispatch()
  const { profile } = useAppSelector(s => s.user)
  const { products } = useAppSelector(s => s.cart)
  const productsInfo = useAppSelector(s => s?.cart?.products ?? [])

  // UI state
  const [currentStep, setCurrentStep] = useState<number>(0)
  const [shippingAddressList, setShippingAddressList] = useState<
    NewAddressFormValues[]
  >([])
  const [selectedAddressId, setSelectedAddressId] = useState<string>('')
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>(
    shippingTimeSlots[1].value
  )
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<string>('card')
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false)
  // const [isTermsAccepted, setIsTermsAccepted] = useState<boolean>(false)
  const [promoCode, setPromoCode] = useState<string>('')
  const [orderStatus, setOrderStatus] = useState<'idle' | 'success' | 'failed'>(
    'idle'
  )
  const [orderResponse, setOrderResponse] = useState<unknown | null>(null)
  const [orderId, setOrderId] = useState<string>('')
  const [clearServerCartInProgress, setClearServerCartInProgress] =
    useState<boolean>(false)

  // APIs
  const [PlaceOrder] = usePlaceOrderMutation()
  const [createAddress, { isLoading }] = useCreateAddressMutation()
  const [setVisitorCart] = useSetVisitorCartMutation()

  // State initialization for Visitor ID
  const [visitorId, setVisitorId] = useState<string>('')

  // Initialize visitorId from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedId = localStorage.getItem('visitorId')
      if (storedId) setVisitorId(storedId)
    }
  }, [])

  const customerId = profile?.id
  const currentAddressId = visitorId

  const { data: fetchedAddressesData, refetch } =
    useGetAllAddressesQuery(currentAddressId, {
      skip: !currentAddressId && !customerId, // Skip if we have NEITHER
    })
  const { data: fetchedOrderGroupData } = useGetOrderGroupQuery(orderId, {
    skip: !orderId,
  })

  // --- populate addresses from profile or API ---
  useEffect(() => {
    let newAddresses: NewAddressFormValues[] = []
    let defaultAddressId = ''

    if (customerId && profile?.address?.length) {
      newAddresses = profile.address.map((addr: NewAddressFormValues) => ({
        id: addr.id,
        name: addr.name,
        street: addr.street,
        city: addr.city,
        phone: addr.phone,
        zip: addr.zip,
        country: addr.country ?? 'Bangladesh',
      }))
      if (newAddresses.length > 0) defaultAddressId = newAddresses[0].id
    } else if (
      fetchedAddressesData?.data &&
      Array.isArray(fetchedAddressesData.data)
    ) {
      const apiAddresses = fetchedAddressesData.data
        // @ts-ignore
        .flatMap(item => {
          if (item && typeof item === 'object' && !Array.isArray(item)) {
            const keys = Object.keys(item)
            if (keys.length > 0 && item[keys[0]]?.id) {
              return [item[keys[0]]]
            }
          }
          return item
        })
        .filter(Boolean) as NewAddressFormValues[]

      newAddresses = apiAddresses.map(addr => ({
        id: addr.id || uuidv4(),
        name: addr.name,
        street: `${addr.street} ${addr.zip}`,
        city: addr.city,
        phone: addr.phone,
        zip: addr.zip,
        country: addr.country ?? 'Bangladesh',
      }))
      if (newAddresses.length > 0) defaultAddressId = newAddresses[0].id
    }

    if (newAddresses.length > 0 || shippingAddressList.length === 0) {
      setShippingAddressList(newAddresses)
      if (defaultAddressId && !selectedAddressId) {
        setSelectedAddressId(defaultAddressId)
      } else if (
        newAddresses.length > 0 &&
        selectedAddressId &&
        !newAddresses.some(a => a.id === selectedAddressId)
      ) {
        setSelectedAddressId(defaultAddressId)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, fetchedAddressesData])

  // when fetched order group is ready, set success response
  useEffect(() => {
    if (fetchedOrderGroupData && orderId) {
      setOrderResponse(fetchedOrderGroupData)
      setOrderStatus('success')
    }
  }, [fetchedOrderGroupData, orderId])

  const nextStep = () => setCurrentStep(s => Math.min(s + 1, 1))
  const prevStep = () => setCurrentStep(s => Math.max(s - 1, 0))

  const currentAddress = shippingAddressList.find(
    a => a.id === selectedAddressId
  )

  const handleAddNewAddress = async (formValues: Omit<NewAddressFormValues, 'id'>) => {
    try {
      const payloadCustomerId: string | null = customerId || null
      let payloadVisitorId: string | null = null

      if (!payloadCustomerId) {
        // Use existing state or check storage/create new
        let existingVisitorId = visitorId || localStorage.getItem('visitorId')
        if (!existingVisitorId) {
          existingVisitorId = uuidv4()
          localStorage.setItem('visitorId', existingVisitorId)
          setVisitorId(existingVisitorId) // Update state immediately
        }
        payloadVisitorId = existingVisitorId
      }

      const payload: CreateAddressPayload = {
        ...formValues,
        customerId: payloadCustomerId || undefined,
        visitorId: payloadVisitorId || undefined,
      }

      console.log('Creating address with payload:', payload)

      const response = await createAddress(payload).unwrap()
      console.log('Address creation response:', response)

      // Handle potential API wrapper structure: { success: true, data: { ... } } or direct object
      const createdAddressData = response?.data || response
      const realAddressId = createdAddressData?.id

      if (!realAddressId) {
        console.warn('Backend did not return an Address ID. Using local fallback (might fail order).')
      }

      const newAddress: NewAddressFormValues = {
        id: realAddressId || uuidv4(),
        name: formValues.name,
        phone: formValues.phone,
        street: formValues.street,
        city: formValues.city,
        zip: formValues.zip,
        country: formValues.country ?? 'Bangladesh',
      }

      setShippingAddressList(prev => [...prev, newAddress])
      setSelectedAddressId(newAddress.id)
      setIsModalVisible(false)
      message.success('Address added successfully')
      refetch?.()
    } catch (error: any) {
      console.error('Failed to create address:', error)
      const errorMsg = error?.data?.message || error?.message || 'Failed to create address. Please try again.'
      const errorDetails = error?.data?.errorMessages?.map((e: any) => e.message).join(', ')
      message.error(`${errorMsg}${errorDetails ? ': ' + errorDetails : ''}`)
    }
  }

  const clearVisitorCartOnServer = useCallback(
    async (createdOrderId: string, maxRetries = 3) => {
      if (!setVisitorCart) return { success: false, reason: 'no-api' }
      setClearServerCartInProgress(true)
      let attempt = 0
      let lastError = null

      while (attempt < maxRetries) {
        try {
          const payload = {
            items: [],
            totalAmount: 0,
            totalItems: 0,
            orderId: createdOrderId,
          }

          const resp = await setVisitorCart(payload).unwrap()
          const serverHasItems =
            resp && Array.isArray(resp.items) && resp.items.length > 0
          if (!serverHasItems) {
            setClearServerCartInProgress(false)
            return { success: true }
          } else {
            lastError = new Error('Server still returned items after clearing')
            console.warn(
              'clearVisitorCartOnServer: server returned items',
              resp
            )
          }
        } catch (err) {
          lastError = err
          console.warn(
            'clearVisitorCartOnServer attempt failed',
            attempt + 1,
            err
          )
        }
        attempt += 1
        // exponential backoff

        await sleep(500 * Math.pow(2, attempt - 1))
      }

      setClearServerCartInProgress(false)
      return { success: false, reason: lastError || 'unknown' }
    },
    [setVisitorCart]
  )

  const retryClearVisitorCart = useCallback(
    async (createdOrderId?: string) => {
      if (!createdOrderId && orderId) createdOrderId = orderId
      if (!createdOrderId) {
        message.error('No orderId available to clear server cart.')
        return
      }
      const result = await clearVisitorCartOnServer(createdOrderId)
      if (result.success) {
        message.success('Server cart cleared successfully.')
      } else {
        message.error(
          'Failed to clear server cart. You can retry from My Orders or contact support.'
        )
        console.error('retryClearVisitorCart failed:', result.reason)
      }
    },
    [clearVisitorCartOnServer, orderId]
  )

  const handlePlaceOrder = async () => {
    if (!currentAddress) {
      message.error(
        'Please complete all required fields and accept the Terms & Conditions.'
      )
      return
    }

    const productFromCart = products.map(product => ({
      productId: product.id,
      quantity: product.quantity,
      priceAtPurchase: product?.sellingPrice,
    }))

    const expectedDeliveryDate: string = new Date(
      Date.now() + 2 * 24 * 60 * 60 * 1000
    ).toISOString()

    const orderPayload = {
      customerId: profile?.id ?? null,
      visitorId: !profile?.id ? visitorId : null,
      status: 1,
      shippingCost: totals.shipping,
      products: productFromCart,
      address: {
        name: currentAddress.name,
        phone: currentAddress.phone,
        street: currentAddress.street,
        city: currentAddress.city,
        zip: currentAddress.zip,
        country: currentAddress.country,
        id: currentAddress.id,
      },
      paymentInfo: {
        method: selectedPaymentMethod,
        status: selectedPaymentMethod === 'card' ? 'paid' : 'pending',
        transactionId:
          selectedPaymentMethod === 'card' ? `txn_${Date.now()}` : null,
        amount: totals.total,
        currency: 'BDT',
      },
      couponCode: promoCode || null,
      note: selectedDate
        ? `Preferred delivery time: ${selectedDate} ${selectedTimeSlot}`
        : null,
      deliveryOption: 'standard',
      orderDate: new Date().toISOString(),
      expectedDeliveryDate: expectedDeliveryDate,
    }

    console.log(orderPayload)

    try {
      const res = await PlaceOrder(orderPayload).unwrap()
      if (res?.success) {
        openNotification({
          type: 'success',
          title: 'Order placed successfully',
          message: 'Order confirmed — Track your order in My Orders.',
        })
        const createdOrderId =
          res?.data?.id || res?.data?.sellGroup?.id || String(res?.data)
        setOrderId(createdOrderId)
        dispatch(clearCart())

        try {
          const clearResult = await clearVisitorCartOnServer(createdOrderId)
          if (!clearResult.success) {
            openNotification({
              type: 'warning',
              title: 'Order placed but server cart not cleared',
              message:
                'Your order was placed, but we could not clear the cart on the server. You can retry from the order success screen.',
            })
            console.warn(
              'Server cart clearing failed after order. Call retryClearVisitorCart(orderId) to retry.'
            )
          }
        } catch (e) {
          console.warn('Unexpected error while clearing server cart:', e)
          openNotification({
            type: 'warning',
            title: 'Order placed but server cart not cleared',
            message:
              'Your order was placed, but there was an error clearing your server-side cart. Please retry from the order success screen or contact support.',
          })
        }
      } else {
        openNotification({
          type: 'error',
          title: 'Failed to place order',
          message:
            'Your order is failed. Please register or try another email.',
        })
        setOrderResponse(res || null)
        setOrderStatus('failed')
      }
    } catch (error) {
      console.error('Place order error:', error)
      openNotification({
        type: 'error',
        title: 'Something wrong!',
        message: getRTKErrorMessage(error!),
      })
      setOrderResponse(null)
      setOrderStatus('failed')
    }
  }

  // console.log(shippingAddressList)

  const renderContent = () => {
    if (currentStep === 0) {
      return (
        <ShippingStep
          nextStep={nextStep}
          shippingAddressList={shippingAddressList}
          selectedAddressId={selectedAddressId}
          setSelectedAddressId={setSelectedAddressId}
          selectedTimeSlot={selectedTimeSlot}
          setSelectedTimeSlot={setSelectedTimeSlot}
          setSelectedDate={setSelectedDate}
          setIsModalVisible={setIsModalVisible}
          shippingTimeSlots={shippingTimeSlots}
        />
      )
    } else if (currentStep === 1) {
      return (
        <PaymentStep
          prevStep={prevStep}
          currentAddress={currentAddress}
          selectedPaymentMethod={selectedPaymentMethod}
          setSelectedPaymentMethod={setSelectedPaymentMethod}
          // isTermsAccepted={isTermsAccepted}
          // setIsTermsAccepted={setIsTermsAccepted}
          handlePlaceOrder={handlePlaceOrder}
          total={totals.total}
          currentStep={currentStep}
        />
      )
    }
    return null
  }

  if (orderStatus === 'success' && orderResponse) {
    return (
      <OrderSuccessInvoice
        // @ts-ignore
        response={orderResponse}
        onRetryClear={(id?: string) => retryClearVisitorCart(id)}
      />
    )
  }

  if (orderStatus === 'failed') {
    return <OrderFailure />
  }

  // Guard Logic moved here
  const safeProducts = products ?? []
  if (safeProducts.length === 0) {
    return <EmptyCartBlock />
  }

  const productCount = (products ?? []).reduce(
    (acc, p) => acc + (p?.quantity ?? 0),
    0
  )

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-8 text-center hidden md:block">
          Secure Checkout
        </h1>

        {/* Order checkout page */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Left Side: Product List & Forms (Occupies 2/3 on large screens) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header Section */}
            <div
              className="border-b pb-4"
              style={{ borderColor: 'rgba(0,0,0,0.08)' }}
            >
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">
                Order summary
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                You have{' '}
                <span className="font-medium text-gray-800">
                  {productCount} items
                </span>{' '}
                in your cart
              </p>
            </div>

            {/* Scrollable Cart Items */}
            <div className="max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              <CartItems products={productsInfo} />
            </div>

            {/* Checkout Stepper Content (Shipping/Payment) */}
            <div className="bg-white rounded-sm  border border-gray-100 p-6 sm:p-8">
              {renderContent()}

              {/* Loading Overlay or Message */}
              {clearServerCartInProgress && (
                <div className="mt-6 flex items-center gap-2 text-sm text-blue-600 animate-pulse">
                  <div className="w-2 h-2 bg-blue-600 rounded-sm"></div>
                  Clearing server cart...
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Totals & Summary (Sticky Sidebar) */}
          <div className="lg:sticky lg:top-8">
            <OrderSummary
              currentStep={currentStep}
              nextStep={nextStep}
              prevStep={prevStep}
              handlePlaceOrder={handlePlaceOrder}
              isStepValid={
                currentStep === 0
                  ? Boolean(
                      selectedAddressId && selectedDate && selectedTimeSlot
                    )
                  : Boolean(selectedPaymentMethod)
              }
            />
          </div>
        </div>

        <div className="text-center text-sm text-gray-500 space-y-2 mt-4 w-full">
          <p className="flex justify-center items-center font-bold">
            <SafetyOutlined className="text-green-500 mr-2 text-lg" />
            100% Secure Transaction Guaranteed
          </p>
          <p>30-Day Money-Back Guarantee | Encrypted Payment</p>
        </div>
      </div>

      <NewAddressModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSave={handleAddNewAddress}
        isLoading={isLoading}
      />
    </div>
  )
}

export default CheckoutCoordinator
