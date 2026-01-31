'use client'

import { useGetProfileQuery } from '@/redux/APIs/customers/customerAPIs' // Importing profile query
import { useResetPasswordMutation } from '@/redux/APIs/forgotPassword/forgotPasswordAPIs'
import { useNotification } from '@/utils/Notify'
import { getRTKErrorMessage } from '@/utils/rtkError'
import {
  CheckCircleOutlined,
  LoadingOutlined,
  LockOutlined,
  SafetyCertificateOutlined,
  SyncOutlined,
} from '@ant-design/icons'
import { Button, Divider, Form, Input, Spin } from 'antd'
import { useState } from 'react'

const ResetPasswordCom = () => {
  const [form] = Form.useForm()
  const [isSuccess, setIsSuccess] = useState(false)
  const { openNotification } = useNotification()

  // 1. Fetch Profile Data to get the identifier (email)
  const { data: profile, isLoading: isProfileLoading } = useGetProfileQuery({
    pollingInterval: 60000,
  })
  const identifier = profile?.data?.email

  // 2. Mutation for password reset
  const [resetPassword, { isLoading: isUpdating }] = useResetPasswordMutation()

  const onFinish = async (values: any) => {
    if (!identifier) {
      return openNotification({
        type: 'error',
        title: 'Session Error',
        message: 'Unable to identify user session. Please refresh.',
      })
    }

    try {
      const payload = {
        identifier,
        oldPassword: values.oldPassword,
        newPassword: values.password,
        purpose: 'passwordReset',
      }

      const res = await resetPassword(payload).unwrap()
      if (res.success) {
        setIsSuccess(true)
        form.resetFields()
        openNotification({
          type: 'success',
          title: 'Security Updated',
          message:
            res?.message || 'Your password has been changed successfully.',
        })
      }
    } catch (error: any) {
      openNotification({
        type: 'error',
        title: 'Update Failed',
        message: getRTKErrorMessage(error),
      })
    }
  }

  // Loading state for initial data fetch
  if (isProfileLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Spin
          indicator={
            <LoadingOutlined style={{ fontSize: 24, color: '#1e293b' }} spin />
          }
        />
      </div>
    )
  }

  if (isSuccess) {
    return (
      <div className="mx-auto max-w-md rounded-sm border border-slate-100 bg-white p-10 text-center shadow-sm">
        <div className="mb-4 flex justify-center">
          <CheckCircleOutlined className="text-4xl text-emerald-500" />
        </div>
        <h2 className="text-lg font-bold text-slate-800">Security Updated</h2>
        <p className="mb-6 text-sm text-slate-500">
          Your credentials have been refreshed. This session remains active
          within the <b>BPS-X</b> ecosystem.
        </p>
        <Button
          type="primary"
          onClick={() => setIsSuccess(false)}
          className="h-10 rounded-sm border-none bg-slate-800 px-8 text-xs font-bold uppercase shadow-none"
        >
          Return to Settings
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md overflow-hidden rounded-sm border border-slate-100 bg-white shadow-sm  ">
      <div className="p-6">
        {/* Header Section */}
        <div className="mb-6">
          <h1 className="flex items-center gap-2 text-lg font-bold text-slate-800">
            Security Credentials
          </h1>
          <p className="text-xs font-medium  text-slate-700">
            Current Session:{' '}
            <span className="text-slate-600">{identifier}</span>
          </p>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
          autoComplete="off"
        >
          {/* Step 1: Verification */}
          <Form.Item
            label={
              <span className="text-[10px] font-bold uppercase  text-slate-700">
                Current Password
              </span>
            }
            name="oldPassword"
            rules={[
              { required: true, message: 'Current password is required' },
            ]}
          >
            <Input.Password
              placeholder="Confirm current identity"
              className="rounded-sm border-slate-200 py-2 text-sm"
              prefix={<LockOutlined className="mr-2 text-slate-300" />}
            />
          </Form.Item>

          <Divider className="my-6 border-slate-50" />

          {/* Step 2: New Credentials */}
          <Form.Item
            label={
              <span className="text-[10px] font-bold uppercase  text-slate-700">
                New Password
              </span>
            }
            name="password"
            rules={[
              { required: true, message: 'New password is required' },
              { min: 8, message: 'Min. 8 characters' },
            ]}
          >
            <Input.Password
              placeholder="Enter new password"
              className="rounded-sm border-slate-200 py-2 text-sm"
              prefix={<LockOutlined className="mr-2 text-slate-300" />}
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="text-[10px] font-bold uppercase  text-slate-700">
                Verify New Password
              </span>
            }
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please re-type password' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value)
                    return Promise.resolve()
                  return Promise.reject(new Error('Passwords do not match'))
                },
              }),
            ]}
          >
            <Input.Password
              placeholder="Confirm new password"
              className="rounded-sm border-slate-200 py-2 text-sm"
              prefix={<LockOutlined className="mr-2 text-slate-300" />}
            />
          </Form.Item>

          {/* Info Badge */}
          <div className="mb-6 flex gap-3 rounded-sm border border-slate-100 bg-slate-50/50 p-3">
            <SafetyCertificateOutlined className="text-base  text-slate-700" />
            <p className="m-0 text-[10px] font-medium leading-normal text-slate-500">
              Identity verification is mandatory for security updates. Your
              current ecosystem session will remain active.
            </p>
          </div>

          <Form.Item className="mb-0">
            <Button
              type="primary"
              htmlType="submit"
              loading={isUpdating}
              block
              className="flex h-11 items-center justify-center gap-2 rounded-sm border-none bg-slate-800 text-xs font-bold uppercase shadow-none hover:!bg-slate-900"
              icon={!isUpdating && <SyncOutlined className="text-xs" />}
            >
              {isUpdating ? 'Processing Update' : 'Apply Security Change'}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  )
}

export default ResetPasswordCom
