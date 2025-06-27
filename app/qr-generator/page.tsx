'use client';

import { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

const QRCodeGenerator = () => {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [address, setAddress] = useState('');
  const [qrCodeValue, setQrCodeValue] = useState('');
  const qrRef = useRef<HTMLDivElement>(null);

  const generateVCard = () => {
    const vCard = `BEGIN:VCARD
VERSION:3.0
N:${name};;;
FN:${name}
ORG:${company}
TITLE:${position}
TEL;TYPE=WORK,VOICE:${phone}
EMAIL:${email}
URL:${website}
ADR;TYPE=WORK:;;${address}
END:VCARD`;
    return vCard;
  };

  const handleGenerate = () => {
    const vCardData = generateVCard();
    setQrCodeValue(vCardData);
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
    <div style={{ padding: '2rem', maxWidth: '800px', margin: 'auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>QR Code Business Profile Generator</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div>
          <h2 style={{ marginBottom: '1rem' }}>Enter Your Details</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: '0.5rem' }} />
            <input type="text" placeholder="Position / Title" value={position} onChange={(e) => setPosition(e.target.value)} style={{ padding: '0.5rem' }} />
            <input type="text" placeholder="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} style={{ padding: '0.5rem' }} />
            <input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: '0.5rem' }} />
            <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '0.5rem' }} />
            <input type="url" placeholder="Website URL" value={website} onChange={(e) => setWebsite(e.target.value)} style={{ padding: '0.5rem' }} />
            <textarea placeholder="Full Address" value={address} onChange={(e) => setAddress(e.target.value)} style={{ padding: '0.5rem', minHeight: '80px' }} />
          </div>
          <button onClick={handleGenerate} style={{ marginTop: '1.5rem', padding: '0.75rem 1.5rem', cursor: 'pointer' }}>
            Generate QR Code
          </button>
        </div>
        <div>
          <h2 style={{ marginBottom: '1rem' }}>Your QR Code</h2>
          <div ref={qrRef} style={{ border: '1px solid #ccc', padding: '1rem', minHeight: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            {qrCodeValue ? (
              <div style={{ textAlign: 'center' }}>
                <QRCodeCanvas value={qrCodeValue} size={256} />
                <button onClick={handleDownload} style={{ marginTop: '1.5rem', padding: '0.75rem 1.5rem', cursor: 'pointer' }}>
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
