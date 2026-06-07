import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Get authentication status
export const getAuthStatus = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  return !!session
}

// Get current user
export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// Sign up user
export const signUpUser = async (userData: { email: string; password: string }) => {
  const { data, error } = await supabase.auth.signUp({
    email: userData.email,
    password: userData.password,
  })
  return { data, error }
}

// Sign in user
export const signInUser = async (userData: { email: string; password: string }) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: userData.email,
    password: userData.password,
  })
  return { data, error }
}

// Sign out
export const signOutUser = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

