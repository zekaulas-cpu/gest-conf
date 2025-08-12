import React, { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  signUp: (email: string, password: string) => Promise<any>
  signIn: (email: string, password: string) => Promise<any>
  signOut: () => Promise<void>
  isSubscribed: boolean
  checkSubscription: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [isSubscribed, setIsSubscribed] = useState(false)

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
      
      if (session?.user) {
        await checkSubscription()
      } else {
        setIsSubscribed(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const checkSubscription = async () => {
    if (!user) return
    
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('is_subscribed')
        .eq('id', user.id)
        .single()

      if (error) {
        console.error('Error checking subscription:', error)
        return
      }

      setIsSubscribed(data?.is_subscribed || false)
    } catch (error) {
      console.error('Error checking subscription:', error)
    }
  }

  const signUp = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (!error && data.user) {
      // Create profile
      await supabase
        .from('profiles')
        .insert([
          {
            id: data.user.id,
            email: data.user.email,
            is_subscribed: false,
          },
        ])
    }

    return { data, error }
  }

  const signIn = async (email: string, password: string) => {
    return await supabase.auth.signInWithPassword({
      email,
      password,
    })
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setIsSubscribed(false)
  }

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    isSubscribed,
    checkSubscription,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}