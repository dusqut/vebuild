import nodemailer from 'nodemailer';
import {
  getBudgetRangeLabel,
  getPreferredContactLabel,
  getServiceDivisionLabel,
} from '../config/enquiry';
import { buildWhatsAppUrl, siteConfig } from '../config/site';
import type { LeadRecord } from './types';
import { escapeHtml } from './validation';

export interface NotificationSummary {
  adminEmailSent: boolean;
  customerAckSent: boolean;
  telegramSent: boolean;
  emailProvider: 'resend' | 'smtp' | 'none';
}

interface MailPayload {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

function getEmailProvider(): 'resend' | 'smtp' | 'none' {
  if (process.env.RESEND_API_KEY?.trim()) return 'resend';
  if (
    process.env.SMTP_HOST?.trim() &&
    process.env.SMTP_USER?.trim() &&
    process.env.SMTP_PASS?.trim()
  ) {
    return 'smtp';
  }
  return 'none';
}

async function sendEmail(payload: MailPayload): Promise<boolean> {
  const provider = getEmailProvider();
  const fromAddress =
    process.env.MAIL_FROM?.trim() ||
    `VeBuild <${siteConfig.contact.email}>`;

  if (provider === 'resend') {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY!.trim()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [payload.to],
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
        ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
      }),
    });
    return res.ok;
  }

  if (provider === 'smtp') {
    const port = Number(process.env.SMTP_PORT || '587');
    const secure =
      process.env.SMTP_SECURE === 'true' || port === 465;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST!.trim(),
      port,
      secure,
      auth: {
        user: process.env.SMTP_USER!.trim(),
        pass: process.env.SMTP_PASS!.trim(),
      },
    });

    await transporter.sendMail({
      from: fromAddress,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
      replyTo: payload.replyTo,
    });
    return true;
  }

  return false;
}

function buildAdminEmail(lead: LeadRecord): MailPayload {
  const adminTo =
    process.env.LEAD_NOTIFICATION_EMAIL?.trim() || siteConfig.contact.email;
  const serviceLabel = getServiceDivisionLabel(lead.serviceDivision);
  const budgetLabel = getBudgetRangeLabel(lead.budgetRange);
  const contactLabel = getPreferredContactLabel(lead.preferredContactMethod);
  const digits = lead.phone.replace(/[^\d]/g, '');
  const replyWaUrl = digits.length >= 8 ? `https://wa.me/${digits}` : null;
  const adminBoardUrl = `${siteConfig.brand.url}/admin/leads`;

  const subject = `[VeBuild Lead ${lead.referenceCode}] ${lead.businessName} — ${serviceLabel}`;

  const text = [
    `New business enquiry received on VeBuild (${lead.referenceCode})`,
    ``,
    `Full Name: ${lead.fullName}`,
    `Business Name: ${lead.businessName}`,
    `Email: ${lead.email}`,
    `WhatsApp / Phone: ${lead.phone}`,
    `Country: ${lead.country}`,
    `Service Division: ${serviceLabel}`,
    ...(lead.specificPackage ? [`Selected Package: ${lead.specificPackage}`] : []),
    `Estimated Budget: ${budgetLabel}`,
    `Preferred Contact: ${contactLabel}`,
    `Source Page: ${lead.sourcePage}`,
    ...(lead.utmSource ? [`UTM: ${lead.utmSource} / ${lead.utmMedium ?? '-'} / ${lead.utmCampaign ?? '-'}`] : []),
    ``,
    `Project Description:`,
    lead.projectDescription,
    ``,
    `Manage leads: ${adminBoardUrl}`,
  ].join('\n');

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
      <div style="background: #0f172a; color: #ffffff; padding: 20px 24px;">
        <p style="margin: 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #94a3b8;">New Business Enquiry</p>
        <h2 style="margin: 6px 0 0; font-size: 20px;">${escapeHtml(lead.businessName)} (${escapeHtml(lead.referenceCode)})</h2>
      </div>
      <div style="padding: 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #64748b; width: 170px;">Contact Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(lead.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Business</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(lead.businessName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">WhatsApp / Phone</td><td style="padding: 8px 0;">${escapeHtml(lead.phone)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Country</td><td style="padding: 8px 0;">${escapeHtml(lead.country)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Service Division</td><td style="padding: 8px 0; font-weight: 600; color: #1d4ed8;">${escapeHtml(serviceLabel)}</td></tr>
          ${lead.specificPackage ? `<tr><td style="padding: 8px 0; color: #64748b;">Package Interest</td><td style="padding: 8px 0;">${escapeHtml(lead.specificPackage)}</td></tr>` : ''}
          <tr><td style="padding: 8px 0; color: #64748b;">Estimated Budget</td><td style="padding: 8px 0;">${escapeHtml(budgetLabel)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Preferred Contact</td><td style="padding: 8px 0;">${escapeHtml(contactLabel)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Source Page</td><td style="padding: 8px 0;">${escapeHtml(lead.sourcePage)}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
          <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600; text-transform: uppercase; color: #64748b;">Project Description</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(lead.projectDescription)}</p>
        </div>
        <div style="margin-top: 24px;">
          <a href="${escapeHtml(adminBoardUrl)}" style="display: inline-block; background: #0f172a; color: #ffffff; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 600; margin-right: 10px;">Open Lead Dashboard</a>
          ${replyWaUrl ? `<a href="${escapeHtml(replyWaUrl)}" style="display: inline-block; background: #0f766e; color: #ffffff; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 600;">Reply via WhatsApp</a>` : ''}
        </div>
      </div>
    </div>
  `;

  return {
    to: adminTo,
    subject,
    html,
    text,
    replyTo: lead.email,
  };
}

function buildCustomerAcknowledgementEmail(lead: LeadRecord): MailPayload {
  const serviceLabel = getServiceDivisionLabel(lead.serviceDivision);
  const waUrl = buildWhatsAppUrl(
    `Hello VeBuild, following up on my enquiry (${lead.referenceCode}) for ${lead.businessName}.`
  );

  const subject = `We received your enquiry — VeBuild (${lead.referenceCode})`;
  const text = [
    `Hello ${lead.fullName},`,
    ``,
    `Thank you for contacting VeBuild regarding ${lead.businessName}.`,
    `We have received your enquiry under reference ${lead.referenceCode}.`,
    ``,
    `Requested Service: ${serviceLabel}`,
    `Preferred Contact Method: ${getPreferredContactLabel(lead.preferredContactMethod)}`,
    ``,
    `Next Steps:`,
    `We will review your details and reach out within one business day to discuss practical options and next steps.`,
    ``,
    `If you would like to add extra context right away, reply to this email or message us on WhatsApp (${siteConfig.contact.phoneDisplay}).`,
    ``,
    `Best regards,`,
    `VeBuild`,
    `We Make Businesses Work Smarter.`,
    siteConfig.brand.url,
  ].join('\n');

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; color: #0f172a; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
      <div style="background: #0f172a; color: #ffffff; padding: 24px;">
        <h2 style="margin: 0; font-size: 20px;">VeBuild</h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: #cbd5e1;">We Make Businesses Work Smarter.</p>
      </div>
      <div style="padding: 24px; background: #ffffff; line-height: 1.6; font-size: 15px;">
        <p style="margin-top: 0;">Hello ${escapeHtml(lead.fullName)},</p>
        <p>Thank you for reaching out to VeBuild regarding <strong>${escapeHtml(lead.businessName)}</strong>. We have logged your enquiry and will review your requirements promptly.</p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; margin: 18px 0; font-size: 14px;">
          <p style="margin: 4px 0;"><strong>Reference:</strong> ${escapeHtml(lead.referenceCode)}</p>
          <p style="margin: 4px 0;"><strong>Service Area:</strong> ${escapeHtml(serviceLabel)}</p>
          <p style="margin: 4px 0;"><strong>Preferred Contact:</strong> ${escapeHtml(getPreferredContactLabel(lead.preferredContactMethod))}</p>
        </div>
        <p>${escapeHtml(siteConfig.contact.responseCommitment)}</p>
        ${waUrl ? `<p style="margin-top: 20px;"><a href="${escapeHtml(waUrl)}" style="display: inline-block; background: #0f766e; color: #ffffff; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 600;">Message Us on WhatsApp</a></p>` : ''}
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
        <p style="font-size: 13px; color: #64748b; margin-bottom: 0;">
          VeBuild — Digital Solutions. Smarter Operations. Sustainable Growth.<br/>
          ${escapeHtml(siteConfig.contact.email)} | ${escapeHtml(siteConfig.contact.phoneDisplay)}
        </p>
      </div>
    </div>
  `;

  return {
    to: lead.email,
    subject,
    html,
    text,
    replyTo: siteConfig.contact.email,
  };
}

async function sendTelegramNotification(lead: LeadRecord): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return false;

  const message = [
    `New VeBuild Enquiry (${lead.referenceCode})`,
    `Name: ${lead.fullName}`,
    `Business: ${lead.businessName} (${lead.country})`,
    `Service: ${getServiceDivisionLabel(lead.serviceDivision)}`,
    `Budget: ${getBudgetRangeLabel(lead.budgetRange)}`,
    `Contact: ${lead.phone} | ${lead.email} (Prefers ${getPreferredContactLabel(lead.preferredContactMethod)})`,
    `Source: ${lead.sourcePage}`,
    `Summary: ${lead.projectDescription.slice(0, 400)}`,
  ].join('\n');

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      disable_web_page_preview: true,
    }),
  });

  return res.ok;
}

export async function dispatchLeadNotifications(
  lead: LeadRecord
): Promise<NotificationSummary> {
  const emailProvider = getEmailProvider();
  let adminEmailSent = false;
  let customerAckSent = false;
  let telegramSent = false;

  if (emailProvider !== 'none') {
    try {
      adminEmailSent = await sendEmail(buildAdminEmail(lead));
    } catch (err) {
      console.error('Admin notification email failed:', err);
    }

    try {
      customerAckSent = await sendEmail(
        buildCustomerAcknowledgementEmail(lead)
      );
    } catch (err) {
      console.error('Customer acknowledgement email failed:', err);
    }
  }

  try {
    telegramSent = await sendTelegramNotification(lead);
  } catch (err) {
    console.error('Telegram notification failed:', err);
  }

  return {
    adminEmailSent,
    customerAckSent,
    telegramSent,
    emailProvider,
  };
}
