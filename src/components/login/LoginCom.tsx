'use client'

import { useLoginCustomerMutation } from '@/redux/APIs/customers/customerAPIs'
import { useNotification } from '@/utils/Notify'

import { IProduct } from '@/types/type.product'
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

  //console.log(data)
  //console.log(error)

  // Check screen size for responsiveness
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkIsMobile()
    window.addEventListener('resize', checkIsMobile)

    return () => {
      window.removeEventListener('resize', checkIsMobile)
    }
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

      // //console.log(result)
      router.push('/')
    } catch (err) {
      // RTK Query error typing
      const rtkError = err as {
        status?: number
        data?: IProduct
        error?: string
      }

      //console.log('RTK Query error:', rtkError)

      if (rtkError.status === 404) {
        openNotification({
          type: 'error',
          title: 'User not found',
          message: 'Account does not exist. Please register.',
        })
        setShowRegister(true) // show register form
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

  const handleBack = () => {
    router.back() // Go back to previous page
  }

  if (showRegister) {
    return <RegisterCom />
  }

  if (showForgotPassword) {
    return <ForgotPassword />
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      }}
    >
      {/* Left Panel - Branding & Welcome Message */}
      <div
        style={{
          flex: isMobile ? '0 0 auto' : 1,
          background: 'linear-gradient(135deg, #1a2a6c 0%, #2b5876 100%)',
          color: 'white',
          padding: isMobile ? '40px 20px' : '60px 40px',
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
            backgroundImage: 'url("/api/placeholder/800/600")',
            backgroundSize: 'cover',
            opacity: 0.1,
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '24px',
              justifyContent: isMobile ? 'center' : 'flex-start',
            }}
          >
            <UserOutlined
              style={{
                fontSize: isMobile ? '24px' : '32px',
                marginRight: '12px',
              }}
            />
            <Title
              level={isMobile ? 3 : 2}
              style={{ color: 'white', margin: 0 }}
            >
              Customer Portal
            </Title>
          </div>
          <Title
            level={isMobile ? 4 : 1}
            style={{
              color: 'white',
              marginBottom: '16px',
              textAlign: isMobile ? 'center' : 'left',
            }}
          >
            Welcome Back
          </Title>

          <Text
            style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: isMobile ? '0.9rem' : '1.1rem',
              lineHeight: 1.6,
              textAlign: isMobile ? 'center' : 'left',
              display: 'block',
              marginBottom: '24px',
            }}
          >
            Sign in to access your account, track orders, and manage your
            preferences.
          </Text>

          <Divider
            style={{ borderColor: 'rgba(255,255,255,0.2)', margin: '24px 0' }}
          />

          <div style={{ marginTop: '24px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '20px',
              }}
            >
              <LockOutlined
                style={{
                  fontSize: '20px',
                  marginRight: '15px',
                  color: '#36cfc9',
                }}
              />
              <div>
                <Title level={5} style={{ color: 'white', margin: 0 }}>
                  Secure Access
                </Title>
                <Text
                  style={{
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: isMobile ? '0.8rem' : '0.9rem',
                  }}
                >
                  Your data is protected with industry-standard encryption
                </Text>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '20px',
              }}
            >
              <UserOutlined
                style={{
                  fontSize: '20px',
                  marginRight: '15px',
                  color: '#36cfc9',
                }}
              />
              <div>
                <Title level={5} style={{ color: 'white', margin: 0 }}>
                  Account Management
                </Title>
                <Text
                  style={{
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: isMobile ? '0.8rem' : '0.9rem',
                  }}
                >
                  Manage your orders, addresses, and payment methods
                </Text>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center' }}>
              <MailOutlined
                style={{
                  fontSize: '20px',
                  marginRight: '15px',
                  color: '#36cfc9',
                }}
              />
              <div>
                <Title level={5} style={{ color: 'white', margin: 0 }}>
                  24/7 Support
                </Title>
                <Text
                  style={{
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: isMobile ? '0.8rem' : '0.9rem',
                  }}
                >
                  Get help whenever you need it from our support team
                </Text>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div
        style={{
          flex: isMobile ? '0 0 auto' : 1,
          display: 'flex',
          alignItems: isMobile ? 'flex-start' : 'center',
          justifyContent: 'center',
          padding: isMobile ? '20px 16px' : '20px',
          overflowY: 'auto',
          maxHeight: isMobile ? 'none' : '100vh',
        }}
      >
        <Card
          style={{
            width: '100%',
            maxWidth: '450px',
            padding: isMobile ? '24px' : '32px',
            // boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
            borderRadius: '12px',
            border: 'none',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <Title
              level={isMobile ? 3 : 2}
              style={{ color: '#1a2a6c', marginBottom: '8px' }}
            >
              Customer Login
            </Title>
            <Text style={{ color: '#666' }}>
              Sign in to your account to continue
            </Text>
          </div>

          <Form layout='vertical' onFinish={onFinish}>
            <Form.Item
              name='email'
              label='Email Address'
              rules={[
                { required: true, message: 'Email address is required' },
                {
                  type: 'email',
                  message: 'Please enter a valid email address',
                },
              ]}
            >
              <Input
                prefix={<MailOutlined style={{ color: '#aaa' }} />}
                placeholder='your.email@example.com'
                style={{ padding: '8px 12px', borderRadius: 6 }}
                size='small'
              />
            </Form.Item>

            <Form.Item
              name='password'
              label='Password'
              rules={[
                { required: true, message: 'Password is required' },
                { min: 6, message: 'Password must be at least 6 characters' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: '#aaa' }} />}
                placeholder='Enter your password'
                style={{ padding: '8px 12px', borderRadius: 6 }}
                size='small'
              />
            </Form.Item>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                // marginBottom: '24px',
              }}
            >
              <Form.Item
                name='remember'
                valuePropName='checked'
                style={{ marginBottom: 0 }}
              >
                <Checkbox>Remember me</Checkbox>
              </Form.Item>

              <Button
                type='text'
                onClick={() => setShowForgotPassword(true)}
                style={{ color: '#1a2a6c', fontWeight: 500 }}
              >
                Forgot Password?
              </Button>
            </div>

            <Form.Item>
              <Button
                type='primary'
                htmlType='submit'
                loading={isLoading}
                block
                style={{
                  background:
                    'linear-gradient(135deg, #1a2a6c 0%, #2b5876 100%)',
                }}
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>

          {/* <Divider style={{ margin: '24px 0' }}>
            <Text style={{ color: '#999', fontSize: '14px' }}>
              New to our platform?
            </Text>
          </Divider> */}

          <div
            style={{
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Back Button */}
            <Button
              icon={<ArrowLeftOutlined />}
              type='default'
              onClick={handleBack}
              style={{
                color: '#1a2a6c',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              Back
            </Button>

            <Button type='default' onClick={() => setShowRegister(true)}>
              Create Account
            </Button>
          </div>

          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <Text style={{ color: '#666', fontSize: '14px' }}>
              By signing in, you agree to our{' '}
              <Link href='/terms' style={{ color: '#1a2a6c', fontWeight: 500 }}>
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link
                href='/privacy'
                style={{ color: '#1a2a6c', fontWeight: 500 }}
              >
                Privacy Policy
              </Link>
            </Text>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default LoginCom
