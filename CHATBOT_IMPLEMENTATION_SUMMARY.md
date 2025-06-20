# Chatbot Implementation Summary

## Overview
A modern, interactive chatbot has been added to the VeBuild website that can answer user questions and redirect users to appropriate pages based on their queries. The chatbot appears as a floating button on all pages of the website and expands into a full chat interface when clicked.

## Features
- **Modern UI**: Clean design with typing indicators, message history, and timestamps
- **Intelligent Routing**: Redirects users to appropriate pages based on keyword detection
- **Visual Feedback**: Shows a spinner overlay during redirection
- **Responsive Design**: Works well on both desktop and mobile devices
- **Professional Greeting**: Responds professionally to simple greetings without redirecting
- **Interactive Contact Methods**: Provides clickable links for email, phone, WhatsApp, Viber, and WeChat
- **Soft Color Scheme**: Uses an off-white (#f8f8f8) background for a more comfortable user experience

## Redirection Logic
The chatbot analyzes user queries and redirects to specific pages:

1. **Services Page** (`/services`):
   - Keywords: services, offer, what do you do, what can you do, capabilities, projects, portfolio

2. **About Page** (`/about`):
   - Keywords: about, who are you, team, company, people, staff, employees, founders, about us

3. **Contact Page** (`/contact`):
   - Keywords: contact, call, email, talk to, reach, get in touch
   - Default destination for all other queries (except simple greetings)
   - Also for specific inquiries about: pricing, cost, how much, price, rates, fee, timeline, schedule, deadline, quote, proposal, estimate, consultation

4. **No Redirection**:
   - Simple greetings: hi, hello, hey, greetings, howdy, good morning/afternoon/evening
   - Response: "How can I help you, Sir?"
   - When already on /contact page: Shows available contact methods instead of redirecting

## Implementation Details
- Created as a client-side component with Next.js dynamic imports to avoid SSR issues
- Uses React hooks for state management (useState, useEffect)
- Implements a 3-second delay before redirecting to allow users to read the bot's response
- Styled with inline CSS for easy portability
- Context-aware responses based on current page URL
- Lists available contact methods when user is already on the contact page

## Technical Structure
```tsx
interface ChatbotProps {
  initialMessage?: string;
  primaryColor?: string;
}

// Message type with HTML support
type Message = {
  text: string;
  sender: 'user' | 'bot';
  isHTML?: boolean;  // Enables HTML content in bot messages
  timestamp: Date;
}
```

### State Variables
- `isOpen`: Controls chatbot visibility
- `messages`: Array of message history with support for HTML content
- `inputValue`: Current input text
- `isTyping`: Shows typing indicator when bot is "thinking"
- `redirecting`: Controls redirection overlay display

### Key Functions
- `handleSendMessage()`: Processes user input and triggers bot response
- `formatTime()`: Formats message timestamps

## UI Components
1. Chat button (fixed position)
2. Chat window
   - Header with title
   - Messages container
   - Input area with send button
   - Redirection overlay with spinner

## Contact Methods Display
When a user is already on the Contact page and their query doesn't relate to "about" or "services", instead of redirecting them, the chatbot displays a list of clickable contact methods:

1. **Contact Form**: Clicking navigates to the form on the current page
2. **Email**: Clicking opens the default email client with projects@vebuild.com pre-filled
3. **Phone**: Clicking initiates a call to +94 (70) 204-7140
4. **WhatsApp**: Clicking opens WhatsApp with the pre-filled number
5. **Viber**: Clicking opens Viber with the pre-filled number
6. **WeChat**: Clicking opens WeChat with the pre-filled ID wxid_3nnmr8evqfd822

Each contact method is presented as a clickable link, allowing users to immediately take action without copying and pasting information. This context-aware behavior helps users connect through their preferred contact method with just a single click.

## How to Customize
The chatbot accepts two props:
- `initialMessage`: The first message shown from the bot (default: "Hi! How can I assist you?")
- `primaryColor`: The main color theme for the chatbot (default: "#000000")

## Integration
The chatbot is integrated in the root layout file (`app/layout.tsx`) using dynamic imports:

```tsx
const ChatbotWithNoSSR = dynamic(
  () => import('../components/Chatbot'),
  { ssr: false }
);

// Used in the body tag
<ChatbotWithNoSSR 
  initialMessage="Hello! 👋 I'm VeBuild's virtual assistant. How can I help you today?" 
  primaryColor="#0f0f0f" 
/>
```
