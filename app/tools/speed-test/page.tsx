import SiteShell from '@/components/layout/SiteShell';
import SpeedTestApp from '@/app/speed-app/SpeedTestApp';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Internet Speed Test — Free Tool',
  description:
    'Test your internet download speed, upload speed, ping, and jitter with VeBuild’s browser speed test tool.',
  path: '/tools/speed-test',
});

export default function ToolsSpeedTestPage() {
  return (
    <SiteShell>
      <div className="speed-app-root min-h-screen bg-slate-950 text-white">
        <SpeedTestApp />
      </div>
    </SiteShell>
  );
}
