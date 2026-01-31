'use client'

import { useGetProfileQuery } from '@/redux/APIs/customers/customerAPIs'
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Fingerprint,
  Globe,
  MapPin,
  Phone,
  UserCircle,
} from 'lucide-react'
import Image from 'next/image'

/**
 * Loading Skeleton Component
 * Mirrors the exact layout of the profile page to prevent layout shifting.
 */
const ProfileSkeleton = () => {
  return (
    <div className="bg-[#FBFCFD] min-h-screen p-4 md:p-8 animate-pulse">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header Skeleton */}
        <div className="flex flex-col md:flex-row items-stretch bg-white border border-slate-100 rounded-sm overflow-hidden">
          <div className="p-6 flex items-center gap-6 bg-white md:border-r border-slate-100 min-w-[320px]">
            <div className="h-20 w-20 rounded-sm bg-slate-200 shadow-inner" />
            <div className="space-y-3">
              <div className="h-5 w-40 bg-slate-200 rounded" />
              <div className="h-3 w-24 bg-slate-100 rounded" />
              <div className="flex gap-2">
                <div className="h-4 w-12 bg-slate-100 rounded" />
                <div className="h-4 w-12 bg-slate-100 rounded" />
              </div>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-50">
            {[1, 2, 3, 4].map(i => (
              <div
                key={i}
                className="p-4 flex flex-col justify-center items-center md:items-start space-y-2"
              >
                <div className="h-3 w-16 bg-slate-100 rounded" />
                <div className="h-4 w-10 bg-slate-200 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Content Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white border border-slate-100 rounded-sm h-96 p-6 space-y-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="space-y-2">
                <div className="h-3 w-20 bg-slate-100 rounded" />
                <div className="h-4 w-full bg-slate-50 rounded" />
              </div>
            ))}
          </div>
          <div className="lg:col-span-2 bg-white border border-slate-100 rounded-sm p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-40 bg-slate-50 rounded-sm border border-slate-100" />
            <div className="h-40 bg-slate-50 rounded-sm border border-slate-100" />
          </div>
        </div>
      </div>
    </div>
  )
}

const CustomerProfile = () => {
  const {
    data: profile,
    isLoading,
    isError,
  } = useGetProfileQuery({ pollingInterval: 60000 })
  const customer = profile?.data

  if (isLoading) return <ProfileSkeleton />

  if (isError || !customer) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FBFCFD]">
        <div className="p-8 bg-white border border-red-100 rounded-sm shadow-sm text-center">
          <p className="text-sm font-bold text-red-400">
            Error: System connectivity issue.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 text-xs font-bold text-slate-500 hover:text-slate-800 underline"
          >
            Retry Connection
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#FBFCFD] min-h-screen   p-4 md:p-8 text-slate-600 animate-in fade-in duration-500">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* --- Header: Soft & Clean Identity --- */}
        <div className="flex flex-col md:flex-row items-stretch bg-white border border-slate-100 rounded-sm overflow-hidden">
          {/* Main Identity Area */}
          <div className="p-6 flex items-center gap-6 bg-white md:border-r border-slate-100 min-w-[320px]">
            <div className="h-20 w-20 border border-slate-50 rounded-sm overflow-hidden bg-slate-50 relative flex-shrink-0 shadow-inner">
              {customer.profileImage ? (
                <Image
                  src={customer.profileImage}
                  alt="Profile"
                  fill
                  className="object-cover"
                />
              ) : (
                <UserCircle className="w-full h-full text-slate-200" />
              )}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 leading-tight uppercase">
                {customer.firstName} {customer.lastName}
              </h1>
              <p className="text-sm font-medium text-blue-400 mt-1 mb-2">
                {customer.uniqueId}
              </p>
              <div className="flex gap-2">
                <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-sm font-bold">
                  Active
                </span>
                <span className="text-[10px] bg-slate-50 text-slate-500 px-2 py-0.5 rounded-sm font-bold uppercase">
                  {customer.role}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-50">
            {[
              {
                label: 'Loyalty Points',
                val: customer.loyaltyPoints,
                icon: <Award size={16} />,
              },
              {
                label: 'Member Since',
                val: new Date(customer.createdAt).getFullYear(),
                icon: <Calendar size={16} />,
              },
              {
                label: 'Region',
                val: customer.address?.[0]?.country?.toUpperCase() || 'BD',
                icon: <Globe size={16} />,
              },
              {
                label: 'Verified',
                val: customer.isEmailVerified ? 'Yes' : 'No',
                icon: <CheckCircle2 size={16} />,
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-4 flex flex-col justify-center items-center md:items-start text-center md:text-left"
              >
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700 mb-1">
                  {stat.icon} {stat.label}
                </div>
                <p className="text-sm font-semibold text-slate-700">
                  {stat.val}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* --- Main Content Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Basic Info */}
          <div className="lg:col-span-1 bg-white border border-slate-100 rounded-sm">
            <div className="px-5 py-4 border-b border-slate-50 flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase text-slate-700 flex items-center gap-2">
                <Fingerprint size={14} /> General Profile
              </h3>
              <button className="text-xs font-bold text-blue-500 hover:text-blue-600 cursor-pointer">
                Edit
              </button>
            </div>
            <div className="p-6 space-y-6">
              {[
                {
                  label: 'Full Name',
                  val: `${customer.firstName} ${customer.middleName || ''} ${customer.lastName}`,
                },
                { label: 'Email Address', val: customer.email },
                { label: 'Phone Number', val: customer.phoneNo },
                { label: 'National ID', val: customer.nid },
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    {item.label}
                  </label>
                  <p className="text-sm font-medium text-slate-700 border-b border-slate-50 pb-2">
                    {item.val}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Address Information */}
          <div className="lg:col-span-2 bg-white border border-slate-100 rounded-sm">
            <div className="px-5 py-4 border-b border-slate-50 flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase text-slate-700 flex items-center gap-2">
                <MapPin size={14} /> Shipping Address
              </h3>
              <button className="text-xs font-bold text-blue-500">
                + Add New
              </button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {customer.address?.map((addr: any) => (
                <div
                  key={addr.id}
                  className="border border-slate-50 p-4 rounded-sm bg-slate-50/20 hover:bg-white hover:border-blue-100 transition-all group"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-bold text-slate-700">
                      {addr.name}
                    </span>
                    <span className="text-[10px] border border-slate-100 px-2 py-0.5 rounded-sm text-slate-700 font-bold uppercase group-hover:text-blue-500 group-hover:border-blue-100">
                      {addr.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed mb-3">
                    {addr.street}, {addr.city} - {addr.zip}
                    <br />
                    {addr.state}, {addr.country.toUpperCase()}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <Phone size={12} /> {addr.phone}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- Footer: System Sync Status --- */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-white border border-slate-100 rounded-sm p-4 gap-4">
          <div className="flex items-center gap-2 text-slate-700">
            <Clock size={14} />
            <span className="text-xs font-medium uppercase">Last Sync:</span>
            <span className="text-xs font-medium text-slate-600">
              {new Date(customer.updatedAt).toLocaleString()}
            </span>
          </div>
          <div className="flex gap-6">
            <button className="text-xs font-bold text-slate-700 hover:text-slate-600 transition-colors uppercase">
              Account Privacy
            </button>
            <button className="text-xs font-bold text-red-300 hover:text-red-500 transition-colors uppercase">
              Deactivate
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomerProfile
