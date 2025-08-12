# Sistema de Assinatura com Supabase + Stripe

Sistema completo de autenticação e assinatura usando Supabase Auth, Stripe Checkout e React. Pronto para deploy manual no Netlify.

## 🚀 Funcionalidades

### ✅ Autenticação
- Login/cadastro via e-mail usando Supabase Auth
- Sessão persistente entre dispositivos (`persistSession: true`, `autoRefreshToken: true`)
- Logout funcional
- Restauração automática da sessão ao abrir/recarregar o site

### ✅ Planos e Assinaturas
- Botão "Assinar agora" que leva para Stripe Checkout
- Webhook `/stripe-webhook` que escuta:
  - `checkout.session.completed` (com `payment_status: 'paid'`)
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
- Atualização automática do status de assinatura no Supabase
- Associação de clientes Stripe com usuários Supabase via e-mail

### ✅ Proteção de Rotas
- Dashboard acessível apenas para usuários logados e com assinatura ativa
- Redirecionamento automático para `/login` ou `/subscribe` quando necessário

### ✅ Páginas do Frontend
- `/login`: Formulário de login/cadastro com Supabase Auth
- `/subscribe`: Página de assinatura com botão para Stripe Checkout
- `/dashboard`: Conteúdo VIP exclusivo para assinantes

## 🛠️ Tecnologias

- **Frontend**: React + Vite + TypeScript + Tailwind CSS
- **Autenticação**: Supabase Auth
- **Pagamentos**: Stripe Checkout + Webhooks
- **Backend**: Supabase Edge Functions
- **Deploy**: Netlify (frontend) + Supabase (backend)

## 📁 Estrutura do Projeto

```
├── src/
│   ├── components/
│   │   └── ProtectedRoute.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── lib/
│   │   └── supabase.ts
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Subscribe.tsx
│   │   └── Dashboard.tsx
│   └── App.tsx
├── supabase/
│   ├── migrations/
│   │   ├── create_profiles_table.sql
│   │   └── create_user_subscriptions_table.sql
│   └── functions/
│       ├── create-checkout-session/
│       ├── stripe-webhook/
│       └── check-subscription/
├── .env.example
├── netlify.toml
└── README.md
```

## 🔧 Configuração

### 1. Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# Frontend (VITE_ prefix obrigatório)
VITE_SUPABASE_URL=https://zerzkozxoimhtsehgzou.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inplcnprb3p4b2ltaHRzZWhnem91Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5NTA0OTMsImV4cCI6MjA3MDUyNjQ5M30.I94sUbB8nO9tHeerF7PJWnUSp4_M3cMFY_6GcP5UP3g
VITE_STRIPE_PUBLIC_KEY=pk_test_51Rt8pCB1cuFGKX9I3b7x7HykxRsCoY42gCUxENl9EwYyTTXq2356MsHRjo8IejZXfch5q8RFzpRwzDPNvasifLOr00PJG0yQAA
VITE_STRIPE_PRICE_ID=price_1Rv4DOB1cuFGKX9IWOfkA82E
VITE_SUPABASE_FUNCTIONS_URL=https://zerzkozxoimhtsehgzou.supabase.co/functions/v1
```

### 2. Banco de Dados Supabase

Execute as migrações SQL no painel do Supabase:

1. Acesse o [Supabase Dashboard](https://supabase.com/dashboard)
2. Vá em "SQL Editor"
3. Execute os arquivos em `supabase/migrations/` na ordem:
   - `create_profiles_table.sql`
   - `create_user_subscriptions_table.sql`

### 3. Supabase Edge Functions

Configure as variáveis de ambiente no Supabase para as Edge Functions:

```env
STRIPE_SECRET_KEY=sk_test_51•••••MNh
STRIPE_WEBHOOK_SECRET=whsec_g41nCHqxvobAiPCmnR36vylIuIZ3IKwx
SUPABASE_URL=https://zerzkozxoimhtsehgzou.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inplcnprb3p4b2ltaHRzZWhnem91Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NDk1MDQ5MywiZXhwIjoyMDcwNTI2NDkzfQ.m0G0BoyudVsj9F029_th5j6wQ-XH3Z89iAZ8JDjPvyQ
```

Deploy das funções (se você tiver o Supabase CLI instalado):
```bash
supabase functions deploy create-checkout-session
supabase functions deploy stripe-webhook
supabase functions deploy check-subscription
```

## 🚀 Deploy

### Deploy Frontend no Netlify

1. **Build do projeto**:
   ```bash
   npm install
   npm run build
   ```

2. **Deploy manual no Netlify**:
   - Acesse [Netlify](https://app.netlify.com)
   - Arraste a pasta `dist` para o deploy
   - Ou use o Netlify CLI:
     ```bash
     npm install -g netlify-cli
     netlify deploy --prod --dir=dist
     ```

3. **Configurar variáveis de ambiente no Netlify**:
   - Vá em "Site settings" > "Environment variables"
   - Adicione todas as variáveis `VITE_*` do arquivo `.env`

### Configurar Webhook do Stripe

1. Acesse o [Stripe Dashboard](https://dashboard.stripe.com/webhooks)
2. Clique em "Add endpoint"
3. URL do endpoint: `https://zerzkozxoimhtsehgzou.supabase.co/functions/v1/stripe-webhook`
4. Eventos para escutar:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
5. Copie o "Signing secret" e configure como `STRIPE_WEBHOOK_SECRET`

## 🔒 Segurança

- ✅ Chaves secretas (`sk_*`) nunca expostas no frontend
- ✅ Row Level Security (RLS) habilitado no Supabase
- ✅ Políticas de acesso configuradas para proteger dados
- ✅ Validação de webhook com assinatura Stripe
- ✅ Autenticação obrigatória para rotas protegidas

## 🧪 Testando o Fluxo

1. **Cadastro/Login**: Acesse `/login` e crie uma conta
2. **Assinatura**: Vá em `/subscribe` e clique em "Assinar agora"
3. **Pagamento**: Use o cartão de teste: `4242 4242 4242 4242`
4. **Acesso**: Após o pagamento, você será redirecionado para `/dashboard`
5. **Persistência**: Faça logout e login novamente - o acesso deve ser mantido

## 📞 Suporte

Link de pagamento de teste: https://buy.stripe.com/test_3cIbJ01HQ6edaDF9WeefC04

Para dúvidas ou problemas:
1. Verifique os logs no Supabase Dashboard
2. Verifique os webhooks no Stripe Dashboard
3. Verifique o console do navegador para erros de frontend

## 🎯 Objetivo Final

Projeto 100% funcional para download e deploy manual, com todas as funcionalidades:
- ✅ Login → Pagar assinatura → Acesso liberado
- ✅ Persistência de sessão entre dispositivos
- ✅ Proteção de rotas baseada em assinatura
- ✅ Webhook automático para atualização de status
- ✅ Interface moderna e responsiva