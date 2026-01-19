'use client'

import { useNotification } from '@/utils/Notify'
import { getRTKErrorMessage } from '@/utils/rtkError'
import { message } from 'antd'
import { useEffect, useState } from 'react'

// Views
import LoginCom from '../LoginCom'
import ResetPasswordCom from '../resetPassword/ResetPassword'
import EmailStep from './EmailStep'
import ForgotPasswordLayout from './ForgotPasswordLayout'
import OTPStep from './OTPStep'

type Step = 'email' | 'otp' | 'reset'

export default function ForgotPassword() {
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<Step>('email')
  const [showLogin, setShowLogin] = useState<boolean>(false)
  const [timer, setTimer] = useState(0)
  const [email, setEmail] = useState('')
  const { openNotification } = useNotification()

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000)
    }
    return () => clearInterval(interval)
  }, [timer])

  const onEmailSubmit = async (values: { email: string }) => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setEmail(values.email)
      message.success('Verification code sent to your email!')
      setStep('otp')
      setTimer(60)
    } catch (error) {
      openNotification({
        type: 'error',
        title: 'Failed',
        message: getRTKErrorMessage(error!),
      })
    } finally {
      setLoading(false)
    }
  }

  const onVerifyOtp = async (values: { otp: string }) => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      message.success('OTP Verified Successfully!')
      setStep('reset')
    } catch (error) {
      message.error('Invalid OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (showLogin) return <LoginCom />
  if (step === 'reset') return <ResetPasswordCom />

  return (
    <ForgotPasswordLayout
      step={step}
      setStep={setStep}
      setShowLogin={setShowLogin}
    >
      {step === 'email' ? (
        <EmailStep onFinish={onEmailSubmit} loading={loading} />
      ) : (
        <OTPStep
          email={email}
          onFinish={onVerifyOtp}
          loading={loading}
          timer={timer}
          onResend={() => onEmailSubmit({ email })}
        />
      )}
    </ForgotPasswordLayout>
  )
}
