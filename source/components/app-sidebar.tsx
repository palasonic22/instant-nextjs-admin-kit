'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarRail,
} from '@/components/ui/sidebar'
import {
  IconHome,
  IconUsers,
  IconFileInvoice,
  IconHistory,
  IconSettings,
  IconLogout,
  IconGuitarPick,
  IconScan,
} from '@tabler/icons-react'
import { logout } from '@/lib/actions'

const menuItems = [
  { title: 'Dashboard', href: '/dashboard', icon: IconHome },
  { title: 'Students', href: '/students', icon: IconUsers },
  { title: 'Scan Calendar', href: '/scan', icon: IconScan },
  { title: 'Batches', href: '/batches', icon: IconFileInvoice },
  { title: 'Invoices', href: '/invoices', icon: IconHistory },
  { title: 'Settings', href: '/settings', icon: IconSettings },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-2">
          <IconGuitarPick className="size-6 text-sidebar-accent-foreground" />
          <span className="text-sm font-semibold">Product Name</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <form action={logout}>
              <SidebarMenuButton type="submit" className="text-destructive">
                <IconLogout />
                <span>Logout</span>
              </SidebarMenuButton>
            </form>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
