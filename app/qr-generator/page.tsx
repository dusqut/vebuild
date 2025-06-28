'use client';

import { useState, useRef, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import ReCAPTCHA from 'react-google-recaptcha';

const QRCodeGenerator = () => {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [company, setCompany] = useState('');
  const [countryCode, setCountryCode] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [address, setAddress] = useState('');
  const [qrCodeValue, setQrCodeValue] = useState('');
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const qrRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    if (typeof window !== 'undefined') {
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
    }
  }, []);

  const inputStyle: React.CSSProperties = {
    padding: '0.75rem',
    backgroundColor: '#1a1a1a',
    color: 'white',
    border: '1px solid #444',
    borderRadius: '5px',
    fontSize: '1rem',
  };

  const buttonStyle: React.CSSProperties = {
    marginTop: '1.5rem',
    padding: '0.75rem 1.5rem',
    cursor: 'pointer',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1rem',
    fontWeight: 'bold',
  };

  const generateVCard = () => {
    const fullPhone = `+${countryCode}${phone}`.replace(/[^0-9+]/g, '');
    const vCard = `BEGIN:VCARD
VERSION:3.0
N:${name};;;
FN:${name}
ORG:${company}
TITLE:${position}
TEL;TYPE=WORK,VOICE:${fullPhone}
EMAIL:${email}
URL:${website}
ADR;TYPE=WORK:;;${address}
END:VCARD`;
    return vCard;
  };

  const handleGenerate = async () => {
    if (!recaptchaToken) {
      alert('Please complete the reCAPTCHA challenge.');
      return;
    }

    try {
      const response = await fetch('/api/validate-recaptcha', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token: recaptchaToken }),
      });

      const data = await response.json();

      if (data.success) {
        const vCardData = generateVCard();
        setQrCodeValue(vCardData);
      } else {
        alert(`reCAPTCHA validation failed: ${data.message || 'Unknown error'}`);
      }
    } catch (error) {
      alert('An error occurred while validating reCAPTCHA.');
    }
  };

  const handleDownload = () => {
    if (qrRef.current) {
      const canvas = qrRef.current.querySelector('canvas');
      if (canvas) {
        const image = canvas.toDataURL('image/png');
        const anchor = document.createElement('a');
        anchor.href = image;
        anchor.download = 'business-profile-qr.png';
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
      }
    }
  };

  return (
    <div style={{ padding: '6rem 2rem 2rem 2rem', maxWidth: '800px', margin: 'auto', color: 'white' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>QR Code Business Profile Generator</h1>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '2rem' }}>
        <div>
          <h2 style={{ marginBottom: '1rem' }}>Enter Your Details</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
            <input type="text" placeholder="Position / Title" value={position} onChange={(e) => setPosition(e.target.value)} style={inputStyle} />
            <input type="text" placeholder="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} style={inputStyle} />
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ ...inputStyle, flex: '0 0 40px', textAlign: 'center', paddingLeft: '0', paddingRight: '0' }}>+</span>
                <input
                    type="text"
                    placeholder="1"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value.replace(/[^0-9]/g, ''))}
                    style={{ ...inputStyle, flex: '0 1 60px' }}
                />
                <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                    style={{ ...inputStyle, flex: '1 1 auto' }}
                />
            </div>
            <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
            <input type="url" placeholder="Website URL" value={website} onChange={(e) => setWebsite(e.target.value)} style={inputStyle} />
            <textarea placeholder="Full Address" value={address} onChange={(e) => setAddress(e.target.value)} style={{ ...inputStyle, minHeight: '80px' }} />
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <ReCAPTCHA
              sitekey="6LexxXArAAAAAH9tH9Wlzcj2CC0giST7JJS6KqGF"
              onChange={(token) => setRecaptchaToken(token)}
              theme="dark"
            />
          </div>
          <button onClick={handleGenerate} style={{...buttonStyle, marginTop: '1.5rem'}}>
            Generate QR Code
          </button>
        </div>
        <div>
          <h2 style={{ marginBottom: '1rem' }}>Your QR Code</h2>
          <div ref={qrRef} style={{ background: 'white', color: 'black', border: '1px solid #ccc', padding: '1rem', minHeight: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', borderRadius: '8px' }}>
            {qrCodeValue ? (
              <div style={{ textAlign: 'center' }}>
                <QRCodeCanvas value={qrCodeValue} size={256} />
                <button onClick={handleDownload} style={{ ...buttonStyle, marginTop: '1.5rem' }}>
                  Download QR Code
                </button>
              </div>
            ) : (
              <p>Your QR code will appear here once you generate it.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeGenerator;
