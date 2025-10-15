'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function signup(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const supabase = createClient()

  const { error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    // TODO: エラーハンドリングを実装
    console.error(error)
    return redirect('/error?message=Could not authenticate user')
  }

  return redirect('/success?message=Check email to continue sign in process')
}
