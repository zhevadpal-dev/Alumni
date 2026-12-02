/**
 * Admin Controller (Protected Platform Administration)
 *
 * Handles /admin dashboard rendering and full data manipulation for
 * Users, Job Postings, Announcements, and Applications.
 * All routes are protected by requireAuth + requireRole('Admin').
 */

const UserModel = require('../models/userModel');
const JobPostingModel = require('../models/jobPostingModel');
const AnnouncementModel = require('../models/announcementModel');
const ApplicationModel = require('../models/applicationModel');
const AdminViews = require('../views/adminViews');
const mailService = require('../services/mailService');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

class AdminController {
  /**
   * GET /admin
   * Render the unified Alumly iOS Glassmorphism Admin Dashboard.
   */
  static async dashboard(req, res) {
    const [users, jobs, announcements, applications] = await Promise.all([
      UserModel.findAll(),
      JobPostingModel.getAllWithPoster(),
      AnnouncementModel.getAll(),
      ApplicationModel.getAllWithDetails()
    ]);

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(
      AdminViews.renderDashboard({
        users,
        jobs,
        announcements,
        applications,
        currentUser: req.session.user,
        query: req.query || {}
      })
    );
  }

  /**
   * POST /admin/users/:id/role
   * Update a user's role inline (Student / Alumni / Faculty / Teacher / Admin).
   */
  static async updateUserRole(req, res) {
    const targetId = parseInt(req.params.id, 10);
    const newRole = req.body?.role ? String(req.body.role).trim().toLowerCase() : '';

    if (isNaN(targetId)) {
      return res.redirect('/admin?tab=users&msg=Invalid%20user%20ID.&type=error');
    }

    if (Number(req.session.user.id) === targetId && newRole !== 'admin') {
      return res.redirect(
        '/admin?tab=users&msg=You%20cannot%20remove%20your%20own%20Admin%20role.&type=error'
      );
    }

    try {
      const updated = await UserModel.patch(targetId, { role: newRole });
      if (!updated) {
        return res.redirect('/admin?tab=users&msg=User%20not%20found.&type=error');
      }
      const msg = encodeURIComponent(`Updated ${updated.name}'s role to ${updated.role}.`);
      return res.redirect(`/admin?tab=users&msg=${msg}&type=success`);
    } catch (err) {
      return res.redirect(`/admin?tab=users&msg=${encodeURIComponent(err.message)}&type=error`);
    }
  }

  /**
   * POST /admin/users/:id/delete
   * Delete a user record (strictly prevents Admin from deleting their own active account).
   */
  static async deleteUser(req, res) {
    const targetId = parseInt(req.params.id, 10);

    if (isNaN(targetId)) {
      return res.redirect('/admin?tab=users&msg=Invalid%20user%20ID.&type=error');
    }

    if (Number(req.session.user.id) === targetId) {
      return res.redirect(
        '/admin?tab=users&msg=You%20cannot%20delete%20your%20own%20active%20Admin%20account.&type=error'
      );
    }

    const deleted = await UserModel.delete(targetId);
    if (!deleted) {
      return res.redirect('/admin?tab=users&msg=User%20not%20found.&type=error');
    }

    const msg = encodeURIComponent(`User "${deleted.name}" has been deleted.`);
    return res.redirect(`/admin?tab=users&msg=${msg}&type=success`);
  }

  /**
   * POST /admin/jobs/:id/delete
   * Delete a job posting from the Admin Panel.
   */
  static async deleteJob(req, res) {
    const jobId = parseInt(req.params.id, 10);
    if (isNaN(jobId)) {
      return res.redirect('/admin?tab=jobs&msg=Invalid%20job%20ID.&type=error');
    }

    const deleted = await JobPostingModel.delete(jobId);
    if (!deleted) {
      return res.redirect('/admin?tab=jobs&msg=Job%20posting%20not%20found.&type=error');
    }

    const msg = encodeURIComponent(`Job posting "${deleted.title}" deleted.`);
    return res.redirect(`/admin?tab=jobs&msg=${msg}&type=success`);
  }

  /**
   * POST /admin/announcements
   * Quick-publish a new institutional announcement from the Admin Panel.
   */
  static async createAnnouncement(req, res) {
    try {
      const created = await AnnouncementModel.create({
        title: req.body?.title,
        content: req.body?.content,
        category: req.body?.category || 'General',
        author: req.body?.author || req.session.user.name || 'Alumni Relations Office',
        authorId: req.session.user.id
      });
      const msg = encodeURIComponent(`Announcement "${created.title}" published.`);
      return res.redirect(`/admin?tab=announcements&msg=${msg}&type=success`);
    } catch (err) {
      return res.redirect(`/admin?tab=announcements&msg=${encodeURIComponent(err.message)}&type=error`);
    }
  }

  /**
   * POST /admin/announcements/:id/delete
   * Delete an announcement from the Admin Panel.
   */
  static async deleteAnnouncement(req, res) {
    const annId = parseInt(req.params.id, 10);
    if (isNaN(annId)) {
      return res.redirect('/admin?tab=announcements&msg=Invalid%20announcement%20ID.&type=error');
    }

    const deleted = await AnnouncementModel.delete(annId);
    if (!deleted) {
      return res.redirect('/admin?tab=announcements&msg=Announcement%20not%20found.&type=error');
    }

    const msg = encodeURIComponent(`Announcement "${deleted.title}" deleted.`);
    return res.redirect(`/admin?tab=announcements&msg=${msg}&type=success`);
  }

  /**
   * POST /admin/applications/:id/status
   * Update an application's recruitment pipeline status from the Admin Panel.
   */
  static async updateApplicationStatus(req, res) {
    const appId = parseInt(req.params.id, 10);
    const status = req.body?.status ? String(req.body.status).trim() : '';

    if (isNaN(appId)) {
      return res.redirect('/admin?tab=applications&msg=Invalid%20application%20ID.&type=error');
    }

    try {
      const updated = await ApplicationModel.patch(appId, { status });
      if (!updated) {
        return res.redirect('/admin?tab=applications&msg=Application%20not%20found.&type=error');
      }
      const msg = encodeURIComponent(`Application #${appId} status updated to "${updated.status}".`);
      return res.redirect(`/admin?tab=applications&msg=${msg}&type=success`);
    } catch (err) {
      return res.redirect(`/admin?tab=applications&msg=${encodeURIComponent(err.message)}&type=error`);
    }
  }

  /**
   * POST /admin/applications/:id/delete
   * Delete an application record from the Admin Panel.
   */
  static async deleteApplication(req, res) {
    const appId = parseInt(req.params.id, 10);
    if (isNaN(appId)) {
      return res.redirect('/admin?tab=applications&msg=Invalid%20application%20ID.&type=error');
    }

    const deleted = await ApplicationModel.delete(appId);
    if (!deleted) {
      return res.redirect('/admin?tab=applications&msg=Application%20not%20found.&type=error');
    }

    const msg = encodeURIComponent(`Application #${appId} removed.`);
    return res.redirect(`/admin?tab=applications&msg=${msg}&type=success`);
  }

  /**
   * POST /admin/mail-test
   * Send a test email via Mailtrap SMTP (mailService.sendMail) from the Admin Panel.
   */
  static async sendTestEmail(req, res) {
    const to = req.body?.to ? String(req.body.to).trim() : '';
    const subject =
      req.body?.subject && String(req.body.subject).trim()
        ? String(req.body.subject).trim()
        : 'Alumly SMTP Test Email';
    const message =
      req.body?.message && String(req.body.message).trim()
        ? String(req.body.message).trim()
        : 'Hello from Alumly! Your Mailtrap SMTP integration is working properly.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!to || !emailRegex.test(to)) {
      const errMsg = encodeURIComponent('Please enter a valid recipient email address.');
      return res.redirect(`/admin?tab=mail-test&msg=${errMsg}&type=error`);
    }

    const senderName = escapeHtml(req.session?.user?.name || req.session?.user?.full_name || 'Admin');
    const safeSubject = escapeHtml(subject);
    const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, '<br>');

    const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>${safeSubject}</title></head>
<body style="margin:0; padding:32px 16px; background:linear-gradient(135deg, #fff3ec 0%, #ffe6f0 100%); font-family:-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif; color:#16191c;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px; margin:0 auto;">
    <tr>
      <td style="background:#ffffff; border-radius:24px; padding:32px; border:1px solid #f0e4e8;">
        <span style="display:inline-block; padding:5px 12px; border-radius:9999px; background:#fff1f5; color:#d93b68; font-size:12px; font-weight:600; letter-spacing:0.04em; text-transform:uppercase; margin-bottom:16px;">● Alumly SMTP Test</span>
        <h2 style="margin:0 0 12px 0; font-size:22px; color:#16191c;">${safeSubject}</h2>
        <p style="margin:0 0 20px 0; font-size:15px; line-height:1.6; color:#4a4a4c;">${safeMessageHtml}</p>
        <p style="margin:0; font-size:13px; color:#64686e;">Triggered from the Alumly Admin Panel by <strong style="color:#16191c;">${senderName}</strong>.</p>
      </td>
    </tr>
  </table>
</body>
</html>`;

    try {
      const result = await mailService.sendMail({
        to,
        subject,
        text: message,
        html
      });

      if (result && result.sent) {
        const okMsg = encodeURIComponent(`Test email sent successfully to ${to}.`);
        return res.redirect(`/admin?tab=mail-test&msg=${okMsg}&type=success`);
      }

      const failMsg = encodeURIComponent(
        `Failed to send test email to ${to}: ${(result && result.error) || 'SMTP delivery error'}`
      );
      return res.redirect(`/admin?tab=mail-test&msg=${failMsg}&type=error`);
    } catch (err) {
      const failMsg = encodeURIComponent(`Failed to send test email: ${err.message}`);
      return res.redirect(`/admin?tab=mail-test&msg=${failMsg}&type=error`);
    }
  }
}

module.exports = AdminController;
