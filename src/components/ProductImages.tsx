"use client";

import Image from "next/image";

const ProductImages = ({ imageUrl }: { imageUrl: string }) => {
  return (
    <div className="">
      <div className="h-[500px] relative">
        <Image
          src={imageUrl}
          alt="Product image"
          fill
          sizes="50vw"
          className="object-cover rounded-md"
        />
      </div>
    </div>
  );
};

export default ProductImages;