import { AdminSidebar } from "@/components/admin/admin-sidebar"

export const metadata = {
  title: "Administration - ExamNation",
  description: "Panneau d'administration de la plateforme ExamNation.",
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 overflow-auto bg-background">{children}</main>
    </div>
  )
}
