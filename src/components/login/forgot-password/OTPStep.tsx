'use client'

import { KeyOutlined, MailOutlined, SyncOutlined } from '@ant-design/icons'
import { Button, Form, Input, Progress, Space, Typography } from 'antd'

const { Title, Text } = Typography

interface OTPStepProps {
  email: string
  onFinish: (values: { otp: string }) => void // এটি মেইন কম্পোনেন্টের API কলকে ট্রিগার করবে
  loading: boolean
  timer: number
  onResend: () => void
}

export default function OTPStep({
  email,
  onFinish,
  loading,
  timer,
  onResend,
}: OTPStepProps) {
  const [form] = Form.useForm()

  // Security Masking
  const maskedEmail = email.replace(
    /^(..)(.*)(?=@)/,
    (_, a, b) => a + '*'.repeat(b.length),
  )

  const handleResend = () => {
    form.resetFields()
    onResend()
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8 text-center">
        <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 mb-4">
          <KeyOutlined className="text-4xl text-[#1a2a6c]" />
        </div>
        <Title level={3} className="!mb-2 !font-bold !text-[#1a2a6c]">
          Verification Code
        </Title>
        <Text className="text-[15px] text-gray-500">
          We've sent a code to your email. Please enter it below to continue.{' '}
          <br />
          <Space className="mt-2">
            <MailOutlined className="text-gray-400" />
            <b className="text-[#1a2a6c]">{maskedEmail}</b>
          </Space>
        </Text>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        requiredMark={false}
      >
        <Form.Item
          name="otp"
          className="flex justify-center"
          rules={[{ required: true, message: 'Please input the 6-digit code' }]}
        >
          <Input.OTP
            autoFocus
            length={6}
            size="large"
            disabled={loading}
            onChange={value => {
              if (value.length === 6) {
                form.submit() // ৬ ডিজিট পূর্ণ হলে অটো সাবমিট
              }
            }}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            size="large"
            block
            className="!bg-[linear-gradient(135deg,#1a2a6c_0%,#2b5876_100%)] !border-none h-12 text-base font-semibold shadow-lg"
          >
            {loading ? 'Verifying...' : 'Verify & Continue'}
          </Button>
        </Form.Item>
      </Form>

      {/* Resend Section */}
      <div className="mt-6 p-4 rounded-xl bg-gray-50 text-center border border-gray-100">
        <p className="text-gray-400 block mb-3 text-[10px] uppercase tracking-[2px] font-bold">
          Resend Section
        </p>

        {timer > 0 ? (
          <div className="px-4">
            <Progress
              percent={((60 - timer) / 60) * 100}
              showInfo={false}
              strokeColor="#1a2a6c"
              size="small"
              className="mb-2"
            />
            <Text className="text-[#1a2a6c] text-xs font-medium flex items-center justify-center gap-2">
              <SyncOutlined spin className="text-[10px]" />
              Resend available in {timer}s
            </Text>
          </div>
        ) : (
          <Button
            type="link"
            disabled={loading}
            onClick={handleResend}
            icon={<SyncOutlined />}
            className="font-bold !text-[#1a2a6c] hover:scale-105 transition-all"
          >
            Resend OTP Now
          </Button>
        )}
      </div>
    </div>
  )
}
