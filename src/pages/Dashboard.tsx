import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Crown, LogOut, Settings, Star, TrendingUp, Users } from 'lucide-react'

export const Dashboard: React.FC = () => {
  const { user, signOut, isSubscribed } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  if (!isSubscribed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Crown className="w-8 h-8 text-yellow-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Acesso Restrito
          </h1>
          <p className="text-gray-600 mb-6">
            Você precisa de uma assinatura ativa para acessar o dashboard.
          </p>
          <a
            href="/subscribe"
            className="inline-flex items-center justify-center w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Assinar Agora
          </a>
        </div>
      </div>
    )
  }

  const stats = [
    { label: 'Usuários Ativos', value: '2,847', icon: Users, color: 'blue' },
    { label: 'Crescimento', value: '+23%', icon: TrendingUp, color: 'green' },
    { label: 'Avaliação', value: '4.9/5', icon: Star, color: 'yellow' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <Crown className="w-8 h-8 text-purple-600 mr-2" />
                <h1 className="text-xl font-bold text-gray-900">Dashboard VIP</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm text-gray-600">Assinatura Ativa</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>{user?.email}</span>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sair</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                Bem-vindo ao VIP! 🎉
              </h2>
              <p className="text-purple-100 text-lg">
                Você tem acesso completo a todos os recursos premium
              </p>
            </div>
            <div className="hidden md:block">
              <Crown className="w-24 h-24 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            const colorClasses = {
              blue: 'bg-blue-100 text-blue-600',
              green: 'bg-green-100 text-green-600',
              yellow: 'bg-yellow-100 text-yellow-600',
            }
            
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Premium Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Exclusive Content */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center mb-4">
              <Star className="w-6 h-6 text-yellow-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">
                Conteúdo Exclusivo
              </h3>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">
                  Relatório Premium - Janeiro 2025
                </h4>
                <p className="text-sm text-gray-600 mb-3">
                  Análise detalhada das tendências do mercado com insights exclusivos.
                </p>
                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                  Baixar Relatório →
                </button>
              </div>
              <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">
                  Webinar VIP - Estratégias Avançadas
                </h4>
                <p className="text-sm text-gray-600 mb-3">
                  Acesso exclusivo ao nosso webinar mensal com especialistas.
                </p>
                <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                  Assistir Agora →
                </button>
              </div>
            </div>
          </div>

          {/* Account Settings */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center mb-4">
              <Settings className="w-6 h-6 text-gray-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">
                Configurações da Conta
              </h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Status da Assinatura</p>
                  <p className="text-sm text-gray-600">Plano Premium Ativo</p>
                </div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Próxima Cobrança</p>
                  <p className="text-sm text-gray-600">15 de Fevereiro, 2025</p>
                </div>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Gerenciar
                </button>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Método de Pagamento</p>
                  <p className="text-sm text-gray-600">•••• •••• •••• 4242</p>
                </div>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Atualizar
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}