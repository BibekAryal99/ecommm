import Link from "next/link";
import { notFound } from "next/navigation";

const OrderPage = ({ params }: { params: { id: string } }) => {
  const id = params.id;

  return (
    <div className="flex flex-col h-[calc(100vh-180px)] items-center justify-center">
      <div className="shadow-[rgba(0,_0,_0,_0.25)_0px_25px_50px_-12px] px-40 py-20 max-w-2xl">
        <h1 className="text-xl mb-6">Order Details</h1>
        <div className="text-center space-y-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800">
              <strong>Coming Soon!</strong>
            </p>
            <p className="text-yellow-700 mt-2">
              Order tracking and history will be available in a future update.
            </p>
          </div>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-600">
              Order ID: <span className="font-mono font-semibold">{id}</span>
            </p>
          </div>
        </div>
        
        <Link href="/" className="underline mt-6 text-blue-600 hover:text-blue-800">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default OrderPage;
