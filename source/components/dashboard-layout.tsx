'use client'

import * as React from 'react'
import { SidebarProvider } from '@/components/ui/sidebar'

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <SidebarProvider>{children}</SidebarProvider>
}
