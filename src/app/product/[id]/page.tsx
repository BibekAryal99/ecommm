import Add from "@/components/Add";
import ProductImages from "@/components/ProductImages";
import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Image from "next/image";

const ProductPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  
  const product = products.find(p => p.id === id);

  if (!product) {
    return notFound();
  }

  return (
    <div className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 relative flex flex-col lg:flex-row gap-16">
      {/* IMG */}
      <div className="w-full lg:w-1/2 lg:sticky top-20 h-max">
        <ProductImages imageUrl={product.variants[0]?.images[0] || ''} />
      </div>
      {/* TEXTS */}
      <div className="w-full lg:w-1/2 flex flex-col gap-6">
        <h1 className="text-4xl font-medium">{product.name}</h1>
        <p className="text-gray-500">{product.description}</p>
        <div className="h-[2px] bg-gray-100" />
        <h2 className="font-medium text-2xl">${product.basePrice.toFixed(2)}</h2>
        <div className="h-[2px] bg-gray-100" />
        <Add
          productId={product.id}
          stockNumber={product.inStock ? 10 : 0}
        />
        <div className="h-[2px] bg-gray-100" />
        <div className="text-sm">
          <h4 className="font-medium mb-4">Product Details</h4>
          <p>{product.description}</p>
          <div className="mt-4">
            <span className="font-medium">Category:</span> {product.category}
          </div>
          <div className="mt-2">
            <span className="font-medium">Availability:</span> {product.inStock ? 'In Stock' : 'Out of Stock'}
          </div>
        </div>
        <div className="h-[2px] bg-gray-100" />
        {/* REVIEWS */}
        <h1 className="text-2xl">User Reviews</h1>
        <div className="text-sm text-gray-500">
          <p>Reviews feature coming soon!</p>
        </div>
      </div>
    </div>
  );
};

export const dynamic = 'force-dynamic';

export default ProductPage;
