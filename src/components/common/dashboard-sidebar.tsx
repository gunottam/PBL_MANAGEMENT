'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Settings,
  Home,
  BookOpen,
  ClipboardCheck,
} from 'lucide-react';
import { UserRole } from '@/types';

interface DashboardSidebarProps {
  role: UserRole;
}

const getNavigationItems = (role: UserRole) => {
  const baseItems = [
    {
      title: 'Dashboard',
      href: `/${role}`,
      icon: LayoutDashboard,
    },
  ];

  if (role === 'student') {
    return [
      ...baseItems,
      {
        title: 'Evaluation Sessions',
        href: '/student/evaluations',
        icon: ClipboardCheck,
      },
      {
        title: 'Mentor Meetings',
        href: '/student/meetings',
        icon: Calendar,
      },
      {
        title: 'Submissions',
        href: '/student/submissions',
        icon: FileText,
      },
    ];
  }

  if (role === 'faculty') {
    return [
      ...baseItems,
      {
        title: 'My Teams',
        href: '/faculty/teams',
        icon: Users,
      },
      {
        title: 'Evaluations',
        href: '/faculty/evaluations',
        icon: ClipboardCheck,
      },
      {
        title: 'Mentor Meetings',
        href: '/faculty/meetings',
        icon: Calendar,
      },
      {
        title: 'Submissions',
        href: '/faculty/submissions',
        icon: FileText,
      },
    ];
  }

  if (role === 'admin') {
    return [
      ...baseItems,
      {
        title: 'Faculty Allocation',
        href: '/admin/faculty',
        icon: Users,
      },
      {
        title: 'Team Management',
        href: '/admin/teams',
        icon: BookOpen,
      },
      {
        title: 'Schedules',
        href: '/admin/schedules',
        icon: Calendar,
      },
      {
        title: 'Reports',
        href: '/admin/reports',
        icon: FileText,
      },
    ];
  }

  return baseItems;
};

export function DashboardSidebar({ role }: DashboardSidebarProps) {
  const pathname = usePathname();
  const navItems = getNavigationItems(role);

  return (
    <div className="hidden md:flex h-[calc(100vh-4rem)] w-64 flex-col border-r bg-muted/40">
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid gap-1 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent',
                  isActive
                    ? 'bg-accent text-accent-foreground font-medium'
                    : 'text-muted-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.title}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
