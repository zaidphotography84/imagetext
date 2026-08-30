export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // La Sidebar globale (root layout) s'applique déjà à toutes les pages,
  // ce layout ne fait que fournir l'espace de contenu du dashboard.
  return <div className="flex-1">{children}</div>;
}
