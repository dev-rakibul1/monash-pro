'use client'

import { useNotification } from '@/utils/Notify'
import { getRTKErrorMessage } from '@/utils/rtkError'
import {
  ArrowLeftOutlined,
  CustomerServiceOutlined,
  GlobalOutlined,
  LockOutlined,
  MailOutlined,
  SafetyOutlined,
} from '@ant-design/icons'
import {
  Alert,
  Button,
  Card,
  Divider,
  Form,
  Input,
  Typography,
  message,
} from 'antd'
import Link from 'next/link'
import { useState } from 'react'
import LoginCom from '../LoginCom'

const { Title, Text } = Typography

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [showLogin, setShowLogin] = useState<boolean>(false)
  const { openNotification } = useNotification()

  const onFinish = async (values: { email: string }) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      message.success('Password reset instructions sent to your email!')
      setEmailSent(true)
    } catch (error) {
      openNotification({
        type: 'error',
        title: 'Failed to send reset instructions',
        message: getRTKErrorMessage(error!),
      })
    } finally {
      setLoading(false)
    }
  }

  if (showLogin) {
    return <LoginCom />
  }

  return (
    <div className="auth-layout flex min-h-screen">
      <div className="box-container flex items-center justify-center  space-x-5 ">
        {/* Left Panel - Branding & Information (Hidden on small screens) */}
        <div className="hidden lg:!block w-full max-w-[450px]">
          <div className="relative  flex-1 flex-col justify-center overflow-hidden  text-white lg:flex">
            {/* Decorative Overlay */}
            <div className="" />

            <div className="relative z-10 max-w-lg mx-auto">
              <div className="mb-3 flex items-center gap-3">
                <GlobalOutlined className="mr-1 text-xl" />
                <h4 className="m-0 font-semibold text-white">
                  Customer Portal
                </h4>
              </div>

              <h2 className="mr-3 text-2xl lg:text-3xl text-white">
                Reset Your Password
              </h2>

              <p className="mb- leading-relaxed text-white">
                Secure access to your account is just a few steps away. We will
                help you regain access quickly and safely.
              </p>

              <div className="mt-6 space-y-5">
                {[
                  {
                    icon: (
                      <SafetyOutlined className="mr-4 text-xl text-[#36cfc9]" />
                    ),
                    title: ' Secure Process',
                    desc: 'Your security is our priority. All reset links are encrypted and time-sensitive.',
                  },
                  {
                    icon: (
                      <LockOutlined className="mr-4 text-xl text-[#36cfc9]" />
                    ),
                    title: 'Quick Recovery',
                    desc: ' Get back to your account in minutes with our streamlined process.',
                  },

                  {
                    icon: (
                      <CustomerServiceOutlined className="mr-4 text-xl text-[#36cfc9]" />
                    ),
                    title: '24/7 Support',
                    desc: '  Our team is always ready to help if you encounter any issues.',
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

        {/* Right Panel - Forgot Password Form */}
        <div className="">
          <Card
            className="w-full max-w-[450px] !border-none shadow-2xl"
            styles={{ body: { padding: '40px 32px' } }}
          >
            {/* Back Button */}
            <Button
              icon={<ArrowLeftOutlined />}
              type="text"
              onClick={() => setShowLogin(true)}
              className="!mb-6 !p-0 !text-[#1a2a6c] font-medium hover:!bg-transparent"
            >
              Back
            </Button>

            {/* Header */}
            <div className="mb-8 text-center">
              <SafetyOutlined className="mb-4 text-5xl text-[#1a2a6c]" />
              <Title level={3} className="!mb-2 !font-bold !text-[#1a2a6c]">
                Forgot Password
              </Title>
              <Text className="text-[15px] text-gray-500">
                {emailSent
                  ? 'Check your email for reset instructions'
                  : 'Enter your email to reset your password'}
              </Text>
            </div>

            {emailSent ? (
              /* Success State */
              <div className="text-center">
                <Alert
                  message="Email Sent Successfully"
                  description="We've sent password reset instructions to your email address. Please check your inbox and spam folder."
                  type="success"
                  showIcon
                  className="mb-6 text-left"
                />
                <div className="mt-8">
                  <Text className="mb-4 block text-gray-500">
                    Did not receive the email?
                  </Text>
                  <Button
                    type="primary"
                    onClick={() => setEmailSent(false)}
                    className="h-11 px-6 font-semibold !border-none !bg-[linear-gradient(135deg,#1a2a6c_0%,#2b5876_100%)]"
                  >
                    Try Again
                  </Button>
                </div>
              </div>
            ) : (
              /* Form State */
              <Form layout="vertical" onFinish={onFinish}>
                <Alert
                  message="Password Reset"
                  description="Enter your email address and we'll send you instructions to reset your password."
                  type="info"
                  showIcon
                  className="mb-6 text-left"
                />
                <br />
                <br />

                <Form.Item
                  name="email"
                  label="Email Address"
                  rules={[
                    { required: true, message: 'Email is required' },
                    {
                      type: 'email',
                      message: 'Please enter a valid email address',
                    },
                  ]}
                  hasFeedback
                >
                  <Input
                    prefix={<MailOutlined className="text-gray-400" />}
                    placeholder="your.email@example.com"
                    size="large"
                  />
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    size="large"
                    block
                    className="!bg-[linear-gradient(135deg,#1a2a6c_0%,#2b5876_100%)] !border-none"
                  >
                    Send Reset Instructions
                  </Button>
                </Form.Item>
              </Form>
            )}

            <Divider className="my-6" />

            <div className="text-center">
              <Text className="text-sm text-gray-500">
                Remember your password?{' '}
                <Button
                  onClick={() => setShowLogin(true)}
                  type="text"
                  className="!p-0 !font-semibold !text-[#1a2a6c] underline"
                >
                  Sign In
                </Button>
              </Text>
            </div>

            <div className="mt-4 text-center">
              <Text className="text-xs text-gray-400">
                Need help?{' '}
                <Link
                  href="/support"
                  className="text-[#1a2a6c] hover:underline"
                >
                  Contact Support
                </Link>
              </Text>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
