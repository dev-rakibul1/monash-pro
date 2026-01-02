'use client'

import { getRTKErrorMessage } from '@/utils/rtkError'
import {
  ArrowLeftOutlined,
  GlobalOutlined,
  LockOutlined,
  MailOutlined,
  ReloadOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons'
import {
  Alert,
  Button,
  Card,
  Divider,
  Form,
  Input,
  Statistic,
  Typography,
  message,
} from 'antd'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

const { Title, Text } = Typography

const OtpVerificationCom = () => {
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [otp, setOtp] = useState('')
  const [timeLeft, setTimeLeft] = useState(60) // 60 seconds countdown
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams!.get('email')

  // Countdown timer for resend OTP
  useEffect(() => {
    if (timeLeft === 0) return

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [timeLeft])

  const handleOtpChange = (value: string) => {
    if (value.length <= 6) {
      setOtp(value)

      // Auto-submit when 6 digits are entered
      if (value.length === 6) {
        onSubmit(value)
      }
    }
  }

  const handleResendOtp = async () => {
    setResendLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // In real app: await fetch('/api/auth/resend-otp', { method: 'POST', body: JSON.stringify({ email }) })

      message.success('New verification code sent to your email!')
      setTimeLeft(60) // Reset countdown
    } catch (error) {
      message.error(getRTKErrorMessage(error!))
    } finally {
      setResendLoading(false)
    }
  }

  const onSubmit = async (submittedOtp?: string) => {
    const finalOtp = submittedOtp || otp

    if (finalOtp.length !== 6) {
      return message.warning('Please enter a 6-digit verification code')
    }

    setLoading(true)
    try {
      // Simulate API verification
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // In real app:
      // const res = await fetch('/api/auth/verify-otp', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, otp: finalOtp }),
      // })

      message.success('Email verified successfully!')
      router.push(
        '/login/reset-password/' +
          (email ? `?email=${encodeURIComponent(email)}` : '')
      )
    } catch (error) {
      message.error(getRTKErrorMessage(error!))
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
              Secure Verification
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
            Verify Your Identity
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
            We have sent a 6-digit verification code to your email address to
            ensure your accounts security.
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
              <SafetyCertificateOutlined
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
                  Enhanced Security
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Two-factor authentication protects your account from
                  unauthorized access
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
                  Time-Sensitive Code
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Your verification code expires shortly for added security
                </Text>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <MailOutlined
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
                  Check Your Email
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  The code has been sent to your registered email address
                </Text>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - OTP Verification Form */}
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
            <SafetyCertificateOutlined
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
              Verify Your Email
            </Title>
            <Text style={{ color: '#666', fontSize: 15 }}>
              Enter the 6-digit code sent to your email address
            </Text>
            {email && (
              <Alert
                message={
                  <span>
                    <MailOutlined style={{ marginRight: 8 }} />
                    Code sent to: <strong>{email}</strong>
                  </span>
                }
                type='info'
                showIcon={false}
                style={{
                  marginTop: 16,
                  borderRadius: 8,
                  background: '#f0f8ff',
                  border: '1px solid #91d5ff',
                }}
              />
            )}
          </div>

          {/* OTP Form */}
          <Form layout='vertical' onFinish={() => onSubmit()}>
            <Form.Item label='Verification Code' style={{ marginBottom: 24 }}>
              <Input.OTP
                length={6}
                value={otp}
                onChange={handleOtpChange}
                size='large'
                style={{
                  gap: 8,
                  justifyContent: 'center',
                }}
                className='w-[50px] h-[50px] text-lg font-bold rounded-sm border-gray-200'
                // inputStyle={{
                //   width: 50,
                //   height: 50,
                //   fontSize: 18,
                //   fontWeight: 600,
                //   borderRadius: 8,
                //   border: '2px solid #d9d9d9',
                // }}
              />
              <Text
                type='secondary'
                style={{
                  display: 'block',
                  marginTop: 8,
                  fontSize: 12,
                  textAlign: 'center',
                }}
              >
                Enter the 6-digit code from your email
              </Text>
            </Form.Item>

            <Form.Item style={{ marginBottom: 16 }}>
              <Button
                type='primary'
                htmlType='submit'
                loading={loading}
                size='large'
                block
                disabled={otp.length !== 6}
                style={{
                  background:
                    'linear-gradient(135deg, #1a2a6c 0%, #2b5876 100%)',
                }}
              >
                Verify & Continue
              </Button>
            </Form.Item>
          </Form>

          {/* Resend OTP Section */}
          <div
            style={{
              textAlign: 'center',
              marginTop: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {timeLeft > 0 ? (
              <div>
                <Text type='secondary' style={{ marginRight: 8 }}>
                  Resend code in
                </Text>
                <Statistic.Countdown
                  value={Date.now() + timeLeft * 1000}
                  format='mm:ss'
                  valueStyle={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#1a2a6c',
                  }}
                />
              </div>
            ) : (
              <Button
                type='link'
                icon={<ReloadOutlined />}
                loading={resendLoading}
                onClick={handleResendOtp}
                style={{
                  color: '#1a2a6c',
                  fontWeight: 600,
                  height: 'auto',
                  padding: 0,
                }}
              >
                Resend Verification Code
              </Button>
            )}
          </div>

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

export default OtpVerificationCom
