const Skeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="mt-12 flex gap-x-8 gap-y-16 justify-between flex-wrap">
        {[...Array(8)].map((_, index) => (
          <div
            className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]"
            key={index}
          >
            <div className="relative w-full h-80 bg-gray-200 rounded-md"></div>
            <div className="flex justify-between">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            </div>
            <div className="h-3 bg-gray-200 rounded w-full"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skeleton;