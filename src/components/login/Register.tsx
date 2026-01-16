'use client'
import { useRegisterCustomerMutation } from '@/redux/APIs/customers/customerAPIs'
import { IRegister } from '@/types/type.customer'
import { useNotification } from '@/utils/Notify'
import {
  ArrowLeftOutlined,
  CheckCircleOutlined,
  GlobalOutlined,
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  SafetyOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Col,
  Divider,
  Form,
  Input,
  Row,
  Steps,
  Typography,
} from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import LoginCom from './LoginCom'
const { Title, Text } = Typography
const RegisterCom = () => {
  const { openNotification } = useNotification()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [form] = Form.useForm()
  const [showLogin, setShowLogin] = useState<boolean>(false)
  const [registerCustomer, { isLoading }] = useRegisterCustomerMutation()

  const onFinish = async (values: IRegister) => {
    const { confirm, terms, file, ...payload } = values
    const formData = new FormData()

    // send file ONLY if present
    if (file) {
      formData.append('file', file)
    }
    formData.append('data', JSON.stringify(payload))

    // console.log([...formData.entries()]) // debugging

    try {
      // @ts-ignore
      const res = await registerCustomer(formData)

      console.log('response', res)

      if (res?.data) {
        openNotification({
          type: 'success',
          title: 'Registration successful!',
          message: 'Welcome to our platform.',
        })
      }

      router.push('/')
    } catch (err) {
      const rtkError = err as {
        status?: number
        data?: { message?: string }
        error?: string
      }

      const errorMessage =
        rtkError.data?.message ||
        rtkError.error ||
        'Something went wrong. Please try again.'

      openNotification({
        type: 'error',
        title: 'Registration failed!',
        message: errorMessage,
      })
    }
  }

  const nextStep = async () => {
    try {
      const fields = steps[currentStep].fields
      await form.validateFields(fields)
      setCurrentStep(currentStep + 1)
    } catch (error) {
      // Validation error handles manually
    }
  }
  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }
  if (showLogin) {
    return <LoginCom />
  }
  const steps = [
    {
      title: 'Account',
      fields: ['firstName', 'lastName', 'email'],
      content: (
        <>
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="firstName"
                label="First Name"
                rules={[
                  { required: true, message: 'First name is required' },
                  { min: 2, message: 'Min 2 characters' },
                  { pattern: /^[a-zA-Z]+$/, message: 'Letters only' },
                ]}
                hasFeedback
              >
                <Input
                  prefix={<UserOutlined className="text-gray-400" />}
                  placeholder="First Name"
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[
                  { required: true, message: 'Last name is required' },
                  { min: 2, message: 'Min 2 characters' },
                  { pattern: /^[a-zA-Z]+$/, message: 'Letters only' },
                ]}
                hasFeedback
              >
                <Input
                  prefix={<UserOutlined className="text-gray-400" />}
                  placeholder="Last Name"
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="email"
            label="Email Address"
            rules={[{ required: true, type: 'email' }, { max: 100 }]}
            hasFeedback
          >
            <Input
              prefix={<MailOutlined className="text-gray-400" />}
              placeholder="your.email@example.com"
            />
          </Form.Item>
        </>
      ),
    },
    {
      title: 'Contact',
      fields: ['phoneNo', 'company'],
      content: (
        <>
          <Form.Item
            name="phoneNo"
            label="Phone Number"
            rules={[
              { required: true },
              { pattern: /^\+?[0-9]{10,15}$/, message: 'Invalid phone number' },
            ]}
            hasFeedback
          >
            <Input
              prefix={<PhoneOutlined className="text-gray-400" />}
              placeholder="+1234567890"
            />
          </Form.Item>
          <Form.Item name="company" label="Company Name">
            <Input
              prefix={<TeamOutlined className="text-gray-400" />}
              placeholder="Your Company (Optional)"
            />
          </Form.Item>
        </>
      ),
    },
    {
      title: 'Security',
      fields: ['password', 'confirm', 'terms'],
      content: (
        <>
          <Alert
            message="Password Requirements"
            description="Password min 8 characters"
            type="info"
            showIcon
            className="mb-6"
          />
          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true }, { min: 8 }]}
            hasFeedback
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="Create a strong password"
            />
          </Form.Item>
          <Form.Item
            name="confirm"
            label="Confirm Password"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve()
                  }
                  return Promise.reject(new Error('Passwords do not match'))
                },
              }),
            ]}
            hasFeedback
          >
            <Input.Password
              prefix={<SafetyOutlined className="text-gray-400" />}
              placeholder="Confirm your password"
            />
          </Form.Item>
          <Form.Item
            name="terms"
            valuePropName="checked"
            rules={[
              {
                validator: (_, value) =>
                  value ? Promise.resolve() : Promise.reject('Accept terms'),
              },
            ]}
          >
            <Checkbox className="leading-relaxed">
              I agree to the{' '}
              <Link href="/terms" target="_blank" className="text-blue-500">
                Terms and Conditions
              </Link>{' '}
              and{' '}
              <Link href="/privacy" target="_blank" className="text-blue-500">
                Privacy Policy
              </Link>
            </Checkbox>
          </Form.Item>
        </>
      ),
    },
  ]
  return (
    <div className="auth-layout flex min-h-screen">
      <div className="box-container flex items-center justify-center  space-x-5  ">
        {/* Left Panel - Branding & Benefits (Design exactly same as yours) */}
        <div className="hidden lg:!block w-full max-w-[450px]">
          <div className="relative flex-1 flex-col justify-center overflow-hidden text-white ">
            <div className="absolute inset-0 pointer-events-none" />
            <div className="relative z-10">
              <div className="mb-2 flex items-center">
                <GlobalOutlined className="mr-3 text-xl" />
                <h4 className="m-0 font-semibold text-white">
                  Customer Portal
                </h4>
              </div>
              <h2 className="mr-3 text-2xl lg:text-3xl text-white">
                Create Your Account
              </h2>
              <p className="mb- leading-relaxed text-white">
                Join thousands of satisfied customers who enjoy our premium
                services and exclusive benefits.
              </p>
              <Divider className="!my-8 !border-white/20" />
              <div className="mt-10 space-y-6">
                {[
                  {
                    title: 'Fast & Secure Access',
                    desc: 'Quick registration with bank-level security',
                  },
                  {
                    title: 'Personalized Experience',
                    desc: 'Customized services tailored to your preferences',
                  },
                  {
                    title: '24/7 Support',
                    desc: 'Our team is always ready to assist you',
                  },
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-start">
                    <CheckCircleOutlined className="mr-4 mt-1 text-xl text-[#36cfc9]" />
                    <div>
                      <Title
                        level={4}
                        className="!m-0 !font-semibold !text-white"
                      >
                        {benefit.title}
                      </Title>
                      <Text className="!text-white/80">{benefit.desc}</Text>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Right Panel - Registration Form (Design exactly same as yours) */}
        <div className="">
          <Card
            className="w-full max-w-[450px] !border-none shadow-2xl"
            styles={{ body: { padding: '40px 32px' } }}
          >
            <div className="mb-8 text-center">
              <Title level={2} className="!mb-2 !font-bold !text-[#1a2a6c]">
                Create Account
              </Title>
              <Text className="text-base text-gray-500">
                Complete these quick steps to join our community
              </Text>
            </div>
            <Steps
              current={currentStep}
              items={steps.map(step => ({ title: step.title }))}
              size="small"
            />
            <br />
            <br />
            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
              preserve={true} // এটি সাহায্য করে, কিন্তু hidden div-এর সাথে পুরোপুরি কাজ করে
              requiredMark={false}
              scrollToFirstError
              className="pt-12"
            >
              {steps.map((step, index) => (
                <div
                  key={index}
                  style={{ display: currentStep === index ? 'block' : 'none' }}
                >
                  {step.content}
                </div>
              ))}
              <div className="mt-8 flex justify-between gap-4">
                {currentStep > 0 ? (
                  <Button
                    onClick={prevStep}
                    className="!border-none !shadow-none"
                  >
                    Previous
                  </Button>
                ) : (
                  <div />
                )}
                <Button
                  type="primary"
                  onClick={
                    currentStep < steps.length - 1 ? nextStep : undefined
                  }
                  htmlType={
                    currentStep === steps.length - 1 ? 'submit' : 'button'
                  }
                  loading={isLoading}
                  className="flex-1 !border-none bg-linear-to-r from-[#1a2a6c] to-[#2b5876] hover:opacity-90"
                >
                  {currentStep < steps.length - 1
                    ? 'Next'
                    : 'Complete Registration'}
                </Button>
              </div>
            </Form>
            <div className="mt-6 flex items-center justify-between">
              <Button
                icon={<ArrowLeftOutlined />}
                type="default"
                onClick={() => setShowLogin(true)}
                className="flex items-center font-medium !text-[#1a2a6c]"
              >
                Back
              </Button>
              <div className="text-center">
                <Text className="text-sm text-gray-500">
                  Already have an account?{' '}
                  <Button
                    type="text"
                    onClick={() => setShowLogin(true)}
                    className="!p-0 font-semibold !text-[#1a2a6c] underline"
                  >
                    Sign In
                  </Button>
                </Text>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Text className="text-sm text-gray-500">
                By signing in, you agree to our{' '}
                <Link href="/terms" className="font-medium !text-[#1a2a6c]">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="font-medium !text-[#1a2a6c]">
                  Privacy Policy
                </Link>
              </Text>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
export default RegisterCom
