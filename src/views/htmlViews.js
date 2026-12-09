/**
 * HTML Views (Presentation Layer)
 * 
 * Generates server-rendered, responsive HTML view templates for web browser clients.
 * Canonical design.md Implementation:
 * - Dual Typography: Source Serif 4 (Headings) + Inter (UI) + JetBrains Mono (Eyebrows)
 * - Zero Drop-Shadows (Flat Hairline Architecture)
 * - Primary Button: Deep Teal (#1c5d5f) with Pill Shape (48px radius)
 * - Cards: 1px Fog Border (#d1d4d9)
 * - Pastel Domain Taxonomy (Soft Violet for Alumni, Mint Green for Jobs, Canary Yellow for Applications, Petal Pink for Events)
 */

const { getGlobalStyles, getHeadTags, renderSharedHeader } = require('./styles');
const { getCurrentUser } = require('../middlewares/session');

class HtmlViews {
  /**
   * Home page workbench view (Temporary Bench Design & Operation Center)
   * @param {Object} [stats={}]
   * @returns {string} HTML markup
   */
  static renderHome(stats = {}) {
    const userCount = stats.users !== undefined ? stats.users : 10;
    const jobCount = stats.jobs !== undefined ? stats.jobs : 26;
    const appCount = stats.applications !== undefined ? stats.applications : 14;
    const annCount = stats.announcements !== undefined ? stats.announcements : 8;
    const currentUser = getCurrentUser();
    const heroActionsHtml = currentUser
      ? `
        <a href="/jobs" class="btn btn-primary">Explore Job Board</a>
        <a href="/profile" class="btn btn-secondary">My Profile →</a>
      `
      : `
        <a href="/register" class="btn btn-primary">Get Started ➔</a>
        <a href="#jobs" class="btn btn-secondary">Explore Job Board</a>
      `;

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Alumly — Alumni & Career Network</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>

  <!-- 1. FLOATING PILL TOP NAVIGATION BAR (DYNAMIC ROLE-BASED HEADER) -->
  ${renderSharedHeader({ hideSignIn: true })}

  <!-- 2. HERO SECTION -->
  <section class="hero-section">
    <div class="container hero-content">
      <div class="hero-pill-badge">
        <span class="dot"></span>
        <span>ALUMNI PLATFORM 2.0 • CAREER NETWORK</span>
      </div>

      <h1 class="hero-headline">
        Your Modern <strong>Alumni Network</strong>
      </h1>

      <p class="hero-subtext">
        Connect graduates with premier career opportunities, track application lifecycles, and empower academic institutions with an editorial, high-performance career network.
      </p>

      <div class="hero-actions">
        ${heroActionsHtml}
      </div>
    </div>
  </section>

  <!-- 3. FEATURE SECTION: PLATFORM FEATURES -->
  <section class="section" id="pillars">
    <div class="container">
      <div class="section-header text-center">
        <span class="eyebrow">Platform Features</span>
        <h2 class="section-title">An Integrated Suite for Academic Communities</h2>
        <p class="section-desc" style="margin: 0 auto;">
          Everything you need to connect graduates, share career opportunities, and keep your campus community engaged.
        </p>
      </div>

      <div class="pillars-grid">
        <div class="pillar-card bg-violet">
          <div>
            <div class="pillar-tag">● Alumni Directory</div>
            <h3 class="pillar-title">Global Alumni Network</h3>
            <p class="pillar-desc">
              Comprehensive graduate dossiers detailing faculties, graduation classes, current companies, and research credentials (${userCount} registered).
            </p>
          </div>
          <a href="/users" class="btn btn-primary btn-sm">Browse Members →</a>
        </div>

        <div class="pillar-card bg-mint">
          <div>
            <div class="pillar-tag">● Career Opportunities</div>
            <h3 class="pillar-title">Verified Job Board</h3>
            <p class="pillar-desc">
              Exclusive employment, internship, and research positions curated by corporate partners and distinguished alumni (${jobCount} active).
            </p>
          </div>
          <a href="/jobs" class="btn btn-primary btn-sm">View Postings →</a>
        </div>

        <div class="pillar-card bg-canary">
          <div>
            <div class="pillar-tag">● Applicant Tracking</div>
            <h3 class="pillar-title">Applications & Review Pipeline</h3>
            <p class="pillar-desc">
              Structured stages from Submission to Technical Interview and Acceptance with attached resumes and reviewer notes (${appCount} candidates).
            </p>
          </div>
          <a href="/applications" class="btn btn-primary btn-sm">Open Applications Board →</a>
        </div>

        <div class="pillar-card bg-pink">
          <div>
            <div class="pillar-tag">● Campus & Events</div>
            <h3 class="pillar-title">University Bulletins</h3>
            <p class="pillar-desc">
              Academic conferences, career fairs, mentorship reunions, and urgent notifications delivered across faculties (${annCount} bulletins).
            </p>
          </div>
          <a href="/announcements" class="btn btn-primary btn-sm">Read Bulletins →</a>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. FEATURE SECTION: ALUMNI DIRECTORY SHOWCASE -->
  <section class="section" id="directory">
    <div class="container">
      <div class="section-header" style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 20px;">
        <div>
          <span class="eyebrow">Directory Showcase</span>
          <h2 class="section-title">Distinguished Alumni & Members</h2>
          <p class="section-desc">
            Explore active alumni profiles, academic departments, and current professional affiliations.
          </p>
        </div>
        <div>
          <a href="/users" class="btn btn-secondary">All Members Directory ➔</a>
        </div>
      </div>

      <div class="alumni-grid">
        <div class="alumni-card">
          <div>
            <div class="alumni-card-header">
              <div class="alumni-avatar">CD</div>
              <span class="badge">Alumni</span>
            </div>
            <h3 class="alumni-name">Canan Dağdeviren</h3>
            <p class="alumni-role">Associate Professor & Scientist</p>
            <div class="alumni-meta-list">
              <div class="alumni-meta-row">
                <span>Department:</span>
                <span>Physics & Materials Science</span>
              </div>
              <div class="alumni-meta-row">
                <span>Class of:</span>
                <span>2009</span>
              </div>
              <div class="alumni-meta-row">
                <span>Institution:</span>
                <span>MIT Media Lab</span>
              </div>
            </div>
          </div>
          <a href="/users/1" class="btn btn-secondary btn-sm" style="width: 100%;">View Dossier</a>
        </div>

        <div class="alumni-card">
          <div>
            <div class="alumni-card-header">
              <div class="alumni-avatar" style="background: var(--pastel-mint); color: #064e3b;">AS</div>
              <span class="badge">Alumni</span>
            </div>
            <h3 class="alumni-name">Dr. Aziz Sancar</h3>
            <p class="alumni-role">Biochemist & Nobel Laureate</p>
            <div class="alumni-meta-list">
              <div class="alumni-meta-row">
                <span>Department:</span>
                <span>Biochemistry & Biophysics</span>
              </div>
              <div class="alumni-meta-row">
                <span>Class of:</span>
                <span>1969</span>
              </div>
              <div class="alumni-meta-row">
                <span>Institution:</span>
                <span>UNC School of Medicine</span>
              </div>
            </div>
          </div>
          <a href="/users/2" class="btn btn-secondary btn-sm" style="width: 100%;">View Dossier</a>
        </div>

        <div class="alumni-card">
          <div>
            <div class="alumni-card-header">
              <div class="alumni-avatar" style="background: var(--pastel-canary); color: #713f12;">MY</div>
              <span class="badge">Faculty</span>
            </div>
            <h3 class="alumni-name">Mehmet Yılmaz</h3>
            <p class="alumni-role">Staff Infrastructure Engineer</p>
            <div class="alumni-meta-list">
              <div class="alumni-meta-row">
                <span>Department:</span>
                <span>Computer Engineering</span>
              </div>
              <div class="alumni-meta-row">
                <span>Class of:</span>
                <span>2016</span>
              </div>
              <div class="alumni-meta-row">
                <span>Company:</span>
                <span>CloudScale Systems</span>
              </div>
            </div>
          </div>
          <a href="/users/3" class="btn btn-secondary btn-sm" style="width: 100%;">View Dossier</a>
        </div>

        <div class="alumni-card">
          <div>
            <div class="alumni-card-header">
              <div class="alumni-avatar" style="background: var(--pastel-pink); color: #881337;">EK</div>
              <span class="badge">Student</span>
            </div>
            <h3 class="alumni-name">Elif Kaya</h3>
            <p class="alumni-role">Senior Graduate Researcher</p>
            <div class="alumni-meta-list">
              <div class="alumni-meta-row">
                <span>Department:</span>
                <span>Artificial Intelligence</span>
              </div>
              <div class="alumni-meta-row">
                <span>Class of:</span>
                <span>2024</span>
              </div>
              <div class="alumni-meta-row">
                <span>Laboratory:</span>
                <span>Robotics Research Lab</span>
              </div>
            </div>
          </div>
          <a href="/users/4" class="btn btn-secondary btn-sm" style="width: 100%;">View Dossier</a>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. FEATURE SECTION: JOB POSTINGS SHOWCASE -->
  <section class="section" id="jobs">
    <div class="container">
      <div class="section-header" style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 20px;">
        <div>
          <span class="eyebrow">Career Opportunities</span>
          <h2 class="section-title">Open Positions for Alumni & Graduates</h2>
          <p class="section-desc">
            Verified opportunities posted by alumni founders, faculty labs, and enterprise hiring partners.
          </p>
        </div>
        <div style="display: flex; gap: 10px;">
          ${currentUser && (String(currentUser.role || '').toLowerCase() === 'alumni' || String(currentUser.role || '').toLowerCase() === 'admin') ? '<a href="/jobs/new" class="btn btn-primary">+ Post Opportunity</a>' : ''}
          <a href="/jobs" class="btn btn-secondary">Browse All Jobs</a>
        </div>
      </div>

      <div class="jobs-list">
        <div class="job-card">
          <div class="job-info">
            <div class="job-tag-group">
              <span class="job-tag tag-mint">Full-Time</span>
              <span class="job-tag tag-canary">Remote</span>
              <span class="job-tag tag-violet">Active</span>
            </div>
            <h3 class="job-title">Staff Cloud Infrastructure Engineer</h3>
            <div class="job-company">
              <span>🏢 CloudScale Systems</span>
              <span>•</span>
              <span>📍 Istanbul, TR / Remote</span>
              <span>•</span>
              <span>💰 $110,000 - $140,000</span>
            </div>
          </div>
          <div>
            <a href="/jobs/1" class="btn btn-primary btn-sm">View & Apply →</a>
          </div>
        </div>

        <div class="job-card">
          <div class="job-info">
            <div class="job-tag-group">
              <span class="job-tag tag-mint">Full-Time</span>
              <span class="job-tag tag-canary">Hybrid</span>
              <span class="job-tag tag-violet">Active</span>
            </div>
            <h3 class="job-title">Lead Machine Learning Scientist</h3>
            <div class="job-company">
              <span>🏢 NeuroTech BioLab</span>
              <span>•</span>
              <span>📍 Boston, MA / Hybrid</span>
              <span>•</span>
              <span>💰 $140,000 - $175,000</span>
            </div>
          </div>
          <div>
            <a href="/jobs/2" class="btn btn-primary btn-sm">View & Apply →</a>
          </div>
        </div>

        <div class="job-card">
          <div class="job-info">
            <div class="job-tag-group">
              <span class="job-tag tag-canary">Internship</span>
              <span class="job-tag tag-mint">Summer 2026</span>
              <span class="job-tag tag-violet">Active</span>
            </div>
            <h3 class="job-title">Distributed Systems Software Engineering Intern</h3>
            <div class="job-company">
              <span>🏢 DataVortex Corp</span>
              <span>•</span>
              <span>📍 Remote / EU</span>
              <span>•</span>
              <span>💰 $45 / hour + Housing Stipend</span>
            </div>
          </div>
          <div>
            <a href="/jobs/3" class="btn btn-primary btn-sm">View & Apply →</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. APPLICATIONS PIPELINE OVERVIEW -->
  <section class="section" id="applications">
    <div class="container">
      <div class="section-header text-center">
        <span class="eyebrow">Career Pipeline</span>
        <h2 class="section-title">Streamlined Candidate & Opportunity Routing</h2>
        <p class="section-desc" style="margin: 0 auto;">
          Designed for academic communities, connecting alumni with verified careers and structured communication.
        </p>
      </div>

      <div style="background: rgba(255, 255, 255, 0.85); border: 1px solid var(--color-fog-border); border-radius: var(--radius-card); padding: 40px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 24px;">
        <div style="max-width: 600px;">
          <h3 style="font-family: var(--font-serif); font-size: 1.5rem; color: var(--color-ink-black); margin-bottom: 8px;">Direct Candidate & Opportunity Routing</h3>
          <p style="color: var(--color-slate-body); font-size: 0.95rem; line-height: 1.6;">
            Candidates connect directly to verified opportunities. Each application record enforces unique candidate-to-job pairing with structured review stages from Under Review to Interview and Final Acceptance.
          </p>
        </div>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <a href="/applications" class="btn btn-primary">Open Applications Board →</a>
          <a href="/api/applications" target="_blank" class="btn btn-secondary">Raw JSON API</a>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
            <span class="nav-logo-icon" style="width: 30px; height: 30px; border-radius: 8px; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.16);" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="footerAlumlyGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#FF9A76"/>
                    <stop offset="100%" stop-color="#FF528B"/>
                  </linearGradient>
                </defs>
                <!-- Bold Sans-Serif Capital Letter 'A' -->
                <path d="M8.5 26L14.2 11.5H17.8L23.5 26H20.2L18.6 21.5H13.4L11.8 26H8.5ZM14.3 18.5H17.7L16 13.8L14.3 18.5Z" fill="#FFFFFF"/>
                <!-- Graduation Cap (Mortarboard & Tassel) Tilted -13deg -->
                <g transform="rotate(-13 16 8.5)">
                  <!-- Cap Under-Bevel / 3D Rim Layer -->
                  <polygon points="16,13 25.5,8.5 24.5,9.6 16,14.1 7.5,9.6 6.5,8.5" fill="#D93B68"/>
                  <!-- Mortarboard Diamond Top in Radiant Peach-to-Pink Gradient -->
                  <polygon points="16,4 25.5,8.5 16,13 6.5,8.5" fill="url(#footerAlumlyGrad)"/>
                  <!-- Center Button Rivet -->
                  <circle cx="16" cy="8.5" r="1.1" fill="#FFFFFF"/>
                  <!-- Dangling Tassel Cord -->
                  <path d="M16 8.5 C 11.5 8.5 7.8 9.2 7.2 11.2 C 6.8 12.8 7 14.8 7 16.5" stroke="#FF8FB3" stroke-width="1.2" fill="none" stroke-linecap="round"/>
                  <!-- Tassel Brush Accent -->
                  <rect x="5.8" y="16.5" width="2.4" height="3.2" rx="1.2" fill="#FF528B"/>
                </g>
              </svg>
            </span>
            <span class="footer-brand-title" style="font-family: var(--font-sans); font-weight: 700; font-size: 1.25rem; color: #ffffff; letter-spacing: -0.02em;">Alumly</span>
          </div>
          <p>
            The editorial-grade career platform and relational directory for academic institutions and their global alumni network.
          </p>
        </div>

        <div class="footer-col">
          <h5>Platform</h5>
          <ul>
            <li><a href="#directory">Alumni Directory</a></li>
            <li><a href="#jobs">Job Board</a></li>
            <li><a href="#applications">Applications</a></li>
            <li><a href="/announcements">Campus Bulletins</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Developer</h5>
          <ul>
            <li><a href="/api/swagger" target="_blank">Swagger Documentation</a></li>
            <li><a href="/api/swagger.json" target="_blank">OpenAPI 3.0 JSON</a></li>
            <li><a href="/api/health" target="_blank">Health & Telemetry</a></li>
            <li><a href="/sayfa-bulunamadi">404 Guardian Test</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Architecture</h5>
          <ul>
            <li><a href="/about">System About</a></li>
            <li><a href="https://nodejs.org" target="_blank">Node.js 20 LTS</a></li>
            <li><a href="https://www.postgresql.org" target="_blank">PostgreSQL 15</a></li>
            <li><a href="https://www.docker.com" target="_blank">Docker Container</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 Alumly. All rights reserved.</span>
        <span>Seamless Gradient Architecture • 100% Flat Hairline Design</span>
      </div>
    </div>
  </footer>

</body>
</html>`;
  }

  /**
   * About page view
   * @returns {string} HTML markup
   */
  static renderAbout() {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  ${getHeadTags('About System | Alumly')}
</head>
<body>
  <!-- FLOATING PILL TOP NAVIGATION BAR -->
  ${renderSharedHeader()}

  <div class="container" style="max-width: 1000px; padding-top: 24px; padding-bottom: 64px;">
    <!-- Page Header / Eyebrow -->
    <div class="about-hero">
      <span class="badge" style="background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, 0.8); color: #16191c; margin-bottom: 8px;">● PLATFORM ARCHITECTURE</span>
      <h1 style="font-family: var(--font-serif); font-size: 2.25rem; font-weight: 600; color: #16191c; margin: 4px 0 8px 0; letter-spacing: -0.02em;">About Alumly</h1>
      <p style="color: #4a4a4c; font-size: 1rem; margin: 0; line-height: 1.5;">The editorial career network and relational directory connecting higher education institutions and their global alumni.</p>
    </div>

    <!-- Main Frosted Glass Card -->
    <div class="about-glass-card">
      <h2 class="about-section-title">Platform Overview</h2>
      <p class="about-body-text">
        <strong>Alumly</strong> is a modern, containerized career management platform and relational directory engineered for universities, academic faculties, and collegiate communities.
      </p>
      <p class="about-body-text" style="margin-bottom: 32px;">
        It unifies graduate career mobility tracking, vetted job and internship postings, candidate application lifecycle management, and institutional broadcast bulletins under a single high-performance system.
      </p>

      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 8px;">
        <h3 class="about-section-title" style="font-size: 1.35rem; margin: 0;">Architecture & Technology Stack</h3>
        <span class="badge" style="background: rgba(255, 255, 255, 0.65); border: 1px solid rgba(255, 255, 255, 0.85); color: #16191c; font-size: 0.75rem;">
          PRODUCTION GRADE
        </span>
      </div>

      <!-- Nested Frosted-Glass Mini-Cards Grid -->
      <div class="stack-grid">
        <!-- 1. Backend -->
        <div class="stack-card">
          <div class="stack-card-header">
            <span style="font-size: 1.25rem;">⚡</span>
            <span class="stack-card-eyebrow" style="color: #2563eb;">Backend</span>
          </div>
          <div class="stack-card-title">Node.js 20 LTS & Express.js</div>
          <p class="stack-card-desc">High-throughput modular MVC architecture with async handler pipelines and duration logging.</p>
        </div>

        <!-- 2. Database -->
        <div class="stack-card">
          <div class="stack-card-header">
            <span style="font-size: 1.25rem;">🐘</span>
            <span class="stack-card-eyebrow" style="color: #059669;">Database</span>
          </div>
          <div class="stack-card-title">PostgreSQL 15 Relational DB</div>
          <p class="stack-card-desc">ACID-compliant storage containerized via Docker with foreign key integrity and connection pooling.</p>
        </div>

        <!-- 3. Documentation -->
        <div class="stack-card">
          <div class="stack-card-header">
            <span style="font-size: 1.25rem;">📖</span>
            <span class="stack-card-eyebrow" style="color: #d97706;">Documentation</span>
          </div>
          <div class="stack-card-title">OpenAPI 3.0 & Swagger UI</div>
          <p class="stack-card-desc">Interactive REST documentation, real-time testing console, and exportable Postman collections.</p>
        </div>

        <!-- 4. Reliability -->
        <div class="stack-card">
          <div class="stack-card-header">
            <span style="font-size: 1.25rem;">🛡️</span>
            <span class="stack-card-eyebrow" style="color: #dc2626;">Reliability</span>
          </div>
          <div class="stack-card-title">404 Route Guardian & 5xx Error Handler</div>
          <p class="stack-card-desc">Structured fallback middleware preventing HTML leaks with dedicated file-isolated error logging.</p>
        </div>

        <!-- 5. Design System -->
        <div class="stack-card">
          <div class="stack-card-header">
            <span style="font-size: 1.25rem;">✨</span>
            <span class="stack-card-eyebrow" style="color: #7c3aed;">Design System</span>
          </div>
          <div class="stack-card-title">iOS Glassmorphism UI</div>
          <p class="stack-card-desc">Multi-stop mesh gradients, multi-layer blur filters, hairline borders, and zero drop-shadow flat architecture.</p>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="about-actions">
        <a href="/" class="btn btn-primary" style="border-radius: 100px; padding: 12px 28px; font-weight: 600; font-size: 0.95rem;">
          ← Back to Home
        </a>
        <a href="/api/swagger" target="_blank" class="btn-glass-secondary">
          📖 Explore API Documentation
        </a>
      </div>
    </div>
  </div>
</body>
</html>`;
  }

  /**
   * Shared CSS styling across all view templates
   */
  static getBaseStyles() {
    return getGlobalStyles();
  }

  /**
   * Render dismissible flash message banner
   * @param {Object} [query={}]
   * @returns {string} HTML markup
   */
  static renderFlashBanner(query = {}) {
    if (!query || (!query.msg && !query.success && !query.error)) return '';
    const isError = Boolean(query.error) || query.type === 'error';
    const bgColor = isError ? '#fef2f2' : '#f0fdf4';
    const borderColor = isError ? '#fecaca' : '#bbf7d0';
    const textColor = isError ? '#991b1b' : '#166534';
    const icon = isError ? '⚠️' : '✅';
    const msg = query.msg || (query.success ? `Operation successful: ${query.success}` : query.error);

    return `
      <div style="background: ${bgColor}; border: 1px solid ${borderColor}; color: ${textColor}; padding: 16px 24px; border-radius: 12px; margin-bottom: 24px; font-weight: 500; display: flex; align-items: center; justify-content: space-between; box-shadow: none !important;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <span style="font-size: 1.25rem;">${icon}</span>
          <span>${msg}</span>
        </div>
        <button type="button" onclick="this.parentElement.remove();" style="background: transparent; border: none; color: ${textColor}; font-size: 1.3rem; line-height: 1; cursor: pointer; padding: 0 4px;" title="Dismiss">&times;</button>
      </div>
    `;
  }

  // ==========================================
  // READ (R) - LIST VIEW WITH CREATE FORM
  // ==========================================

  /**
   * Render HTML view for GET /users
   * 
   * @param {Array<Object>} users
   * @param {Object} [query={}]
   * @returns {string} HTML markup
   */
  static renderUsersList(users = [], query = {}) {
    const flashBanner = this.renderFlashBanner(query);
    const currentUser = getCurrentUser();
    const isAdmin = Boolean(
      currentUser && String(currentUser.role || '').trim().toLowerCase() === 'admin'
    );
    const userCards = users.map(u => {
      const isOwnRow = Boolean(currentUser && Number(currentUser.id) === Number(u.id));
      const canEditRow = isAdmin || isOwnRow;
      return `
      <div class="user-glass-card">
        <div style="display: flex; align-items: flex-start; gap: 16px; flex: 1; min-width: 250px;">
          ${u.avatarUrl ? `
          <img
            src="${u.avatarUrl}"
            alt="${u.name} avatar"
            width="48"
            height="48"
            loading="lazy"
            style="width: 48px; height: 48px; border-radius: 50%; border: 2px solid rgba(255, 255, 255, 0.92); box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.42); object-fit: cover; flex-shrink: 0; background: rgba(255, 255, 255, 0.7);"
          />` : ''}
          <div style="flex: 1; min-width: 0;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px; flex-wrap: wrap;">
              <h3 class="user-title">${u.name}</h3>
              <span class="badge ${u.role || 'alumni'}" style="background: rgba(255, 255, 255, 0.7); color: #16191c; border: 1px solid rgba(255, 255, 255, 0.9); font-size: 0.75rem;">${u.role || 'alumni'}</span>
              <span style="font-family: var(--font-mono); font-size: 0.75rem; color: #6d6c6b;">#${u.id}</span>
            </div>
            <p class="user-meta"><strong>Email:</strong> ${u.email}</p>
            ${u.department ? `<p class="user-subtext"><strong>Department:</strong> ${u.department} ${u.graduationYear ? `(Class of ${u.graduationYear})` : ''}</p>` : ''}
            ${u.company ? `<p class="user-subtext"><strong>Company:</strong> ${u.company} ${u.jobTitle ? `&bull; ${u.jobTitle}` : ''}</p>` : ''}
          </div>
        </div>
        <div class="action-group" style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
          <a href="/users/${u.id}" class="btn-glass-pill btn-view">🔍 View</a>
          ${canEditRow ? `<a href="/users/${u.id}/edit" class="btn-glass-pill btn-edit">✏️ Edit</a>` : ''}
          ${isAdmin ? `
          <form action="/users/${u.id}/delete" method="POST" style="margin: 0;" onsubmit="return confirm('Are you sure you want to delete user ${u.name}?');">
            <button type="submit" class="btn-glass-pill btn-delete">🗑️ Delete</button>
          </form>` : ''}
        </div>
      </div>
    `;
    }).join('');

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        ${getHeadTags('Alumni Directory | Alumly')}
      </head>
      <body>
        <!-- 1. FLOATING PILL TOP NAVIGATION BAR -->
        ${renderSharedHeader()}

        <div class="container" style="max-width: 1100px; padding-top: 24px; padding-bottom: 64px;">
          <div style="margin-bottom: 28px;">
            <span class="badge" style="background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, 0.8); color: #16191c; margin-bottom: 8px;">● ALUMNI DIRECTORY</span>
            <h1 style="font-family: var(--font-serif); font-size: 2.25rem; font-weight: 600; color: #16191c; margin: 4px 0 6px 0; letter-spacing: -0.02em;">${isAdmin ? 'Alumni Directory & User Management' : 'Alumni Directory'}</h1>
            <p style="color: #4a4a4c; font-size: 0.95rem; margin: 0;">Verified Profiles &bull; ${users.length} Registered Alumni</p>
          </div>

          ${flashBanner}

          <!-- READ SECTION: Current Users Directory (Frosted Glass Profile Cards) -->
          <div style="margin-top: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
              <h2 style="margin: 0; font-family: var(--font-serif); font-size: 1.45rem; font-weight: 600; color: #16191c;">
                📋 Registered Alumni & Members (${users.length})
              </h2>
              <span style="font-family: var(--font-primary); font-size: 0.875rem; font-weight: 500; color: #64686e;">${users.length} Active Records</span>
            </div>
            ${users.length > 0 ? userCards : '<div class="user-glass-card"><p style="color: #4a4a4c; margin: 0;">No alumni records found.</p></div>'}
          </div>
        </div>

        ${isAdmin ? `
        <style>
          .user-fab-btn {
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
          .user-fab-btn:hover {
            transform: scale(1.07);
            background: #23272c;
            box-shadow: 0 16px 34px rgba(22, 25, 28, 0.28);
          }
          .user-fab-btn:active {
            transform: scale(0.98);
          }
          @media (max-width: 640px) {
            .user-fab-btn {
              bottom: 20px;
              right: 20px;
            }
          }
          .user-modal-backdrop {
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
          .user-modal-backdrop.is-open {
            display: flex;
          }
          .user-modal-card {
            width: 100%;
            max-width: 680px;
            max-height: 90vh;
            overflow-y: auto;
            background: rgba(255, 255, 255, 0.88);
            backdrop-filter: blur(22px);
            -webkit-backdrop-filter: blur(22px);
            border: 1px solid rgba(255, 255, 255, 0.94);
            border-radius: 24px;
            padding: 28px 30px;
            box-shadow: 0 24px 64px rgba(22, 25, 28, 0.18);
          }
          .user-modal-header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 16px;
            margin-bottom: 20px;
          }
          .user-modal-close {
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
          .user-modal-close:hover {
            background: #16191c;
            color: #ffffff;
          }
        </style>

        <button
          type="button"
          id="openCreateUserModal"
          class="user-fab-btn"
          aria-label="Create New User"
          title="Create New User"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>

        <div class="user-modal-backdrop" id="createUserModal" role="dialog" aria-modal="true" aria-labelledby="createUserModalTitle">
          <div class="user-modal-card">
            <div class="user-modal-header">
              <div>
                <span class="badge" style="background: rgba(255, 255, 255, 0.7); color: #16191c; border: 1px solid rgba(255, 255, 255, 0.9); margin-bottom: 8px;">● ADMIN ONLY</span>
                <h2 id="createUserModalTitle" style="margin: 0; font-family: var(--font-serif); font-size: 1.5rem; font-weight: 600; color: #16191c;">Create New User</h2>
                <p style="color: #4a4a4c; font-size: 0.86rem; margin: 4px 0 0 0;">Register a new member directly into the Alumly directory.</p>
              </div>
              <button type="button" class="user-modal-close" id="closeCreateUserModal" aria-label="Close modal">&times;</button>
            </div>
            <form action="/users" method="POST">
              <div class="form-grid-2col">
                <div class="form-group">
                  <label for="name">Full Name *</label>
                  <input type="text" id="name" name="name" class="form-control" placeholder="e.g. Canan Dağdeviren" required />
                </div>
                <div class="form-group">
                  <label for="email">Email Address *</label>
                  <input type="email" id="email" name="email" class="form-control" placeholder="e.g. canan@example.com" required />
                </div>
                <div class="form-group">
                  <label for="role">Role</label>
                  <select id="role" name="role" class="form-control">
                    <option value="alumni" selected>Alumni</option>
                    <option value="student">Student</option>
                    <option value="faculty">Faculty</option>
                    <option value="teacher">Teacher</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="department">Department</label>
                  <input type="text" id="department" name="department" class="form-control" placeholder="e.g. Physics & Materials Science" />
                </div>
                <div class="form-group">
                  <label for="graduationYear">Graduation Year</label>
                  <input type="number" id="graduationYear" name="graduationYear" class="form-control" placeholder="e.g. 2024" min="1900" max="2100" />
                </div>
                <div class="form-group">
                  <label for="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" class="form-control" placeholder="e.g. +90 555 123 4567" />
                </div>
                <div class="form-group">
                  <label for="company">Company / Institution</label>
                  <input type="text" id="company" name="company" class="form-control" placeholder="e.g. MIT Media Lab" />
                </div>
                <div class="form-group">
                  <label for="jobTitle">Job Title</label>
                  <input type="text" id="jobTitle" name="jobTitle" class="form-control" placeholder="e.g. Associate Professor" />
                </div>
              </div>
              <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px;">
                <button type="button" class="btn btn-secondary" id="cancelCreateUserModal" style="border-radius: 100px;">Cancel</button>
                <button type="submit" class="btn btn-primary">+ Create User Record</button>
              </div>
            </form>
          </div>
        </div>

        <script>
          (function () {
            var openBtn = document.getElementById('openCreateUserModal');
            var modal = document.getElementById('createUserModal');
            var closeBtn = document.getElementById('closeCreateUserModal');
            var cancelBtn = document.getElementById('cancelCreateUserModal');
            var nameInput = document.getElementById('name');
            if (!openBtn || !modal) return;

            function openModal() {
              modal.classList.add('is-open');
              document.body.style.overflow = 'hidden';
              if (nameInput) setTimeout(function () { nameInput.focus(); }, 40);
            }
            function closeModal() {
              modal.classList.remove('is-open');
              document.body.style.overflow = '';
            }

            openBtn.addEventListener('click', openModal);
            if (closeBtn) closeBtn.addEventListener('click', closeModal);
            if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
            modal.addEventListener('click', function (e) {
              if (e.target === modal) closeModal();
            });
            document.addEventListener('keydown', function (e) {
              if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
            });
          })();
        </script>` : ''}
      </body>
      </html>
    `;
  }

  // ==========================================
  // READ (R) - SINGLE USER PROFILE VIEW
  // ==========================================

  /**
   * Render HTML view for GET /users/:id
   * 
   * @param {Object} user
   * @param {Object} [query={}]
   * @returns {string} HTML markup
   */
  static renderUserProfile(user, query = {}, qrOptions = {}) {
    const flashBanner = this.renderFlashBanner(query);
    const currentUser = getCurrentUser();
    const isOwnProfile = Boolean(currentUser && Number(currentUser.id) === Number(user.id));
    const isAdmin = Boolean(currentUser && String(currentUser.role || '').toLowerCase() === 'admin');
    const canManageProfile = isOwnProfile || isAdmin;
    const { profileQrUrl = null, profileShareUrl = null, avatarConfig = null } = qrOptions || {};
    const currentStyle = (avatarConfig && avatarConfig.style) || user.avatar_style || 'lorelei';
    const currentBg = (avatarConfig && avatarConfig.backgroundColor) || user.avatar_bg || 'ffd5dc';
    const currentSeed = (avatarConfig && avatarConfig.seed) || user.avatar_seed || user.name || user.email || 'alumly-member';
    const safeCurrentSeed = String(currentSeed)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
    const avatarStylesList = [
      { id: 'lorelei', label: 'Lorelei' },
      { id: 'notionists', label: 'Notionists' },
      { id: 'avataaars', label: 'Avataaars' },
      { id: 'adventurer', label: 'Adventurer' },
      { id: 'micah', label: 'Micah' }
    ];
    const pastelSwatches = [
      { hex: 'ffd5dc', label: 'Soft Pink' },
      { hex: 'ffdfbf', label: 'Peach' },
      { hex: 'd1d4f9', label: 'Lavender' },
      { hex: 'c0aede', label: 'Lilac' },
      { hex: 'b6e3f4', label: 'Sky Blue' },
      { hex: 'ffffff', label: 'Crisp White' }
    ];
    const displayName = user.full_name || user.name || 'Alumly Member';
    const safeDisplayName = String(displayName)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
    const safeShareUrl = profileShareUrl
      ? String(profileShareUrl).replace(/"/g, '&quot;')
      : '';
    const qrFileSlug = String(displayName)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `member-${user.id}`;
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        ${getHeadTags(`${user.name} - Profile | Alumly`)}
      </head>
      <body>
        ${renderSharedHeader()}

        <div class="container" style="max-width: 720px; padding-top: 32px; padding-bottom: 64px;">
          ${flashBanner}
          <div class="glass-form-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 12px;">
              <a href="/users" class="btn-glass-pill btn-view">&larr; Back to Directory</a>
              ${canManageProfile ? `
              <div class="action-group" style="display: flex; gap: 8px;">
                <a href="/users/${user.id}/edit" class="btn-glass-pill btn-edit">✏️ Edit Profile</a>
                <form action="/users/${user.id}/delete" method="POST" style="margin: 0;" onsubmit="return confirm('Are you sure you want to delete ${user.name}?');">
                  <button type="submit" class="btn-glass-pill btn-delete">🗑️ Delete</button>
                </form>
              </div>` : ''}
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 16px;">
              <div style="display: flex; align-items: center; gap: 16px;">
                ${user.avatarUrl ? `
                <img
                  src="${user.avatarUrl}"
                  alt="${safeDisplayName} avatar"
                  width="68"
                  height="68"
                  style="width: 68px; height: 68px; border-radius: 50%; border: 2px solid rgba(255, 255, 255, 0.95); box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.45); object-fit: cover; flex-shrink: 0; background: rgba(255, 255, 255, 0.75);"
                />` : ''}
                <div>
                  <h1 style="margin: 0; font-family: var(--font-serif); font-size: 2rem; color: #16191c;">${user.name}</h1>
                  <p style="margin: 4px 0 0 0; color: #4a4a4c; font-size: 0.9rem;">Member ID: <span style="font-family: var(--font-mono); color: #16191c; font-weight: 600;">#${user.id}</span></p>
                </div>
              </div>
              <span class="badge ${user.role || 'alumni'}" style="background: rgba(255, 255, 255, 0.7); color: #16191c; border: 1px solid rgba(255, 255, 255, 0.9);">${user.role || 'alumni'}</span>
            </div>
            
            <div style="border-top: 1px solid rgba(255, 255, 255, 0.6); margin-top: 20px; padding-top: 16px;">
              <div style="display: flex; padding: 12px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.4);">
                <span style="width: 140px; color: #6d6c6b; font-weight: 600; font-size: 0.9rem;">Email:</span>
                <span style="flex: 1; color: #16191c; font-weight: 500; font-size: 0.9rem;">${user.email}</span>
              </div>
              ${user.department ? `
              <div style="display: flex; padding: 12px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.4);">
                <span style="width: 140px; color: #6d6c6b; font-weight: 600; font-size: 0.9rem;">Department:</span>
                <span style="flex: 1; color: #16191c; font-weight: 500; font-size: 0.9rem;">${user.department}</span>
              </div>` : ''}
              ${user.graduationYear ? `
              <div style="display: flex; padding: 12px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.4);">
                <span style="width: 140px; color: #6d6c6b; font-weight: 600; font-size: 0.9rem;">Graduation Year:</span>
                <span style="flex: 1; color: #16191c; font-weight: 500; font-size: 0.9rem; font-family: var(--font-mono);">${user.graduationYear}</span>
              </div>` : ''}
              ${user.phone ? `
              <div style="display: flex; padding: 12px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.4);">
                <span style="width: 140px; color: #6d6c6b; font-weight: 600; font-size: 0.9rem;">Phone:</span>
                <span style="flex: 1; color: #16191c; font-weight: 500; font-size: 0.9rem;">${user.phone}</span>
              </div>` : ''}
              ${user.company ? `
              <div style="display: flex; padding: 12px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.4);">
                <span style="width: 140px; color: #6d6c6b; font-weight: 600; font-size: 0.9rem;">Company:</span>
                <span style="flex: 1; color: #16191c; font-weight: 500; font-size: 0.9rem;">${user.company}</span>
              </div>` : ''}
              ${user.jobTitle ? `
              <div style="display: flex; padding: 12px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.4);">
                <span style="width: 140px; color: #6d6c6b; font-weight: 600; font-size: 0.9rem;">Job Title:</span>
                <span style="flex: 1; color: #16191c; font-weight: 500; font-size: 0.9rem;">${user.jobTitle}</span>
              </div>` : ''}
              <div style="display: flex; padding: 12px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.4);">
                <span style="width: 140px; color: #6d6c6b; font-weight: 600; font-size: 0.9rem;">Joined:</span>
                <span style="flex: 1; color: #16191c; font-weight: 500; font-size: 0.9rem;">${new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
              ${user.updatedAt ? `
              <div style="display: flex; padding: 12px 0;">
                <span style="width: 140px; color: #6d6c6b; font-weight: 600; font-size: 0.9rem;">Last Updated:</span>
                <span style="flex: 1; color: #16191c; font-weight: 500; font-size: 0.9rem;">${new Date(user.updatedAt).toLocaleString()}</span>
              </div>` : ''}
            </div>
            ${isOwnProfile ? `
            <div class="profile-logout-footer">
              <form action="/logout" method="POST" style="margin: 0;">
                <button type="submit" class="btn-profile-logout">Log Out</button>
              </form>
            </div>` : ''}
          </div>

          ${canManageProfile ? `
          <!-- Interactive Character Avatar Customizer -->
          <section class="glass-form-card" id="avatar-customizer" style="margin-top: 24px;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; margin-bottom: 20px;">
              <div>
                <span class="badge register-eyebrow" style="margin-bottom: 8px;">● PERSONALIZE PROFILE</span>
                <h2 style="margin: 0 0 4px 0; font-family: var(--font-serif); font-size: 1.5rem; font-weight: 600; color: #16191c; letter-spacing: -0.02em;">Customize Your Avatar</h2>
                <p style="margin: 0; color: #4a4a4c; font-size: 0.9rem;">Pick an illustrated style, pastel backdrop, or randomize your character with live preview.</p>
              </div>
              <div style="flex-shrink: 0; padding: 6px; border-radius: 50%; background: rgba(255, 255, 255, 0.55); border: 1px solid rgba(255, 255, 255, 0.9);">
                <img
                  id="avatarLivePreview"
                  src="${user.avatarUrl || ''}"
                  alt="Live avatar preview"
                  width="96"
                  height="96"
                  style="width: 96px; height: 96px; border-radius: 50%; border: 2px solid #ffffff; object-fit: cover; display: block; background: #${currentBg};"
                />
              </div>
            </div>

            <form action="/users/${user.id}/avatar" method="POST" id="avatarCustomizerForm">
              <input type="hidden" name="avatar_style" id="avatarStyleInput" value="${currentStyle}" />
              <input type="hidden" name="avatar_bg" id="avatarBgInput" value="${currentBg}" />

              <div class="form-group" style="margin-bottom: 18px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #16191c; font-size: 0.88rem;">Character Style</label>
                <div id="avatarStylePills" style="display: flex; flex-wrap: wrap; gap: 8px;">
                  ${avatarStylesList.map((st) => {
                    const active = st.id === currentStyle;
                    return `<button
                      type="button"
                      class="avatar-style-pill"
                      data-style="${st.id}"
                      aria-pressed="${active ? 'true' : 'false'}"
                      style="padding: 8px 16px; border-radius: 9999px; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.15s ease; ${
                        active
                          ? 'background: #16191c; color: #ffffff; border: 1px solid #16191c;'
                          : 'background: rgba(255, 255, 255, 0.68); color: #16191c; border: 1px solid rgba(255, 255, 255, 0.9);'
                      }"
                    >${st.label}</button>`;
                  }).join('')}
                </div>
              </div>

              <div class="form-group" style="margin-bottom: 18px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #16191c; font-size: 0.88rem;">Pastel Background</label>
                <div id="avatarBgSwatches" style="display: flex; align-items: center; flex-wrap: wrap; gap: 12px;">
                  ${pastelSwatches.map((sw) => {
                    const active = sw.hex === currentBg;
                    return `<button
                      type="button"
                      class="avatar-bg-swatch"
                      data-bg="${sw.hex}"
                      title="${sw.label}"
                      aria-label="${sw.label} background"
                      aria-pressed="${active ? 'true' : 'false'}"
                      style="width: 34px; height: 34px; border-radius: 50%; background: #${sw.hex}; cursor: pointer; transition: transform 0.15s ease; border: 2px solid ${
                        active ? '#16191c' : 'rgba(255, 255, 255, 0.95)'
                      }; box-shadow: ${active ? '0 0 0 3px rgba(22, 25, 28, 0.18)' : '0 0 0 1px rgba(22, 25, 28, 0.12)'};"
                    ></button>`;
                  }).join('')}
                </div>
              </div>

              <div class="form-group" style="margin-bottom: 20px;">
                <label for="avatarSeedInput" style="display: block; margin-bottom: 8px; font-weight: 600; color: #16191c; font-size: 0.88rem;">Character Seed</label>
                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                  <input
                    type="text"
                    id="avatarSeedInput"
                    name="avatar_seed"
                    class="form-control"
                    style="flex: 1; min-width: 200px; border-radius: 16px;"
                    value="${safeCurrentSeed}"
                    placeholder="Type any word or click Randomize..."
                    maxlength="120"
                  />
                  <button
                    type="button"
                    id="avatarRandomizeBtn"
                    style="display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 10px 18px; border-radius: 9999px; background: rgba(255, 255, 255, 0.78); color: #16191c; font-size: 0.86rem; font-weight: 600; border: 1px solid rgba(255, 255, 255, 0.95); cursor: pointer; white-space: nowrap;"
                  >🎲 Randomize Look</button>
                </div>
              </div>

              <div style="display: flex; justify-content: flex-end;">
                <button
                  type="submit"
                  style="display: inline-flex; align-items: center; justify-content: center; padding: 11px 24px; border-radius: 9999px; background: #16191c; color: #ffffff; font-size: 0.9rem; font-weight: 600; border: 1px solid #16191c; cursor: pointer;"
                >Save Avatar</button>
              </div>
            </form>
          </section>
          <script>
            (function () {
              var previewImg = document.getElementById('avatarLivePreview');
              var styleInput = document.getElementById('avatarStyleInput');
              var bgInput = document.getElementById('avatarBgInput');
              var seedInput = document.getElementById('avatarSeedInput');
              var styleButtons = document.querySelectorAll('.avatar-style-pill');
              var swatchButtons = document.querySelectorAll('.avatar-bg-swatch');
              var randomizeBtn = document.getElementById('avatarRandomizeBtn');
              if (!previewImg || !styleInput || !bgInput || !seedInput) return;

              function updateLivePreview() {
                var style = styleInput.value || 'lorelei';
                var bg = bgInput.value || 'ffd5dc';
                var seed = (seedInput.value || '').trim() || 'alumly-member';
                previewImg.src = 'https://api.dicebear.com/9.x/' + encodeURIComponent(style) + '/svg?seed=' + encodeURIComponent(seed) + '&backgroundColor=' + encodeURIComponent(bg);
                previewImg.style.backgroundColor = '#' + bg;
              }

              styleButtons.forEach(function (btn) {
                btn.addEventListener('click', function () {
                  var selected = btn.getAttribute('data-style');
                  styleInput.value = selected;
                  styleButtons.forEach(function (b) {
                    var isActive = b === btn;
                    b.setAttribute('aria-pressed', String(isActive));
                    b.style.background = isActive ? '#16191c' : 'rgba(255, 255, 255, 0.68)';
                    b.style.color = isActive ? '#ffffff' : '#16191c';
                    b.style.borderColor = isActive ? '#16191c' : 'rgba(255, 255, 255, 0.9)';
                  });
                  updateLivePreview();
                });
              });

              swatchButtons.forEach(function (btn) {
                btn.addEventListener('click', function () {
                  var selectedBg = btn.getAttribute('data-bg');
                  bgInput.value = selectedBg;
                  swatchButtons.forEach(function (b) {
                    var isActive = b === btn;
                    b.setAttribute('aria-pressed', String(isActive));
                    b.style.borderColor = isActive ? '#16191c' : 'rgba(255, 255, 255, 0.95)';
                    b.style.boxShadow = isActive ? '0 0 0 3px rgba(22, 25, 28, 0.18)' : '0 0 0 1px rgba(22, 25, 28, 0.12)';
                  });
                  updateLivePreview();
                });
              });

              seedInput.addEventListener('input', updateLivePreview);

              if (randomizeBtn) {
                randomizeBtn.addEventListener('click', function () {
                  var randomSeed = 'alumly-' + Math.random().toString(36).slice(2, 10);
                  seedInput.value = randomSeed;
                  updateLivePreview();
                });
              }
            })();
          </script>` : ''}

          ${profileQrUrl ? `
          <!-- Digital Networking Card (External QR Code Service) -->
          <section class="glass-form-card" style="margin-top: 24px; display: flex; align-items: center; justify-content: space-between; gap: 28px; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 240px;">
              <span class="badge register-eyebrow" style="margin-bottom: 10px;">● DIGITAL NETWORKING CARD</span>
              <h2 style="margin: 0 0 8px 0; font-family: var(--font-serif); font-size: 1.5rem; font-weight: 600; color: #16191c; letter-spacing: -0.02em;">Share Profile Instantly</h2>
              <p style="margin: 0 0 18px 0; color: #4a4a4c; font-size: 0.94rem; line-height: 1.55;">
                Scan to view ${safeDisplayName}'s Alumly profile
              </p>
              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <a
                  href="${profileQrUrl}"
                  download="alumly-${qrFileSlug}-qr.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 20px; border-radius: 9999px; background: #16191c; color: #ffffff; font-size: 0.86rem; font-weight: 600; text-decoration: none; border: 1px solid #16191c;"
                >Download QR</a>
                ${safeShareUrl ? `
                <button
                  type="button"
                  id="copyProfileLinkBtn"
                  data-share-url="${safeShareUrl}"
                  style="display: inline-flex; align-items: center; justify-content: center; padding: 10px 18px; border-radius: 9999px; background: rgba(255, 255, 255, 0.72); color: #16191c; font-size: 0.86rem; font-weight: 600; border: 1px solid rgba(255, 255, 255, 0.9); cursor: pointer;"
                >Copy Profile Link</button>` : ''}
              </div>
            </div>
            <div style="background: #ffffff; border-radius: 16px; padding: 14px; border: 1px solid rgba(22, 25, 28, 0.08); flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
              <img
                src="${profileQrUrl}"
                alt="QR Code to view ${safeDisplayName}'s Alumly profile"
                width="184"
                height="184"
                loading="lazy"
                style="display: block; border-radius: 8px;"
              />
            </div>
          </section>
          <script>
            (function () {
              var copyBtn = document.getElementById('copyProfileLinkBtn');
              if (!copyBtn) return;
              copyBtn.addEventListener('click', function () {
                var url = copyBtn.getAttribute('data-share-url');
                if (!url) return;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                  navigator.clipboard.writeText(url).then(function () {
                    copyBtn.textContent = 'Copied!';
                    setTimeout(function () { copyBtn.textContent = 'Copy Profile Link'; }, 2000);
                  });
                }
              });
            })();
          </script>` : ''}
        </div>
      </body>
      </html>
    `;
  }

  // ==========================================
  // UPDATE (U) - EDIT USER FORM VIEW
  // ==========================================

  /**
   * Render HTML view for GET /users/:id/edit
   * 
   * @param {Object} user - The user record to edit
   * @param {Object} [query={}]
   * @returns {string} HTML markup
   */
  static renderUserEditForm(user, query = {}) {
    const flashBanner = this.renderFlashBanner(query);
    const isStudent = String(user.role || '').toLowerCase() === 'student';
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        ${getHeadTags(`Edit User: ${user.name} | Alumly`)}
      </head>
      <body>
        ${renderSharedHeader()}

        <div class="container" style="max-width: 800px; padding-top: 32px; padding-bottom: 64px;">
          ${flashBanner}
          <div class="glass-form-card">
            <div style="margin-bottom: 20px;">
              <a href="/users/${user.id}" class="btn-glass-pill btn-view">&larr; Back to Profile</a>
            </div>

            <h1 style="margin: 0 0 6px 0; font-family: var(--font-serif); font-size: 1.85rem; color: #16191c;">Edit Profile — ${user.name}</h1>
            <p style="color: #4a4a4c; margin: 0 0 24px 0; font-size: 0.95rem;">Update profile information and contact details.</p>

            <form action="/users/${user.id}/edit" method="POST">
              <div class="form-grid-2col">
                <div class="form-group">
                  <label for="name">Full Name *</label>
                  <input type="text" id="name" name="name" class="form-control" value="${user.name || ''}" required />
                </div>
                <div class="form-group">
                  <label for="email">Email Address *</label>
                  <input type="email" id="email" name="email" class="form-control" value="${user.email || ''}" required />
                </div>
                <div class="form-group">
                  <label for="role">Role</label>
                  <select id="role" name="role" class="form-control">
                    <option value="alumni" ${user.role === 'alumni' ? 'selected' : ''}>Alumni</option>
                    <option value="student" ${user.role === 'student' ? 'selected' : ''}>Student</option>
                    <option value="faculty" ${user.role === 'faculty' ? 'selected' : ''}>Faculty</option>
                    <option value="teacher" ${user.role === 'teacher' ? 'selected' : ''}>Teacher</option>
                    <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="department">Department</label>
                  <input type="text" id="department" name="department" class="form-control" value="${user.department || ''}" />
                </div>
                <div class="form-group">
                  <label for="graduationYear" id="editGraduationYearLabel">${isStudent ? 'Expected Graduation Year' : 'Graduation Year'}</label>
                  <input type="text" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" id="graduationYear" name="graduationYear" class="form-control" value="${user.graduationYear || ''}" />
                </div>
                <div class="form-group">
                  <label for="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" class="form-control" value="${user.phone || ''}" />
                </div>
                <div class="career-fields-group form-grid-2col" id="editCareerFields" style="grid-column: 1 / -1;${isStudent ? ' display: none;' : ''}">
                  <div class="form-group">
                    <label for="company">Company / Institution</label>
                    <input type="text" id="company" name="company" class="form-control" value="${user.company || ''}" ${isStudent ? 'disabled' : ''} />
                  </div>
                  <div class="form-group">
                    <label for="jobTitle">Job Title</label>
                    <input type="text" id="jobTitle" name="jobTitle" class="form-control" value="${user.jobTitle || ''}" ${isStudent ? 'disabled' : ''} />
                  </div>
                </div>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 24px; border-top: 1px solid rgba(255, 255, 255, 0.5); padding-top: 20px;">
                <a href="/users/${user.id}" class="btn-glass-pill btn-view">Cancel</a>
                <button type="submit" class="btn btn-primary">💾 Save Changes</button>
              </div>
            </form>
          </div>
        </div>

        <script>
          (function () {
            var roleSelect = document.getElementById('role');
            var careerGroup = document.getElementById('editCareerFields');
            var companyInput = document.getElementById('company');
            var jobTitleInput = document.getElementById('jobTitle');
            var yearLabel = document.getElementById('editGraduationYearLabel');

            function syncEditRoleFields() {
              var isStudentRole = roleSelect && roleSelect.value.toLowerCase() === 'student';
              if (careerGroup) careerGroup.style.display = isStudentRole ? 'none' : '';
              if (companyInput) companyInput.disabled = isStudentRole;
              if (jobTitleInput) jobTitleInput.disabled = isStudentRole;
              if (yearLabel) {
                yearLabel.textContent = isStudentRole ? 'Expected Graduation Year' : 'Graduation Year';
              }
            }

            if (roleSelect) {
              roleSelect.addEventListener('change', syncEditRoleFields);
              syncEditRoleFields();
            }
          })();
        </script>
      </body>
      </html>
    `;
  }

  // ==========================================
  // CONFIRMATION VIEWS: CREATE / UPDATE / DELETE
  // ==========================================

  /**
   * Render HTML view for POST /users (Create Success View)
   * 
   * @param {Object} user - The newly created user object
   * @returns {string} HTML markup
   */
  static renderUserCreatedSuccess(user) {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        ${getHeadTags('Registration Successful | Alumly')}
      </head>
      <body>
        ${renderSharedHeader()}

        <div class="container" style="max-width: 650px; padding-top: 32px; padding-bottom: 64px;">
          <div class="glass-form-card" style="text-align: center; padding: 40px 28px;">
            <div style="font-size: 3rem; margin-bottom: 12px;">🎉</div>
            <h1 style="font-family: var(--font-serif); color: #16191c; margin: 0 0 8px 0; font-size: 1.8rem;">User Created Successfully!</h1>
            <p style="color: #4a4a4c; margin: 0 0 24px 0; font-size: 0.95rem;">The user profile has been successfully registered in the directory.</p>
            
            <div style="background: rgba(255, 255, 255, 0.45); border: 1px solid rgba(255, 255, 255, 0.7); border-radius: 16px; padding: 20px; text-align: left; margin-bottom: 24px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid rgba(255, 255, 255, 0.7); padding-bottom: 8px;">
                <strong style="color: #16191c; font-size: 1.15rem; font-family: var(--font-serif);">${user.name}</strong>
                <span class="badge ${user.role || 'alumni'}">${user.role || 'alumni'}</span>
              </div>
              <p style="margin: 4px 0; color: #4a4a4c; font-size: 0.9rem;"><strong>User ID:</strong> #${user.id}</p>
              <p style="margin: 4px 0; color: #4a4a4c; font-size: 0.9rem;"><strong>Email:</strong> ${user.email}</p>
              ${user.department ? `<p style="margin: 4px 0; color: #4a4a4c; font-size: 0.9rem;"><strong>Department:</strong> ${user.department}</p>` : ''}
              ${user.graduationYear ? `<p style="margin: 4px 0; color: #4a4a4c; font-size: 0.9rem;"><strong>Graduation Year:</strong> ${user.graduationYear}</p>` : ''}
              ${user.company ? `<p style="margin: 4px 0; color: #4a4a4c; font-size: 0.9rem;"><strong>Company:</strong> ${user.company} ${user.jobTitle ? `(${user.jobTitle})` : ''}</p>` : ''}
              <p style="margin: 4px 0; color: #64686e; font-size: 0.8rem;"><strong>Registered At:</strong> ${new Date(user.createdAt).toLocaleString()}</p>
            </div>

            <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
              <a href="/users" class="btn btn-primary">&larr; Back to Directory</a>
              <a href="/users/${user.id}" class="btn btn-secondary">🔍 View Profile</a>
              <a href="/users#create-user-form" class="btn btn-secondary">➕ Add Another</a>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Render HTML view for PUT/PATCH /users/:id (Update Success View)
   * 
   * @param {Object} user - The updated user object
   * @returns {string} HTML markup
   */
  static renderUserUpdatedSuccess(user) {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        ${getHeadTags('User Updated | Alumly')}
      </head>
      <body>
        ${renderSharedHeader()}

        <div class="container" style="max-width: 650px; padding-top: 32px; padding-bottom: 64px;">
          <div class="glass-form-card" style="text-align: center; padding: 40px 28px;">
            <div style="font-size: 3rem; margin-bottom: 12px;">✅</div>
            <h1 style="font-family: var(--font-serif); color: #16191c; margin: 0 0 8px 0; font-size: 1.8rem;">User Record Updated!</h1>
            <p style="color: #4a4a4c; margin: 0 0 24px 0; font-size: 0.95rem;">The user profile #${user.id} has been successfully updated.</p>
            
            <div style="background: rgba(255, 255, 255, 0.45); border: 1px solid rgba(255, 255, 255, 0.7); border-radius: 16px; padding: 20px; text-align: left; margin-bottom: 24px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid rgba(255, 255, 255, 0.7); padding-bottom: 8px;">
                <strong style="color: #16191c; font-size: 1.15rem; font-family: var(--font-serif);">${user.name}</strong>
                <span class="badge ${user.role || 'alumni'}">${user.role || 'alumni'}</span>
              </div>
              <p style="margin: 4px 0; color: #4a4a4c; font-size: 0.9rem;"><strong>User ID:</strong> #${user.id}</p>
              <p style="margin: 4px 0; color: #4a4a4c; font-size: 0.9rem;"><strong>Email:</strong> ${user.email}</p>
              ${user.department ? `<p style="margin: 4px 0; color: #4a4a4c; font-size: 0.9rem;"><strong>Department:</strong> ${user.department}</p>` : ''}
              ${user.graduationYear ? `<p style="margin: 4px 0; color: #4a4a4c; font-size: 0.9rem;"><strong>Graduation Year:</strong> ${user.graduationYear}</p>` : ''}
              ${user.company ? `<p style="margin: 4px 0; color: #4a4a4c; font-size: 0.9rem;"><strong>Company:</strong> ${user.company} ${user.jobTitle ? `(${user.jobTitle})` : ''}</p>` : ''}
              <p style="margin: 4px 0; color: #64686e; font-size: 0.8rem;"><strong>Last Updated:</strong> ${new Date(user.updatedAt || user.createdAt).toLocaleString()}</p>
            </div>

            <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
              <a href="/users" class="btn btn-primary">&larr; Back to Directory</a>
              <a href="/users/${user.id}" class="btn btn-secondary">🔍 View Profile</a>
              <a href="/users/${user.id}/edit" class="btn btn-secondary">✏️ Edit Again</a>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Render HTML view for DELETE /users/:id (Delete Success View)
   * 
   * @param {Object} deletedUser - The deleted user object
   * @returns {string} HTML markup
   */
  static renderUserDeletedSuccess(deletedUser) {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        ${getHeadTags('User Deleted | Alumly')}
      </head>
      <body>
        ${renderSharedHeader()}

        <div class="container" style="max-width: 600px; padding-top: 32px; padding-bottom: 64px;">
          <div class="glass-form-card" style="text-align: center; padding: 40px 28px;">
            <div style="font-size: 3rem; margin-bottom: 12px;">🗑️</div>
            <h1 style="font-family: var(--font-serif); color: #9f1239; margin: 0 0 8px 0; font-size: 1.8rem;">User Deleted Successfully</h1>
            <p style="color: #4a4a4c; margin: 0 0 20px 0; font-size: 0.95rem;">The user record has been removed from the directory.</p>
            
            <div style="background: rgba(255, 222, 235, 0.45); border: 1px solid rgba(255, 143, 179, 0.5); border-radius: 16px; padding: 18px; text-align: left; margin-bottom: 24px;">
              <p style="margin: 4px 0; color: #9f1239; font-size: 0.95rem;"><strong>Deleted User:</strong> ${deletedUser.name} (#${deletedUser.id})</p>
              <p style="margin: 4px 0; color: #9f1239; font-size: 0.9rem;"><strong>Email:</strong> ${deletedUser.email}</p>
            </div>

            <div>
              <a href="/users" class="btn btn-primary">&larr; Return to Alumni Directory</a>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  // ==========================================
  // ERROR VIEW
  // ==========================================

  /**
   * Render HTML error view
   * 
   * @param {string} errorMessage
   * @param {string} [backUrl='/users']
   * @returns {string} HTML markup
   */
  static renderUserError(errorMessage, backUrl = '/users') {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        ${getHeadTags('Error | Alumly')}
      </head>
      <body>
        ${renderSharedHeader()}

        <div class="container" style="max-width: 600px; padding-top: 32px; padding-bottom: 64px;">
          <div class="glass-form-card" style="text-align: center; padding: 40px 28px;">
            <div style="font-size: 3rem; margin-bottom: 12px;">⚠️</div>
            <h1 style="font-family: var(--font-serif); color: #9f1239; margin: 0 0 8px 0; font-size: 1.7rem;">Action Failed</h1>
            <p style="color: #4a4a4c; margin: 0 0 20px 0; font-size: 0.95rem;">An error occurred while processing your request:</p>
            <div style="background: rgba(254, 242, 242, 0.7); border: 1px solid #fee2e2; color: #991b1b; padding: 16px; border-radius: 16px; margin-bottom: 24px; font-weight: 500;">
              ${errorMessage}
            </div>
            <div>
              <a href="${backUrl}" class="btn btn-primary">&larr; Go Back</a>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}

module.exports = HtmlViews;
