import LoginCom from '@/components/auth/LoginCom'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'SIGN IN & AUTHENTICATION | MONASH LITE',
  description:
    'Securely access your MONASH LITE account. Sign in, register for a new account, or reset your password. Experience a safe and encrypted authentication process.',
  keywords: [
    'Login',
    'Register',
    'Forgot Password',
    'Secure Access',
    'MONASH LITE Auth',
    'OTP Verification',
    'sign in',
    'sign up',
  ],

  // Advanced SEO: Telling search engines not to index the "Forgot Password"
  // or "Reset" states if they are dynamic, but keeping the main page searchable.
  robots: {
    index: true,
    follow: true,
  },

  // Open Graph for Social Media (Facebook, LinkedIn, etc.)
  openGraph: {
    title: 'Authentication Portal | MONASH LITE',
    description: 'Login or Register to access your MONASH LITE dashboard.',
    type: 'website',
    siteName: 'MONASH LITE',
  },
}

const AuthPage = () => {
  return (
    // 'main' tag with 'role' is great for accessibility and SEO
    <main
      role="main"
      aria-label="Authentication Page"
      className="auth-page-wrapper"
    >
      <LoginCom />
    </main>
  )
}

export default AuthPage
