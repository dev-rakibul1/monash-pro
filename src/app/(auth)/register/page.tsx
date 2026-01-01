import RegisterCom from '@/components/register/RegisterCom'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'monash',
  description: 'Register | MetaMart register page',
}

const RegisterPage = () => {
  return (
    <div>
      <RegisterCom />
    </div>
  )
}

export default RegisterPage
