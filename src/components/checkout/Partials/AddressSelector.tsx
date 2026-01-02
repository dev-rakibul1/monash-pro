import { SafetyOutlined } from '@ant-design/icons'
import React from 'react'
// @ts-ignore
import { ShippingAddress } from '../CheckoutCoordinator'

interface AddressSelectorProps {
  address: ShippingAddress
  isSelected: boolean
  onSelect: () => void
}

const AddressSelector: React.FC<AddressSelectorProps> = ({
  address,
  isSelected,
  onSelect,
}) => (
  <div
    className={`w-full cursor-pointer transition-all duration-300 rounded-sm p-4 ${
      isSelected
        ? 'border-2 border-green-500 bg-green-50 shadow-lg'
        : 'border border-gray-200 hover:border-blue-300'
    }`}
    onClick={onSelect}
  >
    <div className='flex justify-between items-start'>
      <div>
        <h4 className=' text-sm text-gray-900'>{address.name}</h4>
        <p className='text-sm text-gray-600'>{address.street}</p>
        <p className='text-sm text-gray-600'>{address.city}</p>
        <p className='text-sm text-gray-600'>Phone: {address.phone}</p>
      </div>
      {isSelected && (
        <div className='flex items-center text-green-600 font-semibold'>
          <SafetyOutlined className='text-xl' />
        </div>
      )}
    </div>
  </div>
)

export default AddressSelector
