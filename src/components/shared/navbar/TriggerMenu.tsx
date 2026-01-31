'use client'

import AddToProductCart from '@/components/addCart/AddCart'
import MessageAndNotifications from '@/components/navbar/triggerMenu/MessageNotifications'
import TriggerMenuSignArea from '@/components/navbar/triggerMenu/TriggerMenuSignArea'
import Profile from '@/components/profile/Profile'
import AddWishList from '@/components/wishlist/AddWishList'
import { useTranslation } from '@/hooks/useTranslation'
import { useGetProfileQuery } from '@/redux/APIs/customers/customerAPIs'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import {
    TriggerMenuIconParent,
    TriggerMenuParent,
    TriggerMenuSignShape,
} from '@/styles/GStyles'
import { ThemeColors } from '@/theme/color'
import { isUserLoggedIn } from '@/utils/auth'
import {
    AlignRightOutlined,
    HeartOutlined,
    ShoppingCartOutlined,
} from '@ant-design/icons'
import { Badge, Space, Spin } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import LanguageSwitcher from '../LanguageSwitcher'
import TriggerMenuItems from './TriggerMenuItems'

const TriggerMenu = () => {
  const { t } = useTranslation()
  const [collapsed, setCollapsed] = useState<boolean>(true)
  const [open, setOpen] = useState(false)
  const [wishilist, setWishlist] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const { products } = useAppSelector(state => state.cart)
  const { wishlistItems } = useAppSelector(state => state.wishlist)

  const [mobileView, setMobileView] = useState(0)

  // ✅ Run only on the client
  useEffect(() => {
    const handleResize = () => setMobileView(window.innerWidth)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  //console.log('client add to cart', products)

  const prdocutCount = products?.reduce(
    (total, product) => total + product.quantity!,
    0
  )
  const wishlistCount = wishlistItems?.length || 0

  // const prdocutCount = 10

  const { data: profile } = useGetProfileQuery({ pollingInterval: 60000 })
  const image = profile?.data?.profileImage

  // const { profile: aaaa } = useAppSelector((state) => state.user)
  // console.log(aaaa)
  // console.log(profile)

  // Toggle the sidebar's collapsed state
  const handleToggle = () => {
    setCollapsed(prev => !prev)
  }

  // Responsive device
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 992)
    }
    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // drawer click
  const showDrawer = () => {
    setOpen(true)
  }

  // drawer wishlist
  const showWishlist = () => {
    setWishlist(true)
  }

  // Auth checking
  const dispatch = useAppDispatch()
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null)

  useEffect(() => {
    const checkLogin = async () => {
      const result = await isUserLoggedIn(dispatch)
      setLoggedIn(result)
    }
    checkLogin()
  }, [dispatch])

  if (loggedIn === null)
    return (
      <div>
        <Spin size="small" className="flex items-center justify-center" />
      </div>
    )
  return (
    <>
      {/* Cart drawer */}
      <AddToProductCart open={open} setOpen={setOpen} />
      <AddWishList open={wishilist} setOpen={setWishlist} />

      {/* menu items */}
      <TriggerMenuItems collapsed={collapsed} onToggle={handleToggle} />

      <div className={` ${isMobile ? 'trigger-menu' : ''}`}>
        <div className="box-container">
          {/* Parent */}
          <div style={TriggerMenuParent}>
            {/* icon and trigger menu */}
            <div
              style={TriggerMenuIconParent}
              className="flex items-center justify-center"
            >
              <AlignRightOutlined
                onClick={handleToggle}
                style={{
                  marginRight: '15px',
                  color: ThemeColors.primary,
                  cursor: 'pointer',
                }}
              />

              <Link
                href={`/home`}
                style={{ fontSize: '22px', color: ThemeColors.primary }}
              >
                <Image
                  src="https://res.cloudinary.com/do8gv54da/image/upload/v1767423764/watches/monash_light_so4fnb.png"
                  alt="Monash Lite"
                  width={120}
                  height={40}
                  priority
                  // className="object-contain w-auto h-8 md:h-10"
                />
              </Link>
            </div>

            {/* signup/signin and cart area */}
            <div style={{ cursor: 'pointer' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                {/* Message and notifications */}
                {loggedIn ? (
                  <>
                    {' '}
                    <div
                      className={`${isMobile ? 'hidden' : 'app-menu-trigger'}`}
                    >
                      <MessageAndNotifications />
                    </div>
                  </>
                ) : null}

                {/* signin/signup button */}
                {loggedIn ? null : (
                  <>
                    {/* Shape */}
                    <div style={{ margin: '0 15px' }}>
                      <p style={TriggerMenuSignShape}></p>
                    </div>
                    <div
                      className={`${isMobile ? 'hidden' : 'app-menu-trigger'}`}
                    >
                      <TriggerMenuSignArea />
                    </div>
                  </>
                )}

                {/* Shape */}
                <div style={{ margin: '0 15px' }}>
                  <p style={TriggerMenuSignShape}></p>
                </div>

                  {/* Cart */}
                <Space onClick={showDrawer}>
                  <Badge count={prdocutCount || 0}>
                    <p
                      style={{
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'start',
                        margin: '0',
                      }}
                    >
                      <ShoppingCartOutlined
                        style={{
                          marginRight: '8px',
                          color: ThemeColors.primary,
                          fontSize: '17px',
                        }}
                      />
                      <span
                        className={`${mobileView < 992 ? 'hidden' : 'block'}`}
                      >
                        {' '}
                        {t('cart')}
                      </span>
                    </p>
                  </Badge>
                </Space>

                {/* Wishlist */}
                <div style={{ margin: '0 15px' }}>
                  <Space onClick={showWishlist}>
                    <Badge count={wishlistCount || 0}>
                      <p
                        style={{
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'start',
                          margin: '0',
                        }}
                      >
                        <HeartOutlined
                          style={{
                            marginRight: '8px',
                            color: ThemeColors.primary,
                            fontSize: '17px',
                          }}
                        />
                        <span
                          className={`${mobileView < 992 ? 'hidden' : 'block'}`}
                        >
                          {t('wishlist')}
                        </span>
                      </p>
                    </Badge>
                  </Space>
                </div>

                {/* Language Switcher */}
                <div style={{ margin: '0 5px' }}>
                    <LanguageSwitcher />
                </div>

                {loggedIn ? (
                  <>
                    {' '}
                    {/* Profile */}
                    <Profile image={image} />
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TriggerMenu
