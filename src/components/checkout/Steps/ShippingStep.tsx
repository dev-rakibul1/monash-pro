// src/components/checkout/Steps/ShippingStep.tsx
import { NewAddressFormValues } from '@/types/Common'
import {
  ArrowLeftOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  HeartOutlined,
  TruckOutlined,
} from '@ant-design/icons'
import type { DatePickerProps } from 'antd'
import { Button, DatePicker, Select } from 'antd'
import dayjs from 'dayjs'
import React, { useEffect } from 'react'
import AddressSelector from '../Partials/AddressSelector'

interface ShippingStepProps {
  nextStep: () => void
  shippingAddressList: NewAddressFormValues[]
  selectedAddressId: string
  setSelectedAddressId: (id: string) => void
  selectedTimeSlot: string
  setSelectedTimeSlot: (slot: string) => void
  setSelectedDate: (date: string | null) => void
  setIsModalVisible: (visible: boolean) => void
  shippingTimeSlots: { value: string; label: string }[]
}

const ShippingStep: React.FC<ShippingStepProps> = ({
  shippingAddressList,
  selectedAddressId,
  setSelectedAddressId,
  selectedTimeSlot,
  setSelectedTimeSlot,
  setSelectedDate,
  setIsModalVisible,
  shippingTimeSlots,
}) => {
  // Helper: disable dates before today
  const disabledDate = (current: dayjs.Dayjs) => {
    return current.isBefore(dayjs().startOf('day'))
  }

  // DatePicker change handler
  const onDateChange: DatePickerProps['onChange'] = (date, dateString) => {
    if (!date) {
      setSelectedDate(null)
      return
    }
    setSelectedDate(dateString)
  }

  // Choose a sensible default time slot:
  // - prefer a slot that contains the current hour (e.g. current time falls into 12:00-13:00)
  // - otherwise fall back to the recommended slot (index 1) or the first slot
  const pickDefaultSlot = (): string => {
    const now = dayjs()
    const currentHour = now.hour()

    for (const slot of shippingTimeSlots) {
      const [start, end] = slot.value.split('-')
      try {
        const startHour = Number(start.split(':')[0])
        const endHour = Number(end.split(':')[0])
        if (Number.isFinite(startHour) && Number.isFinite(endHour)) {
          if (currentHour >= startHour && currentHour < endHour) {
            return slot.value
          }
        }
      } catch {
        // ignore parse errors
      }
    }

    return shippingTimeSlots?.[1]?.value ?? shippingTimeSlots?.[0]?.value ?? ''
  }

  // On mount, default date => today and default time slot
  useEffect(() => {
    // set today's date (YYYY-MM-DD)
    const todayString = dayjs().format('YYYY-MM-DD')
    // calling setSelectedDate with same value is harmless if parent already set it
    setSelectedDate(todayString)

    // set default time slot if none selected
    if (!selectedTimeSlot) {
      const defaultSlot = pickDefaultSlot()
      if (defaultSlot) setSelectedTimeSlot(defaultSlot)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const isFormComplete = Boolean(selectedAddressId && selectedTimeSlot)

  return (
    <div className='space-y-3'>
      <div className='flex justify-between items-center mb-1'>
        <h2 className='text-base font-semibold text-gray-900'>
          Select Shipping Address
        </h2>
        <Button
          size='large'
          className='hidden md:inline-flex text-gray-600 border-gray-300 shadow-sm'
          disabled
          icon={<ArrowLeftOutlined />}
        >
          BACK
        </Button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        {shippingAddressList?.map((addr) => (
          <AddressSelector
            key={addr.id}
            address={addr}
            isSelected={addr.id === selectedAddressId}
            onSelect={() => setSelectedAddressId(addr.id)}
          />
        ))}
      </div>

      <Button
        size='large'
        type='dashed'
        className='w-full sm:w-auto border-blue-500 text-blue-500 hover:!border-blue-600 hover:!text-blue-600 font-semibold'
        icon={<HeartOutlined />}
        onClick={() => setIsModalVisible(true)}
      >
        Add New Address
      </Button>

      <h2 className='text-base font-semibold text-gray-900'>Date & Time</h2>
      <div className='shadow-sm border border-gray-100 rounded-sm p-4'>
        <div className='flex flex-col sm:flex-row gap-4'>
          <DatePicker
            size='large'
            onChange={onDateChange}
            placeholder='Select Delivery Date'
            className='!w-full !rounded-sm'
            suffixIcon={<CalendarOutlined className='text-gray-400' />}
            defaultValue={dayjs()}
            disabledDate={disabledDate}
            format='YYYY-MM-DD'
          />
          <Select
            size='large'
            value={selectedTimeSlot || undefined}
            onChange={(val) => setSelectedTimeSlot(val)}
            className='!w-full !rounded-sm'
            options={shippingTimeSlots}
            placeholder='Select Time Slot'
            suffixIcon={<ClockCircleOutlined className='text-gray-400' />}
          />
        </div>

        <p className='text-green-600 font-bold mt-4 flex items-center'>
          <TruckOutlined className='mr-2' /> Delivery is FREE for this order!
        </p>

        <div className='mt-4 text-sm text-gray-500'>
          {!isFormComplete ? (
            <p className='text-red-600'>
              Please select a shipping address and time slot to continue.
            </p>
          ) : (
            <p className='text-gray-600'>
              Selected delivery: {dayjs().format('YYYY-MM-DD')} •{' '}
              {selectedTimeSlot}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ShippingStep
