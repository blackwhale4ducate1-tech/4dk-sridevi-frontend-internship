import { Viewer3D } from '@/components/viewer-3d';
import { ProductInfoPanel } from '@/components/product-info-panel';
import { CartSidebar } from '@/components/cart-sidebar';
import { ProductDetails } from '@/components/product-details';
import { RelatedProducts } from '@/components/related-products';

export const metadata = {
  title: 'Premium Product - 3D Experience',
  description: 'Explore our premium product with 3D interactive viewer and detailed specifications.',
};

export default function ProductPage() {
  const productId = 'premium-product-001';
  const title = 'Premium Leather Backpack';
  const price = 199.99;
  const rating = 4.7;
  const reviews = 328;
  const description =
    'Experience the perfect blend of style and functionality with our Premium Leather Backpack. Crafted from genuine Italian leather, this backpack is designed for professionals and adventurers alike. Features a spacious main compartment, multiple organizational pockets, and ergonomic shoulder straps for all-day comfort.';

  const specifications = {
    Material: 'Genuine Italian Leather',
    Dimensions: '18" W x 12" D x 8" H',
    Weight: '2.2 lbs',
    Capacity: '28 Liters',
    'Laptop Compartment': 'Up to 15.6 inches',
    'Number of Pockets': 8,
    Color: 'Black, Navy, Brown, Cognac',
    Warranty: '2 Years',
  };

  return (
    <main className="bg-gradient-to-b from-white to-slate-50">
      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 3D Viewer */}
          <div className="flex items-center justify-center">
            <Viewer3D />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <ProductInfoPanel
              productId={productId}
              title={title}
              price={price}
              rating={rating}
              reviews={reviews}
              description={description}
            />
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200">
        <ProductDetails
          description={description}
          specifications={specifications}
        />
      </section>

      {/* Related Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200">
        <RelatedProducts />
      </section>

      {/* Footer Spacing */}
      <section className="h-20" />

      {/* Cart Sidebar */}
      <CartSidebar />
    </main>
  );
}
