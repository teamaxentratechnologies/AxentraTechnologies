import React from 'react';
import {
  PackageCheck,
  ReceiptText,
  Truck,
  UtensilsCrossed,
  Pill,
  ShoppingBasket,
  Gem,
  Users,
  Calculator,
  Store,
} from 'lucide-react';
import { ProductIconKey } from '../../data/products';

interface ProductIconProps {
  icon: ProductIconKey;
  className?: string;
}

export const ProductIcon: React.FC<ProductIconProps> = ({ icon, className = 'w-5 h-5' }) => {
  const iconProps = { className: `${className} stroke-[1.7]`, 'aria-hidden': true as const };

  switch (icon) {
    case 'inventory':
      return <PackageCheck {...iconProps} />;
    case 'pos':
      return <ReceiptText {...iconProps} />;
    case 'wholesale':
      return <Truck {...iconProps} />;
    case 'restaurant':
      return <UtensilsCrossed {...iconProps} />;
    case 'pharmacy':
      return <Pill {...iconProps} />;
    case 'supermarket':
      return <ShoppingBasket {...iconProps} />;
    case 'jewellery':
      return <Gem {...iconProps} />;
    case 'crm':
      return <Users {...iconProps} />;
    case 'accounting':
      return <Calculator {...iconProps} />;
    case 'ecommerce':
      return <Store {...iconProps} />;
  }
};
