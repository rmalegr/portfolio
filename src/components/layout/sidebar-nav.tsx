'use client';

import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { navLinks } from '@/lib/data';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '../theme-toggle';

export function SidebarNav() {
  const pathname = usePathname();

  // In a single-page app, we can use a client-side solution 
  // to track the active section, but for this simple case,
  // we'll just use the base path.
  const isActive = (href: string) => pathname === href;

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navLinks.map((link) => (
            <SidebarMenuItem key={link.href}>
              <a href={link.href}>
                <SidebarMenuButton
                  isActive={isActive(link.href)}
                  tooltip={link.label}
                >
                  <link.icon />
                  <span>{link.label}</span>
                </SidebarMenuButton>
              </a>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <ThemeToggle />
      </SidebarFooter>
    </>
  );
}
