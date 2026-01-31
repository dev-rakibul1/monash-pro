import {
  ExternalLink,
  Globe,
  Headset,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import Link from 'next/link'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-white border-t border-slate-100 text-slate-500  ">
      {/* 1. Value Propositions (Trust Bar) */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-b border-slate-50">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-full text-blue-600">
              <Truck size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Fast Delivery</p>
              <p className="text-[10px]">Across Bangladesh</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-full text-green-600">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Secure Payment</p>
              <p className="text-[10px]">100% Protected</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-50 rounded-full text-orange-600">
              <ShoppingBag size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">
                Authentic Products
              </p>
              <p className="text-[10px]">Verified Brands</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-full text-purple-600">
              <Headset size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">24/7 Support</p>
              <p className="text-[10px]">Dedicated Help</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              BPS
            </h2>
            <p className="text-xs leading-relaxed">
              Empowering the next generation of e-commerce in Bangladesh with a
              seamless ecosystem.
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600 cursor-pointer hover:underline">
              <Globe size={14} />
              <span>English (BD)</span>
            </div>
          </div>

          {/* Ecosystem Column */}
          <div>
            <h3 className="text-xs font-bold uppercase text-slate-900 mb-4 tracking-widest">
              Ecosystem
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/shop"
                  className="hover:text-blue-500 transition-colors"
                >
                  Customer Marketplace
                </Link>
              </li>
              <li>
                <Link
                  href="/seller/login"
                  className="flex items-center gap-1 hover:text-blue-500 transition-colors"
                >
                  Seller Center <ExternalLink size={12} />
                </Link>
              </li>
              <li>
                <Link
                  href="/brand-portal"
                  className="hover:text-blue-600 transition-colors"
                >
                  Brand Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/logistics"
                  className="hover:text-blue-600 transition-colors"
                >
                  BPS Logistics
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Column */}
          <div>
            <h3 className="text-xs font-bold uppercase text-slate-900 mb-4 tracking-widest">
              Top Categories
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/category/electronics"
                  className="hover:text-blue-500 transition-colors"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/category/fashion"
                  className="hover:text-blue-500 transition-colors"
                >
                  Fashion
                </Link>
              </li>
              <li>
                <Link
                  href="/category/home"
                  className="hover:text-blue-500 transition-colors"
                >
                  Home & Living
                </Link>
              </li>
              <li>
                <Link
                  href="/category/beauty"
                  className="hover:text-blue-500 transition-colors"
                >
                  Beauty & Personal Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="text-xs font-bold uppercase text-slate-900 mb-4 tracking-widest">
              Support
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/help"
                  className="hover:text-blue-500 transition-colors"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="hover:text-blue-500 transition-colors"
                >
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-blue-500 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/track"
                  className="hover:text-blue-500 transition-colors"
                >
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* App Download Column */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <h3 className="text-xs font-bold uppercase text-slate-900 mb-4 tracking-widest">
              Experience BPS App
            </h3>
            <div className="flex flex-col gap-2">
              <div className="h-10 w-32 bg-slate-900 rounded-md flex items-center justify-center text-white text-[10px] cursor-pointer hover:bg-slate-800 transition-all">
                Download on App Store
              </div>
              <div className="h-10 w-32 bg-slate-900 rounded-md flex items-center justify-center text-white text-[10px] cursor-pointer hover:bg-slate-800 transition-all">
                Get it on Google Play
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Bar */}
      <div className="bg-slate-50 py-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] md:text-xs text-slate-400 tracking-wide">
            © {currentYear}{' '}
            <span className="text-slate-600 font-medium">BPSN-X Ecosystem</span>
            <span className="mx-2 text-slate-300">•</span>
            Monash Platform
            <span className="mx-2 text-slate-300">•</span>
            Developed by{' '}
            <Link
              href="https://bpsnx.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-blue-500 font-semibold transition-colors"
            >
              BPSNX
            </Link>
          </p>
          <div className="flex gap-6 text-[11px]">
            <Link href="/privacy" className="hover:text-slate-800">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-800">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-slate-800">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
