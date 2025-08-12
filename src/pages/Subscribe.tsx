import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Check, Crown, ArrowRight, Loader2 } from 'lucide-react'

export const Subscribe: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  const handleSubscribe = async () => {
    if (!user) {
      window.location.href = '/login'
      return
    }

    setLoading(true)
    
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_FUNCTIONS_URL}/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          user_id: user.id,
          price_id: import.meta.env.VITE_STRIPE_PRICE_ID,
        }),
      })

      const data = await response.json()
      
      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('Failed to create checkout session')
      }
    } catch (error) {
      console.error('Error creating checkout session:', error)
      alert('Erro ao criar sessão de pagamento. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const features = [
    'Acesso completo ao dashboard',
    'Conteúdo exclusivo VIP',
    'Suporte prioritário',
    'Atualizações em tempo real',
    'Sem anúncios',
    'Cancelamento a qualquer momento',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full mb-6">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Plano Premium
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Desbloqueie todo o potencial da nossa plataforma com acesso VIP exclusivo
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-white text-center">
              <h2 className="text-2xl font-bold mb-2">Assinatura Premium</h2>
              <div className="flex items-center justify-center mb-4">
                <span className="text-5xl font-bold">R$29</span>
                <span className="text-xl ml-2 opacity-80">/mês</span>
              </div>
              <p className="opacity-90">Acesso completo a todos os recursos</p>
            </div>

            <div className="p-8">
              <ul className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-blue-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Processando...
                  </>
                ) : (
                  <>
                    Assinar Agora
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </button>

              <p className="text-sm text-gray-500 text-center mt-4">
                Pagamento seguro processado pelo Stripe
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            {user ? (
              <Link
                to="/dashboard"
                className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
              >
                Voltar ao Dashboard
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
              >
                Já tem conta? Faça login
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}