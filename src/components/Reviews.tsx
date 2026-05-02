import Image from "next/image";

const Reviews = async ({ productId }: { productId: string }) => {
  // Check if Fera API key is configured
  if (!process.env.NEXT_PUBLIC_FERA_ID || process.env.NEXT_PUBLIC_FERA_ID === 'your_fera_public_key') {
    return <div className="text-gray-500">Reviews not available.</div>;
  }

  try {
    const reviewRes = await fetch(
      `https://api.fera.ai/v3/public/reviews?product.id=${productId}&public_key=${process.env.NEXT_PUBLIC_FERA_ID}`
    );
    
    if (!reviewRes.ok) {
      console.error('Failed to fetch reviews:', reviewRes.status, reviewRes.statusText);
      return <div className="text-gray-500">No reviews available.</div>;
    }
    
    const reviews = await reviewRes.json();

    if (!reviews || !reviews.data || !Array.isArray(reviews.data)) {
      console.error('Invalid reviews data structure:', reviews);
      return <div className="text-gray-500">No reviews available.</div>;
    }

    return reviews.data.map((review: any) => (
      <div className="flex flex-col gap-4" key={review.id}>
        {/* USER */}
        <div className="flex items-center gap-4 font-medium">
          <Image
            src={review.customer.avatar_url}
            alt=""
            width={32}
            height={32}
            className="rounded-full"
          />
          <span>{review.customer.display_name}</span>
        </div>
        {/* STARS */}
        <div className="flex gap-2">
          {Array.from({ length: review.rating }).map((_, index) => (
            <Image src="/star.png" alt="" key={index} width={16} height={16} />
          ))}
        </div>
        {/* DESC */}
        {review.heading && <p>{review.heading}</p>}
        {review.body && <p>{review.body}</p>}
        <div className="">
          {review.media && review.media.map((media: any) => (
            <Image
              src={media.url}
              key={media.id}
              alt=""
              width={100}
              height={50}
              className="object-cover"
            />
          ))}
        </div>
      </div>
    ));
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return <div className="text-gray-500">No reviews available.</div>;
  }
};

export default Reviews;