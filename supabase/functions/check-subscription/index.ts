import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { user_id, email } = await req.json()

    if (!user_id && !email) {
      throw new Error('Missing user_id or email')
    }

    let query = supabaseClient
      .from('profiles')
      .select('is_subscribed')

    if (user_id) {
      query = query.eq('id', user_id)
    } else {
      query = query.eq('email', email)
    }

    const { data, error } = await query.single()

    if (error) {
      throw new Error('User not found')
    }

    return new Response(
      JSON.stringify({ 
        hasActiveSubscription: data?.is_subscribed || false 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    )
  } catch (error) {
    console.error('Error:', error)
    return new Response(
      JSON.stringify({ 
        error: error.message,
        hasActiveSubscription: false 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    )
  }
})