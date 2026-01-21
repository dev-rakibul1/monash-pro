import {
  ArrowLeftOutlined,
  CustomerServiceOutlined,
  GlobalOutlined,
  LockOutlined,
  SafetyOutlined,
} from '@ant-design/icons'
import { Button, Card, Typography } from 'antd'
import Link from 'next/link'

const { Title, Text } = Typography

export default function ForgotPasswordLayout({
  children,
  step,
  setStep,
  setShowLogin,
}: any) {
  return (
    <div className="auth-layout flex min-h-screen">
      <div className="box-container flex w-full items-center justify-center space-x-5">
        {/* Left Panel */}
        <div className="hidden lg:!block w-full max-w-[450px]">
          <div className="relative flex-1 flex-col justify-center overflow-hidden text-white lg:flex">
            <div className="mb-3 flex items-center gap-3">
              <GlobalOutlined className="mr-1 text-xl" />
              <h4 className="m-0 font-semibold text-white">Customer Portal</h4>
            </div>
            <h2 className="mr-3 text-2xl lg:text-3xl text-white">
              Reset Your Password
            </h2>
            <p className="mb- leading-relaxed text-white">
              Secure access to your account is just a few steps away.
            </p>
            <div className="mt-6 space-y-5">
              <FeatureItem
                icon={<SafetyOutlined className="mr-4 text-[#36cfc9]" />}
                title="Secure Process"
                desc="Encrypted and time-sensitive links."
              />
              <FeatureItem
                icon={<LockOutlined className="mr-4 text-[#36cfc9]" />}
                title="Quick Recovery"
                desc="Get back in minutes."
              />
              <FeatureItem
                icon={
                  <CustomerServiceOutlined className="mr-4 text-[#36cfc9]" />
                }
                title="24/7 Support"
                desc="Always ready to help."
              />
            </div>
          </div>
        </div>

        {/* Right Panel Card */}
        <div className="">
          <Card
            className="w-full max-w-[450px] !border-none shadow-2xl"
            styles={{ body: { padding: '40px 32px' } }}
          >
            <Button
              icon={<ArrowLeftOutlined />}
              type="text"
              onClick={() =>
                step === 'otp' ? setStep('email') : setShowLogin(true)
              }
              className="mb-2 font-medium"
            >
              Back
            </Button>

            {children}

            <div className="text-center">
              <Text className="text-sm text-gray-500">Remember password? </Text>
              <Button
                onClick={() => setShowLogin(true)}
                type="text"
                className="!p-0 !font-semibold !text-[#1a2a6c] underline"
              >
                Sign In
              </Button>
            </div>
            <div className=" text-center">
              <Text className="text-xs text-gray-400">
                Need help?{' '}
                <Link
                  href="/support"
                  className="text-[#1a2a6c] hover:underline"
                >
                  Contact Support
                </Link>
              </Text>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function FeatureItem({ icon, title, desc }: any) {
  return (
    <div className="flex items-center">
      {icon}
      <div>
        <Title level={5} className="!m-0 !text-white">
          {title}
        </Title>
        <p className="text-xs text-white lg:text-sm">{desc}</p>
      </div>
    </div>
  )
}
