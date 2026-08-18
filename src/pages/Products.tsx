import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { collections } from '../data/collections';
import { ProductCard } from '../components/ui/ProductCard';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCollection = searchParams.get('collection') || 'all';
  const currentSort = searchParams.get('sort') || 'featured';

  // Find active collection metadata if any
  const activeCollectionObj = collections.find((c) => c.slug === currentCollection);

  const handleCollectionChange = (slug: string) => {
    if (slug === 'all') {
      searchParams.delete('collection');
    } else {
      searchParams.set('collection', slug);
    }
    setSearchParams(searchParams);
  };

  const handleSortChange = (sortVal: string) => {
    searchParams.set('sort', sortVal);
    setSearchParams(searchParams);
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (currentCollection !== 'all') {
      if (currentCollection === 'new') {
        result = result.filter((p) => p.new);
      } else if (currentCollection === 'seasonal') {
        result = result.filter((p) => p.collection === 'seasonal');
      } else if (currentCollection === 'gifts') {
        result = result.filter((p) => p.collection === 'gifts');
      } else {
        result = result.filter((p) => p.collection === currentCollection);
      }
    }

    // Sort
    if (currentSort === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // featured
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [currentCollection, currentSort]);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero / Header Section */}
      <div className="relative bg-card/60 border-b border-border py-16 sm:py-24 overflow-hidden">
        {activeCollectionObj && (
          <div className="absolute inset-0 z-0 opacity-15">
            <img
              src={activeCollectionObj.heroImage}
              alt={activeCollectionObj.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="container-full relative z-10 text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary">
            {currentCollection === 'all' ? 'The Catalog' : 'Curated Collection'}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-foreground font-normal capitalize">
            {activeCollectionObj ? activeCollectionObj.name : 'All Creations'}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground font-light max-w-xl mx-auto">
            {activeCollectionObj
              ? activeCollectionObj.description
              : 'Sculptural lighting, handmade ceramics, and timeless furniture crafted for Scandinavian living.'}
          </p>
        </div>
      </div>

      {/* Control Bar: Filter Tabs & Sorting */}
      <div className="sticky top-20 z-30 bg-background/95 backdrop-blur-md border-b border-border py-4">
        <div className="container-full flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Collection Pills (Horizontal scrollable) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => handleCollectionChange('all')}
              className={`text-xs uppercase tracking-[0.15em] px-3.5 py-2 whitespace-nowrap transition-colors ${
                currentCollection === 'all'
                  ? 'bg-charcoal text-warm-cream font-medium'
                  : 'bg-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              All Pieces
            </button>
            {collections.map((c) => (
              <button
                key={c.id}
                onClick={() => handleCollectionChange(c.slug)}
                className={`text-xs uppercase tracking-[0.15em] px-3.5 py-2 whitespace-nowrap transition-colors ${
                  currentCollection === c.slug
                    ? 'bg-charcoal text-warm-cream font-medium'
                    : 'bg-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* Right Controls: Count & Sort Dropdown */}
          <div className="flex items-center justify-between md:justify-end gap-6 text-xs text-muted-foreground">
            <span>
              Showing <strong className="text-foreground">{filteredProducts.length}</strong> creations
            </span>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline uppercase tracking-wider text-[11px]">Sort By:</span>
              <select
                value={currentSort}
                onChange={(e) => handleSortChange(e.target.value)}
                className="bg-transparent border border-border px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-foreground cursor-pointer"
              >
                <option value="featured">Signature & Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container-full pt-12">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 space-y-4 max-w-md mx-auto">
            <p className="font-serif text-2xl text-foreground">No pieces found</p>
            <p className="text-sm text-muted-foreground">
              We couldn't find any creations matching this collection filter.
            </p>
            <button
              onClick={() => handleCollectionChange('all')}
              className="btn-outline-premium inline-block"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-16"
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};
