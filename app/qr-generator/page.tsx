'use client';

import { useState, useRef, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import ReCAPTCHA from 'react-google-recaptcha';
const countryCodeLookup = require('country-code-lookup');
import ReactCountryFlag from 'react-country-flag';

const QRCodeGenerator = () => {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [company, setCompany] = useState('');
  const [countryCode, setCountryCode] = useState('');
  const [countryIso, setCountryIso] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [linkedin, setLinkedin] = useState('');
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

  const handleCountryCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const code = e.target.value.replace(/[^0-9]/g, '');
    setCountryCode(code);
    const countries = countryCodeLookup.byCallingCode(code);
    if (countries && countries.length > 0 && countries[0].iso2) {
      setCountryIso(countries[0].iso2);
    } else {
      setCountryIso('');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#1a1a1a',
    color: 'white',
    border: '1px solid #444',
    borderRadius: '5px',
    fontSize: '1rem',
    boxSizing: 'border-box',
  };

  const buttonStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem 1.5rem',
    cursor: 'pointer',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1rem',
    fontWeight: 'bold',
    boxSizing: 'border-box',
  };

  const generateVCard = () => {
    const fullPhone = `+${countryCode}${phone}`.replace(/[^0-9+]/g, '');
    let vCard = `BEGIN:VCARD
VERSION:3.0
N:${name};;;
FN:${name}
ORG:${company}
TITLE:${position}
TEL;TYPE=WORK,VOICE:${fullPhone}
EMAIL:${email}
URL:${website}`;
    if (linkedin) {
      vCard += `\nURL;TYPE=LinkedIn:https://www.linkedin.com/in/${linkedin}`;
    }
    vCard += `\nADR;TYPE=WORK:;;${address}\nEND:VCARD`;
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

  const handleDownloadBusinessCard = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    // Set canvas dimensions (standard business card ratio)
    canvas.width = 1050; // 3.5 inches at 300 DPI
    canvas.height = 600;  // 2 inches at 300 DPI

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#1a1a1a');
    gradient.addColorStop(1, '#2d2d2d');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add subtle pattern/texture
    ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
    for (let i = 0; i < canvas.width; i += 20) {
      for (let j = 0; j < canvas.height; j += 20) {
        ctx.fillRect(i, j, 1, 1);
      }
    }

    // Company branding area (left side)
    ctx.fillStyle = '#007bff';
    ctx.fillRect(0, 0, 300, canvas.height);

    // Company name
    ctx.fillStyle = 'white';
    ctx.font = 'bold 36px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(company || 'Your Company', 150, 100);

    // VeBuild watermark
    ctx.font = '14px Arial';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillText('Powered by VeBuild', 150, 580);

    // Personal information (right side)
    const leftMargin = 340;
    let yPosition = 80;
    const lineHeight = 45;

    ctx.fillStyle = 'white';
    ctx.textAlign = 'left';

    // Name
    ctx.font = 'bold 32px Arial';
    ctx.fillText(name || 'Your Name', leftMargin, yPosition);
    yPosition += lineHeight + 10;

    // Position
    ctx.font = '20px Arial';
    ctx.fillStyle = '#cccccc';
    ctx.fillText(position || 'Your Position', leftMargin, yPosition);
    yPosition += lineHeight;

    // Contact details
    ctx.font = '18px Arial';
    ctx.fillStyle = 'white';
    
    if (phone && countryCode) {
      ctx.fillText(`📞 +${countryCode} ${phone}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (email) {
      ctx.fillText(`✉️ ${email}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (website) {
      ctx.fillText(`🌐 ${website}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (linkedin) {
      ctx.fillText(`💼 linkedin.com/in/${linkedin}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (address) {
      ctx.font = '16px Arial';
      ctx.fillStyle = '#cccccc';
      ctx.fillText(`📍 ${address}`, leftMargin, yPosition);
    }

    // Add QR code if available
    if (qrRef.current) {
      const qrCanvas = qrRef.current.querySelector('canvas');
      if (qrCanvas) {
        const qrSize = 120;
        const qrX = canvas.width - qrSize - 40;
        const qrY = canvas.height - qrSize - 40;
        
        // QR code background
        ctx.fillStyle = 'white';
        ctx.fillRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);
        
        // Draw QR code
        ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);
        
        // QR code label
        ctx.fillStyle = 'white';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Scan for vCard', qrX + qrSize/2, qrY - 15);
      }
    }

    // Download the business card
    const image = canvas.toDataURL('image/png');
    const anchor = document.createElement('a');
    anchor.href = image;
    anchor.download = 'digital-business-card.png';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div style={{ padding: isMobile ? '6rem 1rem 2rem 1rem' : '6rem 2rem 2rem 2rem', maxWidth: '1000px', margin: 'auto', color: 'white' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: isMobile ? '2.0rem' : '2.2rem', fontWeight: 'bold' }}>QR Code Business Profile Generator</h1>
      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '2rem' }}>
        
        {/* Form Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Enter Your Details</h2>
          <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
          <input type="text" placeholder="Position / Title" value={position} onChange={(e) => setPosition(e.target.value)} style={inputStyle} />
          <input type="text" placeholder="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} style={inputStyle} />
          
          {/* Phone Input Group */}
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ ...inputStyle, flex: '0 0 40px', textAlign: 'center', padding: '0.75rem 0' }}>+</span>
            <div style={{ position: 'relative', flex: '1 1 70px' }}>
              {countryIso && (
                <ReactCountryFlag
                  countryCode={countryIso}
                  svg
                  style={{
                    position: 'absolute',
                    left: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontSize: '1.5em',
                  }}
                />
              )}
              <input
                type="text"
                placeholder="Country Code"
                value={countryCode}
                onChange={handleCountryCodeChange}
                style={{ ...inputStyle, paddingLeft: countryIso ? '45px' : '0.75rem' }}
              />
            </div>
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
              style={{ ...inputStyle, flex: '2 1 180px' }}
            />
          </div>

          <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
          <input type="url" placeholder="Website URL" value={website} onChange={(e) => setWebsite(e.target.value)} style={inputStyle} />
          
          {/* LinkedIn Input Group */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ ...inputStyle, borderRight: 'none', borderTopRightRadius: 0, borderBottomRightRadius: 0, width: 'auto', whiteSpace: 'nowrap', backgroundColor: '#333' }}>linkedin.com/in/</span>
            <input
              type="text"
              placeholder="your-profile"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              style={{ ...inputStyle, borderLeft: 'none', borderTopLeftRadius: 0, borderBottomLeftRadius: 0, flex: 1 }}
            />
          </div>

          <textarea placeholder="Full Address" value={address} onChange={(e) => setAddress(e.target.value)} style={{ ...inputStyle, minHeight: '80px' }} />
          
          <div style={{ marginTop: '1rem' }}>
            <ReCAPTCHA
              sitekey="6LexxXArAAAAAH9tH9Wlzcj2CC0giST7JJS6KqGF"
              onChange={(token) => setRecaptchaToken(token)}
              theme="dark"
            />
          </div>
          <button onClick={handleGenerate} style={{...buttonStyle, marginTop: '1rem'}}>
            Generate QR Code
          </button>
        </div>

        {/* QR Code Section */}
        <div style={{ marginTop: isMobile ? '2rem' : '0', flex: 1 }}>
          <h2 style={{ marginBottom: '1rem' }}>Your QR Code & Business Card</h2>
          <div ref={qrRef} style={{ background: 'white', color: 'black', border: '1px solid #ccc', padding: '1rem', minHeight: isMobile ? 'auto' : '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', borderRadius: '8px' }}>
            {qrCodeValue ? (
              <div style={{ textAlign: 'center', width: '100%' }}>
                <QRCodeCanvas value={qrCodeValue} size={isMobile ? 192 : 256} style={{ maxWidth: '100%', height: 'auto' }} />
                
                {/* Download Options */}
                <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <button onClick={handleDownload} style={{ ...buttonStyle, backgroundColor: '#007bff' }}>
                    📱 Download QR Code Only
                  </button>
                  <button onClick={handleDownloadBusinessCard} style={{ ...buttonStyle, backgroundColor: '#28a745' }}>
                    💳 Download Complete Business Card
                  </button>
                </div>
                
                <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666', textAlign: 'center' }}>
                  QR Code contains your contact info as vCard format.<br/>
                  Business card includes QR code + professional design.
                </p>
              </div>
            ) : (
              <p style={{ padding: '4rem 1rem' }}>Your QR code will appear here once you generate it.</p>
            )}
          </div>
        </div>
      </div>

      {/* Feedback Section */}
      <div style={{ textAlign: 'center', marginTop: '4rem', padding: '1rem', borderTop: '1px solid #444' }}>
        <p style={{ marginBottom: '0.5rem' }}>Have feedback or suggestions to improve this tool?</p>
        <p>We'd love to hear from you! Email us at <a href="mailto:projects@vebuild.com" style={{ color: '#00aaff', textDecoration: 'underline' }}>projects@vebuild.com</a>.</p>
      </div>
    </div>
  );
};

export default QRCodeGenerator;
