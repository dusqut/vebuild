import SiteShell from '@/components/layout/SiteShell';

export default function QrGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteShell>
      <div className="bg-slate-950 py-10 text-white">{children}</div>
    </SiteShell>
  );
}
