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
          <h2 style={{ marginBottom: '1rem' }}>Your QR Code</h2>
          <div ref={qrRef} style={{ background: 'white', color: 'black', border: '1px solid #ccc', padding: '1rem', minHeight: isMobile ? 'auto' : '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', borderRadius: '8px' }}>
            {qrCodeValue ? (
              <div style={{ textAlign: 'center', width: '100%' }}>
                <QRCodeCanvas value={qrCodeValue} size={isMobile ? 192 : 256} style={{ maxWidth: '100%', height: 'auto' }} />
                <button onClick={handleDownload} style={{ ...buttonStyle, marginTop: '1.5rem' }}>
                  Download QR Code
                </button>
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
