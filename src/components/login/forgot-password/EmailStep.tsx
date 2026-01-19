import { MailOutlined, SafetyOutlined } from '@ant-design/icons'
import { Alert, Button, Form, Input, Typography } from 'antd'

const { Title, Text } = Typography

export default function EmailStep({ onFinish, loading }: any) {
  return (
    <>
      <div className="mb-8 text-center">
        <SafetyOutlined className="mb-4 text-5xl text-[#1a2a6c]" />
        <h4 className="!mb-2 !font-bold !text-[#1a2a6c]">Forgot Password</h4>
        <p className="text-[15px] text-gray-500">
          Enter your email address to receive a secure verification code and
          instructions for safely resetting your password and restoring account
          access.
        </p>
      </div>
      <Form layout="vertical" onFinish={onFinish}>
        <Alert
          message="Password Reset"
          description="Enter email for reset instructions."
          type="info"
          showIcon
          className="mb-6 text-left"
        />
        <Form.Item
          name="email"
          label="Email Address"
          rules={[{ required: true, type: 'email' }]}
          hasFeedback
        >
          <Input
            prefix={<MailOutlined className="text-gray-400" />}
            placeholder="your.email@example.com"
            size="large"
          />
        </Form.Item>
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
      </Form>
    </>
  )
}
