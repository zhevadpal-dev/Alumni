/**
 * User Model (PostgreSQL Persistence & Entity Layer)
 * 
 * Provides relational database access and persistence for the User entity
 * backed by PostgreSQL via the connection pool in src/config/db.js.
 * Implements complete CRUD (Create, Read, Update, Delete) operations,
 * schema validation, query filtering, pagination, and data consistency safeguards.
 */

const { query } = require('../config/db');
const { hashPassword, verifyPassword } = require('../utils/password');

class UserModel {
  /**
   * Allowed user roles within the platform
   */
  static ROLES = ['alumni', 'student', 'faculty', 'teacher', 'admin'];

  /**
   * Roles strictly allowed for public self-registration (/register)
   */
  static PUBLIC_REGISTRATION_ROLES = ['alumni', 'student'];

  /**
   * Standard safe projection columns (NEVER includes password_hash)
   */
  static SAFE_COLUMNS = `
    id, name, email, role, department,
    graduation_year AS "graduationYear",
    phone, company,
    job_title AS "jobTitle",
    linkedin_url AS "linkedinUrl",
    avatar_style,
    avatar_seed,
    avatar_bg,
    created_at AS "createdAt",
    updated_at AS "updatedAt"
  `;

  // ==========================================
  // CREATE (C)
  // ==========================================

  /**
   * Create and persist a new user record in PostgreSQL.
   * 
   * @param {Object} userData - User record attributes
   * @param {string} userData.name - Full name of the user (required)
   * @param {string} userData.email - Unique email address (required)
   * @param {string} [userData.role='alumni'] - User role (alumni, student, faculty, admin)
   * @param {string} [userData.department] - Academic department
   * @param {number} [userData.graduationYear] - Year of graduation
   * @param {string} [userData.phone] - Contact phone number
   * @param {string} [userData.company] - Current employer
   * @param {string} [userData.jobTitle] - Professional title
   * @returns {Promise<Object>} Newly created user record
   * @throws {Error} If validation fails or email already exists
   */
  static async create(userData) {
    const validation = this.validate(userData, false);
    if (!validation.isValid) {
      const error = new Error(validation.errors.join('; '));
      error.statusCode = 400;
      throw error;
    }

    const cleanEmail = userData.email.trim().toLowerCase();
    const existing = await this.findByEmail(cleanEmail);
    if (existing) {
      const error = new Error('A user with this email already exists.');
      error.statusCode = 409;
      throw error;
    }

    const sql = `
      INSERT INTO users (name, email, role, department, graduation_year, phone, company, job_title, linkedin_url, password_hash, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), NOW())
      RETURNING ${this.SAFE_COLUMNS}
    `;

    const values = [
      userData.name.trim(),
      cleanEmail,
      userData.role && this.ROLES.includes(userData.role.trim().toLowerCase())
        ? userData.role.trim().toLowerCase()
        : 'alumni',
      userData.department && userData.department.trim() ? userData.department.trim() : null,
      userData.graduationYear ? parseInt(userData.graduationYear, 10) : null,
      userData.phone && String(userData.phone).trim() ? String(userData.phone).trim() : null,
      userData.company && String(userData.company).trim() ? String(userData.company).trim() : null,
      userData.jobTitle && String(userData.jobTitle).trim() ? String(userData.jobTitle).trim() : null,
      userData.linkedinUrl && String(userData.linkedinUrl).trim() ? String(userData.linkedinUrl).trim() : null,
      userData.passwordHash || null
    ];

    try {
      const res = await query(sql, values);
      return res.rows[0];
    } catch (dbErr) {
      if (dbErr.code === '23505') {
        const error = new Error(`A user with email "${cleanEmail}" already exists in the database.`);
        error.statusCode = 409;
        throw error;
      }
      throw dbErr;
    }
  }

  /**
   * Public self-registration for Alumni and Student accounts (/register).
   * Enforces strict role restriction (never allows admin/faculty/teacher self-registration),
   * password strength & confirmation match, duplicate email protection, and scrypt hashing.
   *
   * @param {Object} data - Registration payload
   * @returns {Promise<Object>} Newly created user record (without password_hash)
   */
  static async register(data) {
    const errors = [];

    if (!data || typeof data !== 'object') {
      const error = new Error('Invalid registration payload.');
      error.statusCode = 400;
      throw error;
    }

    const name = data.name ? String(data.name).trim() : '';
    const email = data.email ? String(data.email).trim().toLowerCase() : '';
    const password = data.password ? String(data.password) : '';
    const confirmPassword = data.confirmPassword ? String(data.confirmPassword) : '';
    const role = data.role ? String(data.role).trim().toLowerCase() : '';
    const department = data.department ? String(data.department).trim() : '';
    const graduationYearRaw = data.graduationYear !== undefined && data.graduationYear !== null
      ? String(data.graduationYear).trim()
      : '';
    const linkedinUrl = data.linkedinUrl ? String(data.linkedinUrl).trim() : '';
    const company = data.company ? String(data.company).trim() : '';
    const jobTitle = data.jobTitle ? String(data.jobTitle).trim() : '';

    if (!name) errors.push('Full Name is required.');
    if (!email) {
      errors.push('Email Address is required.');
    } else if (!this.isValidEmail(email)) {
      errors.push('Please provide a valid email address.');
    }

    if (!password) {
      errors.push('Password is required.');
    } else {
      const unmetRules = [];
      if (password.length < 8) unmetRules.push('at least 8 characters');
      if (!/[A-Z]/.test(password)) unmetRules.push('1 uppercase letter (A-Z)');
      if (!/[a-z]/.test(password)) unmetRules.push('1 lowercase letter (a-z)');
      if (!/[0-9]/.test(password)) unmetRules.push('1 number (0-9)');
      if (!/[^A-Za-z0-9]/.test(password)) unmetRules.push('1 special character (!@#$%^&*)');
      if (unmetRules.length > 0) {
        errors.push(`Password must contain ${unmetRules.join(', ')}.`);
      }
    }

    if (!confirmPassword) {
      errors.push('Please confirm your password.');
    } else if (password && password !== confirmPassword) {
      errors.push('Passwords do not match.');
    }

    const kvkkAccepted =
      data.kvkkConsent === true ||
      data.kvkkConsent === 'on' ||
      data.kvkkConsent === 'true' ||
      data.kvkkConsent === '1';
    if (!kvkkAccepted) {
      errors.push('You must read and accept the KVKK Personal Data Protection Policy to create an account.');
    }

    if (!role || !this.PUBLIC_REGISTRATION_ROLES.includes(role)) {
      errors.push('Public registration is strictly restricted to Alumni or Student accounts.');
    }

    if (!department) {
      errors.push('Department / Major is required.');
    }

    if (!graduationYearRaw) {
      errors.push(role === 'student' ? 'Expected Graduation Year is required.' : 'Graduation Year is required.');
    } else {
      const year = parseInt(graduationYearRaw, 10);
      if (isNaN(year) || year < 1900 || year > 2100) {
        errors.push('Graduation Year must be a valid 4-digit year between 1900 and 2100.');
      }
    }

    if (linkedinUrl && !/^https?:\/\/.+/i.test(linkedinUrl)) {
      errors.push('LinkedIn Profile URL must start with http:// or https://.');
    }

    if (errors.length > 0) {
      const error = new Error(errors.join(' '));
      error.statusCode = 400;
      error.validationErrors = errors;
      throw error;
    }

    const existing = await this.findByEmail(email);
    if (existing) {
      const error = new Error('An account with this email address already exists. Please sign in or use a different email.');
      error.statusCode = 409;
      throw error;
    }

    const passwordHash = await hashPassword(password);

    return this.create({
      name,
      email,
      role,
      department,
      graduationYear: parseInt(graduationYearRaw, 10),
      company: role === 'alumni' ? (company || null) : null,
      jobTitle: role === 'alumni' ? (jobTitle || null) : null,
      linkedinUrl: linkedinUrl || null,
      passwordHash
    });
  }

  /**
   * Authenticate a user by email and password using scrypt verification.
   * Returns a generic 401 error without revealing whether the email exists.
   *
   * @param {string} email - User email address
   * @param {string} password - Plaintext password
   * @returns {Promise<Object>} Authenticated user record (without password_hash)
   */
  static async authenticate(email, password) {
    const cleanEmail = email ? String(email).trim().toLowerCase() : '';
    const rawPassword = password ? String(password) : '';

    if (!cleanEmail || !rawPassword) {
      const error = new Error('Please enter both your email address and password.');
      error.statusCode = 400;
      throw error;
    }

    const sql = `
      SELECT ${this.SAFE_COLUMNS}, password_hash AS "passwordHash"
      FROM users
      WHERE LOWER(email) = LOWER($1)
      LIMIT 1
    `;

    const res = await query(sql, [cleanEmail]);
    const userRow = res.rows[0];

    if (!userRow || !userRow.passwordHash) {
      const error = new Error('Invalid email or password.');
      error.statusCode = 401;
      throw error;
    }

    const isMatch = await verifyPassword(rawPassword, userRow.passwordHash);
    if (!isMatch) {
      const error = new Error('Invalid email or password.');
      error.statusCode = 401;
      throw error;
    }

    const { passwordHash, ...safeUser } = userRow;
    return safeUser;
  }

  /**
   * Validate a password + confirmation against Alumly's 5-rule strong password policy.
   *
   * @param {string} password
   * @param {string} confirmPassword
   * @returns {string[]} Array of validation error messages (empty if valid)
   */
  static validateStrongPassword(password, confirmPassword) {
    const errors = [];
    const pwd = password ? String(password) : '';
    const confirm = confirmPassword ? String(confirmPassword) : '';

    if (pwd.length < 8) {
      errors.push('Password must be at least 8 characters long.');
    }
    if (!/[A-Z]/.test(pwd)) {
      errors.push('Password must include at least one uppercase letter.');
    }
    if (!/[a-z]/.test(pwd)) {
      errors.push('Password must include at least one lowercase letter.');
    }
    if (!/[0-9]/.test(pwd)) {
      errors.push('Password must include at least one number.');
    }
    if (!/[^A-Za-z0-9]/.test(pwd)) {
      errors.push('Password must include at least one special character.');
    }
    if (pwd !== confirm) {
      errors.push('Passwords do not match.');
    }

    return errors;
  }

  /**
   * Persist a cryptographically secure password reset token and expiry timestamp.
   *
   * @param {number} userId
   * @param {string} token
   * @param {Date} expiresAt
   */
  static async setResetPasswordToken(userId, token, expiresAt) {
    const sql = `
      UPDATE users
      SET reset_password_token = $1,
          reset_password_expires = $2,
          updated_at = NOW()
      WHERE id = $3
      RETURNING ${this.SAFE_COLUMNS}
    `;
    const res = await query(sql, [token, expiresAt, userId]);
    return res.rows[0] || null;
  }

  /**
   * Look up a user by a non-expired password reset token.
   *
   * @param {string} token
   * @returns {Promise<Object|null>}
   */
  static async findByValidResetToken(token) {
    if (!token || typeof token !== 'string' || !token.trim()) return null;

    const sql = `
      SELECT ${this.SAFE_COLUMNS}
      FROM users
      WHERE reset_password_token = $1
        AND reset_password_expires IS NOT NULL
        AND reset_password_expires > NOW()
      LIMIT 1
    `;
    const res = await query(sql, [token.trim()]);
    return res.rows[0] || null;
  }

  /**
   * Reset a user's password using a valid, non-expired token.
   * Enforces strong password policy, hashes via scrypt, and clears reset columns.
   *
   * @param {string} token
   * @param {string} newPassword
   * @param {string} confirmPassword
   * @returns {Promise<Object>} Updated safe user record
   */
  static async resetPasswordWithToken(token, newPassword, confirmPassword) {
    const user = await this.findByValidResetToken(token);
    if (!user) {
      const error = new Error('This password reset link is invalid or has expired. Please request a new one.');
      error.statusCode = 400;
      error.tokenInvalid = true;
      throw error;
    }

    const errors = this.validateStrongPassword(newPassword, confirmPassword);
    if (errors.length > 0) {
      const error = new Error(errors.join(' '));
      error.statusCode = 400;
      error.validationErrors = errors;
      throw error;
    }

    const newHash = await hashPassword(newPassword);

    const sql = `
      UPDATE users
      SET password_hash = $1,
          reset_password_token = NULL,
          reset_password_expires = NULL,
          updated_at = NOW()
      WHERE id = $2
      RETURNING ${this.SAFE_COLUMNS}
    `;
    const res = await query(sql, [newHash, user.id]);
    return res.rows[0];
  }

  /**
   * Update a user's character avatar preferences (style, custom seed, pastel background).
   *
   * @param {number|string} id - User ID
   * @param {Object} prefs
   * @param {string} prefs.avatarStyle
   * @param {string|null} prefs.avatarSeed
   * @param {string} prefs.avatarBg
   * @returns {Promise<Object|null>}
   */
  static async updateAvatar(id, { avatarStyle, avatarSeed, avatarBg }) {
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) return null;

    const cleanSeed = avatarSeed && String(avatarSeed).trim()
      ? String(avatarSeed).trim().slice(0, 120)
      : null;

    const sql = `
      UPDATE users
      SET avatar_style = $1,
          avatar_seed = $2,
          avatar_bg = $3,
          updated_at = NOW()
      WHERE id = $4
      RETURNING ${this.SAFE_COLUMNS}
    `;
    const res = await query(sql, [avatarStyle, cleanSeed, avatarBg, numericId]);
    return res.rows[0] || null;
  }

  // ==========================================
  // READ (R)
  // ==========================================

  /**
   * Retrieve all user records from PostgreSQL with optional filtering, search, and pagination.
   * 
   * @param {Object} [filter={}] - Query options
   * @param {string} [filter.role] - Filter by role (alumni, student, faculty, admin)
   * @param {string} [filter.department] - Filter by department
   * @param {string} [filter.search] - Case-insensitive substring search in name, email, department
   * @param {string} [filter.q] - Alternative search query parameter
   * @param {number|string} [filter.limit] - Limit maximum returned records
   * @param {number|string} [filter.page=1] - Page number for pagination
   * @returns {Promise<Array<Object>>} Matching user records
   */
  static async findAll(filter = {}) {
    let sql = `
      SELECT ${this.SAFE_COLUMNS}
      FROM users
    `;

    const conditions = [];
    const params = [];

    // Filter by role
    if (filter.role) {
      params.push(String(filter.role).trim().toLowerCase());
      conditions.push(`LOWER(role) = $${params.length}`);
    }

    // Filter by department
    if (filter.department) {
      params.push(`%${String(filter.department).trim().toLowerCase()}%`);
      conditions.push(`LOWER(department) LIKE $${params.length}`);
    }

    // Free-text search
    const searchQuery = filter.search || filter.q;
    if (searchQuery) {
      params.push(`%${String(searchQuery).trim().toLowerCase()}%`);
      const pIdx = params.length;
      conditions.push(`(LOWER(name) LIKE $${pIdx} OR LOWER(email) LIKE $${pIdx} OR LOWER(COALESCE(department, '')) LIKE $${pIdx})`);
    }

    if (conditions.length > 0) {
      sql += ` WHERE ${conditions.join(' AND ')}`;
    }

    sql += ` ORDER BY id ASC`;

    // Pagination
    if (filter.limit) {
      const limit = Math.max(1, parseInt(filter.limit, 10));
      const page = filter.page ? Math.max(1, parseInt(filter.page, 10)) : 1;
      const offset = (page - 1) * limit;

      params.push(limit);
      sql += ` LIMIT $${params.length}`;

      params.push(offset);
      sql += ` OFFSET $${params.length}`;
    }

    const res = await query(sql, params);
    return res.rows;
  }

  /**
   * Find a single user record by its numeric primary key ID.
   * 
   * @param {number|string} id - User ID
   * @returns {Promise<Object|null>} Matching user record or null if not found
   */
  static async findById(id) {
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) return null;

    const sql = `
      SELECT ${this.SAFE_COLUMNS}
      FROM users
      WHERE id = $1
    `;

    const res = await query(sql, [numericId]);
    return res.rows[0] || null;
  }

  /**
   * Find a single user record by email address (case-insensitive).
   * 
   * @param {string} email - Email address
   * @returns {Promise<Object|null>} Matching user record or null if not found
   */
  static async findByEmail(email) {
    if (!email || typeof email !== 'string') return null;

    const sql = `
      SELECT ${this.SAFE_COLUMNS}
      FROM users
      WHERE LOWER(email) = LOWER($1)
    `;

    const res = await query(sql, [email.trim()]);
    return res.rows[0] || null;
  }

  // ==========================================
  // UPDATE (U)
  // ==========================================

  /**
   * Replace all fields of an existing user record (PUT semantics).
   * 
   * @param {number|string} id - User ID
   * @param {Object} userData - Complete updated user payload
   * @returns {Promise<Object|null>} Updated user record or null if not found
   * @throws {Error} If validation fails or email conflicts with another user
   */
  static async update(id, userData) {
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) return null;

    const existing = await this.findById(numericId);
    if (!existing) return null;

    const validation = this.validate(userData, false);
    if (!validation.isValid) {
      const error = new Error(validation.errors.join('; '));
      error.statusCode = 400;
      throw error;
    }

    const cleanEmail = userData.email.trim().toLowerCase();
    const emailConflict = await this.findByEmail(cleanEmail);
    if (emailConflict && emailConflict.id !== numericId) {
      const error = new Error('Another user is already registered with this email.');
      error.statusCode = 409;
      throw error;
    }

    const sql = `
      UPDATE users
      SET name = $1,
          email = $2,
          role = $3,
          department = $4,
          graduation_year = $5,
          phone = $6,
          company = $7,
          job_title = $8,
          linkedin_url = $9,
          updated_at = NOW()
      WHERE id = $10
      RETURNING ${this.SAFE_COLUMNS}
    `;

    const values = [
      userData.name.trim(),
      cleanEmail,
      userData.role && this.ROLES.includes(userData.role.trim().toLowerCase())
        ? userData.role.trim().toLowerCase()
        : existing.role,
      userData.department !== undefined ? (userData.department ? userData.department.trim() : null) : existing.department,
      userData.graduationYear !== undefined ? (userData.graduationYear ? parseInt(userData.graduationYear, 10) : null) : existing.graduationYear,
      userData.phone !== undefined ? (userData.phone ? String(userData.phone).trim() : null) : existing.phone,
      userData.company !== undefined ? (userData.company ? String(userData.company).trim() : null) : existing.company,
      userData.jobTitle !== undefined ? (userData.jobTitle ? String(userData.jobTitle).trim() : null) : existing.jobTitle,
      userData.linkedinUrl !== undefined ? (userData.linkedinUrl ? String(userData.linkedinUrl).trim() : null) : existing.linkedinUrl,
      numericId
    ];

    try {
      const res = await query(sql, values);
      return res.rows[0] || null;
    } catch (dbErr) {
      if (dbErr.code === '23505') {
        const error = new Error(`A user with email "${cleanEmail}" already exists in the database.`);
        error.statusCode = 409;
        throw error;
      }
      throw dbErr;
    }
  }

  /**
   * Partially update specific fields of an existing user record (PATCH semantics).
   * 
   * @param {number|string} id - User ID
   * @param {Object} partialData - Subset of user fields to modify
   * @returns {Promise<Object|null>} Updated user record or null if not found
   * @throws {Error} If validation fails or email conflicts
   */
  static async patch(id, partialData) {
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) return null;

    const existing = await this.findById(numericId);
    if (!existing) return null;

    const validation = this.validate(partialData, true);
    if (!validation.isValid) {
      const error = new Error(validation.errors.join('; '));
      error.statusCode = 400;
      throw error;
    }

    if (partialData.email) {
      const cleanEmail = partialData.email.trim().toLowerCase();
      const emailConflict = await this.findByEmail(cleanEmail);
      if (emailConflict && emailConflict.id !== numericId) {
        const error = new Error('Another user is already registered with this email.');
        error.statusCode = 409;
        throw error;
      }
    }

    const updatedData = {
      name: partialData.name !== undefined ? partialData.name : existing.name,
      email: partialData.email !== undefined ? partialData.email : existing.email,
      role: partialData.role !== undefined ? partialData.role : existing.role,
      department: partialData.department !== undefined ? partialData.department : existing.department,
      graduationYear: partialData.graduationYear !== undefined ? partialData.graduationYear : existing.graduationYear,
      phone: partialData.phone !== undefined ? partialData.phone : existing.phone,
      company: partialData.company !== undefined ? partialData.company : existing.company,
      jobTitle: partialData.jobTitle !== undefined ? partialData.jobTitle : existing.jobTitle,
      linkedinUrl: partialData.linkedinUrl !== undefined ? partialData.linkedinUrl : existing.linkedinUrl
    };

    return this.update(numericId, updatedData);
  }

  // ==========================================
  // DELETE (D)
  // ==========================================

  /**
   * Delete a user record by numeric ID.
   * 
   * @param {number|string} id - User ID
   * @returns {Promise<Object|null>} Deleted user record or null if not found
   */
  static async delete(id) {
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) return null;

    const sql = `
      DELETE FROM users
      WHERE id = $1
      RETURNING id, name, email, role, department, 
                graduation_year AS "graduationYear", 
                created_at AS "createdAt", 
                updated_at AS "updatedAt"
    `;

    const res = await query(sql, [numericId]);
    return res.rows[0] || null;
  }

  /**
   * Delete a user record by email address.
   * 
   * @param {string} email - User email
   * @returns {Promise<Object|null>} Deleted user record or null if not found
   */
  static async deleteByEmail(email) {
    if (!email || typeof email !== 'string') return null;

    const sql = `
      DELETE FROM users
      WHERE LOWER(email) = LOWER($1)
      RETURNING id, name, email, role, department, 
                graduation_year AS "graduationYear", 
                created_at AS "createdAt", 
                updated_at AS "updatedAt"
    `;

    const res = await query(sql, [email.trim()]);
    return res.rows[0] || null;
  }

  // ==========================================
  // UTILITIES & VALIDATION
  // ==========================================

  /**
   * Validate user input fields against domain constraints.
   * 
   * @param {Object} data - User input payload
   * @param {boolean} [isPartial=false] - Whether partial fields are allowed (PATCH)
   * @returns {{isValid: boolean, errors: Array<string>}}
   */
  static validate(data, isPartial = false) {
    const errors = [];

    if (!data || typeof data !== 'object') {
      return { isValid: false, errors: ['Request body must be a valid JSON object or form data.'] };
    }

    // Name validation
    if (!isPartial || data.name !== undefined) {
      if (!data.name || typeof data.name !== 'string' || !data.name.trim()) {
        errors.push('Field "name" is required and cannot be empty.');
      }
    }

    // Email validation
    if (!isPartial || data.email !== undefined) {
      if (!data.email || typeof data.email !== 'string' || !data.email.trim()) {
        errors.push('Field "email" is required and cannot be empty.');
      } else if (!this.isValidEmail(data.email.trim())) {
        errors.push('Field "email" must be a structurally valid email address.');
      }
    }

    // Role validation
    if (data.role !== undefined) {
      const cleanRole = String(data.role).trim().toLowerCase();
      if (!this.ROLES.includes(cleanRole)) {
        errors.push(`Field "role" must be one of: ${this.ROLES.join(', ')}.`);
      }
    }

    // Graduation year validation
    if (data.graduationYear !== undefined && data.graduationYear !== null && data.graduationYear !== '') {
      const year = parseInt(data.graduationYear, 10);
      if (isNaN(year) || year < 1900 || year > 2100) {
        errors.push('Field "graduationYear" must be a valid 4-digit year between 1900 and 2100.');
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Check if an email matches standard RFC format
   * @param {string} email
   * @returns {boolean}
   */
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Check if a user with the specified ID exists in the database.
   * 
   * @param {number|string} id - User ID
   * @returns {Promise<boolean>}
   */
  static async exists(id) {
    const user = await this.findById(id);
    return user !== null;
  }

  /**
   * Count users matching optional filter criteria.
   * 
   * @param {Object} [filter={}] - Filter criteria
   * @returns {Promise<number>}
   */
  static async count(filter = {}) {
    const users = await this.findAll(filter);
    return users.length;
  }

  // ==========================================
  // RELATIONS (hasMany Associations)
  // ==========================================

  /**
   * Retrieve all announcements authored by this user (1-to-Many).
   * 
   * @param {number|string} userId - User ID
   * @param {Object} [filter={}] - Query options
   * @returns {Promise<Array<Object>>} Announcements list authored by the user
   */
  static async getAnnouncements(userId, filter = {}) {
    const numericId = parseInt(userId, 10);
    if (isNaN(numericId)) return [];

    let sql = `
      SELECT id, title, content, author, author_id AS "authorId", category,
             created_at AS "createdAt", updated_at AS "updatedAt"
      FROM announcements
      WHERE author_id = $1
      ORDER BY id DESC
    `;
    const res = await query(sql, [numericId]);
    return res.rows;
  }

  /**
   * Retrieve all job postings created by this user (1-to-Many).
   * 
   * @param {number|string} userId - User ID
   * @param {Object} [filter={}] - Query options
   * @returns {Promise<Array<Object>>} Job postings list posted by the user
   */
  static async getJobPostings(userId, filter = {}) {
    const numericId = parseInt(userId, 10);
    if (isNaN(numericId)) return [];

    let sql = `
      SELECT id, title, company, location,
             job_type AS "jobType",
             description, requirements,
             salary_range AS "salaryRange",
             application_url AS "applicationUrl",
             contact_email AS "contactEmail",
             poster_id AS "posterId",
             status, deadline,
             created_at AS "createdAt",
             updated_at AS "updatedAt"
      FROM job_postings
      WHERE poster_id = $1
      ORDER BY id DESC
    `;
    const res = await query(sql, [numericId]);
    return res.rows;
  }

  /**
   * Retrieve all applications submitted by this user (1-to-Many).
   * Includes details of the target job posting.
   * 
   * @param {number|string} userId - User ID
   * @param {Object} [filter={}] - Query options
   * @returns {Promise<Array<Object>>} List of applications with job posting summary
   */
  static async getApplications(userId, filter = {}) {
    const numericId = parseInt(userId, 10);
    if (isNaN(numericId)) return [];

    let sql = `
      SELECT a.id,
             a.user_id AS "userId",
             a.job_id AS "jobId",
             a.status,
             a.cover_letter AS "coverLetter",
             a.resume_url AS "resumeUrl",
             a.notes,
             a.applied_at AS "appliedAt",
             a.created_at AS "createdAt",
             a.updated_at AS "updatedAt",
             j.title AS "jobTitle",
             j.company AS "jobCompany",
             j.location AS "jobLocation",
             j.job_type AS "jobType",
             j.status AS "jobStatus",
             j.deadline AS "jobDeadline"
      FROM applications a
      JOIN job_postings j ON a.job_id = j.id
      WHERE a.user_id = $1
    `;

    const params = [numericId];

    if (filter.status) {
      params.push(String(filter.status).trim().toLowerCase());
      sql += ` AND LOWER(a.status) = $${params.length}`;
    }

    sql += ` ORDER BY a.applied_at DESC, a.id DESC`;

    const res = await query(sql, params);
    return res.rows;
  }

  /**
   * Retrieve all job postings that this user has applied to (Many-to-Many through applications).
   * 
   * @param {number|string} userId - User ID
   * @param {Object} [filter={}] - Query options
   * @returns {Promise<Array<Object>>} List of applied job postings with application metadata
   */
  static async getAppliedJobs(userId, filter = {}) {
    const numericId = parseInt(userId, 10);
    if (isNaN(numericId)) return [];

    let sql = `
      SELECT j.id,
             j.title,
             j.company,
             j.location,
             j.job_type AS "jobType",
             j.description,
             j.requirements,
             j.salary_range AS "salaryRange",
             j.application_url AS "applicationUrl",
             j.contact_email AS "contactEmail",
             j.poster_id AS "posterId",
             j.status,
             j.deadline,
             j.created_at AS "createdAt",
             j.updated_at AS "updatedAt",
             a.id AS "applicationId",
             a.status AS "applicationStatus",
             a.applied_at AS "appliedAt"
      FROM job_postings j
      JOIN applications a ON a.job_id = j.id
      WHERE a.user_id = $1
    `;

    const params = [numericId];

    if (filter.status) {
      params.push(String(filter.status).trim().toLowerCase());
      sql += ` AND LOWER(a.status) = $${params.length}`;
    }

    sql += ` ORDER BY a.applied_at DESC, j.id DESC`;

    const res = await query(sql, params);
    return res.rows;
  }

  /**
   * Retrieve a user along with all associated entity collections (eager loaded relations).
   * 
   * @param {number|string} id - User ID
   * @returns {Promise<Object|null>} User record with announcements, jobPostings, and applications
   */
  static async findByIdWithRelations(id) {
    const user = await this.findById(id);
    if (!user) return null;

    const [announcements, jobPostings, applications, appliedJobs] = await Promise.all([
      this.getAnnouncements(user.id),
      this.getJobPostings(user.id),
      this.getApplications(user.id),
      this.getAppliedJobs(user.id)
    ]);

    return {
      ...user,
      announcements,
      jobPostings,
      applications,
      appliedJobs
    };
  }
}

// Aliases for compatibility
UserModel.getAll = UserModel.findAll;
UserModel.getById = UserModel.findById;
UserModel.remove = UserModel.delete;

module.exports = UserModel;
