# Contact Form Setup Guide

## 📧 How to Set Up Email Reception from Your Contact Form

Your contact form has been configured to use EmailJS, which will send emails directly to your inbox when users submit the form.

### Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### Step 2: Set Up Email Service

1. In your EmailJS dashboard, click "Add New Service"
2. Choose your email provider (Gmail, Outlook, etc.)
3. Follow the connection instructions
4. Note down your **Service ID**

### Step 3: Create Email Template

1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template content:

```
Subject: New Contact Form Submission from {{from_name}}

From: {{from_name}} ({{from_email}})
Company: {{company}}
Phone: {{phone}}
Service Interested: {{service}}
Budget: {{budget}}

Message:
{{message}}

---
This message was sent via VeBuild contact form.
```

4. Save the template and note down your **Template ID**

### Step 4: Get Your Public Key

1. Go to "Account" → "General"
2. Find your **Public Key**

### Step 5: Update Environment Variables

Edit the `.env.local` file in your project root:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_actual_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_actual_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_actual_public_key
NEXT_PUBLIC_EMAILJS_TO_EMAIL=youremail@yourdomain.com
```

### Step 6: Restart Your Development Server

```bash
npm run dev
```

## 🔧 Alternative Solutions

### Option 2: Formspree (Easier Setup)
- Go to [https://formspree.io/](https://formspree.io/)
- Create account and get form endpoint
- No template configuration needed

### Option 3: Netlify Forms (If hosting on Netlify)
- Add `netlify` attribute to your form
- Automatic form handling

### Option 4: Custom API Route (Advanced)
- Create API endpoint in Next.js
- Use nodemailer or similar service
- Requires email server configuration

## 📱 Testing Your Form

1. Fill out and submit your contact form
2. Check your email inbox
3. Verify all form fields are included in the email

## 🚨 Security Notes

- Never commit `.env.local` to version control
- Use environment variables for all sensitive data
- EmailJS public key is safe to expose (it's meant to be public)

## 📊 Monitoring

- EmailJS dashboard shows delivery statistics
- Set up email filters to organize form submissions
- Consider using a dedicated email for form submissions

Your contact form is now ready to receive messages!
