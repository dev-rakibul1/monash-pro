'use client'

import { useLoginCustomerMutation } from '@/redux/APIs/customers/customerAPIs'
import { IProduct } from '@/types/type.product'
import { useNotification } from '@/utils/Notify'
import {
  ArrowLeftOutlined,
  LockOutlined,
  MailOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Button, Card, Checkbox, Divider, Form, Input, Typography } from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import RegisterCom from './Register'
import ForgotPassword from './forgot-password/ForgotPasswordCom'

const { Title, Text } = Typography

type ILogin = {
  email: string
  password: string
  remember: boolean
}

const LoginCom = () => {
  const { openNotification } = useNotification()
  const router = useRouter()
  const [isMobile, setIsMobile] = useState(false)
  const [showRegister, setShowRegister] = useState<boolean>(false)
  const [showForgotPassword, setShowForgotPassword] = useState<boolean>(false)
  const [loginCustomer, { isLoading }] = useLoginCustomerMutation()

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkIsMobile()
    window.addEventListener('resize', checkIsMobile)
    return () => window.removeEventListener('resize', checkIsMobile)
  }, [])

  const onFinish = async (values: ILogin) => {
    try {
      await loginCustomer({
        email: values.email,
        password: values.password,
      }).unwrap()

      openNotification({
        type: 'success',
        title: 'Login Successful',
        message: 'Welcome back!',
      })
      router.push('/')
    } catch (err) {
      const rtkError = err as {
        status?: number
        data?: IProduct
        error?: string
      }

      if (rtkError.status === 404) {
        openNotification({
          type: 'error',
          title: 'User not found',
          message: 'Account does not exist. Please register.',
        })
        setShowRegister(true)
      } else if (rtkError.status === 401) {
        openNotification({
          type: 'error',
          title: 'Invalid Credentials',
          message: 'Please check your email and password.',
        })
      } else {
        openNotification({
          type: 'error',
          title: 'Login Failed',
          message:
            rtkError.data?.message || 'Something went wrong. Please try again.',
        })
      }
    }
  }

  if (showRegister) return <RegisterCom />
  if (showForgotPassword) return <ForgotPassword />

  return (
    <div className="auth-layout flex min-h-screen">
      <div className="box-container flex w-full items-center justify-between flex-col lg:flex-row">
        {/* Left Panel - Branding & Welcome Message */}
        <div className="hidden lg:!block">
          <div className="relative flex-1 flex-col justify-center overflow-hidden text-white lg:flex ">
            {/* Background Overlay */}
            <div className="absolute inset-0 opacity-10 bg-cover bg-center" />

            <div className="relative z-10">
              <div className="mb-6 flex items-center justify-center lg:justify-start">
                <UserOutlined className="mr-3 text-2xl lg:text-3xl" />
                <Title level={isMobile ? 3 : 2} className="!m-0 !text-white">
                  Customer Portal
                </Title>
              </div>

              <Title
                level={isMobile ? 4 : 1}
                className="!mb-4 !text-white text-center lg:text-left"
              >
                Welcome Back
              </Title>

              <p className="mb-6 block text-center text-sm leading-relaxed text-white lg:text-left lg:text-lg">
                Sign in to access your account, track orders, and manage your
                preferences.
              </p>

              <Divider className="!my-6 !border-white/20" />

              <div className="mt-6 space-y-5">
                {[
                  {
                    icon: (
                      <LockOutlined className="mr-4 text-xl text-[#36cfc9]" />
                    ),
                    title: 'Secure Access',
                    desc: 'Your data is protected with industry-standard encryption',
                  },
                  {
                    icon: (
                      <UserOutlined className="mr-4 text-xl text-[#36cfc9]" />
                    ),
                    title: 'Account Management',
                    desc: 'Manage your orders, addresses, and payment methods',
                  },
                  {
                    icon: (
                      <MailOutlined className="mr-4 text-xl text-[#36cfc9]" />
                    ),
                    title: '24/7 Support',
                    desc: 'Get help whenever you need it from our support team',
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    {item.icon}
                    <div>
                      <Title level={5} className="!m-0 !text-white">
                        {item.title}
                      </Title>
                      <p className="text-xs text-white lg:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="flex flex-1 items-start justify-center overflow-y-auto px-4 py-5 lg:items-center lg:px-5 lg:max-h-screen">
          <Card className="w-full max-w-[450px] !border-none p-6 lg:p-8 shadow-2xl">
            <div className="mb-8 text-center">
              <Title level={isMobile ? 3 : 2} className="!mb-2 !text-[#1a2a6c]">
                Customer Login
              </Title>
              <Text className="text-gray-500">
                Sign in to your account to continue
              </Text>
            </div>

            <Form layout="vertical" onFinish={onFinish}>
              <Form.Item
                name="email"
                label="Email Address"
                rules={[
                  { required: true, message: 'Email address is required' },
                  {
                    type: 'email',
                    message: 'Please enter a valid email address',
                  },
                ]}
              >
                <Input
                  prefix={<MailOutlined className="text-gray-400" />}
                  placeholder="your.email@example.com"
                  className="px-3 py-2"
                />
              </Form.Item>

              <Form.Item
                name="password"
                label="Password"
                rules={[
                  { required: true, message: 'Password is required' },
                  { min: 6, message: 'Password must be at least 6 characters' },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined className="text-gray-400" />}
                  placeholder="Enter your password"
                  className="px-3 py-2"
                />
              </Form.Item>

              <div className="flex items-center justify-between mb-4">
                <Form.Item
                  name="remember"
                  valuePropName="checked"
                  className="!mb-0"
                >
                  <Checkbox>Remember me</Checkbox>
                </Form.Item>

                <Button
                  type="text"
                  onClick={() => setShowForgotPassword(true)}
                  className="!text-[#1a2a6c] font-medium"
                >
                  Forgot Password?
                </Button>
              </div>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isLoading}
                  block
                  className="!h-10 !border-none bg-linear-to-r from-[#1a2a6c] to-[#2b5876] hover:opacity-90 transition-opacity"
                >
                  Sign In
                </Button>
              </Form.Item>
            </Form>

            <div className="flex items-center justify-between mt-6">
              <Button
                icon={<ArrowLeftOutlined />}
                type="default"
                onClick={() => router.back()}
                className="flex items-center !text-[#1a2a6c] font-medium"
              >
                Back
              </Button>

              <Button type="default" onClick={() => setShowRegister(true)}>
                Create Account
              </Button>
            </div>

            <div className="mt-6 text-center">
              <Text className="text-xs text-gray-500 lg:text-sm">
                By signing in, you agree to our{' '}
                <Link
                  href="/terms"
                  className="font-medium text-[#1a2a6c] hover:underline"
                >
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link
                  href="/privacy"
                  className="font-medium text-[#1a2a6c] hover:underline"
                >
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

export default LoginCom
