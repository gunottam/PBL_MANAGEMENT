# PBL Management System

A modern, production-grade web application for managing Project-Based Learning (PBL) evaluation sessions and mentor-mentee meetings.

## 🚀 Features

- **Role-Based Dashboards**: Separate interfaces for Students, Faculty, and Admins
- **Session Management**: Schedule and manage evaluation sessions and mentor meetings
- **Digital Attendance**: Track attendance with real-time updates
- **Submission Tracking**: Upload, review, and manage project reports and presentations
- **Dark Mode**: Full dark mode support with theme toggle
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Theme**: next-themes
- **Date Handling**: date-fns

## 🚦 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔐 Demo Credentials

### Student Login

- **Email**: rahul.sharma@student.edu
- **Role**: Student

### Faculty Login

- **Email**: amit.kumar@faculty.edu
- **Role**: Faculty

### Admin Login

- **Email**: admin@edu.in
- **Role**: Admin

## 📱 Pages

- **/** - Landing page with features overview
- **/login** - Authentication page with role selection
- **/student** - Student dashboard
- **/faculty** - Faculty dashboard
- **/admin** - Admin dashboard

## 🎯 User Roles

### Student

- View assigned mentor
- Track evaluation sessions and mentor meetings
- Upload reports and presentations
- View submission status and feedback

### Faculty

- Manage allocated teams
- Conduct evaluation sessions
- Host mentor meetings
- Review and approve submissions
- Mark digital attendance

### Admin

- Faculty allocation overview
- Team assignment management
- Schedule management
- System-wide reports and analytics

## 📁 Project Structure

```
src/
├── app/                     # Next.js App Router
├── components/              # React components
│   ├── ui/                 # shadcn/ui components
│   ├── common/             # Shared components
│   └── dashboard/          # Dashboard components
├── contexts/               # React contexts
├── data/                   # Mock data
├── types/                  # TypeScript types
└── lib/                    # Utilities
```

## 🔧 Development

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
