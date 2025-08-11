import React from 'react';
import { useSubscription } from '../hooks/useSubscription';
import { products } from '../stripe-config';
import { Crown, Calendar, CreditCard } from 'lucide-react';

export function SubscriptionStatus() {
  const { subscription, loading } = useSubscription();

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!subscription || subscription.subscription_status === 'not_started') {
    return (
      <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-6 text-center">
        <Crown className="h-8 w-8 text-gray-400 mx-auto mb-2" />
        <p className="text-gray-600">No active subscription</p>
      </div>
    );
  }

  const product = products.find(p => p.priceId === subscription.price_id);
  const isActive = subscription.subscription_status === 'active';

  return (
    <div className={`rounded-lg shadow-md p-6 ${isActive ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
      <div className="flex items-center mb-4">
        <Crown className={`h-6 w-6 mr-2 ${isActive ? 'text-green-600' : 'text-yellow-600'}`} />
        <h3 className="text-lg font-semibold text-gray-900">
          {product?.name || 'Unknown Product'}
        </h3>
        <span className={`ml-auto px-3 py-1 rounded-full text-sm font-medium ${
          isActive ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
        }`}>
          {subscription.subscription_status}
        </span>
      </div>

      {subscription.current_period_end && (
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <Calendar className="h-4 w-4 mr-2" />
          <span>
            {subscription.cancel_at_period_end ? 'Expires' : 'Renews'} on{' '}
            {new Date(subscription.current_period_end * 1000).toLocaleDateString()}
          </span>
        </div>
      )}

      {subscription.payment_method_brand && subscription.payment_method_last4 && (
        <div className="flex items-center text-sm text-gray-600">
          <CreditCard className="h-4 w-4 mr-2" />
          <span>
            {subscription.payment_method_brand.toUpperCase()} ending in {subscription.payment_method_last4}
          </span>
        </div>
      )}
    </div>
  );
}