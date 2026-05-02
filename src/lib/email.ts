import nodemailer from 'nodemailer';

interface OrderDetails {
  items: any[];
  total: number;
  orderId: string;
  timestamp: string;
}

export const sendOrderEmail = async (orderDetails: OrderDetails) => {
  try {
    // Create transporter using Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Format order items for email
    const itemsList = orderDetails.items.map(item => 
      `${item.name} - $${(item.amount / 100).toFixed(2)} x ${item.quantity}`
    ).join('\n');

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself
      subject: `New Order Received - ${orderDetails.orderId}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Order Confirmation</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8f9fa;">
          <div style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
            
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px 20px; text-align: center;">
              <div style="display: inline-block; width: 50px; height: 50px; background: rgba(255, 255, 255, 0.2); border-radius: 50%; margin-bottom: 15px;">
                <div style="font-size: 24px; line-height: 50px; color: white;">Shopping Bag</div>
              </div>
              <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">New Order Received!</h1>
              <p style="color: rgba(255, 255, 255, 0.9); margin: 8px 0 0 0; font-size: 16px;">Thank you for your purchase</p>
            </div>
            
            <!-- Order Details -->
            <div style="padding: 30px 20px;">
              <div style="background: #f8f9fa; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
                <h2 style="color: #2c3e50; margin: 0 0 15px 0; font-size: 20px; font-weight: 600;">Order Information</h2>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                  <div>
                    <p style="color: #6c757d; margin: 0 0 5px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Order ID</p>
                    <p style="color: #2c3e50; margin: 0; font-size: 16px; font-weight: 500;">${orderDetails.orderId}</p>
                  </div>
                  <div>
                    <p style="color: #6c757d; margin: 0 0 5px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Date</p>
                    <p style="color: #2c3e50; margin: 0; font-size: 16px; font-weight: 500;">${new Date(orderDetails.timestamp).toLocaleDateString()}</p>
                  </div>
                </div>
                <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e9ecef;">
                  <p style="color: #6c757d; margin: 0 0 5px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Total Amount</p>
                  <p style="color: #27ae60; margin: 0; font-size: 24px; font-weight: 700;">$${orderDetails.total.toFixed(2)}</p>
                </div>
              </div>
              
              <!-- Items -->
              <div style="background: #ffffff; border: 1px solid #e9ecef; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
                <h2 style="color: #2c3e50; margin: 0 0 20px 0; font-size: 20px; font-weight: 600;">Order Items</h2>
                ${orderDetails.items.map((item, index) => `
                  <div style="display: flex; align-items: center; padding: 15px 0; ${index < orderDetails.items.length - 1 ? 'border-bottom: 1px solid #e9ecef;' : ''}">
                    ${item.image ? `
                      <div style="margin-right: 15px;">
                        <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; border: 1px solid #e9ecef;">
                      </div>
                    ` : ''}
                    <div style="flex: 1;">
                      <h3 style="color: #2c3e50; margin: 0 0 5px 0; font-size: 16px; font-weight: 600;">${item.name}</h3>
                      ${item.description ? `<p style="color: #6c757d; margin: 0 0 8px 0; font-size: 13px; line-height: 1.4;">${item.description}</p>` : ''}
                      <div style="display: flex; gap: 20px; color: #6c757d; font-size: 14px;">
                        <span>Qty: ${item.quantity}</span>
                        <span>Price: $${(item.amount / 100).toFixed(2)}</span>
                      </div>
                    </div>
                    <div style="text-align: right;">
                      <p style="color: #2c3e50; margin: 0; font-size: 18px; font-weight: 600;">$${((item.amount * item.quantity) / 100).toFixed(2)}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
              
              <!-- Next Steps -->
              <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); border-radius: 8px; padding: 20px; margin-bottom: 25px;">
                <h3 style="color: #ffffff; margin: 0 0 10px 0; font-size: 18px; font-weight: 600;">What's Next?</h3>
                <ul style="color: rgba(255, 255, 255, 0.9); margin: 0; padding-left: 20px; font-size: 14px; line-height: 1.6;">
                  <li style="margin-bottom: 5px;">Order confirmation has been sent</li>
                  <li style="margin-bottom: 5px;">Processing within 1-2 business days</li>
                  <li style="margin-bottom: 5px;">Tracking info will be provided</li>
                  <li>Check your account for order status</li>
                </ul>
              </div>
            </div>
            
            <!-- Footer -->
            <div style="background: #2c3e50; padding: 20px; text-align: center;">
              <p style="color: #ecf0f1; margin: 0 0 10px 0; font-size: 14px;">Thank you for choosing us!</p>
              <p style="color: #95a5a6; margin: 0; font-size: 12px;">© 2026 Bibek. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
};
