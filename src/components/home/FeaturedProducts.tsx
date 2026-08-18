import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import { ProductCard } from '../ui/ProductCard';
import { ArrowRight } from 'lucide-react';

export const FeaturedProducts: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'featured' | 'new' | 'lighting'>('featured');

  const filteredProducts = products.filter((p) => {
    if (activeTab === 'featured') return p.featured;
    if (activeTab === 'new') return p.new;
    if (activeTab === 'lighting') return p.collection === 'lighting';
    return true;
  });

  return (
    <section className="py-20 md:py-28 bg-card/30 border-y border-border">
      <div className="container-full">
        {/* Section Heading & Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-primary">
              Signature Objects
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
              Curated for the Home
            </h2>
          </div>

          {/* Filter Pill Tabs */}
          <div className="flex items-center gap-2 border-b border-border/60 pb-2 md:pb-0">
            <button
              onClick={() => setActiveTab('featured')}
              className={`text-xs uppercase tracking-[0.18em] px-4 py-2 transition-colors ${
                activeTab === 'featured'
                  ? 'bg-charcoal text-warm-cream font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Signature
            </button>
            <button
              onClick={() => setActiveTab('new')}
              className={`text-xs uppercase tracking-[0.18em] px-4 py-2 transition-colors ${
                activeTab === 'new'
                  ? 'bg-charcoal text-warm-cream font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              New Arrivals
            </button>
            <button
              onClick={() => setActiveTab('lighting')}
              className={`text-xs uppercase tracking-[0.18em] px-4 py-2 transition-colors ${
                activeTab === 'lighting'
                  ? 'bg-charcoal text-warm-cream font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Lighting
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-16 text-center">
          <Link
            to="/products"
            className="btn-outline-premium inline-flex items-center gap-2"
          >
            <span>Explore Complete Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
