# MediCell Online Pharmacy

An end-to-end pharmacy web application built with React, TypeScript, and Supabase.

MediCell helps users browse medicines and health products, manage carts, place orders, upload prescriptions, and access an admin dashboard for catalog and order management.

## Description

MediCell is a modern e-pharmacy portal with both customer and admin experiences:
- Customer side: medicine/product browsing, quick views, cart, checkout, and contact flow.
- Admin side: role-based dashboard for medicines, products, orders, customers, contact submissions, analytics, reports, and settings.
- Backend services are powered by Supabase (Auth, Postgres, and policies).

This project is developed by **Joel Jose**, an **MCA student**, as a **minor project** submitted to **Bhilai Institute of Technology, Durg, CG**.

## Features

- Authentication (email/password + OTP flow)
- Role-based admin access (`user_roles` table + RLS)
- Medicines and health products catalog
- Product quick view and add-to-cart
- Cart and checkout flow
- Prescription upload flow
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

PowerShell alternative:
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
- Email: `adminlocal@test.com`
- Password: `Admin@12345`

## Project Structure

```text
my-rx-portal-main/
|-- public/
|   |-- medicell-logo.svg
|   `-- lovable-uploads/
|-- screenshots/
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

All screenshots are stored in the `screenshots/` folder.

### Customer Journey

![Home Hero](./screenshots/home-hero.png)
Landing page hero section.

![Home Page](./screenshots/HOME%20PAGE%203.png)
Main storefront view.

![Testimonials](./screenshots/TESTIMONIALS%204.png)
Customer testimonial section.

![Medicines Listing](./screenshots/MEDICINES%206.png)
Medicine catalog with search and categories.

![Medicine Quick View](./screenshots/MEDICINE%20CARD%207.png)
Medicine quick-view modal.

![Health Products](./screenshots/HEALTH%20PRODUCT%208.png)
Health products listing.

![Shopping Cart](./screenshots/SHOPPING%20CART%2016.png)
Cart panel with items and totals.

![Cart Page](./screenshots/CART%20PANAL%2015.png)
Cart page with checkout summary.

![Checkout Page](./screenshots/CHECKOUT%2017.png)
Checkout form and order summary.

### Support & Company

![Contact Hero](./screenshots/CONTACT%2010.png)
Contact page support section.

![Contact Map](./screenshots/CONTACT%20MAP%2011.png)
Contact form with map integration.

![About Page](./screenshots/ABOUT%209.png)
Company/about section.

### Admin Panel

![Admin Dashboard](./screenshots/ADMIN%20DASHBOARD%2012.png)
Admin overview and KPIs.

![Admin Medicines](./screenshots/ADMIN%20MEDICINE%20PANAL%2013.png)
Medicine management table.

![Admin Analytics](./screenshots/ADMIN%20ANALYTICS%20PANAL%2014.png)
Analytics and reports view.

### Additional UI

![Upload Prescription Modal](./screenshots/upload-prescription-modal.png)
Prescription upload popup.

![Footer Section](./screenshots/footer-section.png)
Footer links and contact details.

![Logo](./screenshots/logo.png)
MediCell logo.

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

## License
This project is developed for educational purposes. 
All rights reserved by the author.
<<<<<<< HEAD
If you plan to open-source this project, add a `LICENSE` file (for example, MIT) and update this section.
=======
>>>>>>> 1f566ab7f3ef4358b364c762d48f9ba61bd85f43
