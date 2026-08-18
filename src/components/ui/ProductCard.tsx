import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Check } from 'lucide-react';
import { Product } from '../../types';
import { formatPrice } from '../../lib/utils';
import { useCart } from '../../store/useCart';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setIsAdded(true);
    toast.success(`Added ${product.name} to your bag`, {
      description: `${formatPrice(product.price)} · ${product.collection.toUpperCase()}`,
    });
    setTimeout(() => setIsAdded(false), 1500);
  };

  const primaryImage = product.images[0];
  const secondaryImage = product.images.length > 1 ? product.images[1] : product.images[0];

  return (
    <div
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Frame */}
      <Link
        to={`/product/${product.slug}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-card/60 block"
      >
        <img
          src={isHovered ? secondaryImage : primaryImage}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.new && (
            <span className="bg-background/95 backdrop-blur-sm text-foreground text-[10px] font-sans font-semibold tracking-[0.2em] uppercase px-2.5 py-1 shadow-sm">
              New
            </span>
          )}
          {product.featured && !product.new && (
            <span className="bg-charcoal text-warm-cream text-[10px] font-sans font-semibold tracking-[0.2em] uppercase px-2.5 py-1 shadow-sm">
              Signature
            </span>
          )}
        </div>

        {/* Quick Add Button Overlay */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={handleQuickAdd}
            className="w-full bg-background/95 backdrop-blur-md text-foreground hover:bg-primary hover:text-primary-foreground text-xs uppercase tracking-[0.18em] py-3 px-4 font-medium transition-all shadow-lg flex items-center justify-center gap-2"
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Quick Add</span>
              </>
            )}
          </button>
        </div>
      </Link>

      {/* Product Details */}
      <div className="pt-4 flex flex-col space-y-1">
        <span className="text-[11px] font-sans tracking-[0.2em] uppercase text-muted-foreground">
          {product.collection}
        </span>
        <Link
          to={`/product/${product.slug}`}
          className="font-medium text-sm text-foreground hover:text-primary transition-colors line-clamp-1"
        >
          {product.name}
        </Link>
        <p className="text-base font-serif text-foreground font-semibold pt-0.5">
          {formatPrice(product.price)}
        </p>
      </div>
    </div>
  );
};
