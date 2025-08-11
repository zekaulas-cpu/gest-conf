/*
  # Create Stripe Integration Tables

  1. New Tables
    - `stripe_customers`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `customer_id` (text, Stripe customer ID)
      - `created_at` (timestamp)
      - `deleted_at` (timestamp, nullable)
    
    - `stripe_subscriptions`
      - `id` (uuid, primary key)
      - `customer_id` (text, Stripe customer ID)
      - `subscription_id` (text, Stripe subscription ID, nullable)
      - `price_id` (text, Stripe price ID, nullable)
      - `subscription_status` (text, subscription status)
      - `current_period_start` (bigint, nullable)
      - `current_period_end` (bigint, nullable)
      - `cancel_at_period_end` (boolean)
      - `payment_method_brand` (text, nullable)
      - `payment_method_last4` (text, nullable)
      - `status` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `stripe_orders`
      - `id` (uuid, primary key)
      - `checkout_session_id` (text, Stripe session ID)
      - `payment_intent_id` (text, Stripe payment intent ID, nullable)
      - `customer_id` (text, Stripe customer ID)
      - `amount_subtotal` (bigint, nullable)
      - `amount_total` (bigint, nullable)
      - `currency` (text, nullable)
      - `payment_status` (text, nullable)
      - `status` (text)
      - `created_at` (timestamp)

  2. Views
    - `stripe_user_subscriptions` - Join view for user subscription data

  3. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to access their own data
*/

-- Create stripe_customers table
CREATE TABLE IF NOT EXISTS stripe_customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  customer_id text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  deleted_at timestamptz
);

-- Create stripe_subscriptions table
CREATE TABLE IF NOT EXISTS stripe_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id text NOT NULL,
  subscription_id text,
  price_id text,
  subscription_status text DEFAULT 'not_started',
  current_period_start bigint,
  current_period_end bigint,
  cancel_at_period_end boolean DEFAULT false,
  payment_method_brand text,
  payment_method_last4 text,
  status text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create stripe_orders table
CREATE TABLE IF NOT EXISTS stripe_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  checkout_session_id text UNIQUE NOT NULL,
  payment_intent_id text,
  customer_id text NOT NULL,
  amount_subtotal bigint,
  amount_total bigint,
  currency text,
  payment_status text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE stripe_customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE stripe_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE stripe_orders ENABLE ROW LEVEL SECURITY;

-- Create policies for stripe_customers
CREATE POLICY "Users can read own customer data"
  ON stripe_customers
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own customer data"
  ON stripe_customers
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own customer data"
  ON stripe_customers
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create policies for stripe_subscriptions
CREATE POLICY "Users can read own subscription data"
  ON stripe_subscriptions
  FOR SELECT
  TO authenticated
  USING (
    customer_id IN (
      SELECT customer_id FROM stripe_customers WHERE user_id = auth.uid()
    )
  );

-- Create policies for stripe_orders
CREATE POLICY "Users can read own order data"
  ON stripe_orders
  FOR SELECT
  TO authenticated
  USING (
    customer_id IN (
      SELECT customer_id FROM stripe_customers WHERE user_id = auth.uid()
    )
  );

-- Create view for user subscriptions
CREATE OR REPLACE VIEW stripe_user_subscriptions AS
SELECT 
  s.*,
  c.user_id
FROM stripe_subscriptions s
JOIN stripe_customers c ON s.customer_id = c.customer_id
WHERE c.deleted_at IS NULL;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_stripe_customers_user_id ON stripe_customers(user_id);
CREATE INDEX IF NOT EXISTS idx_stripe_customers_customer_id ON stripe_customers(customer_id);
CREATE INDEX IF NOT EXISTS idx_stripe_subscriptions_customer_id ON stripe_subscriptions(customer_id);
CREATE INDEX IF NOT EXISTS idx_stripe_orders_customer_id ON stripe_orders(customer_id);