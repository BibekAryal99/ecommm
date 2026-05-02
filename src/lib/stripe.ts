import { loadStripe } from "@stripe/stripe-js";

export const getStripe = () => {
  if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
    throw new Error("Stripe publishable key is not set");
  }
  
  return loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
};

export interface CheckoutItem {
  name: string;
  description: string;
  images: string[];
  amount: number;
  quantity: number;
}

export const createCheckoutSession = async (items: CheckoutItem[]) => {
  try {
    console.log("Sending items to checkout:", items);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ items }),
    });

    if (!response.ok) {
      let errorData;
      try {
        const responseText = await response.text();
        console.error("Response text:", responseText);
        errorData = responseText ? JSON.parse(responseText) : {};
      } catch (parseError) {
        console.error("Failed to parse error response:", parseError);
        errorData = {};
      }
      console.error("API Error:", errorData);
      console.error("Response status:", response.status);
      console.error("Response headers:", Object.fromEntries(response.headers.entries()));
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Store order details for success page
    const orderDetails = {
      items: items,
      total: items.reduce((total, item) => total + (item.amount * item.quantity), 0),
      timestamp: new Date().toISOString(),
      orderId: data.orderId
    };
    
    localStorage.setItem('pendingOrder', JSON.stringify(orderDetails));
    
    // Redirect to Stripe checkout
    window.location.href = data.url;
    
    return data;
  } catch (error) {
    console.error("Error creating checkout:", error);
    throw error;
  }
};
