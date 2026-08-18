import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';
import { formatPrice } from '../lib/utils';
import { useCart } from '../store/useCart';
import {
  ChevronRight,
  Plus,
  Minus,
  Check,
  Shield,
  Truck,
  RotateCcw,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { toast } from 'sonner';

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.slug === slug);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('desc');
  const [isAdding, setIsAdding] = useState(false);

  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center container-narrow text-center py-24 space-y-4">
        <h1 className="font-serif text-3xl sm:text-4xl text-foreground">Creation Not Found</h1>
        <p className="text-muted-foreground text-sm">
          The requested object could not be found or has moved.
        </p>
        <Link to="/products" className="btn-premium">
          Browse All Creations
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem(product, quantity);
    toast.success(`Added ${quantity} × ${product.name} to your bag`, {
      description: `${formatPrice(product.price * quantity)} · ${product.collection.toUpperCase()}`,
    });
    setTimeout(() => setIsAdding(false), 1200);
  };

  const toggleAccordion = (id: string) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  // Related products from the same collection or signature pieces
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.collection === product.collection || p.featured))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Breadcrumb Navigation */}
      <div className="container-full py-5 border-b border-border/50 text-xs text-muted-foreground flex items-center gap-2 overflow-x-auto">
        <Link to="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/products" className="hover:text-foreground transition-colors">
          Catalog
        </Link>
        <ChevronRight className="w-3 h-3" />
        <Link
          to={`/products?collection=${product.collection}`}
          className="hover:text-foreground transition-colors capitalize"
        >
          {product.collection}
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-foreground font-medium truncate">{product.name}</span>
      </div>

      {/* Main Product Layout */}
      <div className="container-full pt-10 sm:pt-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left: Gallery (Col 7) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary Large Viewport */}
            <div className="aspect-[4/5] w-full bg-card/60 overflow-hidden relative border border-border">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />
              {product.new && (
                <span className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm text-foreground text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1.5 shadow-sm">
                  New Arrival
                </span>
              )}
            </div>

            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-24 aspect-[4/5] shrink-0 overflow-hidden border transition-all ${
                      selectedImageIndex === idx
                        ? 'border-primary ring-1 ring-primary'
                        : 'border-border opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details & Purchase Actions (Col 5) */}
          <div className="lg:col-span-5 flex flex-col justify-start space-y-6">
            <div className="space-y-2 border-b border-border pb-6">
              <Link
                to={`/products?collection=${product.collection}`}
                className="text-xs font-semibold tracking-[0.25em] uppercase text-primary hover:underline inline-block"
              >
                {product.collection}
              </Link>
              <h1 className="font-serif text-3xl sm:text-4xl text-foreground font-normal">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-3 pt-1">
                <p className="text-3xl sm:text-4xl font-serif text-foreground font-bold tracking-tight">
                  {formatPrice(product.price)}
                </p>
                <span className="text-xs text-muted-foreground font-medium">(Inclusive of all taxes & GST)</span>
              </div>
            </div>

            {/* Short description */}
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              {product.description}
            </p>

            {/* Stock status indicator */}
            <div className="flex items-center gap-2 text-xs text-emerald-800 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>In stock at Delhi Studio · Ready for dispatch in 2–4 business days</span>
            </div>

            {/* Quantity Stepper & Add to Bag CTA */}
            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-center gap-4">
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Quantity
                </span>
                <div className="flex items-center border border-border bg-background">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="p-2 px-3 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-sm font-medium min-w-[32px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    disabled={quantity >= 10}
                    className="p-2 px-3 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Add to Bag Button */}
              <button
                onClick={handleAddToCart}
                disabled={isAdding}
                className="w-full btn-premium py-5 flex items-center justify-center gap-2 text-sm"
              >
                {isAdding ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Add to Shopping Bag · {formatPrice(product.price * quantity)}</span>
                  </>
                )}
              </button>
            </div>

            {/* Atelier Guarantees */}
            <div className="grid grid-cols-3 gap-2 py-4 border-y border-border text-center text-[11px] text-muted-foreground">
              <div className="flex flex-col items-center gap-1.5 p-2">
                <Truck className="w-4 h-4 text-primary" />
                <span>Free Delivery above ₹15,000</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-2">
                <RotateCcw className="w-4 h-4 text-primary" />
                <span>15-Day White Glove Returns</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>10-Year Studio Warranty</span>
              </div>
            </div>

            {/* Accordion Tabs */}
            <div className="divide-y divide-border border-b border-border text-sm">
              {/* Accordion 1: Description */}
              <div className="py-4">
                <button
                  onClick={() => toggleAccordion('desc')}
                  className="w-full flex items-center justify-between font-serif text-lg text-foreground text-left"
                >
                  <span>Design & Artisan Story</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${
                      activeAccordion === 'desc' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {activeAccordion === 'desc' && (
                  <div className="pt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed font-light space-y-2">
                    <p>{product.longDescription}</p>
                  </div>
                )}
              </div>

              {/* Accordion 2: Materials & Specifications */}
              <div className="py-4">
                <button
                  onClick={() => toggleAccordion('specs')}
                  className="w-full flex items-center justify-between font-serif text-lg text-foreground text-left"
                >
                  <span>Materials & Dimensions</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${
                      activeAccordion === 'specs' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {activeAccordion === 'specs' && (
                  <div className="pt-3 text-xs sm:text-sm text-muted-foreground space-y-2">
                    <p>
                      <strong className="text-foreground font-medium">Materials:</strong> {product.materials}
                    </p>
                    <p>
                      <strong className="text-foreground font-medium">Dimensions:</strong> {product.dimensions}
                    </p>
                    <p>
                      <strong className="text-foreground font-medium">Care Instructions:</strong> Clean gently with a soft micro-fiber cloth. Avoid chemical solvents. Solid brass can be polished with natural brass cream or allowed to develop an organic heirloom patina.
                    </p>
                  </div>
                )}
              </div>

              {/* Accordion 3: Shipping & Returns */}
              <div className="py-4">
                <button
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full flex items-center justify-between font-serif text-lg text-foreground text-left"
                >
                  <span>Pan-India Delivery & Returns</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${
                      activeAccordion === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {activeAccordion === 'shipping' && (
                  <div className="pt-3 text-xs sm:text-sm text-muted-foreground space-y-2 leading-relaxed">
                    <p>
                      All Myra Studio pieces are packaged in reinforced, double-walled wooden crating or recyclable protective boxes.
                    </p>
                    <p>
                      • <strong>Delhi NCR, Mumbai & Bengaluru:</strong> 2–4 business days.<br />
                      • <strong>Other Indian Metros & Cities:</strong> 4–6 business days.<br />
                      • <strong>Returns:</strong> Complimentary white-glove doorstep reverse pickup within 15 days of delivery.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Creations Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-28 pt-16 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
              <div className="space-y-1">
                <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-primary">
                  Harmonious Complements
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-foreground">
                  You May Also Admire
                </h2>
              </div>
              <Link
                to={`/products?collection=${product.collection}`}
                className="mt-3 sm:mt-0 text-xs font-semibold tracking-[0.18em] uppercase text-foreground hover:text-primary transition-colors"
              >
                View Collection →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
