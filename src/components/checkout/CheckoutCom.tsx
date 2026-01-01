// 'use client'

// import {
//   addToCart,
//   deleteFromCart,
//   removeOneFromCart,
// } from '@/redux/features/cart'
// import { useAppDispatch, useAppSelector } from '@/redux/hooks'
// import { IProduct } from '@/types/Common'
// import {
//   ArrowLeftOutlined,
//   ArrowRightOutlined,
//   CalendarOutlined,
//   ClockCircleOutlined,
//   CreditCardOutlined,
//   DeleteOutlined, // Corrected typo here
//   EnvironmentOutlined,
//   HeartOutlined,
//   MinusOutlined,
//   PlusOutlined,
//   RightOutlined,
//   SafetyOutlined,
//   TruckOutlined,
// } from '@ant-design/icons'
// import type { DatePickerProps } from 'antd'
// import {
//   Button,
//   Checkbox,
//   DatePicker,
//   Divider,
//   Form,
//   Input,
//   Modal,
//   Radio,
//   Select,
//   Space,
//   Steps,
//   Tag,
// } from 'antd'
// import React, { useState } from 'react'

// // --- Mock Data ---
// const mockCartItems = [
//   {
//     id: 1,
//     name: 'Hass Avocados, Ready-to-Eat',
//     price: 8.0,
//     oldPrice: 8.0,
//     weight: '1 kg',
//     quantity: 1,
//   },
//   {
//     id: 2,
//     name: 'Drink Gold Kili Matcha Latte tea instant 10 bags of 25 g',
//     price: 18.0,
//     oldPrice: 20.0,
//     weight: '25 g',
//     quantity: 1,
//   },
//   {
//     id: 3,
//     name: 'Drink Gold Kili Matcha Latte tea instant 10 bags of 25 g',
//     price: 2.0,
//     oldPrice: 2.0,
//     weight: '25 g',
//     quantity: 2,
//   },
// ]

// let nextAddressId = 3
// const initialShippingAddresses = [
//   {
//     id: '1',
//     name: 'James Maria Ter-Parisinyan',
//     street: 'Prueba street, 12 bld',
//     city: 'Yerevan, Armenia 1357',
//     phone: '+374 13245679',
//   },
//   {
//     id: '2',
//     name: 'Jane Smith',
//     street: 'Zakyan street, 3 bld',
//     city: 'Yerevan, Armenia 1330',
//     phone: '+374 13245679',
//   },
// ]

// const shippingTimeSlots = [
//   { value: '11:00-12:00', label: '11:00 AM - 12:00 PM' },
//   { value: '12:00-13:00', label: '12:00 PM - 01:00 PM (Recommended)' },
//   { value: '13:00-14:00', label: '01:00 PM - 02:00 PM' },
// ]

// const totals = (function () {
//   const s = mockCartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   )
//   const o = mockCartItems.reduce(
//     (sum, item) => sum + item.oldPrice * item.quantity,
//     0
//   )
//   return { subtotal: s, sale: o - s, shipping: 0, total: s }
// })()

// // --- Shared Components (Item, Address Selector, Modal - remain the same) ---

// const OrderSummaryItem: React.FC<{ item: (typeof mockCartItems)[0] }> = ({
//   item,
// }) => (
//   <div className='flex py-3 border-b border-gray-100 last:border-b-0'>
//     <div className='w-16 h-16 bg-gray-100 rounded-sm flex-shrink-0 mr-4 flex items-center justify-center overflow-hidden'>
//       <span className='text-xs text-gray-500'>IMG</span>
//     </div>
//     <div className='flex-grow'>
//       <h4 className='font-semibold text-sm text-gray-800'>{item.name}</h4>
//       <p className='text-xs text-gray-500'>
//         Qty: {item.quantity} | {item.weight}
//       </p>
//     </div>
//     <div className='text-right'>
//       <p className='font-bold text-gray-800 text-sm'>
//         {item.price.toFixed(3)} ֏
//       </p>
//       {item.oldPrice > item.price && (
//         <p className='text-xs text-red-500 line-through'>
//           {item.oldPrice.toFixed(3)} ֏
//         </p>
//       )}
//     </div>
//   </div>
// )

// const AddressSelector: React.FC<{
//   address: (typeof initialShippingAddresses)[0]
//   isSelected: boolean
//   onSelect: () => void
// }> = ({ address, isSelected, onSelect }) => (
//   // Applied original Card classes and padding to the div
//   <div
//     className={`w-full cursor-pointer transition-all duration-300 rounded-sm p-4 ${
//       isSelected
//         ? 'border-2 border-green-500 bg-green-50 shadow-lg' // Added shadow-lg back
//         : 'border border-gray-200 hover:border-blue-300'
//     }`}
//     onClick={onSelect}
//   >
//     <div className='flex justify-between items-start'>
//       <div>
//         <h4 className='font-bold text-base text-gray-900'>{address.name}</h4>
//         <p className='text-sm text-gray-600'>{address.street}</p>
//         <p className='text-sm text-gray-600'>{address.city}</p>
//         <p className='text-sm text-gray-600'>Phone: {address.phone}</p>
//       </div>
//       {isSelected && (
//         <div className='flex items-center text-green-600 font-semibold'>
//           <SafetyOutlined className='text-xl' />
//         </div>
//       )}
//     </div>
//   </div>
// )

// const NewAddressModal: React.FC<{
//   visible: boolean
//   onClose: () => void
//   onSave: (values: any) => void
// }> = ({ visible, onClose, onSave }) => {
//   const [form] = Form.useForm()
//   const handleSave = () => {
//     form
//       .validateFields()
//       .then(onSave)
//       .catch((info) => console.log('Validate Failed:', info))
//   }

//   return (
//     <Modal
//       title={
//         <span className='text-xl font-bold flex items-center'>
//           <EnvironmentOutlined className='mr-2 text-blue-500' /> Add New
//           Shipping Address
//         </span>
//       }
//       open={visible}
//       onCancel={onClose}
//       footer={[
//         <Button key='back' onClick={onClose}>
//           Cancel
//         </Button>,
//         <Button
//           key='submit'
//           type='primary'
//           className='bg-blue-600'
//           onClick={handleSave}
//         >
//           Save Address
//         </Button>,
//       ]}
//     >
//       <Form
//         form={form}
//         layout='vertical'
//         name='new_address_form'
//         className='mt-4'
//       >
//         <Form.Item
//           name='name'
//           label='Full Name'
//           rules={[{ required: true, message: 'Please input your full name!' }]}
//         >
//           <Input size='large' />
//         </Form.Item>
//         <Form.Item
//           name='street'
//           label='Street Address'
//           rules={[
//             { required: true, message: 'Please input your street address!' },
//           ]}
//         >
//           <Input size='large' />
//         </Form.Item>
//         <div className='grid grid-cols-2 gap-4'>
//           <Form.Item
//             name='city'
//             label='City'
//             rules={[{ required: true, message: 'Please input your city!' }]}
//           >
//             <Input size='large' />
//           </Form.Item>
//           <Form.Item
//             name='zip'
//             label='Zip Code'
//             rules={[{ required: true, message: 'Please input your zip code!' }]}
//           >
//             <Input size='large' />
//           </Form.Item>
//         </div>
//         <Form.Item
//           name='phone'
//           label='Phone Number'
//           rules={[
//             { required: true, message: 'Please input your phone number!' },
//           ]}
//         >
//           <Input size='large' />
//         </Form.Item>
//       </Form>
//     </Modal>
//   )
// }

// // ----------------------------------------------------
// // --- NEW: Multi-Form Components ---
// // ----------------------------------------------------

// interface ShippingFormProps {
//   nextStep: () => void
//   currentStep: number
//   shippingAddressList: typeof initialShippingAddresses
//   selectedAddressId: string
//   setSelectedAddressId: (id: string) => void
//   selectedTimeSlot: string
//   setSelectedTimeSlot: (slot: string) => void
//   setSelectedDate: (date: string | null) => void
//   setIsModalVisible: (visible: boolean) => void
// }

// const ShippingForm: React.FC<ShippingFormProps> = ({
//   nextStep,
//   currentStep,
//   shippingAddressList,
//   selectedAddressId,
//   setSelectedAddressId,
//   selectedTimeSlot,
//   setSelectedTimeSlot,
//   setSelectedDate,
//   setIsModalVisible,
// }) => {
//   const onDateChange: DatePickerProps['onChange'] = (date, dateString) => {
//     setSelectedDate(dateString)
//   }

//   return (
//     <div className='space-y-8'>
//       <div className='flex justify-between items-center mb-6'>
//         <h2 className='text-base font-semibold text-gray-900'>
//           1. Select Shipping Address
//         </h2>
//         {/* Back Button is disabled in Step 0, but kept for consistency */}
//         {currentStep > 0 && (
//           <Button
//             size='large'
//             className='hidden md:inline-flex text-gray-600 border-gray-300 shadow-sm'
//             disabled
//             icon={<ArrowLeftOutlined />}
//           >
//             BACK
//           </Button>
//         )}
//       </div>

//       <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
//         {shippingAddressList.map((addr) => (
//           <AddressSelector
//             key={addr.id}
//             address={addr}
//             isSelected={addr.id === selectedAddressId}
//             onSelect={() => setSelectedAddressId(addr.id)}
//           />
//         ))}
//       </div>

//       <Button
//         size='large'
//         type='dashed'
//         className='w-full sm:w-auto border-blue-500 text-blue-500 hover:!border-blue-600 hover:!text-blue-600 font-semibold'
//         icon={<HeartOutlined />}
//         onClick={() => setIsModalVisible(true)}
//       >
//         Add New Address
//       </Button>

//       <Divider className='!my-8' />

//       <h2 className='text-base font-semibold text-gray-900'>2. Date & Time</h2>
//       {/* Replaced Card with div, maintained shadow and styling */}
//       <div className='shadow-sm border border-gray-100 rounded-sm p-4'>
//         <div className='flex flex-col sm:flex-row gap-4'>
//           <DatePicker
//             size='large'
//             onChange={onDateChange}
//             placeholder='Select Delivery Date'
//             className='!w-full !rounded-sm'
//             suffixIcon={<CalendarOutlined className='text-gray-400' />}
//           />
//           <Select
//             size='large'
//             value={selectedTimeSlot}
//             onChange={setSelectedTimeSlot}
//             prefix={<ClockCircleOutlined className='text-gray-400' />}
//             className='!w-full !rounded-sm'
//             options={shippingTimeSlots}
//           />
//         </div>
//         <p className='text-green-600 font-bold mt-4 flex items-center'>
//           <TruckOutlined className='mr-2' /> Delivery is FREE for this order!
//         </p>
//       </div>

//       {/* Navigation for ShippingForm - Bottom Right ONLY */}
//       <div className='flex justify-end items-end pt-4'>
//         <button
//           className='bg-blue-600 hover:!bg-blue-700 !border-blue-600 !h-auto py-3 px-8 font-semibold text-lg shadow-sm'
//           onClick={nextStep}
//         >
//           Continue to payment <RightOutlined />
//         </button>
//       </div>
//     </div>
//   )
// }

// interface PaymentFormProps {
//   prevStep: () => void
//   currentStep: number
//   currentAddress: (typeof initialShippingAddresses)[0] | undefined
//   selectedPaymentMethod: string
//   setSelectedPaymentMethod: (method: string) => void
//   isTermsAccepted: boolean
//   setIsTermsAccepted: (accepted: boolean) => void
//   handlePlaceOrder: () => void
//   total: number
// }

// const PaymentForm: React.FC<PaymentFormProps> = ({
//   prevStep,
//   currentStep,
//   currentAddress,
//   selectedPaymentMethod,
//   setSelectedPaymentMethod,
//   isTermsAccepted,
//   setIsTermsAccepted,
//   handlePlaceOrder,
//   total,
// }) => {
//   return (
//     <div className='space-y-8'>
//       <div className='flex justify-between items-center mb-6'>
//         <h2 className='text-base font-semibold text-gray-900'>
//           3. Select Payment Method
//         </h2>
//         {/* Back Button for desktop view, top-left */}
//         {currentStep > 0 && (
//           <Button
//             size='large'
//             className='hidden md:inline-flex text-gray-600 border-gray-300 shadow-sm'
//             onClick={prevStep}
//             icon={<ArrowLeftOutlined />}
//           >
//             BACK
//           </Button>
//         )}
//       </div>

//       {/* Replaced Card with div, maintained shadow and styling */}
//       <div className='shadow-lg border border-blue-200 bg-blue-50 rounded-sm p-4'>
//         <Radio.Group
//           value={selectedPaymentMethod}
//           onChange={(e) => setSelectedPaymentMethod(e.target.value)}
//           buttonStyle='solid'
//           className='w-full'
//         >
//           <Space direction='vertical' className='w-full' size='middle'>
//             <Radio
//               // value='card' is the standard value for credit card payment
//               value='card'
//               className='p-3 w-full border rounded-sm bg-white shadow-sm'
//             >
//               <span className='font-bold text-gray-800 flex items-center'>
//                 {/* Corrected the icon usage */}
//                 <CreditCardOutlined className='text-xl mr-2 text-blue-600' />{' '}
//                 Credit/Debit Card
//               </span>
//             </Radio>
//             <Radio
//               value='paypal'
//               className='p-3 w-full border rounded-sm bg-white shadow-sm'
//             >
//               <span className='font-bold text-gray-800'>PayPal Express</span>
//             </Radio>
//             <Radio
//               value='cash'
//               className='p-3 w-full border rounded-sm bg-white shadow-sm'
//             >
//               <span className='font-bold text-gray-800'>
//                 Cash on Delivery (COD)
//               </span>
//             </Radio>
//           </Space>
//         </Radio.Group>
//       </div>

//       <h2 className='text-base font-semibold text-gray-900'>
//         4. Review & Place Order
//       </h2>
//       {/* Replaced Card with div, manual styling applied */}
//       <div className='shadow-sm border border-gray-100 rounded-sm p-4'>
//         <h4 className='font-bold text-base text-gray-900 mb-1'>Shipping To</h4>
//         <p className='font-semibold'>{currentAddress?.name}</p>
//         <p className='text-sm text-gray-600'>
//           {currentAddress?.street}, {currentAddress?.city}
//         </p>
//       </div>

//       <Checkbox
//         className='font-medium text-gray-700'
//         checked={isTermsAccepted}
//         onChange={(e) => setIsTermsAccepted(e.target.checked)}
//       >
//         I confirm that all details are correct and I accept the Terms &
//         Conditions.
//       </Checkbox>

//       {/* Navigation for PaymentForm - Bottom Right ONLY */}
//       <div className='flex justify-end items-end pt-4'>
//         {/* Back Button for Mobile View - Top left is only for desktop now, mobile back is here */}
//         {currentStep > 0 && (
//           <Button
//             size='large'
//             className='md:hidden text-gray-600 border-gray-300 shadow-sm mr-auto'
//             onClick={prevStep}
//             icon={<ArrowLeftOutlined />}
//           >
//             BACK
//           </Button>
//         )}

//         <Button
//           size='large'
//           type='primary'
//           className='bg-green-600 hover:!bg-green-700 !border-green-600 !h-auto py-3 px-8 font-semibold text-lg shadow-sm'
//           onClick={handlePlaceOrder}
//           disabled={!isTermsAccepted}
//         >
//           PAY {totals.total.toFixed(3)} ֏ &nbsp;
//           <ArrowRightOutlined />
//         </Button>
//       </div>
//     </div>
//   )
// }

// // ----------------------------------------------------
// // --- Main Checkout Component (Coordinator) ---
// // ----------------------------------------------------

// const BetterCheckoutPage: React.FC = () => {
//   const [currentStep, setCurrentStep] = useState(0)
//   const [shippingAddressList, setShippingAddressList] = useState(
//     initialShippingAddresses
//   )
//   const [selectedAddressId, setSelectedAddressId] = useState(
//     initialShippingAddresses[0].id
//   )
//   const [selectedDate, setSelectedDate] = useState<string | null>(null)
//   const [selectedTimeSlot, setSelectedTimeSlot] = useState(
//     shippingTimeSlots[1].value
//   )
//   // Corrected initial state to 'card'
//   const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card')
//   const [isModalVisible, setIsModalVisible] = useState(false)
//   const [isTermsAccepted, setIsTermsAccepted] = useState(false)
//   const [promoCode, setPromoCode] = useState('') // New state for promo code

//   const nextStep = () => setCurrentStep(currentStep + 1)
//   const prevStep = () => setCurrentStep(currentStep - 1)

//   const currentAddress = shippingAddressList.find(
//     (a) => a.id === selectedAddressId
//   )

//   const handleAddNewAddress = (newAddressData: any) => {
//     const newId = String(nextAddressId++)
//     const newAddress = {
//       ...newAddressData,
//       id: newId,
//       city: `${newAddressData.city}, Armenia ${newAddressData.zip}`,
//     }
//     setShippingAddressList((prev) => [...prev, newAddress])
//     setSelectedAddressId(newId)
//     setIsModalVisible(false)
//   }

//   // Product cart
//   const { products, totalAmount } = useAppSelector((state) => state.cart)
//   const dispatch = useAppDispatch()

//   const productCount = products?.reduce(
//     (total, product) => total + product.quantity!,
//     0
//   )

//   const handleToCartIncrement = (product: IProduct) => {
//     dispatch(addToCart(product))
//   }

//   const handleToCartDecrement = (product: IProduct) => {
//     dispatch(removeOneFromCart(product))
//   }

//   // --- FINAL SUBMISSION LOGIC (Consolidates ALL data) ---
//   const handlePlaceOrder = () => {
//     if (!isTermsAccepted) {
//       alert('Please accept the Terms & Conditions before placing your order.')
//       return
//     }

//     const productsPayload = mockCartItems.map((item) => ({
//       product_id: item.id,
//       quantity: item.quantity,
//       price_at_order: item.price,
//     }))

//     const checkoutData = {
//       order_id: `ORD-${Date.now()}`,
//       customer_info: currentAddress,
//       delivery_details: {
//         date: selectedDate,
//         time_slot: selectedTimeSlot,
//       },
//       payment_method: selectedPaymentMethod,
//       promo_code: promoCode || null, // Include promo code
//       order_items: productsPayload,
//       totals: {
//         subtotal: totalAmount,
//         sale: totals.sale,
//         shipping: totals.shipping,
//         final_total: totals.total,
//       },
//       terms_accepted: isTermsAccepted,
//     }

//     console.log('--- FINAL CHECKOUT DATA SENT TO BACKEND ---')
//     console.log(JSON.stringify(checkoutData, null, 2))
//     console.log('-------------------------------------------')

//     alert(
//       `Order Placed Successfully!\nTotal: ${totals.total.toFixed(
//         3
//       )} ֏\nCheck console for the full payload sent to your backend.`
//     )
//   }

//   const renderContent = () => {
//     if (currentStep === 0) {
//       return (
//         <ShippingForm
//           nextStep={nextStep}
//           currentStep={currentStep}
//           shippingAddressList={shippingAddressList}
//           selectedAddressId={selectedAddressId}
//           setSelectedAddressId={setSelectedAddressId}
//           selectedTimeSlot={selectedTimeSlot}
//           setSelectedTimeSlot={setSelectedTimeSlot}
//           setSelectedDate={setSelectedDate}
//           setIsModalVisible={setIsModalVisible}
//         />
//       )
//     } else if (currentStep === 1) {
//       return (
//         <PaymentForm
//           prevStep={prevStep}
//           currentStep={currentStep}
//           currentAddress={currentAddress}
//           selectedPaymentMethod={selectedPaymentMethod}
//           setSelectedPaymentMethod={setSelectedPaymentMethod}
//           isTermsAccepted={isTermsAccepted}
//           setIsTermsAccepted={setIsTermsAccepted}
//           handlePlaceOrder={handlePlaceOrder}
//           total={totals.total}
//         />
//       )
//     }
//     return null
//   }

//   return (
//     <div className='min-h-screen bg-gray-50 p-4 sm:p-8'>
//       <div className='max-w-7xl mx-auto'>
//         <h1 className='text-4xl font-black text-gray-900 mb-8 text-center hidden md:block'>
//           Secure Checkout
//         </h1>

//         <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
//           {/* -------------------- LEFT COLUMN (SHIPPING/PAYMENT) -------------------- */}
//           <div className='lg:col-span-2 space-y-6'>
//             {/* --- Mobile Step Tracker --- */}
//             <div className='md:hidden'>
//               <Steps
//                 current={currentStep}
//                 direction='horizontal'
//                 size='small'
//                 items={[
//                   {
//                     title: 'Shipping',
//                     status: currentStep === 0 ? 'process' : 'finish',
//                   },
//                   {
//                     title: 'Payment',
//                     status: currentStep === 1 ? 'process' : 'wait',
//                   },
//                 ]}
//                 className='mb-6'
//               />
//             </div>

//             {/* Replaced Card with div, added shadow and background styling */}
//             <div className='shadow-sm rounded-sm p-4 sm:p-6 bg-white'>
//               {/* Renders the current step's component */}
//               {renderContent()}
//             </div>

//             {/* --- Trust Seals (Eye-catching) --- */}
//             <div className='text-center text-sm text-gray-500 space-y-2 mt-4'>
//               <p className='flex justify-center items-center font-bold'>
//                 <SafetyOutlined className='text-green-500 mr-2 text-lg' /> 100%
//                 Secure Transaction Guaranteed
//               </p>
//               <p>30-Day Money-Back Guarantee | Encrypted Payment</p>
//             </div>
//           </div>

//           {/* -------------------- RIGHT COLUMN (ORDER SUMMARY) -------------------- */}
//           <div className='lg:col-span-1'>
//             <div className='sticky top-4 space-y-4'>
//               {/* Promo Code Input */}
//               <div className='shadow-sm rounded-sm p-4 bg-white'>
//                 <h3 className='font-bold mb-2 text-gray-800'>
//                   Have a promo-code?
//                 </h3>
//                 <Space.Compact className='w-full'>
//                   <Input
//                     size='large'
//                     placeholder='Promo-code'
//                     value={promoCode}
//                     onChange={(e) => setPromoCode(e.target.value)}
//                   />
//                   <Button
//                     size='large'
//                     type='primary'
//                     className='bg-green-600 hover:!bg-green-700 !border-green-600'
//                   >
//                     APPLY
//                   </Button>
//                 </Space.Compact>
//               </div>

//               {/* Order Summary div (Visual Focus) - Replaced Card */}
//               <div className='shadow-sm rounded-sm bg-white'>
//                 {/* Manually recreated Card header structure and style */}
//                 <div className='p-4 border-b-3 border-blue-600'>
//                   <h2 className='text-xl font-extrabold text-blue-600'>
//                     ORDER SUMMARY
//                   </h2>
//                 </div>
//                 {/* Manually added padding to body content */}
//                 <div className='p-4'>
//                   <p className='text-sm text-gray-500 mb-4'>
//                     {productCount} items in Cart
//                   </p>

//                   {/* Cart details */}

//                   {/* Products List */}
//                   <div className='flex-1 '>
//                     {products.map((product: IProduct) => (
//                       <div
//                         key={product.id}
//                         className='w-full p-2 mt-3  hover:shadow-sm transition-all duration-300 border border-gray-200 hover:border-blue-200 rounded-sm-2xl'
//                       >
//                         <div className='flex gap-4'>
//                           {/* Product Image with Gradient Border */}
//                           <div className='flex-shrink-0 relative'>
//                             <div className='w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-sm-sm p-0.5'>
//                               <img
//                                 src={product.images?.[0] ?? ''}
//                                 alt={product?.name}
//                                 className='w-full h-full object-cover rounded-sm-sm'
//                               />
//                             </div>
//                             {product.quantity && product.quantity > 1 && (
//                               <Tag
//                                 color='blue'
//                                 className='absolute -top-2 -right-2 text-xs font-bold'
//                               >
//                                 ×{product.quantity}
//                               </Tag>
//                             )}
//                           </div>

//                           {/* Product Info */}
//                           <div className='flex-1 min-w-0'>
//                             <div className='flex flex-col h-full justify-between'>
//                               <div>
//                                 <h2 className='text-base text-gray-800 line-clamp-2 mb-1'>
//                                   {product.name}
//                                 </h2>
//                                 <p className='text-sm text-gray-500 mb-2'>
//                                   ${(product.sellingPrice ?? 0).toFixed(2)} each
//                                 </p>
//                                 <div className='flex items-center justify-between'>
//                                   <span className='text-lg font-bold text-blue-600'>
//                                     $
//                                     {(
//                                       (product.sellingPrice ?? 0) *
//                                       (product.quantity ?? 0)
//                                     ).toFixed(2)}
//                                   </span>

//                                   {/* Quantity Controls */}
//                                   <div className='flex items-center gap-2 bg-gray-100 rounded-sm-full px-2 py-1'>
//                                     <Button
//                                       size='small'
//                                       type='text'
//                                       className='flex items-center justify-center w-6 h-6 min-w-6 rounded-sm-full hover:bg-white'
//                                       onClick={() =>
//                                         handleToCartDecrement(product)
//                                       }
//                                     >
//                                       <MinusOutlined className='text-xs' />
//                                     </Button>

//                                     <span className='min-w-6 text-center font-bold text-gray-700 text-sm'>
//                                       {product.quantity ?? 0}
//                                     </span>

//                                     <Button
//                                       size='small'
//                                       type='text'
//                                       className='flex items-center justify-center w-6 h-6 min-w-6 rounded-sm-full hover:bg-white'
//                                       onClick={() =>
//                                         handleToCartIncrement(product)
//                                       }
//                                     >
//                                       <PlusOutlined className='text-xs' />
//                                     </Button>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>

//                           {/* Delete Button */}
//                           <Button
//                             type='text'
//                             danger
//                             size='small'
//                             className='flex items-center justify-center w-8 h-8 rounded-sm-full hover:bg-red-50 self-start'
//                             onClick={() => dispatch(deleteFromCart(product))}
//                           >
//                             <DeleteOutlined className='text-sm' />
//                           </Button>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* <div className='space-y-2 mb-4 max-h-60 overflow-y-auto pr-2'>
//                     {mockCartItems.map((item) => (
//                       <OrderSummaryItem key={item.id} item={item} />
//                     ))}
//                   </div> */}
//                   <Divider className='my-0' />
//                   <div className='space-y-2 py-4 text-gray-700'>
//                     <div className='flex justify-between font-semibold'>
//                       <span>Subtotal:</span>
//                       <span>{totalAmount.toFixed(3)} ֏</span>
//                     </div>
//                     {totals.sale > 0 && (
//                       <div className='flex justify-between'>
//                         <span>Sale / Discount:</span>
//                         <span className='text-red-600 font-bold'>
//                           - {totals.sale.toFixed(3)} ֏
//                         </span>
//                       </div>
//                     )}
//                     <div className='flex justify-between'>
//                       <span>Shipping:</span>
//                       <span className='text-green-600 font-bold'>FREE</span>
//                     </div>
//                   </div>
//                   <Divider className='my-0' />
//                   <div className='flex justify-between items-center pt-4 font-extrabold text-3xl text-gray-900'>
//                     <span>Total:</span>
//                     <span className='text-blue-600'>
//                       {totals.total.toFixed(3)} ֏
//                     </span>
//                   </div>
//                   <Button
//                     type='link'
//                     className='mt-4 p-0 text-gray-500 text-sm hover:!text-gray-700 w-full text-center'
//                   >
//                     View / Edit Shopping Cart
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* --- New Address Modal Rendering --- */}
//       <NewAddressModal
//         visible={isModalVisible}
//         onClose={() => setIsModalVisible(false)}
//         onSave={handleAddNewAddress}
//       />
//     </div>
//   )
// }

// export default BetterCheckoutPage
