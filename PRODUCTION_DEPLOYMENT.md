# Production Deployment Guide

## Pre-Deployment Checklist

### 1. Environment Variables
Before deploying to production, ensure all required environment variables are set in your hosting environment (Vercel, Render, etc.):

```bash
# CRITICAL - Security (must generate unique values)
SECRET_KEY=<generate-with: python -c "import secrets; print(secrets.token_hex(32))">
SECURITY_PASSWORD_SALT=<generate-with: python -c "import secrets; print(secrets.token_hex(32))">

# Admin Credentials (set ONCE - change after first login)
ADMIN_USERNAME=admin
ADMIN_EMAIL=admin@thuwalaco.com
ADMIN_PASSWORD=<strong-password-change-immediately-after-login>

# Database (REQUIRED for production - cannot use SQLite on Vercel)
DATABASE_URL=postgresql://user:password@host:port/dbname

# Email Configuration
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=<app-specific-password>
MAIL_DEFAULT_SENDER=noreply@thuwalaco.com

# Flask Environment
FLASK_ENV=production
```

### 2. Generate Secure Keys

```bash
# Run these commands locally and copy the output to your .env on production
python -c "import secrets; print('SECRET_KEY=' + secrets.token_hex(32))"
python -c "import secrets; print('SECURITY_PASSWORD_SALT=' + secrets.token_hex(32))"
python -c "import secrets; print('ADMIN_PASSWORD=' + secrets.token_urlsafe(24))"
```

### 3. Database Setup

#### Option A: Vercel PostgreSQL (Recommended for Vercel users)
1. Go to your Vercel project dashboard
2. Click "Storage" → "Create Database" → "Postgres"
3. Copy the `POSTGRES_URL_NON_POOLING` value
4. Set `DATABASE_URL` environment variable to this value in your project settings

#### Option B: External PostgreSQL (RDS, DigitalOcean, etc.)
1. Create PostgreSQL database
2. Create database user with full privileges on that database
3. Set `DATABASE_URL` to: `postgresql://username:password@host:port/dbname`
4. Test connection: `psql <DATABASE_URL>`

#### Option C: Cloud Databases
- **AWS RDS**: https://aws.amazon.com/rds/
- **DigitalOcean**: https://www.digitalocean.com/products/managed-databases/
- **Azure Database**: https://azure.microsoft.com/en-us/services/postgresql/
- **Google Cloud SQL**: https://cloud.google.com/sql/docs/postgres/

### 4. Email Configuration

#### Gmail (Most Common)
1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Set `MAIL_USERNAME` to your email address
4. Set `MAIL_PASSWORD` to the 16-character app password (no spaces)

#### SendGrid
1. Create SendGrid account: https://sendgrid.com/
2. Generate API key
3. Set `MAIL_USERNAME` to `apikey`
4. Set `MAIL_PASSWORD` to your API key

#### AWS SES
1. Request production access: https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html
2. Configure IAM credentials separately
3. Set email addresses in `MAIL_USERNAME` and `MAIL_PASSWORD`

---

## Vercel Deployment Steps

### 1. Connect Repository
```bash
# Push to GitHub (if not already done)
git add .
git commit -m "[DEPLOY] Production-ready with security hardening"
git push origin main
```

### 2. Link Vercel to GitHub
1. Go to https://vercel.com/new
2. Select your GitHub repository
3. Click "Import"

### 3. Configure Environment Variables
1. In Vercel dashboard, go to Settings → Environment Variables
2. Add all variables from the checklist above
3. Set "Environment" to "Production", "Preview", and "Development" as needed

### 4. Configure Build & Runtime
Vercel should auto-detect Flask. Verify:
- **Framework Preset**: Python
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: **LEAVE BLANK** (Vercel uses WSGI runner automatically)

### 5. Deploy
1. Click "Deploy"
2. Wait for deployment to complete
3. Visit your domain to test

### 6. Post-Deployment Verification

```bash
# Test health endpoint
curl https://your-domain.vercel.app/health

# Check logs
vercel logs --follow

# Verify database initialization
# Look for "Database initialized" or "Admin user created" messages

# Test admin login
# Visit https://your-domain.vercel.app/admin/login
# Use credentials: username=admin, password=<ADMIN_PASSWORD>
```

---

## Other Hosting Options

### Render.com
1. Go to https://render.com/
2. Create new "Web Service"
3. Connect GitHub repository
4. Set Environment:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app --bind 0.0.0.0:$PORT --workers 4`
5. Add environment variables
6. Deploy

### Heroku (Deprecated, but still used)
1. Install Heroku CLI
2. Connect: `heroku login`
3. Create: `heroku create your-app-name`
4. Set vars: `heroku config:set SECRET_KEY=<value>`
5. Deploy: `git push heroku main`

### Self-Hosted (Linux Server)
```bash
# 1. Clone repository
git clone https://github.com/youruser/thuwala-website.git
cd thuwala-website

# 2. Create virtual environment
python3.11 -m venv venv
source venv/bin/activate

# 3. Install requirements
pip install -r requirements.txt

# 4. Create .env file
cp .env.example .env
# Edit .env with production values

# 5. Create systemd service
sudo nano /etc/systemd/system/thuwala.service
```

Systemd service example:
```ini
[Unit]
Description=Thuwala Website
After=network.target

[Service]
User=www-data
WorkingDirectory=/home/ubuntu/thuwala-website
Environment="PATH=/home/ubuntu/thuwala-website/venv/bin"
EnvironmentFile=/home/ubuntu/thuwala-website/.env
ExecStart=/home/ubuntu/thuwala-website/venv/bin/gunicorn \
  --workers 4 \
  --bind 0.0.0.0:5000 \
  --timeout 120 \
  app:app
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Then:
```bash
sudo systemctl daemon-reload
sudo systemctl enable thuwala
sudo systemctl start thuwala
```

---

## Security Recommendations

### 1. Custom Domain with SSL
- Use Vercel's SSL (automatic for .vercel.app domains)
- Add custom domain and enable HTTPS
- Use Let's Encrypt for self-hosted (automatic with certbot)

### 2. Database Backups
- **Vercel PostgreSQL**: Auto-backup included
- **External database**: Enable automated backups immediately
- Schedule: Daily (minimum), Hourly (recommended)

### 3. Monitoring & Alerts
- Set up error tracking: Sentry, Rollbar, or similar
- Monitor database connection pool
- Set up uptime monitoring: UptimeRobot, Pingdom
- Email alerts for deployment failures

### 4. Regular Security Updates
```bash
# Check for vulnerable packages
pip list -o
safety check

# Update dependencies monthly
pip install --upgrade -r requirements.txt
```

### 5. Rate Limiting & DDoS Protection
- Enable Cloudflare (free tier) in front of your domain
- Set rate limits in application (already configured)
- Monitor abuse patterns in logs

### 6. Database Security
- Always use strong, auto-generated passwords for database users
- Restrict database access to application only
- Enable SSL for database connections
- Test database backups regularly

---

## Monitoring & Logging

### Production Logging
1. **Application Logs**: Vercel shows in dashboard
2. **Error Tracking**: Add Sentry integration
3. **Performance**: Enable APM (Application Performance Monitoring)

### Key Metrics to Monitor
- Database connection pool usage
- Response time (should be <1 second)
- Error rate (should be <1%)
- Login attempt rates
- Form submission rates

### Log Locations
- **Vercel**: `vercel logs` or dashboard
- **Self-hosted**: `/var/log/thuwala/`
- **Docker**: `docker logs container-id`

---

## Rollback & Disaster Recovery

### Version Control
```bash
# Tag releases
git tag -a v1.0.0 -m "Production release"
git push origin v1.0.0

# Checkout old version if needed
git checkout v1.0.0
```

### Database Recovery
1. Enable automated backups immediately
2. Test restore procedure monthly
3. Keep backups for at least 30 days
4. Document recovery steps

### Zero-Downtime Deployment
- Vercel handles this automatically
- Use blue-green deployments for self-hosted
- Database migrations should be backward compatible

---

## Scaling Considerations

### When to Upgrade
- Response time > 2 seconds: Increase gunicorn workers
- Database CPU > 80%: Upgrade database tier
- Deployments becoming slow: Optimize build process

### Optimization Tips
1. **Database**: Enable connection pooling (SQLAlchemy pool_size)
2. **Frontend**: Leverage static file caching (configured)
3. **Images**: Use WebP format (scripts/generate_webp.py)
4. **Code**: Profile slow endpoints, optimize queries
5. **CDN**: Use Vercel Edge for static assets

---

## Troubleshooting

### Database Not Connecting
```bash
# Test connection string locally
psql postgresql://user:pass@host:5432/dbname

# Check Vercel logs
vercel logs --follow

# Verify DATABASE_URL is set
vercel env list
```

### Admin Cannot Login
1. Check if admin user was created: Check logs for "Admin user created"
2. Verify ADMIN_PASSWORD matches `.env`
3. Reset: Delete user from database and redeploy
   ```sql
   DELETE FROM "user" WHERE username='admin';
   ```

### Static Files Not Loading
1. Verify `static/` folder is included in deployment
2. Check Vercel routes configuration
3. Clear browser cache (Ctrl+Shift+Delete)

### Email Not Sending
1. Verify MAIL_USERNAME and MAIL_PASSWORD in `.env`
2. For Gmail: Check if 2FA is enabled, use app password
3. Check spam folder
4. Verify sender email is verified with SendGrid/SES

---

## Support & Documentation

- **Flask**: https://flask.palletsprojects.com/
- **Vercel**: https://vercel.com/docs/
- **PostgreSQL**: https://www.postgresql.org/docs/
- **Gunicorn**: https://docs.gunicorn.org/
- **Security**: https://owasp.org/

---

**Last Updated**: April 2, 2026  
**Status**: Ready for Production Deployment
