"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useCartStore } from "@/hooks/useCartStore";
import { useOrderStore } from "@/hooks/useOrderStore";
import { createCheckoutSession } from "@/lib/stripe";
import { Minus, Plus, X } from "lucide-react";

const CartModal = () => {
  const router = useRouter();
  const { user, isSignedIn } = useUser();
  const { items, removeItem, updateQuantity, getTotalPrice, toggleCart } = useCartStore();
  const { createOrder } = useOrderStore();
  
  const totalPrice = getTotalPrice();

  const handleCheckout = async () => {
    if (!isSignedIn) {
      router.push("/sign-in");
      return;
    }

    if (items.length === 0) return;

    try {
      // Create order first
      const orderItems = items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        description: item.description,
      }));

      const newOrder = await createOrder({
        items: orderItems,
        totalAmount: totalPrice,
        status: 'pending',
        shippingAddress: {
          street: '123 Main St',
          city: 'Kathmandu',
          state: 'Bagmati',
          zipCode: '44600',
          country: 'Nepal'
        },
        paymentMethod: 'stripe',
      }, user);

      console.log("Order created:", newOrder);

      // Proceed with Stripe checkout
      const checkoutItems = items.map((item) => ({
        name: item.name?.trim() || "Product",
        description: item.description?.trim() || "No description available",
        images: [item.image].filter(img => img && img.trim() !== ''),
        amount: item.price * 100, // Convert to cents
        quantity: item.quantity,
      })).filter(item => item.amount > 0 && item.quantity > 0);

      console.log("Sending checkout items:", checkoutItems);

      await createCheckoutSession(checkoutItems);
    } catch (error) {
      console.error("Checkout error:", error);
    }
  };

  if (items.length === 0) {
    return (
      <div className="w-max absolute p-4 rounded-md shadow-[0_3px_10px_rgb(0,0,0,0.2)] bg-white top-12 right-0 flex flex-col gap-4 z-20">
        <h2 className="text-xl font-semibold">Shopping Cart</h2>
        <div className="text-gray-500">Cart is Empty</div>
        <button
          onClick={toggleCart}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="w-max absolute p-4 rounded-md shadow-[0_3px_10px_rgb(0,0,0,0.2)] bg-white top-12 right-0 flex flex-col gap-6 z-20 max-w-md">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Shopping Cart</h2>
        <button onClick={toggleCart} className="text-gray-500 hover:text-gray-700">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Cart Items */}
      <div className="flex flex-col gap-4 max-h-96 overflow-y-auto">
        {items.map((item) => (
          <div className="flex gap-4" key={item.id}>
            <div className="relative w-16 h-16 flex-shrink-0">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover rounded-md"
                sizes="64px"
              />
            </div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-medium text-sm">{item.name}</h3>
                <p className="text-gray-600">${item.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-sm w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="border-t pt-4">
        <div className="flex items-center justify-between font-semibold mb-4">
          <span>Subtotal</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <p className="text-gray-500 text-sm mb-4">
          Shipping and taxes calculated at checkout.
        </p>
        <div className="flex gap-2">
          <Link
            href="/cart"
            onClick={toggleCart}
            className="flex-1 rounded-md py-3 px-4 ring-1 ring-gray-300 hover:bg-gray-50 text-center"
          >
            View Cart
          </Link>
          <button
            onClick={handleCheckout}
            className="flex-1 rounded-md py-3 px-4 bg-black text-white hover:bg-gray-800"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartModal;