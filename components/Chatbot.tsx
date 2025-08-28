'use client';

import React, { useState, useEffect, useRef, CSSProperties } from 'react';

interface ChatbotProps {
  initialMessage?: string;
  primaryColor?: string;
}

// Type for styles
type StylesType = {
  [key: string]: React.CSSProperties;
};

const Chatbot: React.FC<ChatbotProps> = ({ 
  initialMessage = 'Hi! How can I assist you?',
  primaryColor = '#000000' 
}) => {
  const [isOpen, setIsOpen] = useState(false);  const [messages, setMessages] = useState<Array<{text: string, isHTML?: boolean, sender: 'user' | 'bot', timestamp: Date}>>([
    { text: initialMessage, sender: 'bot', timestamp: new Date() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of messages when new message is added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Function to handle sending a message
  const handleSendMessage = (event?: React.FormEvent<HTMLFormElement>) => {
    if (event) event.preventDefault();
    
    if (!inputValue.trim()) return;
    
    // Add user message
    const userMessage = { text: inputValue, sender: 'user' as const, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    
    // Simulate bot thinking
    setIsTyping(true);
      // Simulate a response (replace this with your actual API call)
    setTimeout(() => {
      // Initialize variables outside of conditionals to fix scope issues
      let botResponse = 'I\'ll redirect you to our contact page where our team can assist you further. Redirecting in 3 seconds...';
      let shouldRedirect = true;
      let redirectPath = '/contact';
      
      // Check if user is already on the contact page
      const isOnContactPage = typeof window !== 'undefined' && window.location.pathname === '/contact';
      
      const lowerCaseInput = inputValue.toLowerCase();
      
      // Check for simple greetings like "hi" or "hello"
      if (lowerCaseInput.match(/^(hi|hello|hey|greetings|howdy|good (morning|afternoon|evening)|hola)(\s|$|\W)/i) || 
          lowerCaseInput === 'hi' || 
          lowerCaseInput === 'hello' ||
          lowerCaseInput === 'hey') {
        botResponse = 'How can I help you, Sir?';
        shouldRedirect = false; // Don't redirect for simple greetings
      }
      // Check for LLC-related queries
      else if (lowerCaseInput.includes('llc') || 
               lowerCaseInput.includes('limited liability') ||
               lowerCaseInput.includes('company formation') ||
               lowerCaseInput.includes('business formation') ||
               lowerCaseInput.includes('incorporate') ||
               lowerCaseInput.includes('register company') ||
               lowerCaseInput.includes('usa') ||
               lowerCaseInput.includes('business registration')) {
        botResponse = 'I\'ll redirect you to our LLC formation services where you can start your business today. Redirecting in 3 seconds...';
        shouldRedirect = true;
        redirectPath = 'https://llc.vebuild.com';
      }
      // Check for QR-related queries
      else if (lowerCaseInput.includes('qr') || 
               lowerCaseInput.includes('qr code') ||
               lowerCaseInput.includes('generate qr') ||
               lowerCaseInput.includes('qr generator') ||
               lowerCaseInput.includes('create qr') ||
               lowerCaseInput.includes('barcode')) {
        botResponse = 'I\'ll redirect you to our QR code generator where you can create custom QR codes instantly. Redirecting in 3 seconds...';
        shouldRedirect = true;
        redirectPath = 'https://qr.vebuild.com';
      }
      // Check for consultation-related queries
      else if (lowerCaseInput.includes('consultation') ||
               lowerCaseInput.includes('consult') ||
               lowerCaseInput.includes('advice') ||
               lowerCaseInput.includes('guidance') ||
               lowerCaseInput.includes('counseling') ||
               lowerCaseInput.includes('coaching') ||
               lowerCaseInput.includes('mentor') ||
               lowerCaseInput.includes('listening') ||
               lowerCaseInput.includes('listen') ||
               lowerCaseInput.includes('problem') ||
               lowerCaseInput.includes('story') ||
               lowerCaseInput.includes('help with') ||
               lowerCaseInput.includes('talk to someone')) {
        botResponse = 'I\'ll redirect you to our consultation services where you can get personalized advice and guidance. Redirecting in 3 seconds...';
        shouldRedirect = true;
        redirectPath = '/services/consultation';
      }
      // Check for about/team-related queries
      else if (lowerCaseInput.includes('about') || 
          lowerCaseInput.includes('who are you') ||
          lowerCaseInput.includes('team') ||
          lowerCaseInput.includes('company') ||
          lowerCaseInput.includes('people') ||
          lowerCaseInput.includes('staff') ||
          lowerCaseInput.includes('employees') ||
          lowerCaseInput.includes('founders') ||
          lowerCaseInput.includes('about us')) {
        botResponse = 'I\'ll take you to our about page where you can learn more about our team and company. Redirecting in 3 seconds...';
        shouldRedirect = true;
        redirectPath = '/about';
      }      // Check for contact-related queries
      else if (lowerCaseInput.includes('contact') || 
          lowerCaseInput.includes('call') || 
          lowerCaseInput.includes('email') || 
          lowerCaseInput.includes('talk to') ||
          lowerCaseInput.includes('reach') ||
          lowerCaseInput.includes('get in touch')) {        // If already on contact page, show contact methods instead of redirecting
        if (isOnContactPage) {
            botResponse = '<div style="display:flex;flex-direction:column;gap:10px;font-size:14px;">' +
                          '<p style="margin:0 0 10px 0;font-weight:500;">How would you like to contact us? Please choose one of the following options:</p>' +
                          '<div>1. Fill out our <a href="#contact-form" style="color:#0066cc;text-decoration:underline;font-weight:500;">Contact Form</a> on this page</div>' +
                          '<div style="margin-top:10px;font-weight:500;">Service Interest *</div>' +
                          '<select style="margin-bottom:10px;padding:5px;max-width:300px;">' +
                          '<option value="">Select a service</option>' +
                          '<option value="web-development">Web Development</option>' +
                          '<option value="ui-ux-design">UI/UX Design</option>' +
                          '<option value="e-commerce">E-commerce Solutions</option>' +
                          '<option value="mobile-app">Mobile App Development</option>' +
                          '<option value="seo-optimization">SEO Optimization</option>' +
                          '<option value="consulting">Consulting</option>' +
                          '<option value="LLC">LLC Creation</option>' +
                          '<option value="visit-visa">Visit Visa Processing (India only)</option>' +
                          '<option value="digital-work">Any Digital Work ($15/hr)</option>' +
                          '<option value="other">Other</option>' +
                          '</select>' +
                          '<div>2. Email: <a href="mailto:projects@vebuild.com" style="color:#0066cc;text-decoration:underline;">projects@vebuild.com</a></div>' +
                          '<div>3. Phone: <a href="tel:+94702047140" style="color:#0066cc;text-decoration:underline;">+94 (70) 204-7140</a></div>' +
                          '<div>4. WhatsApp: <a href="https://wa.me/94702047140" target="_blank" style="color:#0066cc;text-decoration:underline;">+94 (70) 204-7140</a></div>' +
                          '<div>5. Viber: <a href="viber://chat?number=%2B94702047140" style="color:#0066cc;text-decoration:underline;">+94 (70) 204-7140</a></div>' +
                          '<div>6. WeChat: <a href="weixin://dl/chat?wxid_3nnmr8evqfd822" style="color:#0066cc;text-decoration:underline;">wxid_3nnmr8evqfd822</a></div>' +
                          '</div>';
          shouldRedirect = false;
          // Set isHTML flag to true for this response
          setMessages(prev => [...prev, { text: botResponse, sender: 'bot', isHTML: true, timestamp: new Date() }]);
          setIsTyping(false);
          
          // Skip the standard bot response addition as we've already added it with HTML support
          return;
        } else {
          botResponse = 'I\'ll redirect you to our contact page where you can reach out to our team directly. Redirecting in 3 seconds...';
          shouldRedirect = true;
          redirectPath = '/contact';
        }
      }
      // Check for LinkedIn-related queries
      else if (lowerCaseInput.includes('linkedin') || 
               lowerCaseInput.includes('profile optimization') ||
               lowerCaseInput.includes('job search') ||
               lowerCaseInput.includes('resume') ||
               lowerCaseInput.includes('career') ||
               lowerCaseInput.includes('job hunting') ||
               lowerCaseInput.includes('professional profile')) {
        botResponse = 'I\'ll redirect you to our LinkedIn Profile Optimization service where we can help transform your profile into a job magnet. Starting at just $29! Redirecting in 3 seconds...';
        shouldRedirect = true;
        redirectPath = '/services/linkedin-optimization';
      }
      // Check for travel-related queries
      else if (lowerCaseInput.includes('travel') || 
               lowerCaseInput.includes('trip') ||
               lowerCaseInput.includes('vacation') ||
               lowerCaseInput.includes('itinerary') ||
               lowerCaseInput.includes('planning') ||
               lowerCaseInput.includes('destination') ||
               lowerCaseInput.includes('holiday') ||
               lowerCaseInput.includes('jetsera')) {
        botResponse = 'I\'ll redirect you to Jetsera, our travel planning platform where you can plan your perfect trip for free! Redirecting in 3 seconds...';
        shouldRedirect = true;
        redirectPath = 'https://jetsera.com';
      }
      // Check for services-related queries
      else if (lowerCaseInput.includes('services') || 
               lowerCaseInput.includes('offer') || 
               lowerCaseInput.includes('what do you do') ||
               lowerCaseInput.includes('what can you do') ||
               lowerCaseInput.includes('capabilities') ||
               lowerCaseInput.includes('projects') ||
               lowerCaseInput.includes('portfolio')) {
        botResponse = 'I\'ll show you our services page where you can explore all our offerings including web development, LLC formation, LinkedIn optimization, travel planning, and more. Redirecting in 3 seconds...';
        shouldRedirect = true;
        redirectPath = '/services';
      }
      // Handle pricing queries
      else if (lowerCaseInput.includes('pricing') || 
               lowerCaseInput.includes('cost') || 
               lowerCaseInput.includes('how much') ||
               lowerCaseInput.includes('price') || 
               lowerCaseInput.includes('rates') || 
               lowerCaseInput.includes('fee')) {
        botResponse = 'Our pricing starts at $2,500 for basic websites and varies based on complexity. I\'ll redirect you to our contact page for a custom quote. Redirecting in 3 seconds...';
        shouldRedirect = true;
        redirectPath = '/contact';
      }      // Handle timeline queries
      else if (lowerCaseInput.includes('time') || 
               lowerCaseInput.includes('timeline') || 
               lowerCaseInput.includes('long') ||
               lowerCaseInput.includes('schedule') ||
               lowerCaseInput.includes('deadline')) {
        // If already on contact page, provide FAQ info directly
        if (isOnContactPage) {
          botResponse = 'Project timelines vary based on complexity, but most websites take 4-8 weeks from start to launch. You can discuss your specific timeline needs with our team using the form on this page.';
          shouldRedirect = false;
        } else {
          botResponse = 'Project timelines vary based on complexity, but most websites take 4-8 weeks from start to launch. I\'ll redirect you to our contact page to discuss your specific timeline needs. Redirecting in 3 seconds...';
          shouldRedirect = true;
          redirectPath = '/contact';
        }
      }
      // Handle quote requests directly
      else if (lowerCaseInput.includes('quote') || 
               lowerCaseInput.includes('proposal') || 
               lowerCaseInput.includes('estimate') ||
               lowerCaseInput.includes('consultation')) {
        botResponse = 'I\'ll redirect you to our contact page where you can request a detailed quote. Redirecting in 3 seconds...';
        shouldRedirect = true;
        redirectPath = '/contact';      }
      
      // For all other queries, redirect to contact page (default case)
      else {
        // If already on contact page and query is not about "about" or "services", show contact methods
        if (isOnContactPage && 
            !lowerCaseInput.includes('about') && 
            !lowerCaseInput.includes('services')) {
          botResponse = '<div style="display:flex;flex-direction:column;gap:10px;font-size:14px;">' +
                        '<p style="margin:0 0 10px 0;font-weight:500;">How would you like to contact us? Please choose one of the following options:</p>' +
                        '<div>1. Fill out our <a href="#contact-form" style="color:#0066cc;text-decoration:underline;font-weight:500;">Contact Form</a> on this page</div>' +
                        '<div>2. Email: <a href="mailto:projects@vebuild.com" style="color:#0066cc;text-decoration:underline;">projects@vebuild.com</a></div>' +
                        '<div>3. Phone: <a href="tel:+94702047140" style="color:#0066cc;text-decoration:underline;">+94 (70) 204-7140</a></div>' +
                        '<div>4. WhatsApp: <a href="https://wa.me/94702047140" target="_blank" style="color:#0066cc;text-decoration:underline;">+94 (70) 204-7140</a></div>' +
                        '<div>5. Viber: <a href="viber://chat?number=%2B94702047140" style="color:#0066cc;text-decoration:underline;">+94 (70) 204-7140</a></div>' +
                        '<div>6. WeChat: <a href="weixin://dl/chat?wxid_3nnmr8evqfd822" style="color:#0066cc;text-decoration:underline;">wxid_3nnmr8evqfd822</a></div>' +
                        '</div>';
          shouldRedirect = false;
          // Set isHTML flag to true for this response
          setMessages(prev => [...prev, { text: botResponse, sender: 'bot', isHTML: true, timestamp: new Date() }]);
          setIsTyping(false);
          
          // Skip the standard bot response addition as we've already added it with HTML support
          return;
        } else {
          botResponse = 'I\'ll redirect you to our contact page where our team can assist you with your specific needs. Redirecting in 3 seconds...';
          shouldRedirect = true;
          redirectPath = '/contact';
        }
      }
      
      // Add bot response
      setMessages(prev => [...prev, { text: botResponse, sender: 'bot', timestamp: new Date() }]);
      setIsTyping(false);
      
      // Handle redirection with a delay
      if (shouldRedirect) {
        setRedirecting(true);
        setTimeout(() => {
          // Check if redirectPath is an external URL (starts with http)
          if (redirectPath.startsWith('http')) {
            // Direct external redirect for subdomain services
            window.location.href = redirectPath;
          } else {
            // Handle internal redirects as before
            const currentHostname = typeof window !== 'undefined' ? window.location.hostname : '';
            const currentPort = typeof window !== 'undefined' ? window.location.port : '';
            const currentProtocol = typeof window !== 'undefined' ? window.location.protocol : '';
            
            // Check if we're on a subdomain (production or localhost)
            const isProductionSubdomain = currentHostname !== 'vebuild.com' && 
                                         currentHostname.endsWith('.vebuild.com');
            const isLocalhostSubdomain = currentHostname.includes('.localhost') && 
                                        currentHostname !== 'localhost';
            
            let redirectUrl;
            if (isProductionSubdomain) {
              // Production subdomain -> redirect to main domain
              redirectUrl = `https://vebuild.com${redirectPath}`;
            } else if (isLocalhostSubdomain) {
              // Localhost subdomain -> redirect to main localhost
              const portPart = currentPort ? `:${currentPort}` : '';
              redirectUrl = `${currentProtocol}//localhost${portPart}${redirectPath}`;
            } else {
              // Already on main domain -> use relative path
              redirectUrl = redirectPath;
            }
              
            window.location.href = redirectUrl;
          }
        }, 3000);
      }
    }, 1000);
  };
  
  // Format time for messages
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  // Styles
  const styles: StylesType = {
    chatButton: {
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      backgroundColor: primaryColor,
      color: 'white',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
      zIndex: 9999,
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    },    
    chatWindow: {
      position: 'fixed',
      bottom: '100px',
      right: '30px',
      width: '350px',
      height: '500px',
      backgroundColor: '#f8f8f8',
      borderRadius: '15px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 9999,
      overflow: 'hidden',
    },
    chatHeader: {
      padding: '15px 20px',
      backgroundColor: primaryColor,
      color: 'white',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderTopLeftRadius: '15px',
      borderTopRightRadius: '15px',
    },
    closeButton: {
      background: 'transparent',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      padding: '0',
    },
    chatMessages: {
      flexGrow: 1,
      padding: '20px',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
    },
    redirectIndicator: {
      position: 'absolute',
      top: '0',
      left: '0',
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      zIndex: 10,
    },
    redirectSpinner: {
      width: '40px',
      height: '40px',
      marginBottom: '15px',
      border: '3px solid rgba(255, 255, 255, 0.3)',
      borderRadius: '50%',
      borderTopColor: 'white',
      animation: 'spin 1s ease-in-out infinite',
    },
    messageBot: {
      alignSelf: 'flex-start',
      display: 'flex',
      marginBottom: '15px',
      maxWidth: '80%',
    },
    messageUser: {
      alignSelf: 'flex-end',
      display: 'flex',
      flexDirection: 'row-reverse',
      marginBottom: '15px',
      maxWidth: '80%',
    },
    avatar: {
      width: '30px',
      height: '30px',
      borderRadius: '50%',
      overflow: 'hidden',
      marginRight: '10px',
      flexShrink: 0,
    },
    avatarImg: {
      width: '100%',
      height: 'auto',
    },    messageContent: {
      backgroundColor: '#f0f0f0',
      padding: '12px 15px',
      borderRadius: '18px',
      borderBottomLeftRadius: '5px',
    },
    messageContentUser: {
      backgroundColor: primaryColor,
      color: 'white',
      borderRadius: '18px',
      borderBottomRightRadius: '5px',
    },    messageText: {
      marginBottom: '2px',
      lineHeight: 1.4,
      fontSize: '14px',
      whiteSpace: 'pre-line', // This allows \n to create line breaks
    },
    messageContentHTML: {
      width: '100%',
    },
    messageTime: {
      textAlign: 'right',
      fontSize: '10px',
      color: '#888',
    },
    messageTimeUser: {
      color: '#ccc',
    },    chatInputContainer: {
      padding: '15px',
      borderTop: '1px solid #e8e8e8',
      display: 'flex',
      backgroundColor: '#f8f8f8',
    },    chatInput: {
      flexGrow: 1,
      border: '1px solid #ddd',
      borderRadius: '20px',
      padding: '10px 15px',
      fontSize: '14px',
      outline: 'none',
      backgroundColor: '#ffffff',
    },
    sendButton: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: primaryColor,
      color: 'white',
      border: 'none',
      marginLeft: '10px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    sendButtonDisabled: {
      backgroundColor: '#ccc',
      cursor: 'not-allowed',
    },    typingIndicator: {
      padding: '15px',
      backgroundColor: '#f0f0f0',
      borderRadius: '18px',
      borderBottomLeftRadius: '5px',
      display: 'flex',
      alignItems: 'center',
    },
    typingDot: {
      width: '8px',
      height: '8px',
      backgroundColor: '#888',
      borderRadius: '50%',
      display: 'inline-block',
      marginRight: '5px',
      animation: 'typing 1.3s infinite ease-in-out',
    },
  };
  
  // Define keyframe animations as objects to be added to the document
  useEffect(() => {
    // Create a style element
    const styleElement = document.createElement('style');
    
    // Add keyframe animations
    styleElement.innerHTML = `
      @keyframes typing {
        0%, 60%, 100% {
          transform: translateY(0);
        }
        30% {
          transform: translateY(-5px);
        }
      }
      
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `;
    
    // Append to document head
    document.head.appendChild(styleElement);
    
    // Clean up on unmount
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);
  
  return (
    <>
      {/* Chat button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={styles.chatButton}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        )}
      </button>
      
      {/* Chat window */}
      {isOpen && (
        <div style={styles.chatWindow}>
          <div style={styles.chatHeader}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>Chat with VeBuild</h3>
            <button onClick={() => setIsOpen(false)} style={styles.closeButton} aria-label="Close chat">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          
          <div style={styles.chatMessages}>
            {redirecting && (
              <div style={styles.redirectIndicator}>
                <div style={styles.redirectSpinner}></div>
                <p>Redirecting you...</p>
              </div>
            )}
            
            {messages.map((msg, index) => (
              <div key={index} style={msg.sender === 'bot' ? styles.messageBot : styles.messageUser}>
                {msg.sender === 'bot' && (
                  <div style={styles.avatar}>
                    <img src="/favicon.ico" alt="Bot" style={styles.avatarImg} />
                  </div>
                )}                <div style={{
                  ...styles.messageContent,
                  ...(msg.sender === 'user' ? styles.messageContentUser : {})
                }}>
                  <div 
                    style={styles.messageText}
                    {...(msg.isHTML ? { dangerouslySetInnerHTML: { __html: msg.text } } : { children: msg.text })}
                  />
                  <div style={{
                    ...styles.messageTime,
                    ...(msg.sender === 'user' ? styles.messageTimeUser : {})
                  }}>
                    {formatTime(msg.timestamp)}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div style={styles.messageBot}>
                <div style={styles.avatar}>
                  <img src="/favicon.ico" alt="Bot" style={styles.avatarImg} />
                </div>
                <div style={styles.typingIndicator}>
                  <span style={{...styles.typingDot, animationDelay: '0s'}}></span>
                  <span style={{...styles.typingDot, animationDelay: '0.15s'}}></span>
                  <span style={{...styles.typingDot, animationDelay: '0.3s', marginRight: 0}}></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          <form onSubmit={handleSendMessage} style={styles.chatInputContainer}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message here..."
              style={styles.chatInput}
            />
            <button 
              type="submit" 
              style={{
                ...styles.sendButton,
                ...(inputValue.trim() ? {} : styles.sendButtonDisabled)
              }}
              disabled={!inputValue.trim()}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
