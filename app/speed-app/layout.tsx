import type { Metadata } from 'next';
import SiteShell from '@/components/layout/SiteShell';

export const metadata: Metadata = {
  title: 'VeBuild Internet Speed Test',
  description:
    'Free internet speed test by VeBuild. Check download speed, upload speed, ping, and jitter.',
};

export default function SpeedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteShell>
      <div className="speed-app-root min-h-screen bg-slate-950 text-white">
        {children}
      </div>
    </SiteShell>
  );
}
