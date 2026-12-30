import React from 'react';
import {
  Code2,
  Globe,
  LayoutDashboard,
  Smartphone,
  ShoppingCart,
  Package,
  Sparkles,
  PenTool,
  Cloud,
  Wrench,
} from 'lucide-react';
import { ServiceIconKey } from '../../data/services';

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  icon,
  className = 'w-6 h-6 text-[#1d1d1f]',
}) => {
  const strokeWidth = 1.5;

  switch (icon) {
    case 'code':
      return <Code2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'layout':
      return <LayoutDashboard className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'shopping-cart':
      return <ShoppingCart className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'package':
      return <Package className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'pen-tool':
      return <PenTool className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
};
