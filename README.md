# UrbanNest Lifestyle Store

A modern, responsive, professional lifestyle store website integrating n8n.io webhooks for a query form and an AI chatbot. Built for a hackathon challenge.

## Features
- **Professional Landing Page**: Hero, Highlights, Categories, Featured Products, About, and Testimonials.
- **Product Catalog**: Realistic fictional products, dynamic category filtering, search, and interactive product grid.
- **Shopping Cart UI**: Lightweight client-side cart persisted in `localStorage`.
- **Query Form**: Connected to n8n webhook with validation and state handling.
- **Floating AI Chatbot**: Connected to n8n webhook with a professional UI.
- **Responsive Design**: Flawless display on desktop, tablet, and mobile.

## Technology Stack
- **Frontend**: React, Vite, JavaScript, standard CSS
- **Icons**: lucide-react
- **Routing**: react-router-dom

## Folder Structure
- `src/components/`: Reusable React components (layout, home, shop, features)
- `src/pages/`: Main page components mapped to routes
- `src/data/`: Mock product data
- `src/hooks/`: Custom React hooks (e.g., `useCart`)
- `src/index.css`: Global styles, design system tokens

## Installation & Local Development
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your webhook URLs.
   ```bash
   cp .env.example .env
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## Environment Variables
Create a `.env` file in the root directory with the following variables:
- `VITE_N8N_QUERY_WEBHOOK_URL`: The webhook URL for the n8n query form workflow.
- `VITE_N8N_CHATBOT_WEBHOOK_URL`: The webhook URL for the n8n chatbot workflow.

## n8n Integration
### Query Form Integration (Website → n8n)
The contact form sends a POST request with JSON payload to `VITE_N8N_QUERY_WEBHOOK_URL`.
**Payload Structure:**
```json
{
  "name": "User Name",
  "email": "user@example.com",
  "phone": "+123456789",
  "category": "Product Question",
  "message": "User's message content"
}
```

### Chatbot Integration (Website → n8n)
The floating chatbot sends a POST request with JSON payload to `VITE_N8N_CHATBOT_WEBHOOK_URL`.
**Payload Structure:**
```json
{
  "message": "User's chat input"
}
```
**Expected Response:**
```json
{
  "reply": "Chatbot's response text" 
}
```
*(Also supports `output` or `message` keys in the response JSON).*

## Production Build & Render Deployment
To build for production:
```bash
npm run build
```
This generates a `dist` directory ready for static hosting.

### Deploying on Render
1. Create a new **Static Site** on Render.
2. Connect this GitHub repository.
3. Set the **Build Command** to: `npm install && npm run build`
4. Set the **Publish directory** to: `dist`
5. In **Environment Variables**, add:
   - `VITE_N8N_QUERY_WEBHOOK_URL`
   - `VITE_N8N_CHATBOT_WEBHOOK_URL`
6. Click **Deploy**.

## Future Improvements
- Real database integration (e.g., Firebase, Supabase, or PostgreSQL via a backend).
- Real authentication (JWT, OAuth).
- Real payment gateway integration (Stripe, Razorpay).
- Dedicated backend for inventory management and order tracking.
- Admin dashboard to manage products and view submitted queries directly.

## Team Contribution
- **Team Member 1** — UI/UX & Landing Page
- **Team Member 2** — Website Development
- **Team Member 3** — AI/Chatbot & n8n Integration
- **Deployment & Testing** — Team Contribution
