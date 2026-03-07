<<<<<<< HEAD
# MediCell-Online-Pharmacy
=======
﻿# MediCell 

# MediCell Online Pharmacy 

An end-to-end pharmacy web application built with React, TypeScript, and Supabase.

MediCell helps users browse medicines and health products, manage carts, place orders, upload prescriptions, and access an admin dashboard for catalog and order management.

## Description

MediCell is a modern e-pharmacy portal with both customer and admin experiences:
- Customer side: medicine/product browsing, quick views, cart, checkout, and contact flow.
- Admin side: role-based dashboard for medicines, products, orders, customers, contact submissions, analytics, reports, and settings.
- Backend services are powered by Supabase (Auth, Postgres, and policies).
This project is developed by **Joel Jose**, a **Master of Computer Applications (MCA)** student, as part of his **minor project** submitted to the college **Bhilai Institute of Technology, Durg, CG**. The project aims to demonstrate the practical implementation of modern technologies in developing a functional and user-friendly system. It serves as an academic exercise to enhance knowledge in software development, database management, and system design.


## Features

- Authentication (email/password + OTP flow)
- Role-based admin access (`user_roles` table + RLS)
- Medicines and health products catalog
- Product quick view and add-to-cart
- Cart and checkout flow
- Prescription template/upload flow
- Contact form and admin contact management
- Admin analytics, reports, and settings pages
- Responsive UI with reusable component system

## Technologies Used

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui + Radix UI
- React Router
- TanStack React Query
- React Hook Form + Zod

### Backend / Data
- Supabase Auth
- Supabase Postgres
- Supabase Row Level Security (RLS)
- SQL migrations in `supabase/migrations`

### Testing / Tooling
- Vitest
- Testing Library
- ESLint

## Installation

### Prerequisites
- Node.js 18+
- npm

### 1. Clone
```bash
git clone <your-repo-url>
cd my-rx-portal-main
```

### 2. Install dependencies
```bash
npm install
```

If you are using PowerShell with script policy restrictions, use:
```powershell
npm.cmd install
```

### 3. Configure environment variables
Create/update `.env`:

```env
VITE_SUPABASE_URL="https://<your-project-ref>.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="<your-anon-publishable-key>"
VITE_SUPABASE_PROJECT_ID="<your-project-ref>"
```

## Usage

### Run development server
```bash
npm run dev
```

PowerShell alternative:
```powershell
npm.cmd run dev -- --host 127.0.0.1 --port 5173
```

Web URL:
- `http://127.0.0.1:5173`

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

### Run tests
```bash
npm run test
```

## Admin Access

### Supabase-backed admin (recommended)
1. Create user in Supabase Auth.
2. Add admin role in SQL:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin'::public.app_role
from auth.users
where email = 'admin@example.com'
on conflict (user_id, role) do nothing;
```

### Local development fallback admin
For local development mode, a fallback admin login is available:
For the admin control panel
- Email: `adminlocal@test.com`
- Password: `Admin@12345`

## Project Structure

```text
my-rx-portal-main/
|-- public/
|   |-- medicell-logo.svg
|   `-- lovable-uploads/
|-- src/
|   |-- assets/
|   |-- components/
|   |   |-- admin/
|   |   `-- ui/
|   |-- contexts/
|   |-- hooks/
|   |-- integrations/
|   |   `-- supabase/
|   |-- lib/
|   |-- pages/
|   |   `-- admin/
|   |-- test/
|   |-- App.tsx
|   `-- main.tsx
|-- supabase/
|   |-- config.toml
|   `-- migrations/
|-- index.html
|-- package.json
`-- README.md
```

## Screenshots

Store all screenshots in a `screenshots/` folder at the project root and use the filenames below.

### Suggested screenshot filenames

- `screenshots/home-hero.png`
- `screenshots/medicines-listing.png`
- `screenshots/medicines-quick-view.png`
- `screenshots/medicines-cart-drawer.png`
- `screenshots/health-products-listing.png`
- `screenshots/cart-page.png`
- `screenshots/checkout-page.png`
- `screenshots/contact-hero.png`
- `screenshots/contact-form-map.png`
- `screenshots/about-page.png`
- `screenshots/admin-dashboard.png`
- `screenshots/admin-medicines.png`
- `screenshots/admin-analytics.png`
- `screenshots/upload-prescription-modal.png`
- `screenshots/footer-section.png`
- `screenshots/logo.png`

### Preview gallery

#### Customer Journey

![Home Hero](./screenshots/home-hero.png)
Landing page with hero banner and quick prescription upload flow.

![Medicines Listing](./screenshots/medicines-listing.png)
Medicine catalog with search, category filters, and product cards.

![Medicine Quick View](./screenshots/medicines-quick-view.png)
Product quick-view modal with pricing, reviews, and quantity controls.

![Cart Drawer](./screenshots/medicines-cart-drawer.png)
Slide-over cart for fast quantity updates and checkout access.

![Health Products](./screenshots/health-products-listing.png)
Health product categories with discount badges and add-to-cart actions.

![Cart Page](./screenshots/cart-page.png)
Shopping cart with item controls, subtotal, and checkout CTA.

![Checkout Page](./screenshots/checkout-page.png)
Checkout form with shipping details, promo code, and order summary.

#### Engagement & Support

![Contact Hero](./screenshots/contact-hero.png)
Contact overview with helpline, email, office location, and working hours.

![Contact Form & Map](./screenshots/contact-form-map.png)
Contact form and embedded map for direct support requests.

![About Page](./screenshots/about-page.png)
Brand story and trust-building content for users.

#### Admin Panel

![Admin Dashboard](./screenshots/admin-dashboard.png)
Admin overview for medicines, stock status, and ratings.

![Admin Medicines](./screenshots/admin-medicines.png)
Medicine inventory table with search, stock, Rx, and rating management.

![Admin Analytics](./screenshots/admin-analytics.png)
Performance metrics and product review insights for business monitoring.

#### Additional UI States

![Prescription Upload Modal](./screenshots/upload-prescription-modal.png)
Drag-and-drop prescription upload (JPG, PNG, PDF support).

![Footer Section](./screenshots/footer-section.png)
Footer layout with quick links, services, and contact details.

![MediCell Logo](./screenshots/logo.png)
Project logo asset.

## Future Improvements

- Payment gateway integration
- Order tracking timeline for customers
- Inventory and stock alerts
- Better analytics with exportable dashboards
- Multi-language support
- CI/CD pipeline and automated deployment
- Improved test coverage (unit + integration + e2e)

## Contributors

- Project Owner: Joel Jose
- Add collaborators here as the team grows.

## License

No license is currently specified.

If you plan to open-source this project, add a `LICENSE` file (for example, MIT) and update this section.
>>>>>>> 4d12b6b (Update MediCell project)
