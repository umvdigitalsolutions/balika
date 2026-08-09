# Balika E-Commerce

Next.js storefront with a client-friendly admin panel, MongoDB-backed products
and categories, local image uploads, and Razorpay-ready checkout.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` and fill in:

```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/balika
ADMIN_PASSWORD=change-this-password
ADMIN_SESSION_SECRET=change-this-long-random-secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

In development only, the admin password falls back to `admin123` if
`ADMIN_PASSWORD` is not set.

## Admin Panel

Go to `/admin` to manage:

- Hero title, subtitle, announcement, banner copy, and hero/banner images
- Gallery images
- Categories with image and description
- Products with images, category, category description, description, price,
  compare price, stock, badge, featured status, and active/hidden status

Uploaded images are stored under `public/uploads`.

## Checkout

The storefront creates Razorpay orders on the server and verifies the returned
payment signature through `/api/checkout/verify`. Keep
`RAZORPAY_KEY_SECRET` server-only and use `NEXT_PUBLIC_RAZORPAY_KEY_ID` for the
browser checkout key.
