/**
 * Auth Controller (Registration MVC Controller)
 *
 * Handles GET /register and POST /register for Alumly public account creation.
 * Supports both server-rendered HTML (with inline error preservation) and JSON API clients.
 */

const crypto = require('crypto');
const UserModel = require('../models/userModel');
const AuthViews = require('../views/authViews');
const mailService = require('../services/mailService');

class AuthController {
  /**
   * GET /register
   * Renders the Alumly Registration page.
   */
  static async renderRegister(req, res) {
    const initialRole = req.query?.role === 'student' ? 'student' : 'alumni';
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(
      AuthViews.renderRegisterPage({
        values: { role: initialRole }
      })
    );
  }

  /**
   * POST /register
   * Validates inputs, restricts roles strictly to Alumni/Student, hashes password,
   * persists user to PostgreSQL, and redirects or returns JSON.
   */
  static async handleRegister(req, res) {
    const acceptsJsonOnly =
      req.xhr ||
      (req.headers.accept &&
        req.headers.accept.includes('application/json') &&
        !req.headers.accept.includes('text/html'));

    const payload = {
      name: req.body?.name,
      email: req.body?.email,
      password: req.body?.password,
      confirmPassword: req.body?.confirmPassword,
      role: req.body?.role,
      department: req.body?.department,
      graduationYear: req.body?.graduationYear,
      company: req.body?.company,
      jobTitle: req.body?.jobTitle,
      linkedinUrl: req.body?.linkedinUrl,
      kvkkConsent: req.body?.kvkkConsent
    };

    try {
      const newUser = await UserModel.register(payload);

      // Auto-login newly registered user via signed HTTP-only session cookie
      if (typeof req.loginUser === 'function') {
        req.loginUser(newUser);
      }

      // Trigger branded Welcome email asynchronously via Mailtrap SMTP (non-blocking)
      mailService.sendWelcomeEmail(newUser).catch((mailErr) => {
        console.error('[AuthController] Welcome email dispatch error:', mailErr.message);
      });

      if (acceptsJsonOnly) {
        return res.status(201).json({
          status: 'success',
          message: 'Account registered and logged in successfully.',
          data: newUser
        });
      }

      const welcomeMsg = encodeURIComponent(
        `Welcome to Alumly, ${newUser.name}! Your ${newUser.role} account is ready and you are now signed in.`
      );
      return res.redirect(`/users?msg=${welcomeMsg}&type=success`);
    } catch (err) {
      const statusCode = err.statusCode && err.statusCode < 500 ? err.statusCode : 400;

      if (acceptsJsonOnly) {
        return res.status(statusCode).json({
          status: 'error',
          message: err.message,
          errors: err.validationErrors || [err.message]
        });
      }

      // Re-render form with inline glass alert while preserving non-sensitive user inputs
      const safeValues = {
        name: payload.name || '',
        email: payload.email || '',
        role: payload.role === 'student' ? 'student' : 'alumni',
        department: payload.department || '',
        graduationYear: payload.graduationYear || '',
        company: payload.company || '',
        jobTitle: payload.jobTitle || '',
        linkedinUrl: payload.linkedinUrl || '',
        kvkkConsent: payload.kvkkConsent === 'on' || payload.kvkkConsent === 'true' || payload.kvkkConsent === true
      };

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(statusCode).send(
        AuthViews.renderRegisterPage({
          error: err.message,
          errors: err.validationErrors || [err.message],
          values: safeValues
        })
      );
    }
  }

  /**
   * GET /login
   * Renders the Alumly Login page. Redirects to / if already logged in.
   */
  static async renderLogin(req, res) {
    if (req.session && req.session.user) {
      return res.redirect('/');
    }

    const notice = req.query?.msg ? String(req.query.msg) : null;
    const noticeType = req.query?.type === 'success' ? 'success' : 'info';
    const nextUrl =
      req.query?.next &&
      String(req.query.next).startsWith('/') &&
      !String(req.query.next).startsWith('//')
        ? String(req.query.next)
        : '';

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(
      AuthViews.renderLoginPage({
        notice,
        noticeType,
        nextUrl
      })
    );
  }

  /**
   * POST /login
   * Authenticates email + password against PostgreSQL scrypt hash, establishes
   * signed HTTP-only session cookie, and redirects to / (or safe nextUrl / JSON).
   */
  static async handleLogin(req, res) {
    const acceptsJsonOnly =
      req.xhr ||
      (req.headers.accept &&
        req.headers.accept.includes('application/json') &&
        !req.headers.accept.includes('text/html'));

    const email = req.body?.email || '';
    const password = req.body?.password || '';
    const rawNext = req.body?.next || req.query?.next || '';
    const safeNext =
      rawNext && String(rawNext).startsWith('/') && !String(rawNext).startsWith('//')
        ? String(rawNext)
        : '/';

    try {
      const user = await UserModel.authenticate(email, password);

      if (typeof req.loginUser === 'function') {
        req.loginUser(user);
      }

      if (acceptsJsonOnly) {
        return res.status(200).json({
          status: 'success',
          message: 'Signed in successfully.',
          data: user
        });
      }

      return res.redirect(safeNext);
    } catch (err) {
      const statusCode = err.statusCode && err.statusCode < 500 ? err.statusCode : 401;

      if (acceptsJsonOnly) {
        return res.status(statusCode).json({
          status: 'error',
          message: err.message
        });
      }

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(statusCode).send(
        AuthViews.renderLoginPage({
          error: err.message,
          values: { email },
          nextUrl: safeNext !== '/' ? safeNext : ''
        })
      );
    }
  }

  /**
   * POST /logout & GET /logout
   * Destroys the signed user session cookie and redirects to Home (/).
   */
  static async handleLogout(req, res) {
    if (typeof req.logoutUser === 'function') {
      req.logoutUser();
    }

    const acceptsJsonOnly =
      req.xhr ||
      (req.headers.accept &&
        req.headers.accept.includes('application/json') &&
        !req.headers.accept.includes('text/html'));

    if (acceptsJsonOnly) {
      return res.status(200).json({
        status: 'success',
        message: 'Logged out successfully.'
      });
    }

    return res.redirect('/');
  }

  /**
   * GET /forgot-password
   * Renders the Alumly Forgot Password page (guests only).
   */
  static async renderForgotPassword(req, res) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(AuthViews.renderForgotPasswordPage());
  }

  /**
   * POST /forgot-password
   * Generates a 1-hour cryptographically secure reset token if the email exists,
   * dispatches the reset link via Mailtrap SMTP, and always returns a generic
   * confirmation message to prevent email enumeration.
   */
  static async handleForgotPassword(req, res) {
    const acceptsJsonOnly =
      req.xhr ||
      (req.headers.accept &&
        req.headers.accept.includes('application/json') &&
        !req.headers.accept.includes('text/html'));

    const email = req.body?.email ? String(req.body.email).trim().toLowerCase() : '';
    const genericConfirmation =
      "If an account exists for that email, we've sent a password reset link. Please check your inbox.";

    if (!email || !UserModel.isValidEmail(email)) {
      const errMsg = 'Please enter a valid email address.';
      if (acceptsJsonOnly) {
        return res.status(400).json({ status: 'error', message: errMsg });
      }
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(400).send(
        AuthViews.renderForgotPasswordPage({
          error: errMsg,
          values: { email }
        })
      );
    }

    const user = await UserModel.findByEmail(email);
    if (user) {
      const token = crypto.randomBytes(32).toString('hex');
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
      await UserModel.setResetPasswordToken(user.id, token, expiresAt);

      const resetUrl = `${req.protocol}://${req.get('host')}/reset-password/${token}`;
      mailService.sendPasswordResetEmail(user, resetUrl).catch((mailErr) => {
        console.error('[AuthController] Password reset email dispatch error:', mailErr.message);
      });
    }

    if (acceptsJsonOnly) {
      return res.status(200).json({
        status: 'success',
        message: genericConfirmation
      });
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(
      AuthViews.renderForgotPasswordPage({
        success: genericConfirmation
      })
    );
  }

  /**
   * GET /reset-password/:token
   * Validates the reset token & expiry and renders the Reset Password form.
   */
  static async renderResetPassword(req, res) {
    const token = req.params?.token ? String(req.params.token).trim() : '';
    const user = await UserModel.findByValidResetToken(token);

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    if (!user) {
      return res.status(400).send(
        AuthViews.renderResetPasswordPage({
          tokenInvalid: true,
          error: 'This password reset link is invalid or has expired. Please request a new one.'
        })
      );
    }

    return res.status(200).send(
      AuthViews.renderResetPasswordPage({
        token
      })
    );
  }

  /**
   * POST /reset-password/:token
   * Re-validates token & expiry, enforces strong password policy + match,
   * hashes via scrypt, clears token columns, and redirects to /login.
   */
  static async handleResetPassword(req, res) {
    const acceptsJsonOnly =
      req.xhr ||
      (req.headers.accept &&
        req.headers.accept.includes('application/json') &&
        !req.headers.accept.includes('text/html'));

    const token = req.params?.token ? String(req.params.token).trim() : '';
    const password = req.body?.password || '';
    const confirmPassword = req.body?.confirmPassword || '';

    try {
      await UserModel.resetPasswordWithToken(token, password, confirmPassword);

      if (acceptsJsonOnly) {
        return res.status(200).json({
          status: 'success',
          message: 'Your password has been updated. You can now sign in.'
        });
      }

      const okMsg = encodeURIComponent('Your password has been reset successfully. Please sign in with your new password.');
      return res.redirect(`/login?msg=${okMsg}&type=success`);
    } catch (err) {
      const statusCode = err.statusCode && err.statusCode < 500 ? err.statusCode : 400;

      if (acceptsJsonOnly) {
        return res.status(statusCode).json({
          status: 'error',
          message: err.message,
          errors: err.validationErrors || [err.message]
        });
      }

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(statusCode).send(
        AuthViews.renderResetPasswordPage({
          token,
          tokenInvalid: Boolean(err.tokenInvalid),
          error: err.message,
          errors: err.validationErrors || []
        })
      );
    }
  }
}

module.exports = AuthController;
