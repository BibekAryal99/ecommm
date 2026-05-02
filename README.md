# Frontend-Only E-Commerce Application

A fully functional e-commerce application built with Next.js, Clerk authentication, and Stripe payments. No custom backend required.

## Features

- **Authentication**: Clerk integration with email/password and Google login
- **Product Catalog**: Dynamic product listing and detail pages
- **Shopping Cart**: LocalStorage-based cart with add/remove/update functionality
- **Payment Processing**: Stripe Checkout integration
- **Order Management**: Success page with order confirmation
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Protected Routes**: Authentication guards for checkout

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Authentication**: Clerk
- **Payments**: Stripe
- **State Management**: Zustand with localStorage persistence
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd next-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your actual API keys:

   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key_here
   CLERK_SECRET_KEY=sk_test_your_clerk_secret_key_here
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

   # Stripe Payment
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
   ```

## Setup Instructions

### 1. Clerk Setup

1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Create a new application
3. Copy the Publishable Key and Secret Key to your `.env.local`
4. Configure redirect URLs:
   - Sign-in URL: `/sign-in`
   - Sign-up URL: `/sign-up`
   - After sign-in URL: `/`
   - After sign-up URL: `/`

### 2. Stripe Setup

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Get your API keys from the Developers section
3. Copy the Publishable Key and Secret Key to your `.env.local`
4. Configure webhook endpoints (optional for production)

## Running the Application

1. **Start the development server**
   ```bash
   npm run dev
   ```

2. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Application Structure

```bash
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes (Stripe checkout)
│   ├── cart/              # Cart page
│   ├── products/          # Product pages
│   ├── sign-in/          # Clerk sign-in
│   ├── sign-up/          # Clerk sign-up
│   ├── success/          # Order confirmation
│   └── layout.tsx        # Root layout
├── components/           # React components
│   ├── CartModal.tsx     # Cart dropdown modal
│   ├── Navbar.tsx        # Navigation bar
│   └── NavIcons.tsx      # Navigation icons
├── data/                # Static data
│   └── products.ts       # Product catalog
├── hooks/               # Custom hooks
│   └── useCartStore.ts   # Cart state management
└── lib/                 # Utilities
    └── stripe.ts         # Stripe integration
```

## E-Commerce Features

### Product Management
- Product listing with grid layout
- Product detail pages with images and descriptions
- Category filtering
- Stock status indicators

### Shopping Cart
- Add/remove items with quantity controls
- Persistent cart using localStorage
- Real-time price calculations
- Cart badge with item count

### Checkout Flow
- Authentication required for checkout
- Stripe hosted checkout
- Order confirmation page
- Automatic cart clearing after successful payment

### User Experience
- Responsive design for all devices
- Loading states and error handling
- Smooth animations and transitions
- Accessible navigation

## Authentication Features

- Email/password authentication
- Google OAuth integration
- Protected checkout routes
- User profile management
- Session persistence

## Payment Integration

- Stripe Checkout (hosted payment page)
- Secure payment processing
- Order confirmation emails
- Webhook support (optional)

## Customization

### Adding Products
Edit `src/data/products.ts` to modify the product catalog:

```typescript
export const products: Product[] = [
  {
    id: "unique-id",
    name: "Product Name",
    price: 99.99,
    description: "Product description",
    image: "https://example.com/image.jpg",
    category: "Category",
    inStock: true,
  },
  // Add more products...
];
```

### Styling
The application uses Tailwind CSS. Customize colors and styles by modifying the Tailwind config.

### Branding
Update the brand name and logo in `src/components/Navbar.tsx`.

## Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically

### Other Platforms
Ensure your hosting platform supports:
- Node.js 18+
- Environment variables
- Serverless functions (for Stripe API)

## Security Considerations

- All API keys are stored in environment variables
- Clerk handles authentication security
- Stripe handles payment security
- No sensitive data exposed to client-side

## Development Notes

- Cart data is stored in localStorage (client-side only)
- No custom backend required
- Stripe handles all payment processing
- Clerk manages user authentication
- Products are stored in a static TypeScript file

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For issues and questions:
1. Check the documentation
2. Review environment variable setup
3. Ensure API keys are correct
4. Test with Clerk and Stripe in test mode

---

**Built with ❤️ using Next.js, Clerk, and Stripe**
