# Thuwala Website (Flask)

Production-ready Flask website deployed on Vercel with PostgreSQL, secure admin panel, and responsive design.

**Status**: ✅ Production Ready | **Last Updated**: April 2, 2026

---

## 🚀 Quick Links

- **[PRODUCTION_AUDIT.md](PRODUCTION_AUDIT.md)** - Security audit and hardening report
- **[PRODUCTION_DEPLOYMENT.md](PRODUCTION_DEPLOYMENT.md)** - Step-by-step deployment guide
- **[SECURITY.md](SECURITY.md)** - Security policy and best practices
- **[GITHUB_PRODUCTION_CHECKLIST.md](GITHUB_PRODUCTION_CHECKLIST.md)** - Pre-launch checklist

---

## 📋 Prerequisites

- **Python**: 3.10+ (with `venv`)
- **PostgreSQL**: For production (SQLite for local development)
- **Environment**: Copy `.env.example` → `.env` before first run
- **Package Manager**: pip (included with Python)

---

## 🏃 Quick Start (Development)

### Windows
```powershell
# Option 1: Use the helper script
start_project.bat

# Option 2: Manual steps
call thuwala\Scripts\activate.bat
pip install -r requirements.txt
python app.py
```

### macOS/Linux
```bash
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

### Configuration
1. Copy `.env.example` to `.env`
2. Update values if needed (defaults work for local dev)
3. Visit `http://localhost:5000`

---

## 🔧 Environment Setup

### Development (.env)
```env
FLASK_ENV=development
SECRET_KEY=dev-secret-key-change-this
SECURITY_PASSWORD_SALT=password-reset-salt-change-this
DATABASE_URL=sqlite:///thuwala.db
ADMIN_PASSWORD=ChangeMe@Dev123
```

### Production (Vercel Environment Variables)
⚠️ **NEVER commit sensitive values to Git!** Use Vercel Dashboard instead.

Required variables (see [PRODUCTION_DEPLOYMENT.md](PRODUCTION_DEPLOYMENT.md)):
- `FLASK_ENV=production`
- `SECRET_KEY` (generate with `python -c "import secrets; print(secrets.token_hex(32))"`)
- `SECURITY_PASSWORD_SALT` (generate same way)
- `ADMIN_PASSWORD` (change immediately after first login)
- `DATABASE_URL` (PostgreSQL connection string)
- `MAIL_*` (SMTP configuration)

---

## 👤 Default Admin Account

**Username**: `admin`  
**Password**: Environment variable `ADMIN_PASSWORD`  
**Email**: `admin@thuwalaco.com` (configurable)

⚠️ **Change the admin password immediately after first login!**

To reset admin credentials:
```bash
# Delete the user from database
DELETE FROM "user" WHERE username='admin';

# Redeploy - app will recreate admin on startup
```

---

## 📚 Architecture

### Single-File Design
- **app.py**: All models, routes, and business logic
- **config.py**: Environment-specific configuration
- **forms.py**: WTForms validators
- **templates/**: Jinja2 templates (public + admin)
- **static/**: CSS, JavaScript, images, uploads

### Technology Stack
- **Backend**: Flask 2.3.3, SQLAlchemy
- **Frontend**: Tailwind CSS, Alpine.js
- **Database**: PostgreSQL (production), SQLite (dev)
- **Hosting**: Vercel (serverless)
- **Authentication**: Flask-Login + Werkzeug

---

## 🔐 Security Features

✅ **Implemented & Production-Ready:**
- CSRF protection on all forms
- Password hashing with Werkzeug
- Security headers (CSP, HSTS, X-Frame-Options, etc.)
- Rate limiting on login (5/hour), contact (1/minute), password reset (3/hour)
- Account lockout after failed attempts
- SQL injection prevention via SQLAlchemy ORM
- File upload validation (type, size, sanitized names)
- HTTPS enforcement
- Secure password reset tokens (24-hour expiry)
- Structured logging for security events

See [SECURITY.md](SECURITY.md) for detailed security information.

---

## 📁 Project Structure

```
thuwala-website/
├── app.py                    # Main application (models + routes)
├── config.py                 # Environment configuration
├── forms.py                  # Form validation
├── requirements.txt          # Python dependencies
├── .env.example              # Environment template (copy to .env)
├── .gitignore                # Git exclusions (secrets, venv, uploads)
├── vercel.json               # Vercel deployment config
│
├── templates/                # Jinja2 templates
│   ├── base.html             # Main layout
│   ├── index.html            # Home page
│   ├── contact.html          # Contact form
│   └── admin/                # Admin panel templates
│       ├── login.html
│       ├── dashboard.html
│       └── ...
│
├── static/                   # Static assets (served by Vercel)
│   ├── css/                  # Stylesheets
│   ├── js/                   # JavaScript
│   ├── images/               # Logos, heroes, portfolio
│   └── uploads/              # User-uploaded files (not in Git)
│
├── scripts/                  # Utility scripts
│   ├── check_admin.py        # Verify admin credentials
│   ├── smoke_test.py         # Health checks
│   ├── generate_webp.py      # Image optimization
│   └── update_for_postgres.py
│
└── docs/                     # Documentation
    ├── PRODUCTION_AUDIT.md
    ├── PRODUCTION_DEPLOYMENT.md
    ├── SECURITY.md
    └── GITHUB_PRODUCTION_CHECKLIST.md
```

---

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect GitHub repo to Vercel
3. Set environment variables in Vercel Dashboard
4. Deploy (automatic on push to `main`)

[Full Vercel Setup →](PRODUCTION_DEPLOYMENT.md)

### Render.com
```bash
Build: pip install -r requirements.txt
Start: gunicorn app:app --bind 0.0.0.0:$PORT --workers 4
```

### Self-Hosted
```bash
gunicorn app:app --bind 0.0.0.0:5000 --workers 4
```

[Detailed deployment steps →](PRODUCTION_DEPLOYMENT.md)

---

## 📊 Database

### Local Development
- **Default**: SQLite at `thuwala.db`
- **Schema**: Auto-created via `db.create_all()` on startup
- **Reset**: Delete `thuwala.db` and restart

### Production
- **Recommended**: PostgreSQL (Vercel PostgreSQL or external)
- **Connection**: Via `DATABASE_URL` environment variable
- **Backups**: Enable automated backups immediately
- **Migration**: Use `ALTER TABLE` statements for schema changes

### Schema
```sql
-- Models defined in app.py:
-- User (admin accounts)
-- Service (services/offerings)
-- Portfolio (case studies)
-- Advertisement
-- ContactMessage
-- PasswordResetToken
```

---

## 📝 Common Tasks

### Run Health Check
```bash
curl http://localhost:5000/health
```

### Check Database Status
```bash
curl http://localhost:5000/debug/db-status
```

### Add PostgreSQL to an Existing Project
```bash
python scripts/update_for_postgres.py
```

### Test Admin Credentials
```bash
python scripts/check_admin.py
```

### Generate WebP Images
```bash
python scripts/generate_webp.py
```

### Smoke Test (Post-Deploy)
```bash
python scripts/smoke_test.py https://your-domain.vercel.app
```

---

## 🛡️ Security Best Practices

### For Deployers
1. **Generate strong keys** before first deployment
   ```bash
   python -c "import secrets; print(secrets.token_hex(32))"
   ```
2. **Never commit `.env`** file (it's in `.gitignore`)
3. **Use PostgreSQL** in production (not SQLite)
4. **Enable backups** immediately after setup
5. **Change default admin password** on first login
6. **Monitor logs** for security events

### For Contributors
- Review [SECURITY.md](SECURITY.md) before contributing
- Run `safety check` to scan for vulnerabilities
- Don't add credentials to code
- Keep dependencies updated
- Follow OWASP Top 10 guidelines

---

## 🐛 Troubleshooting

### Admin Login Not Working
```bash
# Check if admin user exists
python -c "from app import db, User; print(User.query.all())"

# Verify password matches ADMIN_PASSWORD env var
```

### Database Connection Error
```bash
# Test connection string
psql <DATABASE_URL>

# Check Vercel logs
vercel logs --follow
```

### Email Not Sending
- Verify Gmail app password (2FA required)
- Check MAIL_USERNAME and MAIL_PASSWORD
- Verify sender email is verified (SendGrid, SES)

### Static Files Not Loading
- Clear browser cache (Ctrl+Shift+Delete)
- Check `/static/` folder exists
- Verify Vercel routes configuration

[Full troubleshooting →](PRODUCTION_DEPLOYMENT.md#troubleshooting)

---

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| [PRODUCTION_AUDIT.md](PRODUCTION_AUDIT.md) | Detailed security audit report |
| [PRODUCTION_DEPLOYMENT.md](PRODUCTION_DEPLOYMENT.md) | Step-by-step deployment guide |
| [SECURITY.md](SECURITY.md) | Security policy and vulnerability reporting |
| [GITHUB_PRODUCTION_CHECKLIST.md](GITHUB_PRODUCTION_CHECKLIST.md) | Pre-launch checklist |
| [README.md](README.md) | This file - quick reference |

---

## 📞 Support

- **Issues**: GitHub Issues (non-security only)
- **Security**: Email security@thuwalaco.com
- **Docs**: See links above

---

## 📜 License

[LICENSE](LICENSE) - Please see license file for details

---

**Ready to deploy?** Start with [PRODUCTION_DEPLOYMENT.md](PRODUCTION_DEPLOYMENT.md) 🚀
