'use client'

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
  Divider,
  Form,
  Input,
  Typography,
  message,
} from 'antd'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

const { Title, Text } = Typography

const ResetPasswordCom = () => {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get('token')
  const email = searchParams.get('email')

  const onFinish = async (values: {
    password: string
    confirmPassword: string
  }) => {
    if (values.password !== values.confirmPassword) {
      return message.warning('Passwords do not match')
    }

    setLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // In real app:
      // const res = await fetch("/api/auth/reset-password", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ token, password: values.password }),
      // });
      // const data = await res.json();
      // if (!res.ok) {
      //   throw new Error(data.message || "Failed to reset password");
      // }

      message.success('Password has been reset successfully!')
      router.push('/login')
    } catch (err: any) {
      message.error(err.message)
    } finally {
      setLoading(false)
    }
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
              Secure Reset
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
            Create a new strong password to secure your account. Make sure it's
            unique and not used elsewhere.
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
              <UserOutlined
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
                  Strong Password Requirements
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Use at least 8 characters with a mix of letters, numbers, and
                  symbols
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
                  Account Security
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Your new password will be encrypted and stored securely
                </Text>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <UserOutlined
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
                  Immediate Access
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  You'll be able to login immediately after resetting your
                  password
                </Text>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Reset Password Form */}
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
            maxWidth: 500,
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
            type='text'
            onClick={() => router.back()}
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
            <SecurityScanOutlined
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
              Reset Your Password
            </Title>
            <Text style={{ color: '#666', fontSize: 15 }}>
              Enter your new password below
            </Text>
            {email && (
              <Alert
                message={
                  <span>
                    Resetting password for: <strong>{email}</strong>
                  </span>
                }
                type='info'
                showIcon
                style={{
                  marginTop: 16,
                  borderRadius: 8,
                }}
              />
            )}
          </div>

          {/* Password Form */}
          <Form layout='vertical' onFinish={onFinish}>
            <Form.Item
              name='password'
              label='New Password'
              rules={[
                { required: true, message: 'Please enter your new password' },
                { min: 6, message: 'Password must be at least 6 characters' },
              ]}
              style={{ marginBottom: 24 }}
            >
              <Input.Password
                placeholder='Enter new password'
                size='large'
                prefix={<LockOutlined />}
              />
            </Form.Item>

            <Form.Item
              name='confirmPassword'
              label='Confirm Password'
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
              style={{ marginBottom: 24 }}
            >
              <Input.Password
                placeholder='Re-enter new password'
                size='large'
                prefix={<LockOutlined />}
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 16 }}>
              <Button
                type='primary'
                htmlType='submit'
                loading={loading}
                size='large'
                block
                style={{
                  background:
                    'linear-gradient(135deg, #1a2a6c 0%, #2b5876 100%)',
                  border: 'none',
                  borderRadius: 8,
                  height: 44,
                  fontWeight: 600,
                }}
              >
                Reset Password
              </Button>
            </Form.Item>
          </Form>

          {/* Support Link */}
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Text type='secondary' style={{ fontSize: 12 }}>
              Having trouble?{' '}
              <Link href='/support' style={{ color: '#1a2a6c' }}>
                Contact Support
              </Link>
            </Text>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ResetPasswordCom
