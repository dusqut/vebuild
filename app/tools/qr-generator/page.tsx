import SiteShell from '@/components/layout/SiteShell';
import QRCodeGenerator from '@/app/qr-generator/page';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'QR Business Card Generator — Free Tool',
  description:
    'Generate free vCard QR codes and downloadable digital business cards directly in your browser with VeBuild’s QR Generator.',
  path: '/tools/qr-generator',
});

export default function ToolsQrGeneratorPage() {
  return (
    <SiteShell>
      <div className="bg-slate-950 py-10 text-white">
        <QRCodeGenerator />
      </div>
    </SiteShell>
  );
}
