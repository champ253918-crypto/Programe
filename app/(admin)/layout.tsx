export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <aside className="w-64">Admin Sidebar</aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}