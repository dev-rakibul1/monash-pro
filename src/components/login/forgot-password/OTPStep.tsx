'use client'

import { KeyOutlined, MailOutlined, SyncOutlined } from '@ant-design/icons'
import { Button, Form, Input, Progress, Space, Typography } from 'antd'

const { Title, Text } = Typography

interface OTPStepProps {
  email: string
  onFinish: (values: { otp: string }) => void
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

  // Security Masking: test@example.com -> te***@example.com
  const maskedEmail = email.replace(
    /^(..)(.*)(?=@)/,
    (_, a, b) => a + '*'.repeat(b.length),
  )

  // রিসেন্ড হ্যান্ডেলার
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
          We've sent a secure code to your email. Use it to verify your identity{' '}
          <br />
          <Space>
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
        className="mx-auto"
      >
        <Form.Item
          name="otp"
          className="flex items-center justify-center w-full"
          validateStatus={
            form.getFieldValue('otp')?.length === 6 ? 'success' : ''
          }
          rules={[{ required: true, message: 'Please input the 6-digit code' }]}
        >
          <Input.OTP
            autoFocus // পেজ লোড হলেই ফোকাস হবে
            length={6}
            size="large"
            className="w-full justify-center" // ওটিপি বক্সগুলো সেন্টারে থাকবে
            disabled={loading}
            onChange={value => {
              if (value.length === 6) {
                form.submit()
              }
            }}
          />
        </Form.Item>

        <Form.Item className="">
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            size="large"
            block
            className="!bg-[linear-gradient(135deg,#1a2a6c_0%,#2b5876_100%)] !border-none h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            {loading ? (
              <Space>
                <SyncOutlined spin /> Verifying...
              </Space>
            ) : (
              'Verify & Continue'
            )}
          </Button>
        </Form.Item>
      </Form>

      {/* Optimized Resend UX */}
      <div className=" rounded-xl bg-gray-50 text-center border border-gray-100">
        <p className="text-gray-500 block mb-3 text-xs uppercase tracking-widest font-semibold">
          Resend Section
        </p>

        {timer > 0 ? (
          <div className="px-6">
            <Progress
              percent={((60 - timer) / 60) * 100}
              showInfo={false}
              strokeColor="#1a2a6c"
              size="small"
              className="mb-2"
            />
            <Text className="text-[#1a2a6c] font-medium flex items-center justify-center gap-2">
              <SyncOutlined spin className="text-xs" />
              Request new code in {timer}s
            </Text>
          </div>
        ) : (
          <Button
            type="link"
            disabled={loading}
            onClick={handleResend}
            icon={<SyncOutlined />}
            className="font-bold !text-[#1a2a6c] hover:scale-105 transition-transform"
          >
            Resend OTP Now
          </Button>
        )}
      </div>
    </div>
  )
}
