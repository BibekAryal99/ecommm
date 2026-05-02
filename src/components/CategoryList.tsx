import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

const CategoryList = () => {
  // Extract unique categories from products
  const categories = Array.from(
    new Set(products.map((product) => product.category)),
  ).map((category) => {
    const categoryProducts = products.filter((p) => p.category === category);
    const firstProduct = categoryProducts[0];
    return {
      name: category,
      slug: category.toLowerCase(),
      image: firstProduct.variants?.[0]?.images?.[0] || "/cat.png",
    };
  });

  return (
    <div className="px-4 overflow-x-scroll scrollbar-hide">
      <div className="flex gap-4 md:gap-8">
        {categories.map((item) => (
          <Link
            href={`/list?cat=${item.slug}`}
            className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 xl:w-1/6"
            key={item.slug}
          >
            <div className="relative bg-slate-100 w-full h-96">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="20vw"
                className="object-cover"
              />
            </div>
            <h1 className="mt-8 font-light text-xl tracking-wide">
              {item.name}
            </h1>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
