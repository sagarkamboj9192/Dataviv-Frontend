# My Blog App

A simple **full-stack-feeling** blog application built with modern frontend technologies.  
No backend → all data is stored persistently in **localStorage**.

![Blog App Preview]  - Live deployment Link
https://blog-app-kappa-liart.vercel.app/

## ✨ Features

- Create, read, update, and delete blog posts  
- Rich form with validation (title, content, category, tags, cover image, status)  
- Blog listing with cards  
- Single blog detail view  
- Toast notifications for success/error feedback  
- Persists all data in **localStorage** (survives page refresh & browser restart)  
- Responsive design with **Tailwind CSS**  
- Type-safe with **TypeScript**  
- Clean linting rules via **ESLint**

## 🛠️ Tech Stack

| Technology       | Purpose                              | Notes                                 |
|------------------|--------------------------------------|---------------------------------------|
| **Next.js**      | React framework                      | Using **Pages Router** (not App Router) |
| **TypeScript**   | Type safety                          | Full project is typed                 |
| **Redux Toolkit**| State management                     | + `redux-persist` for localStorage    |
| **Tailwind CSS** | Styling                              | Utility-first, highly customizable    |
| **ESLint**       | Code quality & consistency           | With TypeScript + React rules         |
| **react-hot-toast** | Beautiful toast notifications     | Simple & non-blocking                 |

### Why **Pages Router** instead of App Router?

- Project is intentionally small and straightforward  
- Wanted classic **SSR** behavior out of the box  
- No dynamic data / API calls → no need for `getServerSideProps` or `generateStaticParams`  
- Simpler mental model and file-based routing for beginners/maintainers

### Why **no backend**?

All data is fake / demo data stored in **localStorage** via `redux-persist`.  
Perfect for a personal project, portfolio piece, or learning Redux + persistence.

## 📂 Project Structure

```text
my-blog-app/
├── src/
│   ├── components/              # Reusable UI pieces
│   │   ├── BlogCard.tsx
│   │   ├── FormInput.tsx
│   │   ├── FormSelect.tsx
│   │   ├── FormMultiSelect.tsx  # chip-style tag input
│   │   ├── FormFileInput.tsx    # image preview
│   │   ├── FormRadio.tsx
│   │   ├── ConfirmationDialog.tsx
│   │   └── ToastContainer.tsx
│   ├── controllers/             # Business logic & redux thunks
│   │   ├── blogController.ts
│   │   └── toastHandler.ts
│   ├── models/                  # Types & redux slices
│   │   ├── blogModel.ts         # Blog interface & types
│   │   └── blogSlice.ts
│   ├── pages/                   # Next.js pages (Pages Router)
│   │   ├── index.tsx            # Blog list (home)
│   │   ├── create.tsx           # Create new blog
│   │   └── blog/
│   │       └── [id].tsx         # Single blog view
│   ├── store/                   # Redux setup
│   │   └── index.ts
│   └── styles/
│       └── globals.css          # Tailwind + custom styles
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (comes with Node.js) — or yarn / pnpm if you prefer

### Step-by-step setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/sagarkamboj9192/Dataviv-Frontend.git
   cd my-blog-app

2. **Install the dependencies**
    npm install

3. **Run the Server**
    npm run dev
