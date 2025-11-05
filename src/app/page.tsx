import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { DashboardClient } from '@/components/dashboard/dashboard-client';
import { getCustomers } from '@/lib/data';

export default function Home() {
  const initialCustomers = getCustomers();

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <DashboardClient initialCustomers={initialCustomers} />
      </SidebarInset>
    </SidebarProvider>
  );
}
