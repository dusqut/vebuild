import { ImageResponse } from 'next/og';

export const alt = 'VeBuild — Digital Solutions, E-Commerce & Business Automation for SMEs in Oman';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '12px',
              backgroundColor: '#1d4ed8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '24px',
            }}
          >
            VB
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '30px', fontWeight: 700 }}>VeBuild</span>
            <span style={{ fontSize: '16px', color: '#94a3b8' }}>
              vebuild.com
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '18px',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              color: '#5eead4',
              fontWeight: 600,
            }}
          >
            Serving Businesses in Oman &amp; Beyond
          </div>
          <div
            style={{
              fontSize: '56px',
              fontWeight: 700,
              lineHeight: 1.12,
              maxWidth: '960px',
            }}
          >
            We Make Businesses Work Smarter.
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#cbd5e1',
              maxWidth: '920px',
              lineHeight: 1.4,
            }}
          >
            Digital Commerce · Business Automation &amp; AI · Digital Marketing · Technology &amp; IT Solutions
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #1e293b',
            paddingTop: '24px',
            fontSize: '18px',
            color: '#94a3b8',
          }}
        >
          <span>Digital Solutions. Smarter Operations. Sustainable Growth.</span>
          <span style={{ color: '#ffffff', fontWeight: 600 }}>projects@vebuild.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
