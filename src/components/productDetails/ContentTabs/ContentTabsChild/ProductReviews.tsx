'use client'

import {
  CloseOutlined,
  DeleteOutlined,
  StarFilled,
  StarOutlined,
} from '@ant-design/icons'
import { ChangeEvent, FormEvent, MouseEvent, useState } from 'react'

// --- Types ---
interface Review {
  id: number
  name: string // We keep this in the display object to show "Anonymous" or existing names
  rating: number
  date: string
  comment: string
  verified: boolean
}

interface FormData {
  rating: number
  comment: string
}

interface ValidationErrors {
  comment?: string
  rating?: string
}

export default function ProductReviewsFull() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      name: 'John Doe',
      rating: 4.5,
      date: 'Dec 31, 2025',
      comment:
        'The precision of this rating system is great. Very easy to use!',
      verified: true,
    },
  ])

  const [formData, setFormData] = useState<FormData>({
    rating: 0,
    comment: '',
  })

  const [errors, setErrors] = useState<ValidationErrors>({})
  const [hoverRating, setHoverRating] = useState<number | null>(null)

  // --- Logic: Handle Mouse Movement for Half/Full Stars ---
  const handleMouseMove = (
    e: MouseEvent<HTMLDivElement>,
    starIndex: number
  ) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const isHalf = x < rect.width / 2
    setHoverRating(isHalf ? starIndex - 0.5 : starIndex)
  }

  // --- Logic: Validation ---
  const validate = (): boolean => {
    const newErrors: ValidationErrors = {}
    if (formData.comment.trim().length < 10)
      newErrors.comment = 'Review must be at least 10 characters'
    if (formData.rating === 0) newErrors.rating = 'Please select a rating'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const newReview: Review = {
      ...formData,
      name: 'Anonymous', // Default name since field was removed
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      verified: true,
    }

    setReviews([newReview, ...reviews])
    setIsModalOpen(false)
    setFormData({ rating: 0, comment: '' })
    setErrors({})
  }

  // --- Helper: Render Stars based on value ---
  const StarDisplay = ({
    value,
    size = 'text-[10px]',
  }: {
    value: number
    size?: string
  }) => (
    <div className={`flex text-yellow-500 ${size}`}>
      {[1, 2, 3, 4, 5].map((i) => {
        if (value >= i) return <StarFilled key={i} />
        if (value >= i - 0.5)
          return (
            <div key={i} className='relative inline-block'>
              <StarOutlined className='text-gray-200' />
              <StarFilled className='absolute top-0 left-0 w-[50%] overflow-hidden' />
            </div>
          )
        return <StarOutlined key={i} className='text-gray-200' />
      })}
    </div>
  )

  return (
    <div className='max-w-5xl mx-auto mt-10 px-4 mb-20 font-sans text-gray-800 antialiased'>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>
        {/* LEFT COLUMN: Summary Card */}
        <div className='lg:col-span-4'>
          <div className='sticky top-6 border border-gray-200 rounded-sm p-6 bg-white'>
            <h3 className='text-xs font-bold mb-4 uppercase tracking-widest text-gray-400'>
              Customer Reviews
            </h3>
            <div className='flex items-center gap-4 mb-6'>
              <span className='text-5xl font-bold tracking-tighter'>4.6</span>
              <div>
                <StarDisplay value={4.5} size='text-sm' />
                <p className='text-[11px] text-gray-400 mt-1'>
                  Based on 1,248 ratings
                </p>
              </div>
            </div>

            <div className='space-y-2 mb-6'>
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className='flex items-center gap-3 text-[11px]'>
                  <span className='w-2 font-bold text-gray-600'>{star}</span>
                  <div className='flex-1 h-1.5 bg-gray-50 rounded-full overflow-hidden'>
                    <div
                      className='h-full bg-yellow-500'
                      style={{ width: star === 5 ? '70%' : '15%' }}
                    />
                  </div>
                  <span className='w-8 text-gray-400 text-right font-medium'>
                    {star === 5 ? '70%' : '15%'}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className='w-full py-2.5 bg-gray-900 text-white rounded-sm text-xs font-bold tracking-widest hover:bg-black transition-all active:scale-[0.98]'
            >
              WRITE A REVIEW
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Review List */}
        <div className='lg:col-span-8'>
          <div className='flex items-center justify-between border-b border-gray-100 pb-3 mb-4'>
            <h3 className='text-sm font-bold uppercase tracking-wide'>
              Top Feedback
            </h3>
          </div>

          <div className='divide-y divide-gray-100'>
            {reviews.map((review) => (
              <div key={review.id} className='py-6 first:pt-0'>
                <div className='flex items-center gap-2 mb-2'>
                  <div className='w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold border border-gray-200'>
                    {review.name[0]}
                  </div>
                  <span className='text-xs font-bold'>{review.name}</span>
                  <span className='text-[10px] text-gray-400'>
                    • {review.date}
                  </span>
                </div>
                <div className='flex items-center gap-3 mb-3'>
                  <StarDisplay value={review.rating} />
                  {review.verified && (
                    <span className='text-[9px] font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded-sm uppercase'>
                      Verified Purchase
                    </span>
                  )}
                </div>
                <p className='text-sm leading-relaxed text-gray-600 mb-4'>
                  {review.comment}
                </p>
                <button
                  onClick={() =>
                    setReviews(reviews.filter((r) => r.id !== review.id))
                  }
                  className='text-[10px] text-gray-300 hover:text-red-500 flex items-center gap-1 uppercase font-bold tracking-tighter'
                >
                  <DeleteOutlined /> Remove Review
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- MODAL --- */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
          isModalOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div
          className='absolute inset-0 bg-gray-900/60 backdrop-blur-sm'
          onClick={() => setIsModalOpen(false)}
        />

        <div
          className={`relative bg-white w-full max-w-md rounded-sm p-8 shadow-2xl transition-all duration-300 transform ${
            isModalOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
          }`}
        >
          <div className='flex justify-between items-center mb-8'>
            <h2 className='text-sm font-bold uppercase tracking-[0.2em] text-gray-900'>
              Your Review
            </h2>
            <CloseOutlined
              className='cursor-pointer text-gray-400 hover:text-gray-900'
              onClick={() => setIsModalOpen(false)}
            />
          </div>

          <form onSubmit={handleSubmit} className='space-y-8'>
            {/* INTERACTIVE STAR PICKER */}
            <div>
              <label
                className={`block text-[10px] font-bold uppercase mb-3 tracking-widest ${
                  errors.rating ? 'text-red-500' : 'text-gray-400'
                }`}
              >
                Rating:{' '}
                <span className='text-gray-900 ml-1'>
                  {(hoverRating ?? formData.rating) || 0} / 5
                </span>
              </label>
              <div
                className='flex gap-2 text-4xl'
                onMouseLeave={() => setHoverRating(null)}
              >
                {[1, 2, 3, 4, 5].map((index) => (
                  <div
                    key={index}
                    className='relative cursor-pointer transition-transform hover:scale-110'
                    onMouseMove={(e) => handleMouseMove(e, index)}
                    onClick={() =>
                      setFormData({ ...formData, rating: hoverRating || index })
                    }
                  >
                    <StarOutlined className='text-gray-100' />
                    <div className='absolute top-0 left-0 overflow-hidden text-yellow-500 pointer-events-none'>
                      {(hoverRating ?? formData.rating) >= index ? (
                        <StarFilled />
                      ) : (hoverRating ?? formData.rating) >= index - 0.5 ? (
                        <div className='w-[50%] overflow-hidden'>
                          <StarFilled />
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
              {errors.rating && (
                <p className='text-red-500 text-[10px] mt-2 font-bold uppercase tracking-tighter'>
                  {errors.rating}
                </p>
              )}
            </div>

            <div>
              <label className='block text-[10px] font-bold text-gray-400 uppercase mb-2 tracking-widest'>
                Review Detail
              </label>
              <textarea
                rows={4}
                className={`w-full px-4 py-3 text-sm border rounded-sm outline-none transition-all resize-none ${
                  errors.comment
                    ? 'border-red-500 bg-red-50/30'
                    : 'border-gray-100 bg-gray-50 focus:bg-white focus:border-gray-900'
                }`}
                placeholder='What did you like or dislike about this product?'
                value={formData.comment}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  setFormData({ ...formData, comment: e.target.value })
                }
              />
              {errors.comment && (
                <p className='text-red-500 text-[10px] mt-2 font-bold uppercase tracking-tighter'>
                  {errors.comment}
                </p>
              )}
            </div>

            <button
              type='submit'
              className='w-full py-4 bg-gray-900 text-white rounded-sm text-xs font-bold tracking-[0.2em] hover:bg-black transition-all shadow-lg active:shadow-none'
            >
              POST REVIEW
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
