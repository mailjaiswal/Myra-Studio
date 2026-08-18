import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { products } from '../../data/products';
import { collections } from '../../data/collections';
import { formatPrice } from '../../lib/utils';

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchDialog: React.FC<SearchDialogProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or state
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProducts = query.trim() === ''
    ? []
    : products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.materials.toLowerCase().includes(query.toLowerCase()) ||
          p.collection.toLowerCase().includes(query.toLowerCase())
      );

  const filteredCollections = query.trim() === ''
    ? []
    : collections.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.description.toLowerCase().includes(query.toLowerCase())
      );

  const handleSelectProduct = (slug: string) => {
    onClose();
    navigate(`/product/${slug}`);
  };

  const handleSelectCollection = (slug: string) => {
    onClose();
    navigate(`/products?collection=${slug}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-background border border-border shadow-2xl z-10 overflow-hidden animate-fade-in">
        {/* Search Header */}
        <div className="flex items-center px-6 py-4 border-b border-border">
          <Search className="w-5 h-5 text-muted-foreground mr-3 shrink-0" />
          <input
            type="text"
            placeholder="Search lighting, ceramics, furniture, textiles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-base"
          />
          <button
            onClick={onClose}
            className="p-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-6 space-y-6">
          {query.trim() === '' ? (
            <div className="space-y-4">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {['Arc Pendant', 'Ceramic Vessels', 'Oak Lounge Chair', 'Waffle Linen', 'Travertine Table'].map(
                  (term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="text-xs px-3 py-1.5 bg-secondary/50 hover:bg-secondary text-foreground rounded-none transition-colors"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Collections Matching */}
              {filteredCollections.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
                    Collections
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {filteredCollections.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => handleSelectCollection(c.slug)}
                        className="flex items-center justify-between p-3 text-left bg-muted/40 hover:bg-muted/80 transition-colors"
                      >
                        <div>
                          <p className="text-sm font-medium text-foreground">{c.name}</p>
                          <p className="text-xs text-muted-foreground line-clamp-1">{c.description}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Products Matching */}
              <div className="space-y-3">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-muted-foreground">
                  Products ({filteredProducts.length})
                </p>
                {filteredProducts.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-6 text-center">
                    No products found matching "{query}".
                  </p>
                ) : (
                  <div className="divide-y divide-border">
                    {filteredProducts.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => handleSelectProduct(product.slug)}
                        className="w-full flex items-center gap-4 py-3 hover:bg-muted/30 px-2 -mx-2 transition-colors text-left"
                      >
                        <div className="w-14 h-14 bg-muted/40 shrink-0 overflow-hidden">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-muted-foreground capitalize">
                            {product.collection}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-base font-serif font-semibold text-foreground">{formatPrice(product.price)}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
