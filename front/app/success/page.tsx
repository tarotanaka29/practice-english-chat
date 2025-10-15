'use client'

import { useSearchParams } from 'next/navigation'

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const message = searchParams.get('message')

  return (
    <div>
      <h1>Success</h1>
      <p>{message}</p>
    </div>
  )
}
