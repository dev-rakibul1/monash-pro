'use client'

import { useResetPasswordMutation } from '@/redux/APIs/forgotPassword/forgotPasswordAPIs'
import { useNotification } from '@/utils/Notify'
import { getRTKErrorMessage } from '@/utils/rtkError'
import {
  ArrowLeftOutlined,
  GlobalOutlined,
  LockOutlined,
  SecurityScanOutlined,
  UserOutlined,
} from '@ant-design/icons'
import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  message,
  Result,
  Typography,
} from 'antd'
import { useRouter } from 'next/navigation'
import { useState } from 'react' // 1. Added useState
import LoginCom from '../LoginCom'

const { Title, Text } = Typography

const ResetPasswordCom = ({ identifier }: { identifier?: string }) => {
  const router = useRouter()
  // 2. State to track if we should show the Login Component
  const [isSuccess, setIsSuccess] = useState(false)

  const [ResetPassword, { isLoading }] = useResetPasswordMutation()
  const { openNotification } = useNotification()

  if (!identifier) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <Result
          status="403"
          title="Session Expired"
          subTitle="Please start the forgot password process again."
          extra={
            <Button type="primary" onClick={() => window.location.reload()}>
              Restart Process
            </Button>
          }
        />
      </div>
    )
  }

  // 3. If password reset is successful, show LoginCom instead
  if (isSuccess) {
    return <LoginCom />
  }

  const onFinish = async (values: any) => {
    const payload = {
      identifier: identifier,
      newPassword: values.password,
      purpose: 'passwordForgot',
    }

    try {
      const res = await ResetPassword(payload).unwrap()
      if (res.success) {
        openNotification({
          type: 'success',
          title: 'Success',
          message: res?.message,
        })
        message.success('Password reset successfully!')

        // 4. Update state to trigger the component change
        setIsSuccess(true)
      }
    } catch (error: any) {
      openNotification({
        type: 'error',
        title: error?.message || 'Error',
        message: getRTKErrorMessage(error!),
      })
    }
  }

  return (
    <div className="auth-layout flex min-h-screen">
      <div className="box-container flex w-full items-center justify-center space-x-5">
        <div className="hidden lg:!block w-full max-w-[450px]">
          <div className="relative z-10 max-w-lg mx-auto">
            <div className="mb-2 flex items-center">
              <GlobalOutlined className="mr-3 text-xl text-white" />
              <h4 className="m-0 font-semibold text-white">Secure Reset</h4>
            </div>
            <h2 className="mr-3 text-2xl lg:text-3xl text-white">
              Reset Your Password
            </h2>
            <p className="mb- leading-relaxed text-white">
              Create a new strong password to secure your account.
            </p>
            <div className="mt-10 space-y-8">
              <FeatureItem
                icon={<UserOutlined className="mt-1 text-xl text-[#36cfc9]" />}
                title="Security Check"
                desc="Encrypted storage for your safety."
              />
              <FeatureItem
                icon={<LockOutlined className="mt-1 text-xl text-[#36cfc9]" />}
                title="Strong Password"
                desc="At least 8 characters recommended."
              />
            </div>
          </div>
        </div>

        <div>
          <Card
            className="w-full max-w-[450px] !border-none shadow-2xl"
            styles={{ body: { padding: '40px 32px' } }}
          >
            <Button
              icon={<ArrowLeftOutlined />}
              type="text"
              onClick={() => router.back()}
              className="!mb-6 !p-0 !text-[#1a2a6c]"
            >
              Back
            </Button>

            <div className="mb-8 text-center">
              <SecurityScanOutlined className="mb-4 text-5xl text-[#1a2a6c]" />
              <Title level={3} className="!mb-2 !font-bold !text-[#1a2a6c]">
                Reset Your Password
              </Title>
              <p className="text-[15px] text-gray-500 py-2">
                Create a strong new password below to complete the reset and
                restore your account access.
              </p>
              <Alert
                message={
                  <span>
                    Resetting for: <b>{identifier}</b>
                  </span>
                }
                type="info"
                showIcon
                className="mt-4"
              />
            </div>

            <Form layout="vertical" onFinish={onFinish}>
              <Form.Item
                name="password"
                label="New Password"
                rules={[{ required: true, min: 6 }]}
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
                dependencies={['password']}
                rules={[
                  { required: true },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value)
                        return Promise.resolve()
                      return Promise.reject(new Error('Passwords do not match'))
                    },
                  }),
                ]}
              >
                <Input.Password
                  placeholder="Confirm new password"
                  size="large"
                  prefix={<LockOutlined className="text-gray-400" />}
                />
              </Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={isLoading}
                size="large"
                block
                className="h-11 !bg-[linear-gradient(135deg,#1a2a6c_0%,#2b5876_100%)] !border-none"
              >
                Reset Password
              </Button>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  )
}

const FeatureItem = ({ icon, title, desc }: any) => (
  <div className="flex items-start gap-4 text-white">
    {icon}
    <div>
      <h2 className="!m-0 !font-semibold !text-white text-base">{title}</h2>
      <p className="text-white/80 text-sm">{desc}</p>
    </div>
  </div>
)

export default ResetPasswordCom
