'use client';

import { useState, useRef, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
const countryCodeLookup = require('country-code-lookup');
import ReactCountryFlag from 'react-country-flag';

// Declare grecaptcha for TypeScript
declare global {
  interface Window {
    grecaptcha: any;
  }
}

// Function to test the minimal card download
const testMinimalCardDownload = (name: string, position: string, qrRef: React.RefObject<HTMLDivElement>) => {
  console.log("Test minimal card download function called");
  
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (!ctx) {
    console.error("Couldn't get canvas context");
    return;
  }

  // Set canvas dimensions
  canvas.width = 1050;
  canvas.height = 600;

  // White background with rounded corners
  ctx.fillStyle = 'white';
  ctx.beginPath();
  ctx.roundRect(0, 0, canvas.width, canvas.height, 15);
  ctx.fill();

  // Name
  const nameText = (name || 'TEST USER').toUpperCase();
  ctx.fillStyle = '#2c3e50';
  ctx.font = 'bold 48px Arial';
  ctx.fillText(nameText, 50, canvas.height - 130);

  // Position
  ctx.fillStyle = '#7f8c8d';
  ctx.font = '26px Arial';
  ctx.fillText(position || 'Test Position', 50, canvas.height - 90);

  // QR Code if available
  if (qrRef && qrRef.current) {
    const qrCanvas = qrRef.current.querySelector('canvas');
    if (qrCanvas) {
      const qrSize = 185;
      const qrX = canvas.width - qrSize - 45;
      const qrY = canvas.height - qrSize - 45;
      
      // Draw QR code
      ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);
    }
  }

  // Create download link for the image
  console.log("Creating test card download");
  const image = canvas.toDataURL('image/png');
  const anchor = document.createElement('a');
  anchor.href = image;
  anchor.download = 'test-card.png';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  console.log("Test download completed");
};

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
  const [instagram, setInstagram] = useState('');
  const [twitter, setTwitter] = useState('');
  const [facebook, setFacebook] = useState('');
  const [youtube, setYoutube] = useState('');
  const [tiktok, setTiktok] = useState('');
  const [qrCodeValue, setQrCodeValue] = useState('');
  const qrRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [socialMediaExpanded, setSocialMediaExpanded] = useState(false);
  const [hideSocialMediaOnDarkCard, setHideSocialMediaOnDarkCard] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    if (typeof window !== 'undefined') {
      checkMobile();
      window.addEventListener('resize', checkMobile);
      
      // Check if reCAPTCHA script is loaded
      const checkRecaptcha = () => {
        if (window.grecaptcha && window.grecaptcha.enterprise) {
          console.log('reCAPTCHA Enterprise is loaded and ready');
        } else {
          console.log('reCAPTCHA Enterprise not yet loaded');
          setTimeout(checkRecaptcha, 1000);
        }
      };
      checkRecaptcha();
      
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
    if (instagram) {
      vCard += `\nURL;TYPE=Instagram:https://www.instagram.com/${instagram}`;
    }
    if (twitter) {
      vCard += `\nURL;TYPE=Twitter:https://www.twitter.com/${twitter}`;
    }
    if (facebook) {
      vCard += `\nURL;TYPE=Facebook:https://www.facebook.com/${facebook}`;
    }
    if (youtube) {
      vCard += `\nURL;TYPE=YouTube:https://www.youtube.com/${youtube}`;
    }
    if (tiktok) {
      vCard += `\nURL;TYPE=TikTok:https://www.tiktok.com/@${tiktok}`;
    }
    vCard += `\nADR;TYPE=WORK:;;${address}\nEND:VCARD`;
    return vCard;
  };

  const handleGenerate = async () => {
    try {
      // Check if grecaptcha is loaded
      if (!window.grecaptcha || !window.grecaptcha.enterprise) {
        alert('reCAPTCHA is not loaded yet. Please wait and try again.');
        return;
      }

      console.log('Starting reCAPTCHA verification...');
      await window.grecaptcha.enterprise.ready();
      console.log('reCAPTCHA ready, executing...');
      
      const token = await window.grecaptcha.enterprise.execute('6LeGBY0rAAAAABqoUJ3gqEdOPlJXEN0dJs2ZLpRU', {action: 'QR_GENERATE'});
      console.log('reCAPTCHA token generated:', token ? 'Success' : 'Failed');

      if (!token) {
        alert('Failed to generate reCAPTCHA token. Please try again.');
        return;
      }

      console.log('Sending token for validation...');
      const recaptchaResponse = await fetch('/api/validate-recaptcha', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token, action: 'QR_GENERATE' }),
      });

      const recaptchaData = await recaptchaResponse.json();
      console.log('reCAPTCHA validation response:', recaptchaData);

      if (recaptchaData.success) {
        console.log('reCAPTCHA validation successful, generating QR code...');
        const vCardData = generateVCard();
        setQrCodeValue(vCardData);
      } else {
        alert(`reCAPTCHA validation failed: ${recaptchaData.message || 'Unknown error'}`);
      }
    } catch (error) {
      alert('An error occurred while validating reCAPTCHA.');
      console.error('reCAPTCHA Error:', error);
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

    // Add subtle shadow effect to the card
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 3;
    
    // Dark background with rounded corners
    ctx.fillStyle = '#2c2c2c';
    ctx.beginPath();
    ctx.roundRect(0, 0, canvas.width, canvas.height, 15);
    ctx.fill();
    
    // Reset shadow for content
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    // Clip all subsequent drawing to the rounded rectangle
    ctx.clip();
    
    // Company branding area (left side) - blue accent bar as per reference
    ctx.fillStyle = '#007bff';
    ctx.fillRect(0, 0, 60, canvas.height); // Reduced from 120 to 60 (half width)

    // Personal information (main area)
    const leftMargin = 90; // Reduced margin to account for narrower blue bar
    const rightMargin = 200; // Space for QR code
    const availableWidth = canvas.width - leftMargin - rightMargin;
    let yPosition = 80;
    const lineHeight = 48; // Increased line height for larger fonts

    ctx.fillStyle = 'white';
    ctx.textAlign = 'left';

    // Name - larger and bold to match reference image
    const nameText = name || 'Ravindu De Zoysa';
    let fontSize = 42; // Increased font size from 38 to 42
    ctx.font = `bold ${fontSize}px Arial`;
    while (ctx.measureText(nameText).width > availableWidth && fontSize > 32) {
      fontSize -= 1;
      ctx.font = `bold ${fontSize}px Arial`;
    }
    ctx.fillText(nameText, leftMargin, yPosition);
    yPosition += lineHeight + 10;

    // Position
    ctx.font = '26px Arial'; // Increased font size from 24 to 26
    ctx.fillStyle = '#cccccc';
    const positionText = position || 'Engineer';
    ctx.fillText(positionText, leftMargin, yPosition);
    yPosition += lineHeight;

    // Contact details - larger font size
    ctx.font = '24px Arial'; // Increased from 22px to 24px
    ctx.fillStyle = 'white';
    
    if (phone && countryCode) {
      ctx.fillText(`📞 +${countryCode} ${phone}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (email) {
      let emailText = email;
      if (ctx.measureText(emailText).width > availableWidth) {
        while (ctx.measureText(emailText + '...').width > availableWidth && emailText.length > 10) {
          emailText = emailText.slice(0, -1);
        }
        emailText += '...';
      }
      ctx.fillText(`✉️ ${emailText}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (website) {
      let websiteText = website.replace(/^https?:\/\//, '').replace(/\/$/, '');
      if (ctx.measureText(websiteText).width > availableWidth) {
        while (ctx.measureText(websiteText + '...').width > availableWidth && websiteText.length > 10) {
          websiteText = websiteText.slice(0, -1);
        }
        websiteText += '...';
      }
      ctx.fillText(`🌐 ${websiteText}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (linkedin) {
      ctx.fillText(`💼 linkedin.com/in/${linkedin}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    // Social Media Links (conditionally shown)
    if (!hideSocialMediaOnDarkCard) {
      if (instagram) {
        ctx.fillText(`📷 instagram.com/${instagram}`, leftMargin, yPosition);
        yPosition += lineHeight - 5;
      }

      if (twitter) {
        ctx.fillText(`🐦 twitter.com/${twitter}`, leftMargin, yPosition);
        yPosition += lineHeight - 5;
      }

      if (facebook) {
        ctx.fillText(`📘 facebook.com/${facebook}`, leftMargin, yPosition);
        yPosition += lineHeight - 5;
      }

      if (youtube) {
        ctx.fillText(`🎬 youtube.com/${youtube}`, leftMargin, yPosition);
        yPosition += lineHeight - 5;
      }

      if (tiktok) {
        ctx.fillText(`🎵 tiktok.com/@${tiktok}`, leftMargin, yPosition);
        yPosition += lineHeight - 5;
      }
    }

    if (address) {
      ctx.font = '22px Arial'; // Increased from 20px to 22px
      ctx.fillStyle = '#cccccc';
      const words = address.split(' ');
      let line = '';
      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        if (ctx.measureText(`📍 ${testLine}`).width > availableWidth && line !== '') {
          ctx.fillText(`📍 ${line.trim()}`, leftMargin, yPosition);
          yPosition += 30; // Increased from 28 to 30
          line = words[i] + ' ';
        } else {
          line = testLine;
        }
      }
      if (line.trim()) {
        ctx.fillText(`📍 ${line.trim()}`, leftMargin, yPosition);
      }
    }

    // Add QR code - positioned like in your image
    if (qrRef.current) {
      const qrCanvas = qrRef.current.querySelector('canvas');
      if (qrCanvas) {
        const qrSize = 180; // Slightly larger QR code
        const qrX = canvas.width - qrSize - 40;
        const qrY = canvas.height - qrSize - 40;
        
        // QR code background with rounded corners
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.roundRect(qrX - 10, qrY - 25, qrSize + 20, qrSize + 35, 8);
        ctx.fill();
        
        // "Scan for Contact" label
        ctx.fillStyle = 'black';
        ctx.font = '14px Arial'; // Slightly larger text
        ctx.textAlign = 'center';
        ctx.fillText('Scan for Contact', qrX + qrSize/2, qrY - 8);
        
        // Draw QR code
        ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);
      }
    }

    // Download the business card
    const image = canvas.toDataURL('image/png');
    const anchor = document.createElement('a');
    anchor.href = image;
    anchor.download = 'digital-business-card-dark.png';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handlePreviewBusinessCard = (): string | undefined => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return undefined;

    // Set canvas dimensions (standard business card ratio)
    canvas.width = 1050; // 3.5 inches at 300 DPI
    canvas.height = 600;  // 2 inches at 300 DPI

    // Add subtle shadow effect to the card
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 3;
    
    // Dark background with rounded corners
    ctx.fillStyle = '#2c2c2c';
    ctx.beginPath();
    ctx.roundRect(0, 0, canvas.width, canvas.height, 15);
    ctx.fill();
    
    // Reset shadow for content
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    // Clip all subsequent drawing to the rounded rectangle
    ctx.clip();
    
    // Company branding area (left side) - blue accent bar as per reference
    ctx.fillStyle = '#007bff';
    ctx.fillRect(0, 0, 60, canvas.height); // Reduced from 120 to 60 (half width)

    // Personal information (main area)
    const leftMargin = 90; // Reduced margin to account for narrower blue bar
    const rightMargin = 200; // Space for QR code
    const availableWidth = canvas.width - leftMargin - rightMargin;
    let yPosition = 80;
    const lineHeight = 48; // Increased line height for larger fonts

    ctx.fillStyle = 'white';
    ctx.textAlign = 'left';

    // Name - larger and bold to match reference image
    const nameText = name || 'Ravindu De Zoysa';
    let fontSize = 42; // Increased font size from 38 to 42
    ctx.font = `bold ${fontSize}px Arial`;
    while (ctx.measureText(nameText).width > availableWidth && fontSize > 32) {
      fontSize -= 1;
      ctx.font = `bold ${fontSize}px Arial`;
    }
    ctx.fillText(nameText, leftMargin, yPosition);
    yPosition += lineHeight + 10;

    // Position
    ctx.font = '26px Arial'; // Increased font size from 24 to 26
    ctx.fillStyle = '#cccccc';
    const positionText = position || 'Engineer';
    ctx.fillText(positionText, leftMargin, yPosition);
    yPosition += lineHeight;

    // Contact details - larger font size
    ctx.font = '24px Arial'; // Increased from 22px to 24px
    ctx.fillStyle = 'white';
    
    if (phone && countryCode) {
      ctx.fillText(`📞 +${countryCode} ${phone}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (email) {
      let emailText = email;
      if (ctx.measureText(emailText).width > availableWidth) {
        while (ctx.measureText(emailText + '...').width > availableWidth && emailText.length > 10) {
          emailText = emailText.slice(0, -1);
        }
        emailText += '...';
      }
      ctx.fillText(`✉️ ${emailText}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (website) {
      let websiteText = website.replace(/^https?:\/\//, '').replace(/\/$/, '');
      if (ctx.measureText(websiteText).width > availableWidth) {
        while (ctx.measureText(websiteText + '...').width > availableWidth && websiteText.length > 10) {
          websiteText = websiteText.slice(0, -1);
        }
        websiteText += '...';
      }
      ctx.fillText(`🌐 ${websiteText}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (linkedin) {
      ctx.fillText(`💼 linkedin.com/in/${linkedin}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    // Social Media Links (conditionally shown)
    if (!hideSocialMediaOnDarkCard) {
      if (instagram) {
        ctx.fillText(`📷 instagram.com/${instagram}`, leftMargin, yPosition);
        yPosition += lineHeight - 5;
      }

      if (twitter) {
        ctx.fillText(`🐦 twitter.com/${twitter}`, leftMargin, yPosition);
        yPosition += lineHeight - 5;
      }

      if (facebook) {
        ctx.fillText(`📘 facebook.com/${facebook}`, leftMargin, yPosition);
        yPosition += lineHeight - 5;
      }

      if (youtube) {
        ctx.fillText(`🎬 youtube.com/${youtube}`, leftMargin, yPosition);
        yPosition += lineHeight - 5;
      }

      if (tiktok) {
        ctx.fillText(`🎵 tiktok.com/@${tiktok}`, leftMargin, yPosition);
        yPosition += lineHeight - 5;
      }
    }

    if (address) {
      ctx.font = '22px Arial'; // Increased from 20px to 22px
      ctx.fillStyle = '#cccccc';
      const words = address.split(' ');
      let line = '';
      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        if (ctx.measureText(`📍 ${testLine}`).width > availableWidth && line !== '') {
          ctx.fillText(`📍 ${line.trim()}`, leftMargin, yPosition);
          yPosition += 30; // Increased from 28 to 30
          line = words[i] + ' ';
        } else {
          line = testLine;
        }
      }
      if (line.trim()) {
        ctx.fillText(`📍 ${line.trim()}`, leftMargin, yPosition);
      }
    }

    // Add QR code - positioned like in your image
    if (qrRef.current) {
      const qrCanvas = qrRef.current.querySelector('canvas');
      if (qrCanvas) {
        const qrSize = 180; // Slightly larger QR code
        const qrX = canvas.width - qrSize - 40;
        const qrY = canvas.height - qrSize - 40;
        
        // QR code background with rounded corners
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.roundRect(qrX - 10, qrY - 25, qrSize + 20, qrSize + 35, 8);
        ctx.fill();
        
        // "Scan for Contact" label
        ctx.fillStyle = 'black';
        ctx.font = '14px Arial'; // Slightly larger text
        ctx.textAlign = 'center';
        ctx.fillText('Scan for Contact', qrX + qrSize/2, qrY - 8);
        
        // Draw QR code
        ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);
      }
    }

    // Return the preview image
    return canvas.toDataURL('image/png');
  };

  const handleDownloadBusinessCardV2 = () => {
    console.log("Starting minimal card download...");
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      console.error("Couldn't get canvas context");
      return;
    }

    // Set canvas dimensions to match the reference card ratio more closely
    canvas.width = 1050; // 3.5 inches at 300 DPI
    canvas.height = 600;  // 2 inches at 300 DPI

    // Add subtle shadow effect to the card
    ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    
    // White background with rounded corners
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.roundRect(0, 0, canvas.width, canvas.height, 15);
    ctx.fill();
    
    // Reset shadow for content drawing
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    // Clip all subsequent drawing to the rounded rectangle
    ctx.clip();
    
    // Create subtle gradient shading on the card
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, 'rgba(245, 245, 245, 1)');
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(1, 'rgba(248, 248, 248, 1)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Create geometric pattern that fades from right to left
    const drawGeometricPattern = () => {
      const patternWidth = canvas.width;
      const patternHeight = 300;
      
      // Draw triangular pattern that fades from right to left
      for (let i = 0; i < 40; i++) {
        for (let j = 0; j < 15; j++) {
          const x = i * 28;
          const y = j * 20;
          const size = 12;
          
          // Calculate horizontal position ratio (1.0 at right edge, 0.0 at left edge)
          const horizontalPosition = x / patternWidth;
          
          // Apply power curve for smoother fade (adjust power for fade intensity)
          // Higher power = more dramatic fade from right to left
          const fadePower = 2.5; // Strong right-to-left fade
          let opacity = Math.pow(horizontalPosition, fadePower) * 0.65;
          
          // Add slight vertical variation to make it look more natural
          opacity *= 1 - Math.abs(0.5 - (y / patternHeight)) * 0.4;
          
          if (opacity > 0.02 && x < patternWidth && y < patternHeight) {
            ctx.fillStyle = `rgba(100, 180, 255, ${opacity})`;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + size, y + size);
            ctx.lineTo(x, y + size);
            ctx.closePath();
            ctx.fill();
          }
        }
      }

      // Add dots pattern that also fades from right to left
      for (let i = 0; i < 250; i++) {
        const x = Math.random() * patternWidth;
        const y = Math.random() * patternHeight;
        const radius = Math.random() * 2 + 0.5;
        
        // Calculate horizontal position ratio (1.0 at right edge, 0.0 at left edge)
        const horizontalPosition = x / patternWidth;
        
        // Apply power curve for smoother fade from right to left
        const fadePower = 2.8; // Even stronger fade for dots
        let opacity = Math.pow(horizontalPosition, fadePower) * 0.55;
        
        // Add slight vertical variation
        opacity *= 1 - Math.abs(0.5 - (y / patternHeight)) * 0.3;
        
        if (opacity > 0.01) {
          ctx.fillStyle = `rgba(100, 180, 255, ${opacity})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    drawGeometricPattern();

    // NFC symbol (top left) - with smaller N relative to ))
    ctx.fillStyle = '#2c3e50';
    ctx.textAlign = 'left';
    
    // Draw smaller "N"
    ctx.font = 'bold 16px Arial';
    ctx.fillText('N', 50, 60);
    
    // Draw larger "))" 
    ctx.font = 'bold 24px Arial';
    const nWidth = ctx.measureText('N').width;
    ctx.fillText('))', 50 + nWidth + 3, 60);

    // Name and position positioning - moved much lower like in reference
    const nameText = (name || 'DILMY RANAWEERA').toUpperCase();
    ctx.fillStyle = '#2c3e50';
    
    // Start with large font size like in reference
    let nameFontSize = 48;
    ctx.font = `bold ${nameFontSize}px Arial`;
    
    // Adjust font size if name is too long (but keep it large)
    const maxNameWidth = 650; // Allow more space for name
    while (ctx.measureText(nameText).width > maxNameWidth && nameFontSize > 32) {
      nameFontSize -= 2;
      ctx.font = `bold ${nameFontSize}px Arial`;
    }
    
    // Position name much lower (closer to bottom like in reference)
    const nameY = canvas.height - 130; // Even lower positioning
    ctx.fillText(nameText, 50, nameY);

    // Position/Title directly below name (like reference)
    ctx.fillStyle = '#7f8c8d';
    ctx.font = '26px Arial'; // Even larger font for position
    const positionText = position || 'Entrepreneur';
    ctx.fillText(positionText, 50, nameY + 40);

    // QR Code positioning - larger size and better positioned
    if (qrRef.current) {
      const qrCanvas = qrRef.current.querySelector('canvas');
      if (qrCanvas) {
        const qrSize = 185; // Increased QR code size even more
        const qrX = canvas.width - qrSize - 45; // Adjusted margin
        const qrY = canvas.height - qrSize - 45; // Adjusted margin
        
        // QR code with rounded border like in reference
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16, 8);
        ctx.stroke();
        
        // White background for QR
        ctx.fillStyle = 'white';
        ctx.fill();
        
        // Draw QR code
        ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);
      }
    }

    // Remove all contact details, company info, and address as they're not in the reference
    // Keep only name, position, NFC symbol, QR code, and patterns

    // VeBuild watermark (very subtle, bottom left)
    ctx.fillStyle = 'rgba(149, 165, 166, 0.3)';
    ctx.font = '10px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('Powered by VeBuild', 50, canvas.height - 15);

    // Subtle border with rounded corners (very light like in reference)
    ctx.strokeStyle = '#f5f5f5';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(0.5, 0.5, canvas.width - 1, canvas.height - 1, 15);
    ctx.stroke();

    // Create download link for the image
    const image = canvas.toDataURL('image/png');
    const anchor = document.createElement('a');
    anchor.href = image;
    anchor.download = 'digital-business-card-minimal.png';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handlePreviewBusinessCardV2 = (): string | undefined => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return undefined;

    // Set canvas dimensions to match the reference card ratio more closely
    canvas.width = 1050; // 3.5 inches at 300 DPI
    canvas.height = 600;  // 2 inches at 300 DPI

    // Add subtle shadow effect to the card
    ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    
    // White background with rounded corners
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.roundRect(0, 0, canvas.width, canvas.height, 15);
    ctx.fill();
    
    // Reset shadow for content drawing
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    // Clip all subsequent drawing to the rounded rectangle
    ctx.clip();
    
    // Create subtle gradient shading on the card
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, 'rgba(245, 245, 245, 1)');
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(1, 'rgba(248, 248, 248, 1)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Create geometric pattern that fades from right to left
    const drawGeometricPattern = () => {
      const patternWidth = canvas.width;
      const patternHeight = 300;
      
      // Draw triangular pattern that fades from right to left
      for (let i = 0; i < 40; i++) {
        for (let j = 0; j < 15; j++) {
          const x = i * 28;
          const y = j * 20;
          const size = 12;
          
          // Calculate horizontal position ratio (1.0 at right edge, 0.0 at left edge)
          const horizontalPosition = x / patternWidth;
          
          // Apply power curve for smoother fade (adjust power for fade intensity)
          // Higher power = more dramatic fade from right to left
          const fadePower = 2.5; // Strong right-to-left fade
          let opacity = Math.pow(horizontalPosition, fadePower) * 0.65;
          
          // Add slight vertical variation to make it look more natural
          opacity *= 1 - Math.abs(0.5 - (y / patternHeight)) * 0.4;
          
          if (opacity > 0.02 && x < patternWidth && y < patternHeight) {
            ctx.fillStyle = `rgba(100, 180, 255, ${opacity})`;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + size, y + size);
            ctx.lineTo(x, y + size);
            ctx.closePath();
            ctx.fill();
          }
        }
      }

      // Add dots pattern that also fades from right to left
      for (let i = 0; i < 250; i++) {
        const x = Math.random() * patternWidth;
        const y = Math.random() * patternHeight;
        const radius = Math.random() * 2 + 0.5;
        
        // Calculate horizontal position ratio (1.0 at right edge, 0.0 at left edge)
        const horizontalPosition = x / patternWidth;
        
        // Apply power curve for smoother fade from right to left
        const fadePower = 2.8; // Even stronger fade for dots
        let opacity = Math.pow(horizontalPosition, fadePower) * 0.55;
        
        // Add slight vertical variation
        opacity *= 1 - Math.abs(0.5 - (y / patternHeight)) * 0.3;
        
        if (opacity > 0.01) {
          ctx.fillStyle = `rgba(100, 180, 255, ${opacity})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    drawGeometricPattern();

    // NFC symbol (top left) - with smaller N relative to ))
    ctx.fillStyle = '#2c3e50';
    ctx.textAlign = 'left';
    
    // Draw smaller "N"
    ctx.font = 'bold 16px Arial';
    ctx.fillText('N', 50, 60);
    
    // Draw larger "))" 
    ctx.font = 'bold 24px Arial';
    const nWidth = ctx.measureText('N').width;
    ctx.fillText('))', 50 + nWidth + 3, 60);

    // Name and position positioning - moved much lower like in reference
    const nameText = (name || 'DILMY RANAWEERA').toUpperCase();
    ctx.fillStyle = '#2c3e50';
    
    // Start with large font size like in reference
    let nameFontSize = 48;
    ctx.font = `bold ${nameFontSize}px Arial`;
    
    // Adjust font size if name is too long (but keep it large)
    const maxNameWidth = 650; // Allow more space for name
    while (ctx.measureText(nameText).width > maxNameWidth && nameFontSize > 32) {
      nameFontSize -= 2;
      ctx.font = `bold ${nameFontSize}px Arial`;
    }
    
    // Position name much lower (closer to bottom like in reference)
    const nameY = canvas.height - 130; // Even lower positioning
    ctx.fillText(nameText, 50, nameY);

    // Position/Title directly below name (like reference)
    ctx.fillStyle = '#7f8c8d';
    ctx.font = '26px Arial'; // Even larger font for position
    const positionText = position || 'Entrepreneur';
    ctx.fillText(positionText, 50, nameY + 40);

    // QR Code positioning - larger size and better positioned
    if (qrRef.current) {
      const qrCanvas = qrRef.current.querySelector('canvas');
      if (qrCanvas) {
        const qrSize = 185; // Increased QR code size even more
        const qrX = canvas.width - qrSize - 45; // Adjusted margin
        const qrY = canvas.height - qrSize - 45; // Adjusted margin
        
        // QR code with rounded border like in reference
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16, 8);
        ctx.stroke();
        
        // White background for QR
        ctx.fillStyle = 'white';
        ctx.fill();
        
        // Draw QR code
        ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);
      }
    }

    // VeBuild watermark (very subtle, bottom left)
    ctx.fillStyle = 'rgba(149, 165, 166, 0.3)';
    ctx.font = '10px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('Powered by VeBuild', 50, canvas.height - 15);

    // Subtle border with rounded corners (very light like in reference)
    ctx.strokeStyle = '#f5f5f5';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(0.5, 0.5, canvas.width - 1, canvas.height - 1, 15);
    ctx.stroke();

    // Return the preview image
    return canvas.toDataURL('image/png');
  };

  // The correct implementation for downloading the minimal card
  const downloadMinimalCard = () => {
    console.log("Starting minimal card download with proper implementation");
    
    // Make sure a QR code has been generated
    if (!qrCodeValue) {
      alert('Please generate a QR code first.');
      return;
    }

    try {
      // Use the preview function to get the image data URL
      const imageDataUrl = handlePreviewBusinessCardV2();
      
      // Check if we got a valid image data URL
      if (!imageDataUrl) {
        throw new Error("Failed to generate card image");
      }
      
      // Create and trigger download
      const anchor = document.createElement('a');
      anchor.href = imageDataUrl;
      anchor.download = 'digital-business-card-minimal.png';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      console.log("Minimal card download completed successfully");
    } catch (error) {
      console.error("Error downloading minimal business card:", error);
      alert("There was a problem downloading your minimal business card. Please try again.");
    }
  };

  return (
    <div style={{ padding: isMobile ? '6rem 1rem 2rem 1rem' : '6rem 2rem 2rem 2rem', maxWidth: '1000px', margin: 'auto', color: 'white' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: isMobile ? '2.0rem' : '2.2rem', fontWeight: 'bold' }}>Digital Business Card Generator</h1>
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
                placeholder="94"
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
          
          {/* Social Media Section */}
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#ccc' }}>Social Media (Optional)</h3>
              <button
                type="button"
                onClick={() => setSocialMediaExpanded(!socialMediaExpanded)}
                style={{
                  background: 'none',
                  border: '1px solid #444',
                  borderRadius: '4px',
                  color: '#ccc',
                  cursor: 'pointer',
                  padding: '0.25rem 0.5rem',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                {socialMediaExpanded ? '▼ Collapse' : '▶ Expand'}
              </button>
            </div>
            
            {socialMediaExpanded && (
              <div>
                {/* Instagram Input Group */}
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ ...inputStyle, borderRight: 'none', borderTopRightRadius: 0, borderBottomRightRadius: 0, width: 'auto', whiteSpace: 'nowrap', backgroundColor: '#333' }}>📷 instagram.com/</span>
                  <input
                    type="text"
                    placeholder="your-handle"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    style={{ ...inputStyle, borderLeft: 'none', borderTopLeftRadius: 0, borderBottomLeftRadius: 0, flex: 1 }}
                  />
                </div>

                {/* Twitter Input Group */}
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ ...inputStyle, borderRight: 'none', borderTopRightRadius: 0, borderBottomRightRadius: 0, width: 'auto', whiteSpace: 'nowrap', backgroundColor: '#333' }}>🐦 twitter.com/</span>
                  <input
                    type="text"
                    placeholder="your-handle"
                    value={twitter}
                    onChange={(e) => setTwitter(e.target.value)}
                    style={{ ...inputStyle, borderLeft: 'none', borderTopLeftRadius: 0, borderBottomLeftRadius: 0, flex: 1 }}
                  />
                </div>

                {/* Facebook Input Group */}
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ ...inputStyle, borderRight: 'none', borderTopRightRadius: 0, borderBottomRightRadius: 0, width: 'auto', whiteSpace: 'nowrap', backgroundColor: '#333' }}>📘 facebook.com/</span>
                  <input
                    type="text"
                    placeholder="your-page"
                    value={facebook}
                    onChange={(e) => setFacebook(e.target.value)}
                    style={{ ...inputStyle, borderLeft: 'none', borderTopLeftRadius: 0, borderBottomLeftRadius: 0, flex: 1 }}
                  />
                </div>

                {/* YouTube Input Group */}
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ ...inputStyle, borderRight: 'none', borderTopRightRadius: 0, borderBottomRightRadius: 0, width: 'auto', whiteSpace: 'nowrap', backgroundColor: '#333' }}>🎬 youtube.com/</span>
                  <input
                    type="text"
                    placeholder="your-channel"
                    value={youtube}
                    onChange={(e) => setYoutube(e.target.value)}
                    style={{ ...inputStyle, borderLeft: 'none', borderTopLeftRadius: 0, borderBottomLeftRadius: 0, flex: 1 }}
                  />
                </div>

                {/* TikTok Input Group */}
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ ...inputStyle, borderRight: 'none', borderTopRightRadius: 0, borderBottomRightRadius: 0, width: 'auto', whiteSpace: 'nowrap', backgroundColor: '#333' }}>🎵 tiktok.com/@</span>
                  <input
                    type="text"
                    placeholder="your-username"
                    value={tiktok}
                    onChange={(e) => setTiktok(e.target.value)}
                    style={{ ...inputStyle, borderLeft: 'none', borderTopLeftRadius: 0, borderBottomLeftRadius: 0, flex: 1 }}
                  />
                </div>
              </div>
            )}
          </div>
          
          {/* Dark Card Social Media Option */}
          <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#2a2a2a', borderRadius: '8px', border: '1px solid #444' }}>
            <label style={{ display: 'flex', alignItems: 'center', color: 'white', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={hideSocialMediaOnDarkCard}
                onChange={(e) => setHideSocialMediaOnDarkCard(e.target.checked)}
                style={{ marginRight: '0.5rem', transform: 'scale(1.2)' }}
              />
              <span style={{ fontSize: '0.9rem' }}>
                💳 Hide Social Media on Dark Card
                <div style={{ fontSize: '0.8rem', color: '#aaa', marginTop: '0.2rem' }}>
                  When checked, social media handles won't be shown on the Dark Card (but will still be in the QR code)
                </div>
              </span>
            </label>
          </div>
          
          <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#2a2a2a', borderRadius: '8px', border: '1px solid #444' }}>
            <p style={{ fontSize: '0.85rem', color: '#aaa', margin: 0, lineHeight: '1.4' }}>
              🔒 This site is protected by reCAPTCHA and the Google{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#00aaff', textDecoration: 'none' }}>
                Privacy Policy
              </a>{' '}
              and{' '}
              <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" style={{ color: '#00aaff', textDecoration: 'none' }}>
                Terms of Service
              </a>{' '}
              apply.
            </p>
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
              <div style={{ textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <QRCodeCanvas value={qrCodeValue} size={isMobile ? 192 : 256} style={{ maxWidth: '100%', height: 'auto', margin: '0 auto' }} />
                
                {/* Business Card Previews */}
                <div style={{ marginTop: '2rem', display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '1rem', width: '100%' }}>
                  {/* Dark Card Preview */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#333', fontSize: '0.9rem' }}>Dark Card Preview</h4>
                    <div style={{ border: '2px solid #ddd', borderRadius: '8px', padding: '0.5rem', backgroundColor: '#f9f9f9' }}>
                      <img 
                        src={handlePreviewBusinessCard()} 
                        alt="Dark Business Card Preview" 
                        style={{ 
                          maxWidth: isMobile ? '200px' : '180px', 
                          height: 'auto',
                          borderRadius: '4px'
                        }} 
                      />
                    </div>
                    <button 
                      onClick={() => {
                        console.log("Dark card download button clicked");
                        handleDownloadBusinessCard();
                      }} 
                      style={{ ...buttonStyle, backgroundColor: '#28a745', marginTop: '0.5rem', fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                      💳 Download Dark Card
                    </button>
                  </div>
                  
                  {/* Minimal Card Preview */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#333', fontSize: '0.9rem' }}>Minimal Card Preview</h4>
                    <div style={{ border: '2px solid #ddd', borderRadius: '8px', padding: '0.5rem', backgroundColor: '#f9f9f9' }}>
                      <img 
                        src={handlePreviewBusinessCardV2()} 
                        alt="Minimal Business Card Preview" 
                        style={{ 
                          maxWidth: isMobile ? '200px' : '180px', 
                          height: 'auto',
                          borderRadius: '4px'
                        }} 
                      />
                    </div>
                    <button 
                      onClick={() => {
                        console.log("Minimal card download button clicked");
                        // Call our fixed download function
                        downloadMinimalCard();
                      }} 
                      style={{ ...buttonStyle, backgroundColor: '#6c757d', marginTop: '0.5rem', fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                      🎨 Download Minimal Card
                    </button>
                  </div>
                </div>
                
                {/* QR Code Download */}
                <div style={{ marginTop: '1.5rem', width: '100%' }}>
                  <button onClick={handleDownload} style={{ ...buttonStyle, backgroundColor: '#007bff' }}>
                    📱 Download QR Code Only
                  </button>
                </div>
                
                <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666', textAlign: 'center' }}>
                  QR Code contains your contact info as vCard format.<br/>
                  Dark version: Professional with blue accent<br/>
                  Minimal version: Clean white design with geometric patterns
                </p>
              </div>
            ) : (
              <p style={{ padding: '4rem 1rem', textAlign: 'center' }}>Your QR code will appear here once you generate it.</p>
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
