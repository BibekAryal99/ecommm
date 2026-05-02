"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useCartStore } from "@/hooks/useCartStore";
import { useOrderStore } from "@/hooks/useOrderStore";
import { useToast } from "@/hooks/useToast";
import { shippingAddressSchema, paymentMethodSchema, cardPaymentSchema } from "@/lib/validation";
import { Form, FormField } from "@/components/ui/Form";
import { ArrowLeft, ArrowRight, CreditCard, Truck, CheckCircle, ShoppingBag } from "lucide-react";
import Link from "next/link";

type CheckoutStep = "shipping" | "payment" | "review" | "confirmation";

const CheckoutPage = () => {
  const router = useRouter();
  const { isSignedIn, user } = useUser();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { createOrder } = useOrderStore();
  const { addToast } = useToast();
  
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("shipping");
  const [shippingData, setShippingData] = useState<any>(null);
  const [paymentData, setPaymentData] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<any>(null);

  const totalPrice = getTotalPrice();
  const shipping = totalPrice > 100 ? 0 : 10;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;

  const steps = [
    { id: "shipping", label: "Shipping", icon: Truck },
    { id: "payment", label: "Payment", icon: CreditCard },
    { id: "review", label: "Review", icon: ShoppingBag },
    { id: "confirmation", label: "Confirmation", icon: CheckCircle },
  ];

  const getStepIndex = (step: CheckoutStep) => {
    return steps.findIndex(s => s.id === step);
  };

  const canProceedToStep = (step: CheckoutStep) => {
    const currentIndex = getStepIndex(currentStep);
    const targetIndex = getStepIndex(step);
    return targetIndex <= currentIndex || targetIndex === currentIndex + 1;
  };

  const handleShippingSubmit = async (data: any) => {
    setShippingData(data);
    setCurrentStep("payment");
  };

  const handlePaymentSubmit = async (data: any) => {
    setPaymentData(data);
    setCurrentStep("review");
  };

  const handlePlaceOrder = async () => {
    if (!isSignedIn || !shippingData || !paymentData) {
      addToast({
        type: "error",
        title: "Missing Information",
        message: "Please complete all steps before placing your order",
      });
      return;
    }

    setIsProcessing(true);

    try {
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
        totalAmount: finalTotal,
        status: 'pending',
        shippingAddress: {
          street: shippingData.address,
          city: shippingData.city,
          state: shippingData.state,
          zipCode: shippingData.zipCode,
          country: shippingData.country,
        },
        paymentMethod: paymentData.method,
      },
      user!
    );

      setCompletedOrder(newOrder);
      setCurrentStep("confirmation");
      clearCart();
      
      addToast({
        type: "success",
        title: "Order Placed Successfully",
        message: `Order #${newOrder.id} has been placed`,
      });
    } catch (error) {
      addToast({
        type: "error",
        title: "Order Failed",
        message: "Failed to place order. Please try again.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">Sign In Required</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Please sign in to proceed with checkout</p>
          <Link
            href="/sign-in"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">Cart is Empty</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Add items to your cart to proceed with checkout</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const isActive = currentStep === step.id;
              const isCompleted = getStepIndex(currentStep) > index;
              const Icon = step.icon;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                    isActive ? "border-blue-600 bg-blue-600 text-white" :
                    isCompleted ? "border-green-600 bg-green-600 text-white" :
                    "border-gray-300 bg-white text-gray-400"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    isActive ? "text-blue-600" :
                    isCompleted ? "text-green-600" :
                    "text-gray-400"
                  }`}>
                    {step.label}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      isCompleted ? "bg-green-600" : "bg-gray-300"
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        {currentStep === "shipping" && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Shipping Information</h2>
            <Form
              schema={shippingAddressSchema}
              onSubmit={handleShippingSubmit}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label="First Name"
                  name="firstName"
                  placeholder="John"
                  required
                />
                <FormField
                  label="Last Name"
                  name="lastName"
                  placeholder="Doe"
                  required
                />
              </div>
              <FormField
                label="Email"
                name="email"
                type="email"
                placeholder="john@example.com"
                required
              />
              <FormField
                label="Phone"
                name="phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                required
              />
              <FormField
                label="Address"
                name="address"
                placeholder="123 Main St"
                required
              />
              <FormField
                label="Apartment (optional)"
                name="apartment"
                placeholder="Apt 4B"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  label="City"
                  name="city"
                  placeholder="New York"
                  required
                />
                <FormField
                  label="State"
                  name="state"
                  placeholder="NY"
                  required
                />
                <FormField
                  label="ZIP Code"
                  name="zipCode"
                  placeholder="10001"
                  required
                />
              </div>
              <FormField
                label="Country"
                name="country"
                placeholder="United States"
                required
              />
            </Form>
          </div>
        )}

        {currentStep === "payment" && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Payment Method</h2>
            <Form
              schema={paymentMethodSchema}
              onSubmit={handlePaymentSubmit}
              className="space-y-4"
            >
              <FormField
                label="Payment Method"
                name="method"
                type="select"
                options={[
                  { value: "card", label: "Credit/Debit Card" },
                  { value: "paypal", label: "PayPal" },
                  { value: "cash_on_delivery", label: "Cash on Delivery" },
                ]}
                required
              />
            </Form>
          </div>
        )}

        {currentStep === "review" && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Order Review</h2>
              
              {/* Order Items */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Order Items</h3>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-3 border-b">
                      <div className="flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">{item.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Shipping Address</h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-gray-700 dark:text-gray-300">
                    {shippingData?.firstName} {shippingData?.lastName}<br />
                    {shippingData?.address}<br />
                    {shippingData?.city}, {shippingData?.state} {shippingData?.zipCode}<br />
                    {shippingData?.country}
                  </p>
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Order Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="font-medium text-gray-900 dark:text-white">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Tax</span>
                    <span className="font-medium text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white pt-2 border-t">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setCurrentStep("payment")}
                className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Payment
              </button>
              <button
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {isProcessing ? "Processing..." : "Place Order"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {currentStep === "confirmation" && completedOrder && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Order Confirmed!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Thank you for your order. Your order #{completedOrder.id} has been placed successfully.
            </p>
            <div className="space-y-4">
              <Link
                href="/orders"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                View Order
              </Link>
              <Link
                href="/products"
                className="inline-block px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ml-4"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
