import { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers()
  const host = headersList.get('host') // bps.com অথবা localhost:3000 দিবে
  const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https'
  const DOMAIN = `${protocol}://${host}`

  return {
    alternates: {
      canonical: `${DOMAIN}/home`,
    },
  }
}

const HomePage = async () => {
  const headersList = await headers()
  const host = headersList.get('host')
  redirect(`/home`)
}

export default HomePage
