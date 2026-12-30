import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  CircleAlert,
  Sparkles,
} from 'lucide-react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
  ProductItem,
  getProductBySlug,
} from '../data/products';
import { PageMeta } from '../components/PageMeta';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal';
import { SpotlightCard } from '../components/motion/MotionPrimitives';
import { ProductCard } from '../components/products/ProductCard';
import { ProductIcon } from '../components/products/ProductIcon';
import { Link } from '../lib/router';

interface ProductsPageProps {
  selectedSlug?: string;
}

const ProductDetailView: React.FC<{ product: ProductItem }> = ({ product }) => {
  const enquiryUrl = `/contact?product=${encodeURIComponent(product.slug)}`;
  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => p.slug !== product.slug)
        .sort((a, b) => {
          const aSame = a.category === product.category ? 0 : 1;
          const bSame = b.category === product.category ? 0 : 1;
          return aSame - bSame;
        })
        .slice(0, 2),
    [product.slug, product.category]
  );

  return (
    <>
      <PageMeta
        title={`${product.name} — Products & Solutions | Axentra Technologies`}
        description={product.shortDescription}
      />

      {/* Product Detail Hero */}
      <Section variant="white" className="pt-12 pb-16 md:pt-16 md:pb-24 border-b border-black/[0.08]">
        <Container>
          {/* Breadcrumb */}
          <Reveal direction="fade" immediate>
            <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[13px] text-[#6e6e73]">
              <Link to="/" className="hover:text-[#1d1d1f] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 text-black/30" aria-hidden="true" />
              <Link to="/products" className="hover:text-[#1d1d1f] transition-colors">
                Products
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 text-black/30" aria-hidden="true" />
              <span className="text-[#1d1d1f] font-medium">{product.name}</span>
            </nav>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal direction="left" immediate className="lg:col-span-7 space-y-5">
              <p className="text-[13px] font-medium text-[#0066cc] tracking-[0.01em]">
                {product.category} · Build smart. Scale faster.
              </p>

              <h1 className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#1d1d1f] [text-wrap:balance]">
                {product.name}
              </h1>

              <p className="text-[17px] md:text-[18.5px] leading-[1.6] text-[#6e6e73] max-w-2xl">
                {product.overview}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Button to={enquiryUrl} variant="primary" size="lg" showChevron>
                  Enquiry
                </Button>

                <Link
                  to="/products"
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0066cc] hover:underline whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>All Products</span>
                </Link>
              </div>
            </Reveal>

            <Reveal direction="right" immediate delay={0.1} className="lg:col-span-5">
              <div className="relative rounded-[28px] border border-black/[0.08] bg-[#f5f5f7] p-8 sm:p-10 overflow-hidden shadow-[0_8px_36px_rgba(0,0,0,0.04)]">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${product.accentGradient}`}
                />
                <div className="relative z-10 space-y-6">
                  <div
                    className={`w-16 h-16 rounded-[20px] border flex items-center justify-center shadow-sm ${product.iconColorClass}`}
                  >
                    <ProductIcon icon={product.icon} className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#6e6e73]">
                      Core Outcome
                    </p>
                    <p className="text-[18px] leading-[1.45] font-medium text-[#1d1d1f]">
                      {product.benefitSummary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/[0.08] space-y-2.5">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#6e6e73]">
                      Quick Highlights
                    </p>
                    <ul className="space-y-2 text-[14px] text-[#424245]">
                      {product.features.slice(0, 3).map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#0071e3] shrink-0 mt-0.5 stroke-[2.2]" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Features & Problems Solved */}
      <Section variant="alt" compact>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Reveal direction="left" className="lg:col-span-7 h-full">
              <SpotlightCard className="rounded-[24px] h-full">
                <div className="relative z-10 rounded-[24px] bg-white border border-black/[0.08] p-7 sm:p-9 h-full">
                  <div className="flex items-center gap-2.5 mb-6">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200/70 text-[#0071e3] flex items-center justify-center">
                      <Sparkles className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                    </div>
                    <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                      Key Features
                    </h2>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-[15px] leading-[1.55] text-[#424245]">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#0071e3] shrink-0 mt-1 stroke-[2.2]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-5 h-full">
              <SpotlightCard className="rounded-[24px] h-full">
                <div className="relative z-10 rounded-[24px] bg-white border border-black/[0.08] p-7 sm:p-9 h-full">
                  <div className="flex items-center gap-2.5 mb-6">
                    <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200/70 text-amber-700 flex items-center justify-center">
                      <CircleAlert className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                    </div>
                    <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                      Problems It Solves
                    </h2>
                  </div>

                  <ul className="space-y-3.5 text-[14.5px] leading-[1.55] text-[#6e6e73]">
                    {product.problemsSolved.map((problem) => (
                      <li key={problem} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-2"
                          aria-hidden="true"
                        />
                        <span>{problem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Benefits & Suitable Business Types */}
      <Section variant="white" compact>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Reveal direction="up" className="lg:col-span-7 h-full">
              <div className="rounded-[24px] bg-[#f5f5f7] border border-black/[0.08] p-7 sm:p-9 h-full">
                <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#1d1d1f] mb-6">
                  Benefits for Business Owners
                </h2>
                <div className="space-y-4">
                  {product.benefits.map((benefit, idx) => (
                    <div key={benefit} className="flex items-start gap-3.5">
                      <span className="text-[12px] font-semibold text-[#0071e3] tabular-nums pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-[15px] leading-[1.6] text-[#424245]">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.08} className="lg:col-span-5 h-full">
              <div className="rounded-[24px] bg-[#f5f5f7] border border-black/[0.08] p-7 sm:p-9 h-full">
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-white border border-black/[0.08] text-[#1d1d1f] flex items-center justify-center">
                    <Building2 className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                    Suitable Businesses
                  </h2>
                </div>
                <ul className="space-y-3 text-[15px] text-[#1d1d1f]">
                  {product.suitableFor.map((biz) => (
                    <li
                      key={biz}
                      className="flex items-center justify-between gap-3 py-2 border-b border-black/[0.06] last:border-b-0"
                    >
                      <span>{biz}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#6e6e73] shrink-0" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Transparent Tailoring Notice */}
          <Reveal direction="fade" delay={0.12} className="mt-8">
            <div className="rounded-[20px] bg-[#f5f5f7] border border-black/[0.08] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[14px] leading-[1.6] text-[#6e6e73] max-w-3xl">
                <span className="font-semibold text-[#1d1d1f]">Tailored Implementation: </span>
                Modules, reports, and workflows are scoped and configured around your business requirements.
                Send an enquiry to discuss features, pricing in INR, and rollout timelines.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0066cc] hover:underline whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All Products</span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Related Products */}
      <Section variant="alt" compact>
        <Container>
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Explore More"
              title="Other Business Solutions"
              subtitle="Browse related software solutions built to simplify retail, trade, and operations."
            />
          </Reveal>
          <RevealGroup stagger={0.06} className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProducts.map((item) => (
              <RevealItem key={item.id} direction="up" className="h-full">
                <ProductCard product={item} surface="white" compact />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Dark Bottom CTA */}
      <Section variant="dark" compact>
        <Container size="narrow">
          <Reveal direction="scale" className="text-center space-y-6">
            <SectionHeading
              eyebrow="Build smart. Scale faster."
              title={`Interested in ${product.name}?`}
              subtitle="Fill out a quick enquiry to discuss features, customization, and implementation for your business."
              dark
            />
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button to={enquiryUrl} variant="primary" size="lg" showChevron>
                Enquiry
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};

export const ProductsPage: React.FC<ProductsPageProps> = ({ selectedSlug }) => {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');

  const activeProduct = selectedSlug ? getProductBySlug(selectedSlug) : undefined;

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // Unknown product slug -> clean not-found screen
  if (selectedSlug && !activeProduct) {
    return (
      <Section variant="white" className="py-24">
        <PageMeta
          title="Product Not Found — Axentra Technologies"
          description="The requested software product could not be found."
        />
        <Container size="narrow">
          <div className="text-center space-y-5">
            <p className="text-[13px] font-medium text-[#6e6e73]">Products & Solutions</p>
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.025em] text-[#1d1d1f]">
              We couldn’t find that product.
            </h1>
            <p className="text-[16px] text-[#6e6e73]">
              Explore our full catalog of ten business software solutions below.
            </p>
            <div className="pt-2">
              <Button to="/products" variant="primary">
                View All Products
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    );
  }

  // Dedicated individual product details view
  if (activeProduct) {
    return <ProductDetailView product={activeProduct} />;
  }

  // Catalog view of all 10 products
  return (
    <>
      <PageMeta
        title="Products & Solutions — Business Software | Axentra Technologies"
        description="Explore 10 configurable software products from Axentra Technologies: Inventory Management, Retail POS, Wholesale, Restaurant, Pharmacy, Supermarket, Jewellery, CRM, Accounting, and E-commerce."
      />

      {/* Catalog Hero */}
      <Section variant="white" className="pt-16 pb-14 md:pt-24 md:pb-16 border-b border-black/[0.08]">
        <Container>
          <Reveal direction="fade" immediate>
            <SectionHeading
              eyebrow="Products & Solutions · Build smart. Scale faster."
              title="Software solutions built for real businesses."
              subtitle="Discover ten configurable software products designed for retail counters, wholesalers, restaurants, pharmacies, showrooms, and growing digital brands in India."
              as="h1"
              wordReveal
              immediate
            />
          </Reveal>

          {/* Animated Category Filter */}
          <Reveal direction="up" immediate delay={0.14} className="mt-10">
            <LayoutGroup id="products-category-filter">
              <div
                role="tablist"
                aria-label="Filter products by category"
                className="flex flex-wrap items-center justify-center gap-2"
              >
                {PRODUCT_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  const count =
                    category === 'All'
                      ? PRODUCTS.length
                      : PRODUCTS.filter((p) => p.category === category).length;

                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`relative px-4 py-1.5 rounded-full text-[13px] whitespace-nowrap transition-colors duration-200 border cursor-pointer ${
                        isActive
                          ? 'text-white border-[#1d1d1f]'
                          : 'bg-[#f5f5f7] text-[#1d1d1f] border-black/[0.06] hover:bg-[#e8e8ed]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={prefersReduced ? undefined : 'products-category-pill'}
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1d1d1f] shadow-sm"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">
                        {category} <span className={isActive ? 'text-white/75' : 'text-[#6e6e73]'}>({count})</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </Reveal>
        </Container>
      </Section>

      {/* Product Grid */}
      <Section variant="alt" compact>
        <Container>
          <RevealGroup
            key={selectedCategory}
            stagger={0.05}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredProducts.map((product) => (
              <RevealItem key={product.id} direction="up" className="h-full">
                <ProductCard product={product} surface="white" />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Bottom CTA */}
      <Section variant="dark" compact>
        <Container size="narrow">
          <Reveal direction="scale" className="text-center space-y-6">
            <SectionHeading
              eyebrow="Need a Custom Fit?"
              title="Every business runs differently—we tailor your software to match."
              subtitle="Share your workflow, branch count, or integration needs and our team will recommend the right setup and pricing."
              dark
            />
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button to="/contact" variant="primary" size="lg">
                Start an Enquiry
              </Button>
              <Button to="/services" variant="link" size="lg">
                Explore Custom Services
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
};
