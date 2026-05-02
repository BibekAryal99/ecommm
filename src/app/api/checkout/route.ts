import { NextRequest, NextResponse } from "next/server";
import { sendOrderEmail } from "@/lib/email";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
 apiVersion: '2026-04-22.dahlia',
});

export async function POST(request: NextRequest) {
  let items;
  try {
    const body = await request.json();
    console.log("Request body:", body);
    items = body.items;

    if (!items || items.length === 0) {
      console.log("No items provided, body:", body);
      return NextResponse.json(
        { error: "No items provided", body },
        { status: 400 }
      );
    }

    // Validate items and amounts
    console.log("Items before validation:", items);
    const validatedItems = items.map((item: any) => {
      console.log(`Validating item: ${item.name}, amount: ${item.amount} (type: ${typeof item.amount}), quantity: ${item.quantity}`);
      if (!Number.isInteger(item.amount) || item.amount <= 0) {
        throw new Error(`Invalid amount for ${item.name}: ${item.amount}. Must be a positive integer in cents.`);
      }
      if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
        throw new Error(`Invalid quantity for ${item.name}: ${item.quantity}. Must be a positive integer.`);
      }
      return item;
    });
    console.log("Items after validation:", validatedItems);

    // Calculate total amount (in cents for Stripe)
    const totalAmount = validatedItems.reduce((total: number, item: any) => {
      return total + (item.amount * item.quantity);
    }, 0);

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: validatedItems.map((item: any) => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.name,
            description: item.description || '',
            images: item.images || [],
          },
          unit_amount: item.amount, // amount in cents
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: `${request.nextUrl.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.nextUrl.origin}/cart`,
      metadata: {
        order_id: 'order-' + Date.now(),
      },
    });

    // Create order details for email
    const orderDetails = {
      items: items,
      total: totalAmount / 100, // Convert to dollars for email
      orderId: session.metadata?.order_id || 'order-' + Date.now(),
      timestamp: new Date().toISOString()
    };

    // Send order email notification
    const emailResult = await sendOrderEmail(orderDetails);
    if (!emailResult.success) {
      console.error("Failed to send order email:", emailResult.error);
    }

    return NextResponse.json({ 
      success: true,
      sessionId: session.id,
      url: session.url,
      orderId: orderDetails.orderId,
      emailSent: emailResult.success
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    
    // Log detailed error info
    console.error("Error details:", {
      message: errorMessage,
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString()
    });
    
    return NextResponse.json(
      { 
        error: "Internal server error",
        details: errorMessage
      },
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }
}
