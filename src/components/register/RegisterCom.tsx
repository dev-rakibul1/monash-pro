'use client'

import { useNotification } from '@/utils/Notify'
import { getRTKErrorMessage } from '@/utils/rtkError'
import {
  CheckCircleOutlined,
  GlobalOutlined,
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  SafetyOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Col,
  Divider,
  Form,
  Input,
  message,
  Row,
  Steps,
  Typography,
} from 'antd'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const { Title, Text } = Typography

const RegisterCom = () => {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [form] = Form.useForm()
  const { openNotification } = useNotification()

  const onFinish = async (values: {
    firstName: string
    lastName: string
    email: string
    phone: string
    password: string
    terms: boolean
  }) => {
    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      message.success('Registration successful! Welcome to our platform.')
      router.push('/login')
    } catch (error) {
      openNotification({
        type: 'error',
        title: 'Failed to login',
        message: getRTKErrorMessage(error!),
      })
    } finally {
      setLoading(false)
    }
  }

  const nextStep = async () => {
    try {
      // Validate current step fields before proceeding
      const fields = steps[currentStep].fields
      await form.validateFields(fields)
      setCurrentStep(currentStep + 1)
    } catch (error) {
      openNotification({
        type: 'error',
        title: 'Please complete all required fields correctly',
        message: getRTKErrorMessage(error!),
      })
    }
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  // Password strength indicator
  // const PasswordStrength = ({ password }: { password: string }) => {
  //   if (!password) return null

  //   const hasMinLength = password.length >= 8
  //   const hasUpperCase = /[A-Z]/.test(password)
  //   const hasLowerCase = /[a-z]/.test(password)
  //   const hasNumber = /\d/.test(password)

  //   const strength = [
  //     hasMinLength,
  //     hasUpperCase,
  //     hasLowerCase,
  //     hasNumber,
  //   ].filter(Boolean).length
  //   const strengthText = ['Weak', 'Fair', 'Good', 'Strong'][strength - 1] || ''
  //   const strengthColor =
  //     ['#ff4d4f', '#faad14', '#a0d911', '#52c41a'][strength - 1] || ''

  //   return (
  //     <div style={{ marginTop: 8 }}>
  //       <Text style={{ fontSize: 12, color: '#666' }}>Password strength: </Text>
  //       <Text style={{ fontSize: 12, fontWeight: 500, color: strengthColor }}>
  //         {strengthText}
  //       </Text>
  //       <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
  //         {[1, 2, 3, 4].map((i) => (
  //           <div
  //             key={i}
  //             style={{
  //               height: 4,
  //               flex: 1,
  //               backgroundColor: i <= strength ? strengthColor : '#f0f0f0',
  //               borderRadius: 2,
  //             }}
  //           />
  //         ))}
  //       </div>
  //     </div>
  //   )
  // }

  // Steps for the registration process
  const steps = [
    {
      title: 'Account',
      fields: ['firstName', 'lastName', 'email'],
      content: (
        <>
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                name='firstName'
                label='First Name'
                rules={[
                  { required: true, message: 'First name is required' },
                  {
                    min: 2,
                    message: 'First name must be at least 2 characters',
                  },
                  {
                    max: 50,
                    message: 'First name must be 50 characters or fewer',
                  },
                  {
                    pattern: /^[a-zA-Z]+$/,
                    message: 'First name should contain only letters',
                  },
                ]}
                hasFeedback
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#aaa' }} />}
                  placeholder='John'
                  size='large'
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name='lastName'
                label='Last Name'
                rules={[
                  { required: true, message: 'Last name is required' },
                  {
                    min: 2,
                    message: 'Last name must be at least 2 characters',
                  },
                  {
                    max: 50,
                    message: 'Last name must be 50 characters or fewer',
                  },
                  {
                    pattern: /^[a-zA-Z]+$/,
                    message: 'Last name should contain only letters',
                  },
                ]}
                hasFeedback
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#aaa' }} />}
                  placeholder='Doe'
                  size='large'
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name='email'
            label='Email Address'
            rules={[
              { required: true, message: 'Email is required' },
              {
                type: 'email',
                message: 'Please enter a valid email address',
              },
              {
                max: 100,
                message: 'Email must be 100 characters or fewer',
              },
            ]}
            hasFeedback
          >
            <Input
              prefix={<MailOutlined style={{ color: '#aaa' }} />}
              placeholder='your.email@example.com'
              size='large'
              style={{ borderRadius: 8 }}
            />
          </Form.Item>
        </>
      ),
    },
    {
      title: 'Contact',
      fields: ['phone', 'company'],
      content: (
        <>
          <Form.Item
            name='phone'
            label='Phone Number'
            rules={[
              { required: true, message: 'Phone number is required' },
              {
                pattern: /^\+?[0-9]{10,15}$/,
                message: 'Please enter a valid phone number (10-15 digits)',
              },
            ]}
            hasFeedback
          >
            <Input
              prefix={<PhoneOutlined style={{ color: '#aaa' }} />}
              placeholder='+1234567890'
              size='large'
              style={{ borderRadius: 8 }}
            />
          </Form.Item>

          <Form.Item
            name='company'
            label='Company Name'
            rules={[
              {
                max: 100,
                message: 'Company name must be 100 characters or fewer',
              },
            ]}
          >
            <Input
              prefix={<TeamOutlined style={{ color: '#aaa' }} />}
              placeholder='Your Company (Optional)'
              size='large'
              style={{ borderRadius: 8 }}
            />
          </Form.Item>
        </>
      ),
    },
    {
      title: 'Security',
      fields: ['password', 'confirm', 'terms'],
      content: (
        <>
          <Alert
            message='Password Requirements'
            description='Must include uppercase, lowercase, number, and be at least 8 characters long'
            type='info'
            showIcon
            style={{ marginBottom: 24, borderRadius: 8 }}
          />

          <Form.Item
            name='password'
            label='Password'
            rules={[
              { required: true, message: 'Password is required' },
              { min: 8, message: 'Password must be at least 8 characters' },
              {
                pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                message: 'Must include uppercase, lowercase and numbers',
              },
            ]}
            hasFeedback
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#aaa' }} />}
              placeholder='Create a strong password'
              size='large'
              style={{ borderRadius: 8 }}
            />
          </Form.Item>

          <Form.Item
            name='confirm'
            label='Confirm Password'
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve()
                  }
                  return Promise.reject(new Error('Passwords do not match'))
                },
              }),
            ]}
            hasFeedback
          >
            <Input.Password
              prefix={<SafetyOutlined style={{ color: '#aaa' }} />}
              placeholder='Confirm your password'
              size='large'
              style={{ borderRadius: 8 }}
            />
          </Form.Item>

          <Form.Item
            name='terms'
            valuePropName='checked'
            rules={[
              {
                validator: (_, value) =>
                  value
                    ? Promise.resolve()
                    : Promise.reject(
                        new Error('You must accept the terms and conditions')
                      ),
              },
            ]}
          >
            <Checkbox style={{ lineHeight: '1.6' }}>
              I agree to the{' '}
              <Link href='/terms' target='_blank' style={{ color: '#1890ff' }}>
                Terms and Conditions
              </Link>{' '}
              and{' '}
              <Link
                href='/privacy'
                target='_blank'
                style={{ color: '#1890ff' }}
              >
                Privacy Policy
              </Link>
            </Checkbox>
          </Form.Item>
        </>
      ),
    },
  ]

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #e4efe9 100%)',
      }}
    >
      {/* Left Panel - Branding & Benefits */}
      <div
        style={{
          flex: 1,
          background: 'linear-gradient(135deg, #1a2a6c 0%, #2b5876 100%)',
          color: 'white',
          padding: '40px',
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
            style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}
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
            Create Your Account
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
            Join thousands of satisfied customers who enjoy our premium services
            and exclusive benefits.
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
              <CheckCircleOutlined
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
                  Fast & Secure Access
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Quick registration with bank-level security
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
              <CheckCircleOutlined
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
                  Personalized Experience
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Customized services tailored to your preferences
                </Text>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <CheckCircleOutlined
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
                  Our team is always ready to assist you
                </Text>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Registration Form */}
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
            maxWidth: '450px',
            padding: '40px 32px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
            borderRadius: 16,
            border: 'none',
          }}
          bodyStyle={{ padding: 0 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <Title
              level={2}
              style={{ color: '#1a2a6c', marginBottom: 8, fontWeight: 700 }}
            >
              Create Account
            </Title>
            <Text style={{ color: '#666', fontSize: 15 }}>
              Complete these quick steps to join our community
            </Text>
          </div>

          <Steps
            current={currentStep}
            items={steps.map((step) => ({ title: step.title }))}
            style={{ marginBottom: 32 }}
            size='small'
          />

          <Form
            form={form}
            layout='vertical'
            onFinish={onFinish}
            requiredMark={false}
            scrollToFirstError
          >
            {steps[currentStep].content}

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: 32,
              }}
            >
              {currentStep > 0 ? (
                <Button
                  size='large'
                  onClick={prevStep}
                  style={{
                    width: 120,
                    height: 44,
                    borderRadius: 8,
                    fontWeight: 600,
                  }}
                >
                  Previous
                </Button>
              ) : (
                <div />
              )}

              {currentStep < steps.length - 1 ? (
                <Button
                  type='primary'
                  size='large'
                  onClick={nextStep}
                  style={{
                    width: 120,
                    height: 44,
                    borderRadius: 8,
                    fontWeight: 600,
                    background:
                      'linear-gradient(135deg, #1a2a6c 0%, #2b5876 100%)',
                    border: 'none',
                  }}
                >
                  Next
                </Button>
              ) : (
                <Button
                  type='primary'
                  htmlType='submit'
                  loading={loading}
                  size='large'
                  style={{
                    width: 200,
                    height: 44,
                    borderRadius: 8,
                    fontWeight: 600,
                    background:
                      'linear-gradient(135deg, #1a2a6c 0%, #2b5876 100%)',
                    border: 'none',
                  }}
                >
                  Complete Registration
                </Button>
              )}
            </div>
          </Form>

          <Divider style={{ margin: '32px 0 24px' }} />

          <div style={{ textAlign: 'center' }}>
            <Text style={{ color: '#666', fontSize: 14 }}>
              Already have an account?{' '}
              <Link
                href='/login'
                style={{
                  color: '#1a2a6c',
                  fontWeight: 600,
                  textDecoration: 'underline',
                }}
              >
                Sign In
              </Link>
            </Text>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default RegisterCom
