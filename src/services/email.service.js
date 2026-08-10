import nodemailer from 'nodemailer';
import config from '../config/index.js';

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
    });

    // Company info
    this.companyName = 'Stratix Alliance';
    this.companyEmail = config.smtp.from;
    this.websiteUrl = config.clientUrl;
    this.address = 'UG-31, High Field Ascot, Vesu, Surat, Gujarat 395007';
    this.phone = '+91-63519-46762';
  }

  /**
   * Base email template wrapper.
   */
  _wrap(title, body) {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body { font-family: 'Plus Jakarta Sans', Arial, sans-serif; background: #F7F7F5; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
    .header { background: #1F7A63; padding: 32px 40px; }
    .header h1 { color: #fff; margin: 0; font-size: 24px; font-weight: 700; }
    .header p { color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 14px; }
    .body { padding: 40px; }
    .body h2 { color: #1A1A18; font-size: 20px; margin-top: 0; }
    .body p { color: #555; line-height: 1.7; font-size: 15px; }
    .highlight { background: #F7F7F5; border-left: 4px solid #1F7A63; padding: 16px 20px; border-radius: 0 8px 8px 0; margin: 20px 0; }
    .cta { display: inline-block; background: #F4511E; color: #fff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 15px; margin-top: 20px; }
    .footer { background: #1A1A18; padding: 24px 40px; }
    .footer p { color: #888; font-size: 13px; margin: 4px 0; }
    .footer a { color: #1F7A63; text-decoration: none; }
    .divider { height: 1px; background: #E4E4E2; margin: 24px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>${this.companyName}</h1>
      <p>Strategy first. Execution always. Alliance forever.</p>
    </div>
    <div class="body">${body}</div>
    <div class="footer">
      <p>${this.companyName} | ${this.address}</p>
      <p>Phone: ${this.phone} | <a href="mailto:${this.companyEmail}">${this.companyEmail}</a></p>
      <p><a href="${this.websiteUrl}">${this.websiteUrl}</a></p>
    </div>
  </div>
</body>
</html>`;
  }

  async _send({ to, subject, html }) {
    if (!config.smtp.user || !config.smtp.pass) {
      console.warn('📧 Email not sent: SMTP not configured');
      return null;
    }
    return this.transporter.sendMail({
      from: `"${this.companyName}" <${this.companyEmail}>`,
      to,
      subject,
      html,
    });
  }

  // ── Contact Form ───────────────────────────────────────────────

  async sendContactNotification({ name, email, phone, company, message, department }) {
    return this._send({
      to: config.smtp.user,
      subject: `[${department?.toUpperCase() || 'CONTACT'}] New message from ${name}`,
      html: this._wrap('New Contact Message', `
        <h2>New Contact Inquiry</h2>
        <div class="highlight">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Company:</strong> ${company || 'Not provided'}</p>
          <p><strong>Department:</strong> ${department || 'General'}</p>
        </div>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `),
    });
  }

  async sendContactAutoReply({ name, email }) {
    return this._send({
      to: email,
      subject: `We received your message — ${this.companyName}`,
      html: this._wrap('Message Received', `
        <h2>Thank you, ${name}! 🙌</h2>
        <p>We've received your message and our team will get back to you within <strong>24 hours</strong>.</p>
        <div class="highlight">
          <p>💡 <strong>Need faster assistance?</strong></p>
          <p>WhatsApp us at <strong>${this.phone}</strong> for immediate support.</p>
        </div>
        <a href="${this.websiteUrl}/book-strategy-session" class="cta">Book a Free Strategy Call</a>
      `),
    });
  }

  // ── Booking ────────────────────────────────────────────────────

  async sendBookingConfirmation(booking) {
    return this._send({
      to: booking.email,
      subject: `Strategy Session Confirmed — ${this.companyName}`,
      html: this._wrap('Booking Confirmed', `
        <h2>Your Strategy Session is Booked! 🎉</h2>
        <p>Hi ${booking.name}, we're excited to speak with you.</p>
        <div class="highlight">
          <p><strong>Company:</strong> ${booking.company || 'N/A'}</p>
          <p><strong>Industry:</strong> ${booking.industry || 'N/A'}</p>
          <p><strong>Budget:</strong> ${booking.budget || 'N/A'}</p>
          <p><strong>Preferred Date:</strong> ${booking.preferredDate ? new Date(booking.preferredDate).toLocaleDateString() : 'To be confirmed'}</p>
        </div>
        <p>Our team will confirm your exact meeting time within <strong>2–4 hours</strong> and send a calendar invite.</p>
        <a href="${this.websiteUrl}" class="cta">Visit Our Website</a>
      `),
    });
  }

  async sendBookingNotification(booking) {
    return this._send({
      to: config.smtp.user,
      subject: `🔥 New Strategy Session Booking — ${booking.name}`,
      html: this._wrap('New Booking', `
        <h2>New Strategy Session Request</h2>
        <div class="highlight">
          <p><strong>Name:</strong> ${booking.name}</p>
          <p><strong>Email:</strong> ${booking.email}</p>
          <p><strong>Phone:</strong> ${booking.phone || 'N/A'}</p>
          <p><strong>Company:</strong> ${booking.company || 'N/A'}</p>
          <p><strong>Industry:</strong> ${booking.industry || 'N/A'}</p>
          <p><strong>Revenue:</strong> ${booking.revenue || 'N/A'}</p>
          <p><strong>Budget:</strong> ${booking.budget || 'N/A'}</p>
          <p><strong>Goals:</strong> ${booking.goals || 'N/A'}</p>
          <p><strong>Preferred Date:</strong> ${booking.preferredDate ? new Date(booking.preferredDate).toLocaleDateString() : 'Flexible'}</p>
        </div>
      `),
    });
  }

  async sendMeetingLink(booking) {
    return this._send({
      to: booking.email,
      subject: `Meeting Link Ready — ${this.companyName}`,
      html: this._wrap('Meeting Confirmed', `
        <h2>Your Meeting is Confirmed 🎯</h2>
        <p>Hi ${booking.name}, here is your meeting link:</p>
        <div class="highlight">
          <p><strong>Join Meeting:</strong> <a href="${booking.meetingLink}">${booking.meetingLink}</a></p>
          <p><strong>Date:</strong> ${booking.preferredDate ? new Date(booking.preferredDate).toLocaleDateString() : 'As confirmed'}</p>
        </div>
        <a href="${booking.meetingLink}" class="cta">Join Meeting</a>
      `),
    });
  }
}

export default new EmailService();
