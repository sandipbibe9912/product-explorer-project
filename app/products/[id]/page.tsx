import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/api/products';
import { Product } from '@/model/product';
import ProductDetails from '@/components/products/ProductDetails';
import Header from '@/components/layout/Header';
import ProductGrid from '@/components/products/ProductGrid';

type Props = {
  params: {
    id: string;
  };
};

export default async function ProductInfoPage({ params }: Props) {
  const resolvedParams = await params;
  const productId = Number(resolvedParams.id);

  if (Number.isNaN(productId)) {
    notFound();
  }
  const product = await fetch(`https://fakestoreapi.com/products/${productId}`, {
    cache: 'no-store',
  }).then(res => res.json());

  if (!product?.id) {
    notFound();
  }

  return (
      <main className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <Header />
        <div className="mx-auto max-w-5xl px-4 py-8">
          <ProductDetails product={product} />
        </div>
      </main>
    );

}
