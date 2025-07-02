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

    // Company branding area (left side) - reduced width
    ctx.fillStyle = '#007bff';
    ctx.fillRect(0, 0, 250, canvas.height);

    // Company name - better positioned
    ctx.fillStyle = 'white';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    const companyText = company || 'Your Company';
    const maxCompanyWidth = 220;
    let fontSize = 28;
    ctx.font = `bold ${fontSize}px Arial`;
    while (ctx.measureText(companyText).width > maxCompanyWidth && fontSize > 18) {
      fontSize -= 2;
      ctx.font = `bold ${fontSize}px Arial`;
    }
    ctx.fillText(companyText, 125, 80);

    // VeBuild watermark - moved up
    ctx.font = '12px Arial';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillText('Powered by VeBuild', 125, 560);

    // Add decorative elements
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(0, 120, 250, 2);
    ctx.fillRect(0, 480, 250, 2);

    // Personal information (right side) - adjusted margins
    const leftMargin = 280;
    const rightMargin = 170; // Space for QR code
    const availableWidth = canvas.width - leftMargin - rightMargin;
    let yPosition = 60;
    const lineHeight = 35;

    ctx.fillStyle = 'white';
    ctx.textAlign = 'left';

    // Name - with dynamic sizing
    const nameText = name || 'Your Name';
    fontSize = 26;
    ctx.font = `bold ${fontSize}px Arial`;
    while (ctx.measureText(nameText).width > availableWidth && fontSize > 18) {
      fontSize -= 1;
      ctx.font = `bold ${fontSize}px Arial`;
    }
    ctx.fillText(nameText, leftMargin, yPosition);
    yPosition += lineHeight + 5;

    // Position
    ctx.font = '18px Arial';
    ctx.fillStyle = '#cccccc';
    const positionText = position || 'Your Position';
    ctx.fillText(positionText, leftMargin, yPosition);
    yPosition += lineHeight;

    // Contact details with better spacing
    ctx.font = '16px Arial';
    ctx.fillStyle = 'white';
    
    if (phone && countryCode) {
      ctx.fillText(`📞 +${countryCode} ${phone}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (email) {
      // Truncate email if too long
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
      // Clean up website URL for display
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

    if (address) {
      ctx.font = '14px Arial';
      ctx.fillStyle = '#cccccc';
      // Wrap address text if too long
      const words = address.split(' ');
      let line = '';
      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        if (ctx.measureText(`📍 ${testLine}`).width > availableWidth && line !== '') {
          ctx.fillText(`📍 ${line.trim()}`, leftMargin, yPosition);
          yPosition += 20;
          line = words[i] + ' ';
        } else {
          line = testLine;
        }
      }
      if (line.trim()) {
        ctx.fillText(`📍 ${line.trim()}`, leftMargin, yPosition);
      }
    }

    // Add QR code if available - better positioned
    if (qrRef.current) {
      const qrCanvas = qrRef.current.querySelector('canvas');
      if (qrCanvas) {
        const qrSize = 140;
        const qrX = canvas.width - qrSize - 30;
        const qrY = (canvas.height - qrSize) / 2;
        
        // QR code background with shadow effect
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16);
        ctx.fillStyle = 'white';
        ctx.fillRect(qrX - 5, qrY - 5, qrSize + 10, qrSize + 10);
        
        // Draw QR code
        ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);
        
        // QR code label
        ctx.fillStyle = 'white';
        ctx.font = '11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Scan for Contact', qrX + qrSize/2, qrY - 12);
      }
    }

    // Add a subtle border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);

    // Download the business card
    const image = canvas.toDataURL('image/png');
    const anchor = document.createElement('a');
    anchor.href = image;
    anchor.download = 'digital-business-card-dark.png';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handlePreviewBusinessCard = () => {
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

    // Company branding area (left side) - reduced width
    ctx.fillStyle = '#007bff';
    ctx.fillRect(0, 0, 250, canvas.height);

    // Company name - better positioned
    ctx.fillStyle = 'white';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    const companyText = company || 'Your Company';
    const maxCompanyWidth = 220;
    let fontSize = 28;
    ctx.font = `bold ${fontSize}px Arial`;
    while (ctx.measureText(companyText).width > maxCompanyWidth && fontSize > 18) {
      fontSize -= 2;
      ctx.font = `bold ${fontSize}px Arial`;
    }
    ctx.fillText(companyText, 125, 80);

    // VeBuild watermark - moved up
    ctx.font = '12px Arial';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillText('Powered by VeBuild', 125, 560);

    // Add decorative elements
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(0, 120, 250, 2);
    ctx.fillRect(0, 480, 250, 2);

    // Personal information (right side) - adjusted margins
    const leftMargin = 280;
    const rightMargin = 170; // Space for QR code
    const availableWidth = canvas.width - leftMargin - rightMargin;
    let yPosition = 60;
    const lineHeight = 35;

    ctx.fillStyle = 'white';
    ctx.textAlign = 'left';

    // Name - with dynamic sizing
    const nameText = name || 'Your Name';
    fontSize = 26;
    ctx.font = `bold ${fontSize}px Arial`;
    while (ctx.measureText(nameText).width > availableWidth && fontSize > 18) {
      fontSize -= 1;
      ctx.font = `bold ${fontSize}px Arial`;
    }
    ctx.fillText(nameText, leftMargin, yPosition);
    yPosition += lineHeight + 5;

    // Position
    ctx.font = '18px Arial';
    ctx.fillStyle = '#cccccc';
    const positionText = position || 'Your Position';
    ctx.fillText(positionText, leftMargin, yPosition);
    yPosition += lineHeight;

    // Contact details with better spacing
    ctx.font = '16px Arial';
    ctx.fillStyle = 'white';
    
    if (phone && countryCode) {
      ctx.fillText(`📞 +${countryCode} ${phone}`, leftMargin, yPosition);
      yPosition += lineHeight - 5;
    }

    if (email) {
      // Truncate email if too long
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
      // Clean up website URL for display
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

    if (address) {
      ctx.font = '14px Arial';
      ctx.fillStyle = '#cccccc';
      // Wrap address text if too long
      const words = address.split(' ');
      let line = '';
      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        if (ctx.measureText(`📍 ${testLine}`).width > availableWidth && line !== '') {
          ctx.fillText(`📍 ${line.trim()}`, leftMargin, yPosition);
          yPosition += 20;
          line = words[i] + ' ';
        } else {
          line = testLine;
        }
      }
      if (line.trim()) {
        ctx.fillText(`📍 ${line.trim()}`, leftMargin, yPosition);
      }
    }

    // Add QR code if available - better positioned
    if (qrRef.current) {
      const qrCanvas = qrRef.current.querySelector('canvas');
      if (qrCanvas) {
        const qrSize = 140;
        const qrX = canvas.width - qrSize - 30;
        const qrY = (canvas.height - qrSize) / 2;
        
        // QR code background with shadow effect
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16);
        ctx.fillStyle = 'white';
        ctx.fillRect(qrX - 5, qrY - 5, qrSize + 10, qrSize + 10);
        
        // Draw QR code
        ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);
        
        // QR code label
        ctx.fillStyle = 'white';
        ctx.font = '11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Scan for Contact', qrX + qrSize/2, qrY - 12);
      }
    }

    // Add a subtle border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);

    // Return the preview image
    return canvas.toDataURL('image/png');
  };

  const handleDownloadBusinessCardV2 = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    // Set canvas dimensions to match the reference card ratio more closely
    canvas.width = 1050; // 3.5 inches at 300 DPI
    canvas.height = 600;  // 2 inches at 300 DPI

    // White background with rounded corners
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.roundRect(0, 0, canvas.width, canvas.height, 15);
    ctx.fill();
    
    // Clip all subsequent drawing to the rounded rectangle
    ctx.clip();

    // Create geometric pattern in top right corner that fades toward center
    const drawGeometricPattern = () => {
      const patternStartX = canvas.width - 400;
      const patternStartY = 0;
      const patternWidth = 400;
      const patternHeight = 300;
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Draw triangular pattern that fades toward the center of the card
      for (let i = 0; i < 30; i++) {
        for (let j = 0; j < 15; j++) {
          const x = patternStartX + i * 14;
          const y = patternStartY + j * 20;
          const size = 12;
          
          // Calculate distance from center of the card (not pattern start)
          const distanceFromCenter = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
          const maxDistance = Math.sqrt(Math.pow(canvas.width / 2, 2) + Math.pow(canvas.height / 2, 2));
          
          // Opacity increases with distance from center (so it fades toward center more dramatically)
          // Patterns should disappear completely by the middle area of the card
          const opacity = Math.min(0.6, 0.01 + (distanceFromCenter / maxDistance) * 0.59);
          
          // Additional check to ensure patterns disappear in the middle area
          const fadeThreshold = maxDistance * 0.6; // Patterns disappear by 60% distance from center
          const finalOpacity = distanceFromCenter < fadeThreshold ? 0 : opacity;
          
          if (finalOpacity > 0.02 && x < canvas.width && y < patternHeight) {
            ctx.fillStyle = `rgba(100, 180, 255, ${finalOpacity})`;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + size, y + size);
            ctx.lineTo(x, y + size);
            ctx.closePath();
            ctx.fill();
          }
        }
      }

      // Add dots pattern that also fades toward center
      for (let i = 0; i < 200; i++) {
        const x = patternStartX + Math.random() * patternWidth;
        const y = patternStartY + Math.random() * patternHeight;
        const radius = Math.random() * 2 + 0.5;
        
        // Calculate distance from center of card
        const distanceFromCenter = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
        const maxDistance = Math.sqrt(Math.pow(canvas.width / 2, 2) + Math.pow(canvas.height / 2, 2));
        
        // Opacity increases with distance from center (more dramatic fade)
        // Dots should also disappear completely by the middle area
        const opacity = Math.min(0.5, 0.005 + (distanceFromCenter / maxDistance) * 0.495);
        
        // Additional check to ensure dots disappear in the middle area  
        const fadeThreshold = maxDistance * 0.6; // Dots disappear by 60% distance from center
        const finalOpacity = distanceFromCenter < fadeThreshold ? 0 : opacity;
        
        if (finalOpacity > 0.01 && x < canvas.width && y < patternHeight) {
          ctx.fillStyle = `rgba(100, 180, 255, ${finalOpacity})`;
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

    // Download the business card
    const image = canvas.toDataURL('image/png');
    const anchor = document.createElement('a');
    anchor.href = image;
    anchor.download = 'digital-business-card-minimal.png';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handlePreviewBusinessCardV2 = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    // Set canvas dimensions to match the reference card ratio more closely
    canvas.width = 1050; // 3.5 inches at 300 DPI
    canvas.height = 600;  // 2 inches at 300 DPI

    // White background with rounded corners
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.roundRect(0, 0, canvas.width, canvas.height, 15);
    ctx.fill();
    
    // Clip all subsequent drawing to the rounded rectangle
    ctx.clip();

    // Create geometric pattern in top right corner that fades toward center
    const drawGeometricPattern = () => {
      const patternStartX = canvas.width - 400;
      const patternStartY = 0;
      const patternWidth = 400;
      const patternHeight = 300;
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Draw triangular pattern that fades toward the center of the card
      for (let i = 0; i < 30; i++) {
        for (let j = 0; j < 15; j++) {
          const x = patternStartX + i * 14;
          const y = patternStartY + j * 20;
          const size = 12;
          
          // Calculate distance from center of the card (not pattern start)
          const distanceFromCenter = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
          const maxDistance = Math.sqrt(Math.pow(canvas.width / 2, 2) + Math.pow(canvas.height / 2, 2));
          
          // Opacity increases with distance from center (so it fades toward center more dramatically)
          // Patterns should disappear completely by the middle area of the card
          const opacity = Math.min(0.6, 0.01 + (distanceFromCenter / maxDistance) * 0.59);
          
          // Additional check to ensure patterns disappear in the middle area
          const fadeThreshold = maxDistance * 0.6; // Patterns disappear by 60% distance from center
          const finalOpacity = distanceFromCenter < fadeThreshold ? 0 : opacity;
          
          if (finalOpacity > 0.02 && x < canvas.width && y < patternHeight) {
            ctx.fillStyle = `rgba(100, 180, 255, ${finalOpacity})`;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + size, y + size);
            ctx.lineTo(x, y + size);
            ctx.closePath();
            ctx.fill();
          }
        }
      }

      // Add dots pattern that also fades toward center
      for (let i = 0; i < 200; i++) {
        const x = patternStartX + Math.random() * patternWidth;
        const y = patternStartY + Math.random() * patternHeight;
        const radius = Math.random() * 2 + 0.5;
        
        // Calculate distance from center of card
        const distanceFromCenter = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
        const maxDistance = Math.sqrt(Math.pow(canvas.width / 2, 2) + Math.pow(canvas.height / 2, 2));
        
        // Opacity increases with distance from center (more dramatic fade)
        // Dots should also disappear completely by the middle area
        const opacity = Math.min(0.5, 0.005 + (distanceFromCenter / maxDistance) * 0.495);
        
        // Additional check to ensure dots disappear in the middle area  
        const fadeThreshold = maxDistance * 0.6; // Dots disappear by 60% distance from center
        const finalOpacity = distanceFromCenter < fadeThreshold ? 0 : opacity;
        
        if (finalOpacity > 0.01 && x < canvas.width && y < patternHeight) {
          ctx.fillStyle = `rgba(100, 180, 255, ${finalOpacity})`;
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

    // Return the preview image
    return canvas.toDataURL('image/png');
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
                    <button onClick={handleDownloadBusinessCard} style={{ ...buttonStyle, backgroundColor: '#28a745', marginTop: '0.5rem', fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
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
                    <button onClick={handleDownloadBusinessCardV2} style={{ ...buttonStyle, backgroundColor: '#6c757d', marginTop: '0.5rem', fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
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
