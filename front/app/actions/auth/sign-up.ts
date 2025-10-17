'use server'

import { createSupabaseServerClient } from '@/lib/supabase/server'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

export async function signup(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const passwordConfirmation = formData.get('password_confirmation') as string

  if (password !== passwordConfirmation) {
    return redirect('/sign-up?message=Passwords do not match')
  }

  const supabase = createSupabaseServerClient()
  const origin = headers().get('origin')

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
    },
  })

  if (error) {
    console.error('Signup Error:', error)
    return redirect('/sign-up?message=Could not authenticate user')
  }

  return redirect('/sign-up?message=Check email to continue sign in process')
}
