import { NewAddressFormValues } from '@/types/Common'
import {
    BankOutlined,
    CloseOutlined,
    EnvironmentOutlined,
    GlobalOutlined,
    HomeOutlined,
    MailOutlined,
    PhoneOutlined,
    SaveOutlined,
    UserOutlined,
} from '@ant-design/icons'
import { Button, Form, Input, Modal, Select, Switch } from 'antd'
import React from 'react'

const { Option } = Select

interface NewAddressModalProps {
  visible: boolean
  onClose: () => void
  onSave: (values: Omit<NewAddressFormValues, 'id'>) => void
  isLoading: boolean
}

const NewAddressModal: React.FC<NewAddressModalProps> = ({
  visible,
  onClose,
  onSave,
  isLoading,
}) => {
  const [form] = Form.useForm()

  const handleSave = () => {
    form
      .validateFields()
      .then(values => {
        onSave(values)
        // form.resetFields()
      })
      .catch(info => console.log('Validate Failed:', info))
  }

  const handleClose = () => {
    // form.resetFields()
    onClose()
  }

  // Countries list - you can expand this
  const countries = [
    { code: 'bd', name: 'Bangladesh' },
    { code: 'us', name: 'United States' },
    { code: 'uk', name: 'United Kingdom' },
    { code: 'ca', name: 'Canada' },
    { code: 'au', name: 'Australia' },
    { code: 'in', name: 'India' },
  ]

  // States list for different countries - you can expand this
  const statesByCountry: Record<string, string[]> = {
    bd: [
      'Dhaka',
      'Chittagong',
      'Rajshahi',
      'Khulna',
      'Barisal',
      'Sylhet',
      'Rangpur',
    ],
    us: [
      'Alabama',
      'Alaska',
      'Arizona',
      'Arkansas',
      'California',
      'Colorado',
      'Florida',
      'Georgia',
      'New York',
      'Texas',
    ],
    uk: ['England', 'Scotland', 'Wales', 'Northern Ireland'],
    ca: [
      'Alberta',
      'British Columbia',
      'Manitoba',
      'New Brunswick',
      'Ontario',
      'Quebec',
    ],
    au: [
      'New South Wales',
      'Queensland',
      'South Australia',
      'Tasmania',
      'Victoria',
      'Western Australia',
    ],
    in: [
      'Andhra Pradesh',
      'Karnataka',
      'Kerala',
      'Tamil Nadu',
      'Maharashtra',
      'Delhi',
      'West Bengal',
    ],
  }

  const SleekModalTitle = () => (
    <div className="flex items-center text-center justify-center py-3 border-b border-gray-100">
      <EnvironmentOutlined className="text-xl text-green-500 mr-2" />
      <span className="text-lg font-semibold text-gray-800 tracking-wide">
        Add New Delivery Address
      </span>
    </div>
  )

  const ModernModalFooter = [
    <Button
      key="back"
      onClick={handleClose}
      icon={<CloseOutlined />}
      className="border-gray-300 text-gray-500 hover:text-gray-700 transition-colors duration-200 rounded-sm"
      disabled={isLoading}
    >
      Cancel
    </Button>,
    <Button
      key="submit"
      type="primary"
      className="bg-green-600 hover:!bg-green-700 active:!bg-green-800 transition-all duration-200   shadow-green-200/50 transform hover:scale-[1.02] rounded-sm"
      onClick={handleSave}
      icon={<SaveOutlined />}
      loading={isLoading}
      disabled={isLoading}
    >
      Confirm & Save
    </Button>,
  ]

  return (
    <Modal
      title={<SleekModalTitle />}
      open={visible}
      onCancel={handleClose}
      footer={ModernModalFooter}
      bodyStyle={{ padding: '16px 20px' }}
      destroyOnClose={true}
      centered
      width={'90%'}
      style={{ maxWidth: 600 }}
      className="[&_.ant-modal-content]:!rounded-sm [&_.ant-modal-content]:! "
    >
      <div className="p-0">
        <Form
          form={form}
          layout="vertical"
          name="new_address_form_compact"
          className="space-y-3"
          initialValues={{
            country: 'bd',
            isDefault: false,
          }}
        >
          {/* Section 1: Contact Information */}
          <h4 className="text-base font-bold text-gray-700 pt-1 flex items-center">
            <UserOutlined className="mr-2 text-green-500" /> Contact Details
          </h4>

          <Form.Item
            name="name"
            className="mb-3"
            label={
              <span className="font-medium text-gray-600 text-sm">
                Full Name (Recipient)
              </span>
            }
            rules={[
              {
                required: true,
                message: 'Please input the recipient full name!',
              },
              {
                min: 2,
                message: 'Name must be at least 2 characters long!',
              },
              {
                max: 100,
                message: 'Name cannot exceed 100 characters!',
              },
            ]}
          >
            <Input
              placeholder="John Doe"
              prefix={
                <UserOutlined className="site-form-item-icon text-gray-400" />
              }
              className="hover:border-green-300 focus:border-green-500 rounded-sm"
            />
          </Form.Item>

          <Form.Item
            name="phone"
            className="mb-3"
            label={
              <span className="font-medium text-gray-600 text-sm">
                Phone Number
              </span>
            }
            rules={[
              { required: true, message: 'Please input your phone number!' },
              {
                pattern: /^\+?[\d\s\-\(\)]{8,20}$/,
                message: 'Please enter a valid phone number (8-20 digits).',
              },
            ]}
          >
            <Input
              placeholder="+1 (555) 123-4567 or 01712345678"
              prefix={
                <PhoneOutlined className="site-form-item-icon text-gray-400" />
              }
              className="hover:border-green-300 focus:border-green-500 rounded-sm"
            />
          </Form.Item>

          <Form.Item
            name="email"
            className="mb-3"
            label={
              <span className="font-medium text-gray-600 text-sm">
                Email Address
              </span>
            }
            rules={[
              {
                type: 'email',
                message: 'Please enter a valid email address!',
              },
            ]}
          >
            <Input
              placeholder="john.doe@example.com"
              prefix={
                <MailOutlined className="site-form-item-icon text-gray-400" />
              }
              className="hover:border-green-300 focus:border-green-500 rounded-sm"
            />
          </Form.Item>

          <div className="border-t border-gray-100 mt-4 pt-4"></div>

          {/* Section 2: Address Details */}
          <h4 className="text-base font-bold text-gray-700 flex items-center">
            <HomeOutlined className="mr-2 text-green-500" /> Shipping Location
          </h4>

          <Form.Item
            name="street"
            className="mb-3"
            label={
              <span className="font-medium text-gray-600 text-sm">
                Street Address
              </span>
            }
            rules={[
              {
                required: true,
                message: 'Please input your street address!',
              },
              {
                min: 5,
                message: 'Street address must be at least 5 characters long!',
              },
              {
                max: 255,
                message: 'Street address cannot exceed 255 characters!',
              },
            ]}
          >
            <Input.TextArea
              placeholder="House/Building number, Street name, Area"
              rows={2}
              className="hover:border-green-300 focus:border-green-500 rounded-sm"
              showCount
              maxLength={255}
            />
          </Form.Item>

          <Form.Item
            name="company"
            className="mb-3"
            label={
              <span className="font-medium text-gray-600 text-sm">
                Company (Optional)
              </span>
            }
          >
            <Input
              placeholder="Company name"
              prefix={
                <BankOutlined className="site-form-item-icon text-gray-400" />
              }
              className="hover:border-green-300 focus:border-green-500 rounded-sm"
            />
          </Form.Item>

          {/* Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Form.Item
              name="city"
              className="mb-3"
              label={
                <span className="font-medium text-gray-600 text-sm">City</span>
              }
              rules={[
                { required: true, message: 'Please input your city!' },
                {
                  min: 2,
                  message: 'City name must be at least 2 characters long!',
                },
              ]}
            >
              <Input
                placeholder="e.g., Dhaka"
                className="hover:border-green-300 focus:border-green-500 rounded-sm"
              />
            </Form.Item>

            <Form.Item
              name="zip"
              className="mb-3"
              label={
                <span className="font-medium text-gray-600 text-sm">
                  Zip / Postal Code
                </span>
              }
              rules={[
                { required: true, message: 'Please input your zip code!' },
                {
                  pattern: /^[a-zA-Z0-9\-\s]{3,10}$/,
                  message: 'Please enter a valid zip/postal code!',
                },
              ]}
            >
              <Input
                placeholder="e.g., 1200"
                className="hover:border-green-300 focus:border-green-500 rounded-sm"
              />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Form.Item
              name="country"
              className="mb-3"
              label={
                <span className="font-medium text-gray-600 text-sm">
                  Country
                </span>
              }
            >
              <Select
                placeholder="Select country"
                className="hover:border-green-300 focus:border-green-500 rounded-sm"
                suffixIcon={<GlobalOutlined className="text-gray-400" />}
              >
                {countries.map(country => (
                  <Option key={country.code} value={country.code}>
                    {country.name}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="state"
              className="mb-3"
              label={
                <span className="font-medium text-gray-600 text-sm">
                  State / Province
                </span>
              }
              rules={[
                {
                  required: true,
                  message: 'Please select your state/province!',
                },
              ]}
            >
              <Select
                placeholder="Select state"
                className="hover:border-green-300 focus:border-green-500 rounded-sm"
              >
                <Option value="">Select state</Option>
                {(() => {
                  const country = form.getFieldValue('country') || 'bd'
                  const states = statesByCountry[country] || []
                  return states.map(state => (
                    <Option key={state} value={state}>
                      {state}
                    </Option>
                  ))
                })()}
              </Select>
            </Form.Item>
          </div>

          {/* Section 3: Address Preferences */}
          <div className="border-t border-gray-100 mt-4 pt-4">
            <h4 className="text-base font-bold text-gray-700 flex items-center mb-3">
              <SaveOutlined className="mr-2 text-green-500" /> Address
              Preferences
            </h4>

            <Form.Item
              name="isDefault"
              className="mb-0"
              valuePropName="checked"
              label={
                <span className="font-medium text-gray-600 text-sm">
                  Set as default shipping address
                </span>
              }
            >
              <Switch
                checkedChildren="Yes"
                unCheckedChildren="No"
                className="bg-gray-300 hover:bg-gray-400 [&.ant-switch-checked]:bg-green-500"
              />
            </Form.Item>
            <p className="text-xs text-gray-500 mt-1">
              When enabled, this address will be used as your primary shipping
              address for all orders.
            </p>
          </div>
        </Form>
      </div>
    </Modal>
  )
}

export default NewAddressModal
