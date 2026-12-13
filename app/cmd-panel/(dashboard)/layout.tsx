import { requireAdmin } from "@/lib/admin";
import { getUnreadCount } from "@/lib/queries";
import { AdminShell } from "@/components/admin/admin-shell";

export default async function AdminLayout({ children }: LayoutProps<"/cmd-panel">) {
  const [admin, unreadCount] = await Promise.all([requireAdmin(), getUnreadCount()]);

  return (
    <AdminShell email={admin.email} unreadCount={unreadCount}>
      {children}
    </AdminShell>
  );
}
