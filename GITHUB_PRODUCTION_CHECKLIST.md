# Thuwala Website - GitHub Production Checklist

This checklist guides you through preparing the project for production deployment on GitHub.

## ✅ Pre-GitHub Push

### Security & Secrets
- [x] Removed all hardcoded passwords (was: `Admin@2024`)
- [x] Converted to environment variable: `ADMIN_PASSWORD`
- [x] Secret keys (`SECRET_KEY`, `SECURITY_PASSWORD_SALT`) never hardcoded
- [x] `.env` file exists and is in `.gitignore`
- [x] No API keys, tokens, or credentials in code
- [x] No database files (`.db`, `.sqlite`) in repository
- [x] Run `git log` to verify no secrets in history

### Code Quality
- [x] No `print()` statements for debugging (use logging)
- [x] No TODO comments without context
- [x] No commented-out code blocks
- [x] Consistent code style (indentation, naming)
- [x] All imports organized (stdlib → third-party → local)

### Dependencies
- [x] `requirements.txt` lists all Python packages
- [x] No development-only packages in main requirements
- [x] Versions pinned or compatible ranges specified
- [x] Run `safety check` for vulnerability scan

### Documentation
- [x] `README.md` updated for production
- [x] `.env.example` includes all required variables with documentation
- [x] `PRODUCTION_DEPLOYMENT.md` created with setup steps
- [x] `SECURITY.md` created with security policy
- [x] `PRODUCTION_AUDIT.md` created with detailed audit report

### Configuration
- [x] `config.py` handles both development and production
- [x] Database default is SQLite for dev, configurable for prod
- [x] Email settings are environment-based
- [x] Vercel detection (`IS_VERCEL`) is implemented

### Error Handling & Logging
- [x] All routes have try/except for stability
- [x] Logging configured with levels and handlers
- [x] No sensitive data logged (passwords, tokens)
- [x] Error messages are user-friendly

### File Uploads & Static Files
- [x] Upload folder is in `.gitignore`
- [x] File extension validation present
- [x] File size limits enforced
- [x] Secure filename generation implemented
- [x] Static assets cached appropriately

---

## ✅ GitHub Repository Setup

### Repository Configuration
- [ ] Repository created (public/private as desired)
- [ ] Repository description set
- [ ] GitHub Topics added: `flask`, `python`, `vercel`, `postgresql`
- [ ] Branch protection rules configured for `main`
  - [ ] Require code reviews (1+)
  - [ ] Dismiss stale reviews
  - [ ] Require status checks to pass
- [ ] Default branch set to `main`

### Users & Permissions
- [ ] Repository owner assigned
- [ ] Collaborators added with appropriate permissions
- [ ] Danger: Check "Who can merge pull requests"
- [ ] Remove any test collaborators

### Branch Strategy
- [ ] `main` - production-ready code
- [ ] `develop` - staging/development
- [ ] Feature branches from `develop`
- [ ] No direct commits to `main` (PRs required)

### GitHub Features
- [ ] Issues enabled
- [ ] Discussions enabled (optional)
- [ ] Wiki enabled (or disabled if using external docs)
- [ ] Releases enabled
- [ ] Projects enabled (optional, for kanban board)

### Files to Add to `.github/`
- [x] `.github/workflows/test.yml` - CI/CD pipeline
- [ ] `.github/CODEOWNERS` - code ownership/review rules
- [ ] `.github/pull_request_template.md` - PR template
- [ ] `.github/issue_template.md` - issue template

---

## ✅ Vercel Setup

### Vercel Project
- [ ] Project created and linked to GitHub repo
- [ ] Vercel project settings verified:
  - [ ] Framework: Python
  - [ ] Build Command: `pip install -r requirements.txt`
  - [ ] Output Directory: (default or empty)
  - [ ] Install Command: (default or empty)

### Environment Variables on Vercel
- [ ] Set in Vercel Dashboard → Settings → Environment Variables:
  - [ ] `FLASK_ENV=production`
  - [ ] `SECRET_KEY=<generated-value>`
  - [ ] `SECURITY_PASSWORD_SALT=<generated-value>`
  - [ ] `ADMIN_USERNAME=admin`
  - [ ] `ADMIN_EMAIL=admin@thuwalaco.com`
  - [ ] `ADMIN_PASSWORD=<strong-password>`
  - [ ] `DATABASE_URL=postgresql://...` (Vercel PostgreSQL or external)
  - [ ] `MAIL_SERVER=smtp.gmail.com`
  - [ ] `MAIL_PORT=587`
  - [ ] `MAIL_USERNAME=your-email@gmail.com`
  - [ ] `MAIL_PASSWORD=<app-specific-password>`
  - [ ] `MAIL_DEFAULT_SENDER=noreply@thuwalaco.com`

### Database Setup
- [ ] PostgreSQL created (Vercel PostgreSQL or external provider)
- [ ] Database connection string obtained
- [ ] `DATABASE_URL` set in Vercel environment
- [ ] Test deployment to verify database connection

### Custom Domain
- [ ] Domain added to Vercel
- [ ] DNS records updated (CNAME or A record)
- [ ] SSL certificate provisioned (automatic)
- [ ] HTTPS enforced (automatic)

### Deployment Settings
- [ ] Auto-deploy on `main` push enabled
- [ ] Preview deployments for PR enabled
- [ ] Deployment regions configured
- [ ] Serverless function timeout set appropriately

---

## ✅ DNS & Domain Configuration

### Domain Provider (GoDaddy, Namecheap, Google Domains, etc.)
- [ ] Domain points to Vercel nameservers OR
- [ ] CNAME record points to Vercel domain
- [ ] DNS propagation verified (may take 24-48 hours)
- [ ] MX records configured for email (if not using external)

### SSL/TLS
- [ ] HTTPS enforced (Vercel auto-provisions Let's Encrypt)
- [ ] HTTP → HTTPS redirect configured
- [ ] HSTS header enabled (already in code)

---

## ✅ Monitoring & Logging Setup

### Error Tracking
- [ ] Sentry account created (optional but recommended)
  - [ ] Project created for Flask app
  - [ ] `SENTRY_DSN` added to environment
- [ ] OR Rollbar account created as alternative
- [ ] OR custom logging solution set up

### Uptime Monitoring
- [ ] UptimeRobot.com account created (free tier available)
  - [ ] Monitor created for application endpoint
  - [ ] Alert email configured
- [ ] OR Pingdom created
- [ ] OR StatusPage created for status communications

### Log Aggregation
- [ ] Vercel logs accessible: `vercel logs --follow`
- [ ] Consider external logging service for long-term storage
  - [ ] Datadog
  - [ ] LogRocket
  - [ ] Splunk Cloud

### Performance Monitoring
- [ ] Lighthouse CI configured (optional)
- [ ] New Relic / DataDog APM considered (advanced)

---

## ✅ Security & Compliance

### Security.md & Policies
- [x] `SECURITY.md` created with vulnerability reporting
- [ ] Read through OWASP Top 10 checklist
- [ ] All security headers verified in browser DevTools
- [ ] SSL/TLS certificate valid (check browser)

### Vulnerability Scanning
- [ ] Run `safety check` locally
- [ ] Run `bandit app.py config.py forms.py` for code security
- [ ] Re-run after each dependency update
- [ ] GitHub Dependabot enabled (for automated alerts)

### Backup & Disaster Recovery
- [ ] Database backup strategy documented
- [ ] Backup schedule set (daily minimum)
- [ ] Test restore procedure (monthly)
- [ ] Backup retention policy (30 days minimum)

### Credentials & Secrets Management
- [ ] No secrets in GitHub (use Vercel/.env)
- [ ] Credentials stored in password manager (1Password, etc.)
- [ ] Team members have access to credentials
- [ ] Rotation schedule established (quarterly minimum)

---

## ✅ Testing & QA

### Manual Testing
- [ ] All public pages load correctly
- [ ] Contact form sends messages (via WhatsApp/Email/DB)
- [ ] Admin login works with correct credentials
- [ ] Admin dashboard displays data correctly
- [ ] File uploads work (if available)
- [ ] Portfolio/services display correctly
- [ ] Mobile responsive (test on phone)
- [ ] Dark mode works (if implemented)

### Performance Testing
- [ ] Page load time < 3 seconds (check Lighthouse)
- [ ] Lighthouse score > 80
- [ ] No console errors (check DevTools)
- [ ] No broken links (run link checker tool)

### Security Testing
- [ ] Run SSL test: https://www.ssllabs.com/ssltest/
- [ ] Check security headers: https://securityheaders.com/
- [ ] Test CORS: https://www.test-cors.org/
- [ ] Verify rate limiting (try bruteforce then get 429)

### Browser Compatibility
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (if available)
- [ ] Mobile browser (Chrome Mobile, Safari Mobile)

---

## ✅ Documentation & Handover

### README.md
- [x] Quick start instructions clear
- [x] Development vs. Production clearly distinguished
- [x] Troubleshooting section added
- [x] Technology stack documented

### API/Routes Documentation
- [ ] Create `/docs/API.md` with endpoint documentation (if needed)
- [ ] Document authentication requirements
- [ ] Document rate limits
- [ ] Provide example requests/responses

### Deployment Documentation
- [x] `PRODUCTION_DEPLOYMENT.md` covers all steps
- [ ] Runbooks for common issues created
- [ ] Troubleshooting guide comprehensive
- [ ] Escalation procedures documented

### Code Comments
- [ ] Complex functions documented with docstrings
- [ ] Security-critical code has comments
- [ ] Database schema documented
- [ ] Configuration options documented

### Team Documentation
- [ ] Onboarding guide created
- [ ] Code review guidelines documented
- [ ] Git workflow documented
- [ ] Emergency contacts listed

---

## ✅ Post-Launch Monitoring

### Day 1 (Launch Day)
- [ ] Monitor Vercel logs continuously
- [ ] Check CPU/Memory usage
- [ ] Verify all endpoints responding
- [ ] Check error rates
- [ ] Monitor database connections
- [ ] Be ready to rollback if needed

### Week 1
- [ ] Monitor daily for errors/anomalies
- [ ] Check database size growth
- [ ] Monitor email delivery
- [ ] Get user feedback
- [ ] Fix any critical issues immediately

### Month 1
- [ ] Review logs for patterns
- [ ] Analyze user behavior
- [ ] Check security alerts
- [ ] Plan optimizations
- [ ] Update documentation based on learnings

### Ongoing (Monthly+)
- [ ] Security updates applied
- [ ] Dependency updates reviewed
- [ ] Performance metrics reviewed
- [ ] Capacity planning
- [ ] Backup restoration testing

---

## 🚨 Pre-Launch Warning Signs

❌ **Do NOT deploy if:**
- [ ] `ADMIN_PASSWORD` still hardcoded or using default
- [ ] `SECRET_KEY` or `SECURITY_PASSWORD_SALT` not set
- [ ] Database not configured (still using SQLite on Vercel)
- [ ] Email not configured (messages won't send)
- [ ] `.env` committed to Git
- [ ] SSL certificate not valid
- [ ] Test page still returns errors
- [ ] Admin login not working
- [ ] Critical dependencies have known vulnerabilities

---

## Contact & Support

- **Vercel Docs**: https://vercel.com/docs/
- **Flask Docs**: https://flask.palletsprojects.com/
- **PostgreSQL Docs**: https://www.postgresql.org/docs/
- **GitHub Docs**: https://docs.github.com/

---

**Last Updated**: April 2, 2026  
**Status**: Ready for Production Launch
