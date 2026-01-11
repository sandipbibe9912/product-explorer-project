import Header from '@/components/layout/Header';
import ProductGrid from '@/components/products/ProductGrid';

export default function HomePage() {
  return (
   <main className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <ProductGrid />
      </div>
    </main>
  );
}

