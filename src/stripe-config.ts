export interface Product {
  id: string;
  priceId: string;
  name: string;
  description: string;
  mode: 'payment' | 'subscription';
  price: string;
}

export const products: Product[] = [
  {
    id: 'gest-conf',
    priceId: 'price_gest_conf_monthly',
    name: 'gest-conf',
    description: 'Premium conference management solution',
    mode: 'subscription',
    price: 'R$19.90'
  }
];