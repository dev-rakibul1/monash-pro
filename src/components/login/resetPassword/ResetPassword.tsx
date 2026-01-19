'use client'

import { getRTKErrorMessage } from '@/utils/rtkError'
import {
  ArrowLeftOutlined,
  GlobalOutlined,
  LockOutlined,
  SecurityScanOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Alert, Button, Card, Form, Input, Typography, message } from 'antd'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

const { Title, Text } = Typography

const ResetPasswordCom = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams?.get('email')
  const isLoading = false

  const onFinish = async (values: {
    password: string
    confirmPassword: string
  }) => {
    if (values.password !== values.confirmPassword) {
      return message.warning('Passwords do not match')
    }

    try {
      // Simulate API call or use your mutation here
      message.success('Password reset successful')
      router.push('/login')
    } catch (error) {
      message.error(getRTKErrorMessage(error!))
    }
  }

  return (
    <div className="auth-layout flex min-h-screen">
      <div className="box-container flex w-full items-center justify-center space-x-5">
        {/* Left Panel - Branding & Information */}
        <div className="hidden lg:!block w-full max-w-[450px]">
          {/* Decorative Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0.05)_100%)]" />

          <div className="relative z-10 max-w-lg mx-auto">
            <div className="mb-2 flex items-center">
              <GlobalOutlined className="mr-3 text-xl text-white" />
              <h4 className="m-0 font-semibold text-white">Secure Reset</h4>
            </div>

            <h2 className="mr-3 text-2xl lg:text-3xl text-white">
              Reset Your Password
            </h2>

            <p className="mb- leading-relaxed text-white">
              Create a new strong password to secure your account. Make sure
              it's unique and not used elsewhere.
            </p>

            <div className="mt-10 space-y-8">
              <FeatureItem
                icon={<UserOutlined className="mt-1 text-xl text-[#36cfc9]" />}
                title="Strong Password Requirements"
                desc="Use at least 8 characters with a mix of letters, numbers, and symbols"
              />

              <FeatureItem
                icon={<LockOutlined className="mt-1 text-xl text-[#36cfc9]" />}
                title="Account Security"
                desc="Your new password will be encrypted and stored securely"
              />

              <FeatureItem
                icon={<UserOutlined className="mt-1 text-xl text-[#36cfc9]" />}
                title="Immediate Access"
                desc="You will be able to login immediately after resetting your password"
              />
            </div>
          </div>
        </div>

        {/* Right Panel - Reset Password Form */}
        <div className="">
          <Card
            className="w-full max-w-[450px] !border-none shadow-2xl"
            styles={{ body: { padding: '40px 32px' } }}
          >
            {/* Back Button */}
            <Button
              icon={<ArrowLeftOutlined />}
              type="text"
              onClick={() => router.back()}
              className="!mb-6 !p-0 font-medium !text-[#1a2a6c] hover:!bg-transparent"
            >
              Back
            </Button>

            {/* Header */}
            <div className="mb-8 text-center">
              <SecurityScanOutlined className="mb-4 text-5xl text-[#1a2a6c]" />
              <Title level={3} className="!mb-2 !font-bold !text-[#1a2a6c]">
                Reset Your Password
              </Title>
              <Text className="text-[15px] text-gray-500">
                Create a strong new password below to complete the reset and
                restore your account access.{' '}
              </Text>
              {email && (
                <Alert
                  message={
                    <span>
                      Resetting password for: <strong>{email}</strong>
                    </span>
                  }
                  type="info"
                  showIcon
                  className="mt-4"
                />
              )}
            </div>

            {/* Password Form */}
            <Form layout="vertical" onFinish={onFinish}>
              <Form.Item
                name="password"
                label="New Password"
                rules={[
                  { required: true, message: 'Please enter your new password' },
                  { min: 6, message: 'Password must be at least 6 characters' },
                ]}
                className="mb-6"
              >
                <Input.Password
                  placeholder="Enter new password"
                  size="large"
                  prefix={<LockOutlined className="text-gray-400" />}
                />
              </Form.Item>

              <Form.Item
                name="confirmPassword"
                label="Confirm Password"
                rules={[
                  { required: true, message: 'Please confirm your password' },
                  { min: 6, message: 'Password must be at least 6 characters' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve()
                      }
                      return Promise.reject(new Error('Passwords do not match'))
                    },
                  }),
                ]}
                className="mb-6"
              >
                <Input.Password
                  placeholder="Re-enter new password"
                  size="large"
                  prefix={<LockOutlined className="text-gray-400" />}
                />
              </Form.Item>

              <Form.Item className="mb-4">
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isLoading}
                  size="large"
                  block
                  className="h-11 !border-none font-semibold !bg-[linear-gradient(135deg,#1a2a6c_0%,#2b5876_100%)]"
                >
                  Reset Password
                </Button>
              </Form.Item>
            </Form>

            {/* Support Link */}
            <div className="mt-8 text-center">
              <Text type="secondary" className="text-xs">
                Having trouble?{' '}
                <Link
                  href="/support"
                  className="font-medium text-[#1a2a6c] hover:underline"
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

// Internal Helper Component for clean features list
const FeatureItem = ({
  icon,
  title,
  desc,
}: {
  icon: any
  title: string
  desc: string
}) => (
  <div className="flex items-start gap-4 text-white">
    {icon}
    <div>
      <h2 className="!m-0 !font-semibold !text-white">{title}</h2>
      <p className="text-white/80">{desc}</p>
    </div>
  </div>
)

export default ResetPasswordCom
