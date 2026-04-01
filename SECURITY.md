# Security Policy

## Reporting Security Vulnerabilities

If you discover a security vulnerability, please email security@thuwalaco.com instead of using the issue tracker. Please do not publicly disclose the vulnerability until we have had a chance to address it.

## Supported Versions

| Version | Status | Support Ends |
|---------|--------|--------------|
| 1.x     | Active | Current      |
| 0.x     | Legacy | Not Supported|

## Security Measures Implemented

### 1. **Authentication & Authorization**
- ✅ Password hashing with Werkzeug
- ✅ Flask-Login for session management
- ✅ CSRF protection on all forms
- ✅ Rate limiting on login attempts (5 per hour)
- ✅ Account lockout after failed attempts

### 2. **Data Protection**
- ✅ SQLAlchemy ORM prevents SQL injection
- ✅ File upload validation (type, size, sanitized names)
- ✅ Secure password reset tokens (expire in 24 hours)
- ✅ No sensitive data in cookies
- ✅ HTTPS enforced via security headers

### 3. **Security Headers**
- ✅ Content-Security-Policy (CSP)
- ✅ X-Frame-Options: DENY (clickjacking protection)
- ✅ X-Content-Type-Options: nosniff (MIME sniffing prevention)
- ✅ Strict-Transport-Security (HSTS)
- ✅ X-XSS-Protection
- ✅ Referrer-Policy: strict-origin-when-cross-origin
- ✅ Permissions-Policy (geolocation, microphone, camera disabled)

### 4. **Environment Security**
- ✅ Secrets managed via environment variables (`.env`)
- ✅ `.env` file excluded from Git
- ✅ No hardcoded credentials in source code
- ✅ Production enforces SECRET_KEY and SECURITY_PASSWORD_SALT

### 5. **Database**
- ✅ Connection pooling configured
- ✅ Parameterized queries via SQLAlchemy
- ✅ No raw SQL string formatting
- ✅ Database password credentials in environment only

### 6. **Logging & Monitoring**
- ✅ Failed login attempts logged
- ✅ File upload information logged
- ✅ Error tracebacks logged with request context
- ✅ No sensitive data in logs

### 7. **Rate Limiting**
- ✅ Contact form: 1 per minute per IP
- ✅ Login form: 5 per hour per IP
- ✅ Password reset: 3 per hour per email
- ✅ IP-based blocking with configurable limits

### 8. **File Upload Security**
- ✅ Whitelist of allowed file extensions
- ✅ File size limit (16 MB default)
- ✅ Secure filename sanitization via Werkzeug
- ✅ Separate upload directory outside web root
- ✅ Extension validation on upload

## Vulnerability Disclosure

We take security seriously. If you find a vulnerability, please:

1. **Do NOT** create a public GitHub issue
2. **Email** security@thuwalaco.com with:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

3. **Wait** for our response (we aim to respond within 48 hours)
4. **Work with us** to develop and test a fix
5. **Coordinate** the disclosure timing

## Security Best Practices for Users/Deployers

### Password Management
- Use a password manager (1Password, Bitwarden, LastPass)
- Generate strong passwords (25+ characters)
- Never reuse passwords across systems
- Change the default admin password immediately after first login

### Database Security
- Always use PostgreSQL in production (not SQLite)
- Enable automated backups
- Restrict database access to application server only
- Use SSL for database connections
- Store database credentials only in environment variables

### Access Control
- Limit admin access to trusted IPs (if possible)
- Use VPN/firewall rules for admin panel
- Implement two-factor authentication for admin accounts (future feature)
- Regularly audit admin user list

### Email Security
- Use app-specific passwords (not primary password)
- Enable 2FA on email account
- Monitor email logs for unauthorized sends
- Implement SMTP authentication TLS

### Monitoring
- Set up error tracking (Sentry, Rollbar)
- Monitor failed login attempts
- Monitor file uploads
- Set up uptime monitoring
- Enable database query logging

## Future Security Enhancements

- [ ] Two-Factor Authentication (2FA) for admin accounts
- [ ] IP whitelisting for admin panel
- [ ] Audit logging for all admin actions
- [ ] SAML/OAuth integration for enterprise
- [ ] API keys for programmatic access
- [ ] Rate limiting via Redis (not in-memory)
- [ ] Request ID tracking across logs
- [ ] Database encryption at rest
- [ ] Automated security scanning (SAST)
- [ ] Dependency vulnerability scanning (automated)

## Dependencies & Licenses

All dependencies are checked for known vulnerabilities:

```bash
# Check for vulnerable packages
safety check

# Check outdated packages
pip list -o
```

Main dependencies:
- Flask 2.3.3 - BSD License
- SQLAlchemy 3.0.5 - MIT License
- Flask-Login 0.6.2 - MIT License
- Werkzeug 2.3.7 - BSD License
- python-dotenv 1.0.0 - BSD License
- Gunicorn 20.1.0 - MIT License

## Compliance

This project aims to comply with:
- **OWASP Top 10**: https://owasp.org/www-project-top-ten/
- **CWE Top 25**: https://cwe.mitre.org/top25/
- **Flask Security Best Practices**: https://flask.palletsprojects.com/en/latest/security/
- **PostgreSQL Security**: https://www.postgresql.org/docs/current/sql-syntax.html

## Contact

- **Security Email**: security@thuwalaco.com
- **GitHub Issues**: https://github.com/thuwalaco/thuwala-website/issues (non-security only)
- **Main Website**: https://thuwalaco.com

---

**Last Updated**: April 2, 2026  
**Status**: Production Ready
