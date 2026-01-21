'use client'

import { useNotification } from '@/utils/Notify'
import { getRTKErrorMessage } from '@/utils/rtkError'
import { message } from 'antd'
import { useEffect, useState } from 'react'

// APIs & Components
import {
  useForgotPasswordMutation,
  useResendOtpMutation,
  useVerifyOtpMutation,
} from '@/redux/APIs/forgotPassword/forgotPasswordAPIs'
import LoginCom from '../LoginCom'
import ResetPasswordCom from '../resetPassword/ResetPassword'
import EmailStep from './EmailStep'
import ForgotPasswordLayout from './ForgotPasswordLayout'
import OTPStep from './OTPStep'

type Step = 'email' | 'otp' | 'reset'

export default function ForgotPassword() {
  const [step, setStep] = useState<Step>('email')
  const [showLogin, setShowLogin] = useState<boolean>(false)
  const [timer, setTimer] = useState(0)
  const [email, setEmail] = useState('')
  const { openNotification } = useNotification()

  const [ForgotPassword, { isLoading: isEmailSending }] =
    useForgotPasswordMutation()
  const [VerifyOtp, { isLoading: isVerifyingOtp }] = useVerifyOtpMutation()
  const [ResendOtp, { isLoading: isResendOtp }] = useResendOtpMutation()

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000)
    }
    return () => clearInterval(interval)
  }, [timer])

  const onEmailSubmit = async (values: { email: string }) => {
    const payload = {
      email: values?.email,
      identifier: values.email,
      purpose: 'passwordForgot',
    }
    try {
      const res = await ForgotPassword(payload).unwrap()
      console.log(res)
      if (res?.success) {
        setEmail(values.email)
        setStep('otp')
        setTimer(300)
        message.success(res.message || 'Verification code sent!')
        openNotification({
          type: 'success',
          title: 'Check your email',
          message: 'Please check your email for OTP.',
        })
      }
    } catch (error) {
      openNotification({
        type: 'error',
        title: 'Request Failed',
        message: getRTKErrorMessage(error!),
      })
    }
  }

  const onVerifyOtp = async (values: { otp: string }) => {
    const payload = {
      identifier: email,
      otp: values.otp,
      purpose: 'passwordForgot',
    }
    try {
      const res = await VerifyOtp(payload).unwrap()
      if (res?.success || res) {
        openNotification({
          type: 'success',
          title: 'Success',
          message: 'Identity Verified Successfully',
        })
        setStep('reset') // এখানে স্টেপ চেঞ্জ হচ্ছে
      }
    } catch (error: any) {
      openNotification({
        type: 'error',
        title: error?.message,
        message: getRTKErrorMessage(error!),
      })
    }
  }

  const handleResendOtp = async () => {
    try {
      const res = await ResendOtp({
        identifier: email,
        purpose: 'passwordForgot',
      }).unwrap()
      if (res?.success) {
        setTimer(300)
        openNotification({
          type: 'success',
          title: 'Check mail',
          message: 'A new OTP has been sent.',
        })
      }
    } catch (error: any) {
      openNotification({
        type: 'error',
        title: error.message,
        message: getRTKErrorMessage(error!),
      })
    }
  }

  if (showLogin) return <LoginCom />
  if (step === 'reset') return <ResetPasswordCom identifier={email} />

  return (
    <ForgotPasswordLayout
      step={step}
      setStep={setStep}
      setShowLogin={setShowLogin}
    >
      {step === 'email' ? (
        <EmailStep onFinish={onEmailSubmit} loading={isEmailSending} />
      ) : (
        <OTPStep
          email={email}
          onFinish={onVerifyOtp}
          loading={isVerifyingOtp}
          timer={timer}
          onResend={handleResendOtp}
        />
      )}
    </ForgotPasswordLayout>
  )
}
