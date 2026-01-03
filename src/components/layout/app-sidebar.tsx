'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Compass,
  FileText,
  Briefcase,
  Users,
  UserCircle,
  LucideIcon,
  BookUser,
  Mic
} from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';

interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
}

const navItems: NavItem[] = [
  { href: '/dashboard', icon: Briefcase, label: 'Job Board' },
  { href: '/internships', icon: BookUser, label: 'Internships' },
  { href: '/resume-analyzer', icon: FileText, label: 'Resume Analyzer' },
  { href: '/mock-interview', icon: Mic, label: 'Mock Interview' },
  { href: '/alumni-network', icon: Users, label: 'Alumni Network' },
  { href: '/profile', icon: UserCircle, label: 'Profile' },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Compass className="size-8 text-primary" />
          <h1 className="text-xl font-headline font-semibold text-sidebar-foreground">
            Career Compass
          </h1>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
         {/* Footer content can go here if needed */}
      </SidebarFooter>
    </>
  );
}
