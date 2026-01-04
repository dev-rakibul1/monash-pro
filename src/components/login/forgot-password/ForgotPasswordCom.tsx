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
    // console.log(values)
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      // In a real app, you would call your API here
      // const res = await fetch('/api/auth/forgot-password', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(values),
      // })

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
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #e4efe9 100%)',
      }}
    >
      {/* Left Panel - Branding & Information */}
      <div
        style={{
          flex: 1,
          background: 'linear-gradient(135deg, #1a2a6c 0%, #2b5876 100%)',
          color: 'white',
          padding: '60px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{ display: 'flex', alignItems: 'center', marginBottom: 30 }}
          >
            <GlobalOutlined style={{ fontSize: 32, marginRight: 12 }} />
            <Title
              level={2}
              style={{ color: 'white', margin: 0, fontWeight: 600 }}
            >
              Customer Portal
            </Title>
          </div>

          <Title
            level={1}
            style={{
              color: 'white',
              fontSize: '2.5rem',
              marginBottom: 20,
              fontWeight: 700,
            }}
          >
            Reset Your Password
          </Title>

          <Text
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '1.1rem',
              lineHeight: 1.6,
              display: 'block',
              marginBottom: 32,
            }}
          >
            Secure access to your account is just a few steps away. We will help
            you regain access quickly and safely.
          </Text>

          <Divider
            style={{ borderColor: 'rgba(255,255,255,0.2)', margin: '30px 0' }}
          />

          <div style={{ marginTop: 40 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                marginBottom: 25,
              }}
            >
              <SafetyOutlined
                style={{
                  fontSize: 20,
                  marginRight: 15,
                  color: '#36cfc9',
                  marginTop: 4,
                }}
              />
              <div>
                <Title
                  level={4}
                  style={{ color: 'white', margin: 0, fontWeight: 600 }}
                >
                  Secure Process
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Your security is our priority. All reset links are encrypted
                  and time-sensitive.
                </Text>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                marginBottom: 25,
              }}
            >
              <LockOutlined
                style={{
                  fontSize: 20,
                  marginRight: 15,
                  color: '#36cfc9',
                  marginTop: 4,
                }}
              />
              <div>
                <Title
                  level={4}
                  style={{ color: 'white', margin: 0, fontWeight: 600 }}
                >
                  Quick Recovery
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Get back to your account in minutes with our streamlined
                  process.
                </Text>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <CustomerServiceOutlined
                style={{
                  fontSize: 20,
                  marginRight: 15,
                  color: '#36cfc9',
                  marginTop: 4,
                }}
              />
              <div>
                <Title
                  level={4}
                  style={{ color: 'white', margin: 0, fontWeight: 600 }}
                >
                  24/7 Support
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Our team is always ready to help if you encounter any issues.
                </Text>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Forgot Password Form */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
        }}
      >
        <Card
          style={{
            width: '100%',
            maxWidth: 450,
            padding: '40px 32px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
            borderRadius: 16,
            border: 'none',
          }}
          bodyStyle={{ padding: 0 }}
        >
          {/* Back Button */}
          <Button
            icon={<ArrowLeftOutlined />}
            type="text"
            onClick={() => setShowLogin(true)}
            style={{
              color: '#1a2a6c',
              fontWeight: 500,
              marginBottom: 24,
              padding: 0,
            }}
          >
            Back
          </Button>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <SafetyOutlined
              style={{
                fontSize: 48,
                color: '#1a2a6c',
                marginBottom: 16,
              }}
            />
            <Title
              level={3}
              style={{ color: '#1a2a6c', marginBottom: 8, fontWeight: 700 }}
            >
              Forgot Password
            </Title>
            <Text style={{ color: '#666', fontSize: 15 }}>
              {emailSent
                ? 'Check your email for reset instructions'
                : 'Enter your email to reset your password'}
            </Text>
          </div>

          {emailSent ? (
            /* Success State */
            <div style={{ textAlign: 'center' }}>
              <Alert
                message="Email Sent Successfully"
                description="We've sent password reset instructions to your email address. Please check your inbox and spam folder."
                type="success"
                showIcon
                style={{ marginBottom: 24, borderRadius: 8, textAlign: 'left' }}
              />
              <div style={{ marginTop: 32 }}>
                <Text
                  style={{ color: '#666', display: 'block', marginBottom: 16 }}
                >
                  Did not receive the email?
                </Text>
                <Button
                  type="primary"
                  onClick={() => setEmailSent(false)}
                  style={{
                    background:
                      'linear-gradient(135deg, #1a2a6c 0%, #2b5876 100%)',
                    border: 'none',
                    borderRadius: 8,
                    height: 44,
                    fontWeight: 600,
                    padding: '0 24px',
                  }}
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
                style={{ marginBottom: 24, borderRadius: 8, textAlign: 'left' }}
              />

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
                  prefix={<MailOutlined style={{ color: '#aaa' }} />}
                  placeholder="your.email@example.com"
                  style={{ borderRadius: 8 }}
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
                  style={{
                    background:
                      'linear-gradient(135deg, #1a2a6c 0%, #2b5876 100%)',
                  }}
                >
                  Send Reset Instructions
                </Button>
              </Form.Item>
            </Form>
          )}

          <Divider style={{ margin: '24px 0' }} />

          <div style={{ textAlign: 'center' }}>
            <Text style={{ color: '#666', fontSize: 14 }}>
              Remember your password?{' '}
              <Button
                onClick={() => setShowLogin(true)}
                type="text"
                style={{
                  color: '#1a2a6c',
                  fontWeight: 600,
                  textDecoration: 'underline',
                }}
              >
                Sign In
              </Button>
            </Text>
          </div>

          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <Text style={{ color: '#999', fontSize: 12 }}>
              Need help?{' '}
              <Link href="/support" style={{ color: '#1a2a6c' }}>
                Contact Support
              </Link>
            </Text>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ForgotPassword
