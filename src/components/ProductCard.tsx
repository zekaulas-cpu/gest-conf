import React, { useState } from 'react';
import { Product } from '../stripe-config';
import { Check, Loader2 } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onPurchase: (product: Product) => Promise<void>;
  isSubscribed?: boolean;
}

export function ProductCard({ product, onPurchase, isSubscribed = false }: ProductCardProps) {
  const [loading, setLoading] = useState(false);

  const handlePurchase = async () => {
    setLoading(true);
    try {
      await onPurchase(product);
    } catch (error) {
      console.error('Purchase failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex flex-col h-full">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
          <p className="text-gray-600 mb-4">{product.description}</p>
          
          <div className="flex items-baseline mb-6">
            <span className="text-3xl font-bold text-gray-900">{product.price}</span>
            {product.mode === 'subscription' && (
              <span className="text-gray-500 ml-2">/month</span>
            )}
          </div>
        </div>

        <button
          onClick={handlePurchase}
          disabled={loading || isSubscribed}
          className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center ${
            isSubscribed
              ? 'bg-green-100 text-green-700 cursor-not-allowed'
              : loading
              ? 'bg-indigo-400 text-white cursor-not-allowed'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md'
          }`}
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : isSubscribed ? (
            <>
              <Check className="w-5 h-5 mr-2" />
              Subscribed
            </>
          ) : (
            `Get ${product.name}`
          )}
        </button>
      </div>
    </div>
  );
}