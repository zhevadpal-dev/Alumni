/**
 * Outbound Mailing Service (External Services / Out Services Adapter)
 *
 * Decoupled Nodemailer SMTP adapter configured strictly via environment variables
 * (MAIL_HOST, MAIL_PORT, MAIL_USER, MAIL_PASS, MAIL_FROM).
 *
 * Isolates third-party email transport details (e.g., Mailtrap, Resend, SendGrid)
 * from Alumly controllers and domain models, and guarantees that transient SMTP
 * failures are logged cleanly without crashing or blocking HTTP requests.
 */

const nodemailer = require('nodemailer');

let cachedTransporter = null;

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTransporter() {
  if (cachedTransporter) {
    return cachedTransporter;
  }

  const host = process.env.MAIL_HOST;
  const port = parseInt(process.env.MAIL_PORT || '2525', 10);
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  cachedTransporter = nodemailer.createTransport({
    host,
    port: Number.isNaN(port) ? 2525 : port,
    secure: port === 465,
    auth: {
      user,
      pass
    }
  });

  return cachedTransporter;
}

/**
 * Send an email via the configured SMTP transporter.
 * Never throws unhandled rejections into calling request lifecycles.
 *
 * @param {Object} options
 * @param {string} options.to - Recipient email address
 * @param {string} options.subject - Email subject line
 * @param {string} [options.text] - Plain-text fallback body
 * @param {string} [options.html] - HTML email body
 * @returns {Promise<{sent: boolean, messageId?: string, error?: string}>}
 */
async function sendMail({ to, subject, text, html }) {
  if (!to || !subject) {
    console.warn('[MailService] Skipping email: missing recipient or subject.');
    return { sent: false, error: 'Missing recipient or subject' };
  }

  const transporter = getTransporter();
  if (!transporter) {
    console.warn('[MailService] SMTP credentials not configured; email skipped for:', to);
    return { sent: false, error: 'SMTP not configured' };
  }

  const from = process.env.MAIL_FROM || 'Alumly <no-reply@alumly.app>';

  try {
    const info = await transporter.sendMail({
      from,
      to,
      subject,
      text: text || '',
      html: html || ''
    });

    console.log(`[MailService] Email sent to ${to} (messageId: ${info.messageId})`);
    return { sent: true, messageId: info.messageId };
  } catch (err) {
    console.error(`[MailService] Failed to send email to ${to}:`, err.message);
    return { sent: false, error: err.message };
  }
}

/**
 * Send a branded Alumly HTML welcome email to a newly registered user.
 *
 * @param {Object} user - Newly registered user record ({ name, full_name, email, role })
 * @returns {Promise<{sent: boolean, messageId?: string, error?: string}>}
 */
async function sendWelcomeEmail(user) {
  if (!user || !user.email) {
    return { sent: false, error: 'Invalid user object' };
  }

  const fullName = user.full_name || user.name || 'Member';
  const rawRole = String(user.role || 'Alumni').trim().toLowerCase();
  const roleLabel = rawRole.charAt(0).toUpperCase() + rawRole.slice(1);
  const safeName = escapeHtml(fullName);
  const safeRole = escapeHtml(roleLabel);

  const subject = `Welcome to Alumly, ${fullName}!`;

  const text = [
    `Hi ${fullName},`,
    '',
    `Welcome to Alumly! Your ${roleLabel} account is now active.`,
    '',
    'Explore open career opportunities on the Job Board, connect with graduates in the Alumni Directory, and manage your profile anytime.',
    '',
    'Warm regards,',
    'The Alumly Team'
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Alumly</title>
</head>
<body style="margin:0; padding:32px 16px; background:linear-gradient(135deg, #fff3ec 0%, #ffe6f0 100%); font-family:-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif; color:#16191c;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px; margin:0 auto;">
    <tr>
      <td style="background:#ffffff; border-radius:24px; padding:36px 32px; border:1px solid #f0e4e8;">
        <div style="margin-bottom:24px;">
          <span style="display:inline-block; padding:6px 14px; border-radius:9999px; background:#fff1f5; color:#d93b68; font-size:12px; font-weight:600; letter-spacing:0.04em; text-transform:uppercase;">
            ● Alumly Network
          </span>
        </div>

        <h1 style="margin:0 0 12px 0; font-size:26px; line-height:1.25; font-weight:700; color:#16191c;">
          Welcome to Alumly, ${safeName}!
        </h1>

        <p style="margin:0 0 18px 0; font-size:15px; line-height:1.6; color:#4a4a4c;">
          We're thrilled to have you join our community as a <strong style="color:#16191c;">${safeRole}</strong> member. Your account is ready and you can start exploring right away.
        </p>

        <div style="background:#faf7f8; border:1px solid #f2e8ec; border-radius:16px; padding:18px 20px; margin:0 0 24px 0;">
          <p style="margin:0 0 8px 0; font-size:13px; font-weight:600; color:#16191c; text-transform:uppercase; letter-spacing:0.04em;">
            What you can do next
          </p>
          <ul style="margin:0; padding-left:18px; font-size:14px; line-height:1.65; color:#4a4a4c;">
            <li>Browse internships and career openings on the <strong>Job Board</strong>.</li>
            <li>Connect with peers and graduates in the <strong>Alumni Directory</strong>.</li>
            <li>Keep your academic and career details up to date in your <strong>Profile</strong>.</li>
          </ul>
        </div>

        <p style="margin:0; font-size:14px; line-height:1.6; color:#64686e;">
          Warm regards,<br>
          <strong style="color:#16191c;">The Alumly Team</strong>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return sendMail({
    to: user.email,
    subject,
    text,
    html
  });
}

/**
 * Send a branded Alumly HTML password reset email containing a 1-hour reset link.
 *
 * @param {Object} user - Target user record ({ name, full_name, email })
 * @param {string} resetUrl - Full URL to /reset-password/:token
 * @returns {Promise<{sent: boolean, messageId?: string, error?: string}>}
 */
async function sendPasswordResetEmail(user, resetUrl) {
  if (!user || !user.email || !resetUrl) {
    return { sent: false, error: 'Invalid user or reset URL' };
  }

  const fullName = user.full_name || user.name || 'Member';
  const safeName = escapeHtml(fullName);
  const safeUrl = escapeHtml(resetUrl);

  const subject = 'Reset your Alumly password';

  const text = [
    `Hi ${fullName},`,
    '',
    'We received a request to reset your Alumly account password.',
    '',
    `Reset your password using this link (valid for 1 hour):`,
    resetUrl,
    '',
    'If you did not request a password reset, you can safely ignore this email — your password will remain unchanged.',
    '',
    'Warm regards,',
    'The Alumly Security Team'
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Alumly Password</title>
</head>
<body style="margin:0; padding:32px 16px; background:linear-gradient(135deg, #fff3ec 0%, #ffe6f0 100%); font-family:-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif; color:#16191c;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px; margin:0 auto;">
    <tr>
      <td style="background:#ffffff; border-radius:24px; padding:36px 32px; border:1px solid #f0e4e8;">
        <div style="margin-bottom:24px;">
          <span style="display:inline-block; padding:6px 14px; border-radius:9999px; background:#fff1f5; color:#d93b68; font-size:12px; font-weight:600; letter-spacing:0.04em; text-transform:uppercase;">
            ● Alumly Security
          </span>
        </div>

        <h1 style="margin:0 0 12px 0; font-size:24px; line-height:1.25; font-weight:700; color:#16191c;">
          Password Reset Request
        </h1>

        <p style="margin:0 0 18px 0; font-size:15px; line-height:1.6; color:#4a4a4c;">
          Hi <strong style="color:#16191c;">${safeName}</strong>, we received a request to reset the password for your Alumly account. Click the button below to choose a new password.
        </p>

        <div style="margin:26px 0;">
          <a href="${safeUrl}" style="display:inline-block; padding:13px 28px; border-radius:9999px; background:#16191c; color:#ffffff; font-size:15px; font-weight:600; text-decoration:none;">
            Reset Password
          </a>
        </div>

        <div style="background:#faf7f8; border:1px solid #f2e8ec; border-radius:16px; padding:16px 18px; margin:0 0 22px 0;">
          <p style="margin:0 0 6px 0; font-size:13px; font-weight:600; color:#16191c;">
            ⏱ This link expires in 1 hour
          </p>
          <p style="margin:0; font-size:13px; line-height:1.55; color:#64686e; word-break:break-all;">
            If the button doesn't work, copy and paste this link into your browser:<br>
            <a href="${safeUrl}" style="color:#d93b68; text-decoration:underline;">${safeUrl}</a>
          </p>
        </div>

        <p style="margin:0; font-size:13px; line-height:1.6; color:#64686e;">
          If you didn't request this change, you can safely ignore this email — your password will remain unchanged.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return sendMail({
    to: user.email,
    subject,
    text,
    html
  });
}

module.exports = {
  sendMail,
  sendWelcomeEmail,
  sendPasswordResetEmail
};
