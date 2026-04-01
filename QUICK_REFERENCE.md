# Quick Reference Card - Production Deployment

Print this or keep it handy during deployment.

---

## 🚀 Deployment in 5 Minutes

### 1. Generate Keys (Run Locally)
```bash
python -c "import secrets; print('SECRET_KEY=' + secrets.token_hex(32))"
python -c "import secrets; print('SECURITY_PASSWORD_SALT=' + secrets.token_hex(32))"
python -c "import secrets; print('ADMIN_PASSWORD=' + secrets.token_urlsafe(24))"
```

### 2. Push to GitHub
```bash
git add .
git commit -m "[DEPLOY] Production hardening"
git push origin main
```

### 3. Set Vercel Environment Variables
**Via Dashboard**: Settings → Environment Variables

**Required:**
```
FLASK_ENV=production
SECRET_KEY=<from-step-1>
SECURITY_PASSWORD_SALT=<from-step-1>
ADMIN_PASSWORD=<from-step-1>
DATABASE_URL=postgresql://...
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=<app-password>
MAIL_DEFAULT_SENDER=noreply@yourdomain.com
```

### 4. Deploy
```bash
# Push triggers auto-deploy, OR manually click Deploy in Vercel dashboard
git push origin main
```

### 5. Test
```bash
# Health check
curl https://your-domain.vercel.app/health

# Admin login
# Visit: https://your-domain.vercel.app/admin/login
# Password should be changed immediately!
```

---

## 📋 Environment Variables Checklist

### CRITICAL (Must Set)
- [ ] `FLASK_ENV=production`
- [ ] `SECRET_KEY=<strong-random-value>`
- [ ] `SECURITY_PASSWORD_SALT=<strong-random-value>`
- [ ] `ADMIN_PASSWORD=<strong-password>`
- [ ] `DATABASE_URL=postgresql://user:pass@host/db`

### REQUIRED (Email)
- [ ] `MAIL_SERVER=smtp.gmail.com`
- [ ] `MAIL_PORT=587`
- [ ] `MAIL_USERNAME=your-email@gmail.com`
- [ ] `MAIL_PASSWORD=<app-specific-password>`
- [ ] `MAIL_DEFAULT_SENDER=noreply@yourdomain.com`

### OPTIONAL (Defaults OK)
- [ ] `CONTACT_RATE_LIMIT=1`
- [ ] `LOGIN_RATE_LIMIT=5`
- [ ] `LOG_LEVEL=INFO`
- [ ] `WHATSAPP_NUMBER=265887873006`

---

## 🔒 Security Verification

### Before Deployment
```bash
# Check for secrets in code
git log --all -S "password" --exclude-dir=".git"
git log --all -S "secret" --exclude-dir=".git"

# Check for vulnerabilities
pip install safety bandit
safety check
bandit app.py config.py forms.py
```

### After Deployment
```bash
# Test security headers
curl -I https://your-domain.vercel.app
# Should see: Strict-Transport-Security, Content-Security-Policy, etc.

# Test SSL certificate
https://www.ssllabs.com/ssltest/

# Test security headers score
https://securityheaders.com
```

---

## 🐛 Troubleshooting Quick Fixes

### Admin Can't Login
```sql
DELETE FROM "user" WHERE username='admin';
-- Redeploy - app recreates admin user with ADMIN_PASSWORD
```

### Database Connection Error
```bash
# Test connection locally
psql postgresql://user:pass@host:port/dbname

# Check Vercel logs
vercel logs --follow
```

### Email Not Sending
- Gmail: Enable 2FA, generate App Password
- Check MAIL_USERNAME and MAIL_PASSWORD match
- Verify sender email is in "From" field

### Static Files Not Loading
- Clear browser cache: Ctrl+Shift+Delete
- Check `/static/` folder exists
- Verify `.static` routes in vercel.json

---

## 📚 Documentation Map

| Need | Document |
|------|----------|
| Quick setup | [README.md](README.md) |
| Detailed deploy | [PRODUCTION_DEPLOYMENT.md](PRODUCTION_DEPLOYMENT.md) |
| Security info | [SECURITY.md](SECURITY.md) |
| Pre-launch check | [GITHUB_PRODUCTION_CHECKLIST.md](GITHUB_PRODUCTION_CHECKLIST.md) |
| Audit details | [PRODUCTION_AUDIT.md](PRODUCTION_AUDIT.md) |
| Changes made | [RELEASE_NOTES.md](RELEASE_NOTES.md) |
| This card | [QUICK_REFERENCE.md](QUICK_REFERENCE.md) |

---

## 🔐 Default Credentials

**Admin Username**: `admin` (or set via `ADMIN_USERNAME`)  
**Admin Email**: `admin@thuwalaco.com` (or set via `ADMIN_EMAIL`)  
**Admin Password**: Must set via `ADMIN_PASSWORD` environment variable

⚠️ **CHANGE IMMEDIATELY AFTER LOGIN**

---

## 🚀 Vercel Build Settings (Auto-Detected)

- **Framework**: Python
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: (leave blank - Vercel auto-detects)
- **Output Directory**: (leave blank)

---

## 📞 Quick Support

**Deployment issues?**
→ See [PRODUCTION_DEPLOYMENT.md](PRODUCTION_DEPLOYMENT.md)

**Security questions?**
→ See [SECURITY.md](SECURITY.md)

**What changed?**
→ See [RELEASE_NOTES.md](RELEASE_NOTES.md)

**Found a vulnerability?**
→ Email security@thuwalaco.com (never public)

---

## ✅ Final Checklist (Print & Check Off)

- [ ] Read SUMMARY_OF_CHANGES.md
- [ ] Generated strong SECRET_KEY
- [ ] Generated strong SECURITY_PASSWORD_SALT  
- [ ] Generated strong ADMIN_PASSWORD
- [ ] Selected PostgreSQL database
- [ ] Configured email service
- [ ] Set all env vars in Vercel dashboard
- [ ] Pushed to GitHub main branch
- [ ] Vercel auto-deployed
- [ ] Tested health endpoint: /health
- [ ] Tested admin login
- [ ] Changed admin password
- [ ] Verified security headers
- [ ] Monitored logs for 24 hours

---

**You're ready to deploy! 🚀**

**Last Updated**: April 2, 2026
