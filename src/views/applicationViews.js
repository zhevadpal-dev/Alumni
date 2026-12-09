/**
 * Application Views (Presentation Layer)
 * 
 * Generates server-rendered, responsive HTML view templates for the Application Tracking UI.
 * Canonical design.md Implementation:
 * - Dual Typography: Source Serif 4 (Headings) + Inter (UI) + JetBrains Mono (Eyebrows)
 * - Zero Drop-Shadows (Flat Hairline Architecture)
 * - Primary Button: Deep Teal (#1c5d5f) with Pill Shape (48px radius)
 * - Cards: 1px Fog Border (#d1d4d9)
 * - Pastel Domain Taxonomy (Canary Yellow for Applications)
 */

const { getGlobalStyles, getHeadTags, renderSharedHeader } = require('./styles');
const { getCurrentUser } = require('../middlewares/session');

class ApplicationViews {
  /**
   * Common CSS styling matching project design standards (design.md)
   */
  static getBaseStyles() {
    return getGlobalStyles();
  }

  static getLegacyAppStyles() {
    return getGlobalStyles();
  }

  static getUnusedLegacyStyles() {
    return `
      * { box-sizing: border-box; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        background-color: #f8fafc;
        color: #0f172a;
        margin: 0;
        padding: 24px;
        line-height: 1.5;
      }
      .container { max-width: 1040px; margin: 0 auto; }
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 2px solid #e2e8f0;
        padding-bottom: 16px;
        margin-bottom: 24px;
        flex-wrap: wrap;
        gap: 12px;
      }
      .brand { display: flex; align-items: center; gap: 12px; }
      .brand-icon { font-size: 2rem; }
      .title { font-size: 1.6rem; font-weight: 700; color: #0f172a; margin: 0; }
      .subtitle { color: #64748b; font-size: 0.95rem; margin-top: 4px; }
      
      .nav-links { display: flex; gap: 8px; flex-wrap: wrap; }
      .nav-links a {
        display: inline-block;
        background: #ffffff;
        color: #334155;
        border: 1px solid #cbd5e1;
        padding: 8px 14px;
        border-radius: 6px;
        text-decoration: none;
        font-weight: 500;
        font-size: 0.85rem;
        transition: all 0.15s ease;
      }
      .nav-links a:hover { background: #f1f5f9; color: #0f172a; }
      .nav-links a.active {
        background: #2563eb;
        color: #ffffff;
        border-color: #2563eb;
      }
      .nav-links a.active:hover { background: #1d4ed8; }

      .db-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: #ecfdf5;
        color: #047857;
        border: 1px solid #a7f3d0;
        padding: 6px 12px;
        border-radius: 9999px;
        font-size: 0.8rem;
        font-weight: 600;
        margin-bottom: 20px;
      }

      /* Alert banners */
      .alert {
        padding: 14px 18px;
        border-radius: 8px;
        margin-bottom: 20px;
        font-size: 0.92rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .alert-success { background: #dcfce7; color: #15803d; border: 1px solid #86efac; }
      .alert-error { background: #fee2e2; color: #b91c1c; border: 1px solid #fca5a5; }

      /* Metrics Grid */
      .metrics-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 16px;
        margin-bottom: 24px;
      }
      .metric-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 16px 20px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.04);
      }
      .metric-label { font-size: 0.8rem; color: #64748b; text-transform: uppercase; font-weight: 600; }
      .metric-value { font-size: 1.8rem; font-weight: 700; color: #0f172a; margin-top: 4px; }
      .metric-sub { font-size: 0.8rem; color: #94a3b8; margin-top: 2px; }

      /* Cards */
      .card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 24px;
        margin-bottom: 24px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      }
      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
        flex-wrap: wrap;
        gap: 10px;
      }
      .card-title { font-size: 1.25rem; font-weight: 700; color: #0f172a; margin: 0; }

      /* Badges */
      .badge {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 9999px;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.03em;
      }
      .badge-submitted { background: #e0f2fe; color: #0369a1; border: 1px solid #bae6fd; }
      .badge-under-review { background: #fef3c7; color: #92400e; border: 1px solid #fde68a; }
      .badge-shortlisted { background: #ede9fe; color: #5b21b6; border: 1px solid #ddd6fe; }
      .badge-interview-scheduled { background: #fce7f3; color: #9d174d; border: 1px solid #fbcfe8; }
      .badge-accepted { background: #dcfce7; color: #15803d; border: 1px solid #bbf7d0; }
      .badge-rejected { background: #fee2e2; color: #b91c1c; border: 1px solid #fecaca; }
      .badge-withdrawn { background: #f1f5f9; color: #64748b; border: 1px solid #e2e8f0; }

      /* Buttons */
      .btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 16px;
        border-radius: 6px;
        font-weight: 500;
        font-size: 0.85rem;
        text-decoration: none;
        cursor: pointer;
        border: 1px solid transparent;
        transition: background 0.15s ease;
      }
      .btn-primary { background: #16191c; color: #ffffff; border-radius: 100px; }
      .btn-primary:hover { background: #2c3137; }
      .btn-secondary { background: #ffffff; color: #334155; border-color: #cbd5e1; }
      .btn-secondary:hover { background: #f1f5f9; }
      .btn-danger { background: #ffffff; color: #dc2626; border-color: #fca5a5; }
      .btn-danger:hover { background: #fee2e2; }
      .btn-success { background: #16a34a; color: #ffffff; }
      .btn-success:hover { background: #15803d; }
      .btn-sm { padding: 5px 10px; font-size: 0.8rem; }

      /* Forms */
      .form-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 16px;
      }
      .form-group { margin-bottom: 16px; }
      .form-group.full { grid-column: 1 / -1; }
      label {
        display: block;
        font-weight: 600;
        font-size: 0.85rem;
        color: #334155;
        margin-bottom: 6px;
      }
      input[type="text"], input[type="email"], input[type="url"], select, textarea {
        width: 100%;
        padding: 9px 12px;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        font-size: 0.9rem;
        color: #0f172a;
        background: #ffffff;
        font-family: inherit;
      }
      input:focus, select:focus, textarea:focus {
        outline: none;
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
      }
      textarea { resize: vertical; min-height: 90px; }
      .form-hint { font-size: 0.75rem; font-weight: 400; line-height: 1.4; color: rgba(22, 25, 28, 0.6); margin-top: 6px; padding-left: 4px; display: block; }

      /* Filter Toolbar */
      .filter-toolbar {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        padding: 16px;
        margin-bottom: 24px;
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: flex-end;
      }

      /* Tables */
      .table-wrapper {
        overflow-x: auto;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        background: #ffffff;
        margin-bottom: 24px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      }
      table { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.9rem; }
      th {
        background-color: #f8fafc;
        color: #475569;
        font-weight: 600;
        padding: 12px 16px;
        border-bottom: 1px solid #e2e8f0;
      }
      td { padding: 12px 16px; border-bottom: 1px solid #f1f5f9; color: #334155; vertical-align: middle; }
      tr:last-child td { border-bottom: none; }
      tr:hover td { background-color: #f8fafc; }

      .empty-state {
        text-align: center;
        padding: 48px 24px;
        color: #64748b;
      }
      .empty-icon { font-size: 3rem; margin-bottom: 12px; }
    `;
  }

  /**
   * Universal header navigation bar
   */
  static renderNavbar() {
    return renderSharedHeader();
  }

  /**
   * Format application status badge class
   */
  static getStatusBadgeClass(status = '') {
    const norm = String(status).toLowerCase().replace(/\s+/g, '-');
    return `badge-${norm}`;
  }

  /**
   * Render Flash Message banner if present in query parameters
   */
  static renderFlashBanner(query = {}) {
    if (query.status === 'created') {
      return `<div class="alert alert-success">✅ Application submitted successfully!</div>`;
    }
    if (query.status === 'updated') {
      return `<div class="alert alert-success">✅ Application review status was updated successfully!</div>`;
    }
    if (query.status === 'deleted') {
      return `<div class="alert alert-success">🗑️ Application was removed / withdrawn successfully.</div>`;
    }
    if (query.error) {
      return `<div class="alert alert-error">❌ ${escapeHtml(query.error)}</div>`;
    }
    return '';
  }

  /**
   * 1. GET /applications (Applications Tracking Dashboard View)
   */
  static renderList(applications = [], stats = {}, filter = {}, jobs = [], users = []) {
    const totalApps = applications.length;
    const underReview = applications.filter(a => a.status === 'Under Review').length;
    const shortlisted = applications.filter(a => a.status === 'Shortlisted' || a.status === 'Interview Scheduled').length;
    const accepted = applications.filter(a => a.status === 'Accepted').length;

    const jobOptions = jobs.map(j => `
      <option value="${j.id}" ${filter.jobId == j.id ? 'selected' : ''}>
        ${escapeHtml(j.title)} (${escapeHtml(j.company)})
      </option>
    `).join('');

    const userOptions = users.map(u => `
      <option value="${u.id}" ${filter.userId == u.id ? 'selected' : ''}>
        ${escapeHtml(u.name)} (${escapeHtml(u.role || 'alumni')} - ${escapeHtml(u.department || 'N/A')})
      </option>
    `).join('');

    const listCurrentUser = getCurrentUser();
    const listIsAdmin = Boolean(
      listCurrentUser && String(listCurrentUser.role || '').trim().toLowerCase() === 'admin'
    );

    const tableRowsHtml = applications.length > 0
      ? applications.map(app => `
          <tr>
            <td><strong>#${app.id}</strong></td>
            <td>
              <a href="/users/${app.userId}" class="candidate-link">
                ${escapeHtml(app.applicant ? app.applicant.name : 'Candidate #' + app.userId)}
              </a><br>
              <small style="color: #4a4a4c;">${escapeHtml(app.applicant ? app.applicant.email : '')}</small>
              <div style="display: flex; flex-wrap: wrap; gap: 5px; margin-top: 5px;">
                ${app.hasResumePdf ? `<a href="/applications/${app.id}/resume" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:3px; padding:2px 9px; border-radius:9999px; background:rgba(22,25,28,0.08); color:#16191c; font-size:0.72rem; font-weight:600; text-decoration:none;">📄 Resume PDF</a>` : (app.resumeUrl ? `<a href="${escapeHtml(app.resumeUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:3px; padding:2px 9px; border-radius:9999px; background:rgba(22,25,28,0.08); color:#16191c; font-size:0.72rem; font-weight:600; text-decoration:none;">📄 Resume</a>` : '')}
                ${app.linkedinUrl ? `<a href="${escapeHtml(app.linkedinUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:3px; padding:2px 9px; border-radius:9999px; background:rgba(10,102,194,0.1); color:#0a66c2; font-size:0.72rem; font-weight:600; text-decoration:none;">LinkedIn ↗</a>` : ''}
                ${app.githubUrl ? `<a href="${escapeHtml(app.githubUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:3px; padding:2px 9px; border-radius:9999px; background:rgba(22,25,28,0.08); color:#16191c; font-size:0.72rem; font-weight:600; text-decoration:none;">GitHub ↗</a>` : ''}
              </div>
            </td>
            <td>
              <a href="/jobs/${app.jobId}" class="candidate-link">
                ${escapeHtml(app.job ? app.job.title : 'Job #' + app.jobId)}
              </a><br>
              <small style="color: #4a4a4c;">🏢 ${escapeHtml(app.job ? app.job.company : '')}</small>
            </td>
            <td>
              <span class="badge ${this.getStatusBadgeClass(app.status)}">${escapeHtml(app.status)}</span>
            </td>
            <td style="color: #4a4a4c; font-size: 0.88rem;">${new Date(app.appliedAt).toLocaleDateString()}</td>
            <td>
              ${
                listIsAdmin
                  ? `<form action="/applications/${app.id}/status" method="POST" style="display: flex; gap: 6px; align-items: center;">
                      <select name="status" class="select-glass-sm" onchange="this.form.submit()">
                        <option value="Submitted" ${app.status === 'Submitted' ? 'selected' : ''}>Submitted</option>
                        <option value="Under Review" ${app.status === 'Under Review' ? 'selected' : ''}>Under Review</option>
                        <option value="Shortlisted" ${app.status === 'Shortlisted' ? 'selected' : ''}>Shortlisted</option>
                        <option value="Interview Scheduled" ${app.status === 'Interview Scheduled' ? 'selected' : ''}>Interview</option>
                        <option value="Accepted" ${app.status === 'Accepted' ? 'selected' : ''}>Accepted</option>
                        <option value="Rejected" ${app.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
                        <option value="Withdrawn" ${app.status === 'Withdrawn' ? 'selected' : ''}>Withdrawn</option>
                      </select>
                      <a href="/applications/${app.id}" class="btn-icon-glass" title="View Dossier">👁️</a>
                      <button type="submit" formaction="/applications/${app.id}/delete" class="btn-icon-glass btn-delete" title="Withdraw / Delete" onclick="return confirm('Withdraw application #${app.id}?');">🗑️</button>
                    </form>`
                  : `<a href="/applications/${app.id}" class="btn-glass-pill" style="padding: 6px 14px; font-size: 0.82rem;">View Dossier →</a>`
              }
            </td>
          </tr>
        `).join('')
      : `
        <tr>
          <td colspan="6">
            <div class="empty-state">
              <div class="empty-icon">📝</div>
              <h3>No Job Applications Found</h3>
              <p>There are no candidate applications matching your query. Explore job postings to submit applications.</p>
              <a href="/jobs" class="btn btn-primary" style="margin-top: 8px;">Explore Job Board →</a>
            </div>
          </td>
        </tr>
      `;

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        ${getHeadTags('Applications Board | Alumly')}
      </head>
      <body>
        ${this.renderNavbar('applications')}

        <div class="container">
          <div style="margin-bottom: 20px;">
            <div class="db-badge">🟢 System Online</div>
          </div>

          ${this.renderFlashBanner(filter)}

          <!-- Metrics Row -->
          <div class="metrics-grid">
            <div class="metric-card">
              <div class="metric-label">Total Submissions</div>
              <div class="metric-value">${totalApps}</div>
              <div class="metric-sub">Total candidate applications</div>
            </div>
            <div class="metric-card">
              <div class="metric-label">Under Review</div>
              <div class="metric-value" style="color: #b45309;">${underReview}</div>
              <div class="metric-sub">Active screening</div>
            </div>
            <div class="metric-card">
              <div class="metric-label">Shortlisted / Interview</div>
              <div class="metric-value" style="color: #6b21a8;">${shortlisted}</div>
              <div class="metric-sub">Advanced stages</div>
            </div>
            <div class="metric-card">
              <div class="metric-label">Accepted Offers</div>
              <div class="metric-value" style="color: #16a34a;">${accepted}</div>
              <div class="metric-sub">Successful placements</div>
            </div>
          </div>

          <!-- Filter Toolbar -->
          <form action="/applications" method="GET" class="filter-toolbar">
            <div style="flex: 2; min-width: 220px;">
              <label for="f_jobId">Filter by Job Posting</label>
              <select id="f_jobId" name="jobId">
                <option value="">All Job Opportunities</option>
                ${jobOptions}
              </select>
            </div>
            <div style="flex: 2; min-width: 200px;">
              <label for="f_userId">Filter by Candidate</label>
              <select id="f_userId" name="userId">
                <option value="">All Candidates</option>
                ${userOptions}
              </select>
            </div>
            <div style="flex: 1; min-width: 140px;">
              <label for="f_status">Review Status</label>
              <select id="f_status" name="status">
                <option value="">All Statuses</option>
                <option value="Submitted" ${filter.status === 'Submitted' ? 'selected' : ''}>Submitted</option>
                <option value="Under Review" ${filter.status === 'Under Review' ? 'selected' : ''}>Under Review</option>
                <option value="Shortlisted" ${filter.status === 'Shortlisted' ? 'selected' : ''}>Shortlisted</option>
                <option value="Interview Scheduled" ${filter.status === 'Interview Scheduled' ? 'selected' : ''}>Interview Scheduled</option>
                <option value="Accepted" ${filter.status === 'Accepted' ? 'selected' : ''}>Accepted</option>
                <option value="Rejected" ${filter.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
                <option value="Withdrawn" ${filter.status === 'Withdrawn' ? 'selected' : ''}>Withdrawn</option>
              </select>
            </div>
            <div style="display: flex; gap: 8px;">
              <button type="submit" class="btn btn-primary">Filter</button>
              <a href="/applications" class="btn btn-secondary">Clear</a>
            </div>
          </form>

          <!-- Applications Table -->
          <div class="glass-table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Candidate</th>
                  <th>Target Position & Company</th>
                  <th>Status</th>
                  <th>Applied On</th>
                  <th>Review Action</th>
                </tr>
              </thead>
              <tbody>
                ${tableRowsHtml}
              </tbody>
            </table>
          </div>

          <!-- Admin-Only Create Application FAB + Scrollable Frosted-Glass Modal -->
          ${(() => {
            const currentUser = getCurrentUser();
            const isAdmin = Boolean(
              currentUser && String(currentUser.role || '').trim().toLowerCase() === 'admin'
            );
            if (!isAdmin) return '';

            const adminUserOptions = users
              .map(
                (u) =>
                  `<option value="${u.id}" ${Number(u.id) === Number(currentUser.id) ? 'selected' : ''}>${escapeHtml(u.name)} (${escapeHtml(u.role)})</option>`
              )
              .join('');

            return `
          <style>
            .app-fab-btn {
              position: fixed;
              bottom: 32px;
              right: 32px;
              z-index: 900;
              width: 60px;
              height: 60px;
              border-radius: 50%;
              background: #16191c;
              color: #ffffff;
              border: 1px solid rgba(255, 255, 255, 0.16);
              display: inline-flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              box-shadow: 0 12px 28px rgba(22, 25, 28, 0.22);
              transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease;
            }
            .app-fab-btn:hover {
              transform: scale(1.07);
              background: #23272c;
              box-shadow: 0 16px 34px rgba(22, 25, 28, 0.28);
            }
            .app-fab-btn:active {
              transform: scale(0.98);
            }
            @media (max-width: 640px) {
              .app-fab-btn {
                bottom: 20px;
                right: 20px;
              }
            }
            .app-modal-backdrop {
              position: fixed;
              inset: 0;
              z-index: 1050;
              background: rgba(22, 25, 28, 0.36);
              backdrop-filter: blur(8px);
              -webkit-backdrop-filter: blur(8px);
              display: none;
              align-items: center;
              justify-content: center;
              padding: 20px;
            }
            .app-modal-backdrop.is-open {
              display: flex;
            }
            .app-modal-card {
              width: 100%;
              max-width: 720px;
              max-height: 88vh;
              overflow-y: auto;
              background: rgba(255, 255, 255, 0.88);
              backdrop-filter: blur(22px);
              -webkit-backdrop-filter: blur(22px);
              border: 1px solid rgba(255, 255, 255, 0.94);
              border-radius: 24px;
              padding: 28px 30px;
              box-shadow: 0 24px 64px rgba(22, 25, 28, 0.18);
            }
            .app-modal-header {
              display: flex;
              align-items: flex-start;
              justify-content: space-between;
              gap: 16px;
              margin-bottom: 20px;
            }
            .app-modal-close {
              width: 36px;
              height: 36px;
              border-radius: 50%;
              border: 1px solid rgba(22, 25, 28, 0.12);
              background: rgba(255, 255, 255, 0.85);
              color: #16191c;
              font-size: 1.25rem;
              line-height: 1;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              flex-shrink: 0;
            }
            .app-modal-close:hover {
              background: #16191c;
              color: #ffffff;
            }
          </style>

          <button
            type="button"
            id="openCreateApplicationModal"
            class="app-fab-btn"
            aria-label="Create Application"
            title="Create Application"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>

          <div class="app-modal-backdrop" id="createApplicationModal" role="dialog" aria-modal="true" aria-labelledby="createApplicationModalTitle">
            <div class="app-modal-card">
              <div class="app-modal-header">
                <div>
                  <span class="badge" style="background: rgba(255, 255, 255, 0.7); color: #16191c; border: 1px solid rgba(255, 255, 255, 0.9); margin-bottom: 8px;">● ADMIN ONLY</span>
                  <h2 id="createApplicationModalTitle" class="card-title" style="margin: 0; font-family: var(--font-serif); font-size: 1.5rem; color: #16191c;">📝 Submit New Application</h2>
                  <p style="color: #4a4a4c; font-size: 0.86rem; margin: 4px 0 0 0;">
                    Register an application on behalf of a candidate for an active opportunity.
                  </p>
                </div>
                <button type="button" class="app-modal-close" id="closeCreateApplicationModal" aria-label="Close modal">&times;</button>
              </div>

              <form action="/applications" method="POST" enctype="multipart/form-data" id="createApplicationForm">
                <div class="form-grid form-grid-2col">
                  <div class="form-group">
                    <label for="new_userId">Candidate Applicant *</label>
                    <select id="new_userId" name="userId" class="form-control" required>
                      <option value="">-- Choose Candidate User --</option>
                      ${adminUserOptions}
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="new_jobId">Target Job Opportunity *</label>
                    <select id="new_jobId" name="jobId" class="form-control" required>
                      <option value="">-- Choose Job Opening --</option>
                      ${jobOptions}
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="new_status">Initial Review Status</label>
                    <select id="new_status" name="status" class="form-control">
                      <option value="Submitted" selected>Submitted</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Interview Scheduled">Interview Scheduled</option>
                      <option value="Accepted">Accepted</option>
                    </select>
                  </div>
                  <div class="form-group full">
                    <label for="new_resume_pdf">Resume / CV (PDF) *</label>
                    <div style="position: relative;">
                      <input
                        type="file"
                        id="new_resume_pdf"
                        name="resume_pdf"
                        accept="application/pdf,.pdf"
                        required
                        style="position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; bottom: 0; left: 16px;"
                      >
                      <div
                        id="new-resume-upload-box"
                        role="button"
                        tabindex="0"
                        aria-controls="new_resume_pdf"
                        style="background: rgba(255, 255, 255, 0.85); border: 1px solid rgba(22, 25, 28, 0.14); border-radius: 16px; padding: 8px 12px; display: flex; align-items: center; gap: 12px; cursor: pointer;"
                      >
                        <span style="display: inline-flex; align-items: center; justify-content: center; padding: 8px 16px; border-radius: 9999px; background: #16191c; color: #ffffff; font-size: 0.84rem; font-weight: 600; white-space: nowrap;">Choose PDF File</span>
                        <span id="new-resume-box-hint" style="color: #64686e; font-size: 0.88rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">Select a PDF document...</span>
                      </div>
                    </div>
                    <p id="new-resume-file-status" style="margin: 8px 0 0 2px; font-size: 0.82rem; color: #64686e;">No file selected · PDF format only, max 5 MB</p>
                  </div>
                  <div class="form-group">
                    <label for="new_linkedin_url">LinkedIn Profile (Optional)</label>
                    <input type="url" id="new_linkedin_url" name="linkedin_url" class="form-control" style="border-radius: 16px;" placeholder="https://linkedin.com/in/username">
                  </div>
                  <div class="form-group">
                    <label for="new_github_url">GitHub Profile (Optional)</label>
                    <input type="url" id="new_github_url" name="github_url" class="form-control" style="border-radius: 16px;" placeholder="https://github.com/username">
                  </div>
                  <div class="form-group full">
                    <label for="new_coverLetter">Cover Letter / Statement</label>
                    <textarea id="new_coverLetter" name="coverLetter" class="form-control" placeholder="Candidate introductory statement or referral background..."></textarea>
                  </div>
                  <div class="form-group full">
                    <label for="new_notes">Notes</label>
                    <input type="text" id="new_notes" name="notes" class="form-control" placeholder="e.g. Available for interview next week">
                  </div>
                </div>

                <div style="margin-top: 18px; display: flex; justify-content: flex-end; gap: 8px;">
                  <button type="reset" class="btn btn-secondary" style="border-radius: 100px;">Reset</button>
                  <button type="submit" class="btn btn-primary">✅ Submit Application</button>
                </div>
              </form>
            </div>
          </div>

          <script>
            (function () {
              var openBtn = document.getElementById('openCreateApplicationModal');
              var modal = document.getElementById('createApplicationModal');
              var closeBtn = document.getElementById('closeCreateApplicationModal');
              var form = document.getElementById('createApplicationForm');
              var input = document.getElementById('new_resume_pdf');
              var box = document.getElementById('new-resume-upload-box');
              var boxHint = document.getElementById('new-resume-box-hint');
              var statusEl = document.getElementById('new-resume-file-status');
              if (!openBtn || !modal) return;

              function openModal() {
                modal.classList.add('is-open');
                document.body.style.overflow = 'hidden';
              }
              function closeModal() {
                modal.classList.remove('is-open');
                document.body.style.overflow = '';
              }

              openBtn.addEventListener('click', openModal);
              if (closeBtn) closeBtn.addEventListener('click', closeModal);
              modal.addEventListener('click', function (e) {
                if (e.target === modal) closeModal();
              });
              document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
              });

              function formatBytes(bytes) {
                if (!bytes || bytes < 1024) return (bytes || 0) + ' B';
                if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
                return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
              }

              function resetFileUi() {
                if (statusEl) {
                  statusEl.textContent = 'No file selected · PDF format only, max 5 MB';
                  statusEl.style.color = '#64686e';
                  statusEl.style.fontWeight = '400';
                }
                if (boxHint) {
                  boxHint.textContent = 'Select a PDF document...';
                  boxHint.style.color = '#64686e';
                }
              }

              if (box && input) {
                box.addEventListener('click', function () { input.click(); });
                box.addEventListener('keydown', function (e) {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    input.click();
                  }
                });
                input.addEventListener('change', function () {
                  var file = input.files && input.files[0];
                  if (file) {
                    if (statusEl) {
                      statusEl.textContent = 'Selected: ' + file.name + ' (' + formatBytes(file.size) + ')';
                      statusEl.style.color = '#16191c';
                      statusEl.style.fontWeight = '600';
                    }
                    if (boxHint) {
                      boxHint.textContent = 'Ready to upload';
                      boxHint.style.color = '#16191c';
                    }
                  } else {
                    resetFileUi();
                  }
                });
              }

              if (form) {
                form.addEventListener('reset', function () {
                  setTimeout(resetFileUi, 0);
                });
              }
            })();
          </script>`;
          })()}

        </div>
      </body>
      </html>
    `;
  }

  /**
   * 2. GET /applications/:id (Single Application Dossier View)
   */
  static renderDetail(app, query = {}) {
    const currentUser = getCurrentUser();
    const isAdmin = Boolean(
      currentUser && String(currentUser.role || '').trim().toLowerCase() === 'admin'
    );

    const hasPdf = Boolean(app.hasResumePdf || app.resumePdfName);
    const resumeActionHtml = hasPdf
      ? `
        <div style="margin-top: 10px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
          <a href="/applications/${app.id}/resume" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="display: inline-flex; border-radius: 9999px;">📄 View PDF Resume ↗</a>
          ${app.resumePdfName ? `<span style="font-size: 0.8rem; color: #64686e;">${escapeHtml(app.resumePdfName)}</span>` : ''}
        </div>`
      : app.resumeUrl
      ? `<a href="${escapeHtml(app.resumeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="margin-top: 10px; display: inline-flex; border-radius: 9999px;">Open Resume Document ↗</a>`
      : '<div style="margin-top: 8px; color: #6d6c6b; font-size: 0.88rem;">No resume attached</div>';

    const socialLinksHtml =
      app.linkedinUrl || app.githubUrl
        ? `
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px;">
            ${app.linkedinUrl ? `<a href="${escapeHtml(app.linkedinUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:5px; padding:5px 12px; border-radius:9999px; background:rgba(10,102,194,0.1); color:#0a66c2; font-size:0.8rem; font-weight:600; text-decoration:none;">LinkedIn ↗</a>` : ''}
            ${app.githubUrl ? `<a href="${escapeHtml(app.githubUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:5px; padding:5px 12px; border-radius:9999px; background:rgba(22,25,28,0.08); color:#16191c; font-size:0.8rem; font-weight:600; text-decoration:none;">GitHub ↗</a>` : ''}
          </div>`
        : '';

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        ${getHeadTags(`Application #${app.id} | Alumly`)}
      </head>
      <body>
        ${this.renderNavbar('applications')}

        <div class="container">
          <div style="margin-bottom: 20px;">
            <a href="${isAdmin ? '/applications' : '/my-applications'}" class="btn-glass-pill">← Back to ${isAdmin ? 'Applications Board' : 'My Applications'}</a>
          </div>

          ${this.renderFlashBanner(query)}

          <!-- Application Header Card -->
          <div class="glass-form-card">
            <div class="card-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; margin-bottom: 24px;">
              <div>
                <span class="badge ${this.getStatusBadgeClass(app.status)}">${escapeHtml(app.status)}</span>
                <span style="font-size: 0.85rem; color: #4a4a4c; margin-left: 8px;">Submitted: ${new Date(app.appliedAt).toLocaleString()}</span>
                <h1 style="font-family: var(--font-serif); font-size: 1.8rem; margin: 12px 0 4px 0; color: #16191c;">Application #${app.id} Dossier</h1>
              </div>
              ${
                isAdmin
                  ? `<div>
                      <form action="/applications/${app.id}/delete" method="POST" onsubmit="return confirm('Withdraw / Delete application #${app.id}?');" style="display:inline;">
                        <button type="submit" class="btn-glass-pill btn-delete">🗑️ Delete Application</button>
                      </form>
                    </div>`
                  : ''
              }
            </div>

            <!-- Candidate & Target Job Side by Side -->
            <div class="metrics-grid" style="grid-template-columns: 1fr 1fr; margin-bottom: 24px;">
              <div class="metric-card">
                <div class="metric-label">👤 Candidate Profile</div>
                <div style="font-size: 1.15rem; font-weight: 700; margin-top: 4px;">
                  ${app.applicant ? `<a href="/users/${app.applicant.id}" class="candidate-link">${escapeHtml(app.applicant.name)}</a>` : 'Candidate #' + app.userId}
                </div>
                <div style="font-size: 0.88rem; color: #4a4a4c; margin-top: 4px; line-height: 1.5;">
                  ✉️ ${escapeHtml(app.applicant ? app.applicant.email : 'N/A')}<br>
                  🎓 Role: ${escapeHtml(app.applicant ? app.applicant.role : 'alumni')} | Dept: ${escapeHtml(app.applicant ? app.applicant.department : 'General')}
                </div>
              </div>

              <div class="metric-card">
                <div class="metric-label">💼 Target Opportunity</div>
                <div style="font-size: 1.15rem; font-weight: 700; margin-top: 4px;">
                  ${app.job ? `<a href="/jobs/${app.job.id}" class="candidate-link">${escapeHtml(app.job.title)}</a>` : 'Job #' + app.jobId}
                </div>
                <div style="font-size: 0.88rem; color: #4a4a4c; margin-top: 4px; line-height: 1.5;">
                  🏢 Company: <strong>${escapeHtml(app.job ? app.job.company : 'N/A')}</strong><br>
                  📍 Location: ${escapeHtml(app.job ? app.job.location : 'Remote')} | Status: ${escapeHtml(app.job ? app.job.status : 'Active')}
                </div>
              </div>
            </div>

            <!-- Cover Letter -->
            <div style="margin-bottom: 24px;">
              <h3 style="font-family: var(--font-serif); font-size: 1.15rem; color: #16191c; margin-bottom: 10px;">Cover Letter / Personal Statement</h3>
              <div style="background: rgba(255, 255, 255, 0.45); border: 1px solid rgba(255, 255, 255, 0.6); border-radius: 16px; padding: 18px; white-space: pre-wrap; color: #16191c; line-height: 1.6;">
                ${escapeHtml(app.coverLetter || 'No cover letter attached.')}
              </div>
            </div>

            <!-- Resume Link & Notes -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin-bottom: 24px;">
              <div style="background: rgba(255, 255, 255, 0.45); border: 1px solid rgba(255, 255, 255, 0.6); border-radius: 16px; padding: 18px;">
                <span class="metric-label">📄 Attached Resume &amp; Links</span>
                ${resumeActionHtml}
                ${socialLinksHtml}
              </div>
              <div style="background: rgba(255, 255, 255, 0.45); border: 1px solid rgba(255, 255, 255, 0.6); border-radius: 16px; padding: 18px;">
                <span class="metric-label">📝 Reviewer Notes</span><br>
                <div style="margin-top: 8px; color: #16191c; font-size: 0.92rem; line-height: 1.5;">
                  ${escapeHtml(app.notes || 'No reviewer notes recorded yet.')}
                </div>
              </div>
            </div>

            ${
              isAdmin
                ? `<!-- Update Review Status Action Panel (Admin Only) -->
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.5); padding-top: 20px;">
              <h3 style="font-family: var(--font-serif); font-size: 1.15rem; color: #16191c; margin-bottom: 12px;">Advance Review Workflow</h3>
              <form action="/applications/${app.id}/status" method="POST" style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end;">
                <div style="min-width: 200px;">
                  <label for="status_select">Application Status</label>
                  <select id="status_select" name="status" class="form-control">
                    <option value="Submitted" ${app.status === 'Submitted' ? 'selected' : ''}>Submitted</option>
                    <option value="Under Review" ${app.status === 'Under Review' ? 'selected' : ''}>Under Review</option>
                    <option value="Shortlisted" ${app.status === 'Shortlisted' ? 'selected' : ''}>Shortlisted</option>
                    <option value="Interview Scheduled" ${app.status === 'Interview Scheduled' ? 'selected' : ''}>Interview Scheduled</option>
                    <option value="Accepted" ${app.status === 'Accepted' ? 'selected' : ''}>Accepted</option>
                    <option value="Rejected" ${app.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
                    <option value="Withdrawn" ${app.status === 'Withdrawn' ? 'selected' : ''}>Withdrawn</option>
                  </select>
                </div>
                <div style="flex: 2; min-width: 250px;">
                  <label for="notes_input">Update Reviewer Notes</label>
                  <input type="text" id="notes_input" name="notes" class="form-control" placeholder="e.g. Cleared technical interview round 2" value="${escapeHtml(app.notes || '')}">
                </div>
                <button type="submit" class="btn btn-primary" style="padding: 12px 24px;">💾 Update Status</button>
              </form>
            </div>`
                : `<!-- Read-Only Application Status Summary (Non-Admin) -->
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.5); padding-top: 20px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
              <div style="display: inline-flex; align-items: center; gap: 10px;">
                <span style="font-size: 0.9rem; font-weight: 600; color: #4a4a4c;">Current Status:</span>
                <span class="badge ${this.getStatusBadgeClass(app.status)}">${escapeHtml(app.status)}</span>
              </div>
              <span style="font-size: 0.84rem; color: #64686e;">Application status and reviewer notes are updated by Alumly administrators.</span>
            </div>`
            }

          </div>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Render Error Page
   */
  static renderError(message = 'An unexpected error occurred.', backUrl = '/applications') {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        ${getHeadTags('Error | Alumly')}
      </head>
      <body>
        ${this.renderNavbar('applications')}

        <div class="container" style="max-width: 600px; padding-top: 40px; padding-bottom: 64px;">
          <div class="glass-form-card" style="text-align: center; padding: 40px 28px;">
            <div style="font-size: 3rem; margin-bottom: 12px;">⚠️</div>
            <h1 style="font-family: var(--font-serif); font-size: 1.75rem; color: #b91c1c; margin: 0 0 12px 0;">Application Operation Failed</h1>
            <p style="color: #4a4a4c; max-width: 500px; margin: 0 auto 24px auto; line-height: 1.5;">${escapeHtml(message)}</p>
            <a href="${backUrl}" class="btn btn-primary">&larr; Return Back</a>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}

/**
 * Sanitize untrusted input strings to avoid XSS
 */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

module.exports = ApplicationViews;
