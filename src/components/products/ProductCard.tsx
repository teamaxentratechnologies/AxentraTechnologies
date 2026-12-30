import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ProductItem } from '../../data/products';
import { Link } from '../../lib/router';
import { SpotlightCard } from '../motion/MotionPrimitives';
import { ProductIcon } from './ProductIcon';

interface ProductCardProps {
  product: ProductItem;
  surface?: 'white' | 'alt';
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  surface = 'white',
  compact = false,
}) => {
  const featuresToShow = compact ? product.features.slice(0, 4) : product.features;
  const enquiryUrl = `/contact?product=${encodeURIComponent(product.slug)}`;
  const surfaceClass = surface === 'alt' ? 'bg-[#f5f5f7]' : 'bg-white';
  const benefitSurfaceClass = surface === 'alt' ? 'bg-white' : 'bg-[#f5f5f7]';

  return (
    <SpotlightCard className="rounded-[24px] h-full">
      <article
        className={`relative z-10 flex flex-col h-full rounded-[24px] border border-black/[0.08] hover:border-[#0071e3]/28 shadow-[0_2px_12px_rgba(0,0,0,0.025)] hover:shadow-[0_14px_38px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden ${surfaceClass}`}
      >
        {/* Subtle top gradient wash for calm visual differentiation */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${product.accentGradient}`}
        />

        <div className="relative z-10 p-6 sm:p-7 flex flex-col flex-1">
          {/* Header: Icon + Category */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div
              className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-105 ${product.iconColorClass}`}
            >
              <ProductIcon icon={product.icon} className="w-6 h-6" />
            </div>
            <span className="text-[12px] font-medium text-[#6e6e73] tracking-[0.01em] pt-1 text-right">
              {product.category}
            </span>
          </div>

          {/* Title & Short Description */}
          <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] leading-[1.2] text-[#1d1d1f]">
            <Link
              to={`/products/${product.slug}`}
              className="hover:text-[#0066cc] transition-colors"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#6e6e73]">
            {product.shortDescription}
          </p>

          {/* Key Features */}
          <ul
            className={`mt-5 grid gap-2 text-[13.5px] leading-[1.45] text-[#1d1d1f] ${
              compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {featuresToShow.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <Check
                  className="w-4 h-4 text-[#0071e3] shrink-0 mt-0.5 stroke-[2.2]"
                  aria-hidden="true"
                />
                <span className="text-[#424245]">{feature}</span>
              </li>
            ))}
          </ul>

          {/* Benefit Summary */}
          <div
            className={`mt-5 rounded-2xl border border-black/[0.06] px-4 py-3 ${benefitSurfaceClass}`}
          >
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#6e6e73] mb-0.5">
              Business Benefit
            </p>
            <p className="text-[13px] leading-[1.5] text-[#1d1d1f]">
              {product.benefitSummary}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
            <Link
              to={`/products/${product.slug}`}
              className="group/explore inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[13.5px] font-medium px-5 py-2.5 shadow-[0_2px_8px_rgba(0,113,227,0.18)] hover:shadow-[0_6px_18px_rgba(0,113,227,0.26)] active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
            >
              <span>Explore Product</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover/explore:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              to={enquiryUrl}
              className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#f5f5f7] text-[#1d1d1f] border border-black/[0.14] hover:border-black/[0.24] text-[13.5px] font-medium px-5 py-2.5 active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
            >
              <span>Enquiry</span>
            </Link>
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
};
