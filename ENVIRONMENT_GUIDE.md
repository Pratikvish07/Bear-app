# 🌍 Multi-Environment Setup Guide

## Overview

The BEAR app now supports multiple environments (dev, staging, prod) with separate AWS resources for each.

---

## 📁 Environment Files

### **Created Files:**
```
.env.dev        # Development configuration (current)
.env.staging    # Staging configuration (update after deployment)
.env.prod       # Production configuration (update after deployment)
.env.example    # Template for reference
```

### **Current Dev Configuration:**
```env
EXPO_PUBLIC_ENV=dev
EXPO_PUBLIC_API_ENDPOINT=https://1fjuucdu76.execute-api.us-west-2.amazonaws.com
EXPO_PUBLIC_REGION=us-west-2
EXPO_PUBLIC_USER_POOL_ID=us-west-2_ilWAep9Ry
EXPO_PUBLIC_USER_POOL_CLIENT_ID=7aohtbb0vde7lif99etssj8014
```

---

## 🚀 Running Different Environments

### **Development (Default):**
```bash
npm start              # Starts dev environment
npm run start:dev      # Explicit dev environment
npm run android:dev    # Android with dev
npm run ios:dev        # iOS with dev
npm run web:dev        # Web with dev
```

### **Staging:**
```bash
npm run start:staging    # Starts staging environment
npm run android:staging  # Android with staging
npm run ios:staging      # iOS with staging
npm run web:staging      # Web with staging
```

### **Production:**
```bash
npm run start:prod       # Starts production environment
npm run android:prod     # Android with production
npm run ios:prod         # iOS with production
npm run web:prod         # Web with production
```

---

## 🏗️ Deploying New Environments

### **1. Deploy Staging Infrastructure**

```bash
cd /home/ved/Desktop/GitProjects/bear/bear-infra/terraform/main

# Create staging.tfvars
cp envs/dev/dev.tfvars envs/staging/staging.tfvars

# Update staging.tfvars with staging-specific values
# - Change project_prefix to "bear-staging"
# - Update CORS origins
# - Adjust throttle limits if needed

# Deploy staging
terraform workspace new staging
terraform init -backend-config=envs/staging/backend.hcl
terraform plan -var-file=envs/staging/staging.tfvars
terraform apply -var-file=envs/staging/staging.tfvars

# Get outputs
terraform output
```

### **2. Update Staging Frontend Config**

Update `/bear-app/app/src/config/environments.ts`:

```typescript
const stagingConfig: EnvironmentConfig = {
  name: 'Staging',
  apiEndpoint: 'https://STAGING_API_ID.execute-api.us-west-2.amazonaws.com',
  region: 'us-west-2',
  userPoolId: 'us-west-2_STAGING_POOL_ID',
  userPoolClientId: 'STAGING_CLIENT_ID',
  debug: true,
};
```

Update `.env.staging`:
```env
EXPO_PUBLIC_ENV=staging
EXPO_PUBLIC_API_ENDPOINT=https://STAGING_API_ID.execute-api.us-west-2.amazonaws.com
EXPO_PUBLIC_REGION=us-west-2
EXPO_PUBLIC_USER_POOL_ID=us-west-2_STAGING_POOL_ID
EXPO_PUBLIC_USER_POOL_CLIENT_ID=STAGING_CLIENT_ID
```

### **3. Deploy Production Infrastructure**

```bash
cd /home/ved/Desktop/GitProjects/bear/bear-infra/terraform/main

# Create prod.tfvars
cp envs/dev/dev.tfvars envs/prod/prod.tfvars

# Update prod.tfvars with production-specific values
# - Change project_prefix to "bear-prod"
# - Update CORS origins to production domain
# - Enable WAF: enable_waf = true
# - Increase throttle limits
# - Add protected routes

# Deploy production
terraform workspace new prod
terraform init -backend-config=envs/prod/backend.hcl
terraform plan -var-file=envs/prod/prod.tfvars
terraform apply -var-file=envs/prod/prod.tfvars

# Get outputs
terraform output
```

### **4. Update Production Frontend Config**

Update `/bear-app/app/src/config/environments.ts`:

```typescript
const prodConfig: EnvironmentConfig = {
  name: 'Production',
  apiEndpoint: 'https://api.bear-app.com',  // Custom domain
  region: 'us-west-2',
  userPoolId: 'us-west-2_PROD_POOL_ID',
  userPoolClientId: 'PROD_CLIENT_ID',
  debug: false,  // Disable debug in production
};
```

Update `.env.prod`:
```env
EXPO_PUBLIC_ENV=prod
EXPO_PUBLIC_API_ENDPOINT=https://api.bear-app.com
EXPO_PUBLIC_REGION=us-west-2
EXPO_PUBLIC_USER_POOL_ID=us-west-2_PROD_POOL_ID
EXPO_PUBLIC_USER_POOL_CLIENT_ID=PROD_CLIENT_ID
```

---

## 🔒 Security Best Practices

### **1. Environment Files**
- ✅ `.env.dev`, `.env.staging`, `.env.prod` are in `.gitignore`
- ✅ Never commit sensitive credentials to Git
- ✅ Use `.env.example` as a template
- ✅ Share credentials securely (1Password, AWS Secrets Manager)

### **2. Production Settings**
```typescript
// In environments.ts for production
const prodConfig: EnvironmentConfig = {
  debug: false,  // ❌ No console logs in production
  // ... other settings
};
```

### **3. Infrastructure Security**
```hcl
# In prod.tfvars
api_gateway_config = {
  enable_waf           = true   # ✅ Enable WAF
  throttle_burst_limit = 5000   # Higher limits
  throttle_rate_limit  = 10000
  protected_routes = [          # Protect all routes except registration
    "POST /login",
    "GET /profile",
    "PUT /profile"
  ]
}
```

---

## 📊 Environment Comparison

| Feature | Dev | Staging | Production |
|---------|-----|---------|------------|
| **Debug Logs** | ✅ Enabled | ✅ Enabled | ❌ Disabled |
| **AWS WAF** | ❌ Disabled | ⚠️ Optional | ✅ Enabled |
| **Throttle Limit** | 100/200 | 1000/2000 | 5000/10000 |
| **Protected Routes** | None | Some | Most |
| **Custom Domain** | ❌ No | ⚠️ Optional | ✅ Yes |
| **CORS Origins** | localhost | staging.bear-app.com | bear-app.com |
| **Cost** | Low | Medium | Higher |

---

## 🧪 Testing Environments

### **Test Dev Environment:**
```bash
npm run start:dev
# Opens with dev config
# Console shows: 🌍 Environment: Development
```

### **Test Staging Environment:**
```bash
npm run start:staging
# Opens with staging config
# Console shows: 🌍 Environment: Staging
```

### **Test Production Environment:**
```bash
npm run start:prod
# Opens with production config
# Console shows: 🌍 Environment: Production
# No debug logs
```

---

## 🔄 Switching Environments

### **Method 1: Using Scripts (Recommended)**
```bash
npm run start:dev      # Switch to dev
npm run start:staging  # Switch to staging
npm run start:prod     # Switch to production
```

### **Method 2: Environment Variable**
```bash
EXPO_PUBLIC_ENV=staging npm start
EXPO_PUBLIC_ENV=prod npm start
```

### **Method 3: Programmatically**
```typescript
import { getEnvironmentConfig, getCurrentEnvironment } from './config/environments';

const env = getCurrentEnvironment();  // 'dev', 'staging', or 'prod'
const config = getEnvironmentConfig();  // Current environment config
```

---

## 📱 Building for Different Environments

### **Development Build:**
```bash
EXPO_PUBLIC_ENV=dev eas build --profile development
```

### **Staging Build:**
```bash
EXPO_PUBLIC_ENV=staging eas build --profile preview
```

### **Production Build:**
```bash
EXPO_PUBLIC_ENV=prod eas build --profile production
```

---

## 🛠️ Troubleshooting

### **Issue: Wrong environment loaded**
**Solution:**
```bash
# Clear Metro cache
npm start -- --clear

# Or
rm -rf node_modules/.cache
npm start
```

### **Issue: Environment variables not updating**
**Solution:**
1. Stop the dev server
2. Update `.env.*` file
3. Restart: `npm run start:dev`

### **Issue: Can't connect to API**
**Solution:**
```bash
# Check current environment
# Look for console output:
# 🌍 Environment: Development
# 🌐 API Endpoint: https://...

# Verify API endpoint is correct
curl https://YOUR_API_ENDPOINT/register
```

---

## 📋 Checklist for New Environment

- [ ] Deploy infrastructure with Terraform
- [ ] Get Terraform outputs (API endpoint, User Pool ID, Client ID)
- [ ] Update `src/config/environments.ts`
- [ ] Create/update `.env.*` file
- [ ] Test with `npm run start:ENV`
- [ ] Verify console logs show correct environment
- [ ] Test registration flow
- [ ] Test login flow
- [ ] Deploy Lambda functions
- [ ] Configure custom domain (production only)
- [ ] Set up monitoring and alarms

---

## 🎯 Quick Reference

### **Current Environments:**

#### **Development (Active):**
```
Environment: dev
API: https://1fjuucdu76.execute-api.us-west-2.amazonaws.com
User Pool: us-west-2_ilWAep9Ry
Client ID: 7aohtbb0vde7lif99etssj8014
```

#### **Staging (Not Deployed):**
```
Environment: staging
Status: ⚠️ Needs deployment
```

#### **Production (Not Deployed):**
```
Environment: prod
Status: ⚠️ Needs deployment
```

---

## 🚀 Next Steps

1. **Test dev environment:**
   ```bash
   npm run start:dev
   ```

2. **Deploy staging when ready:**
   ```bash
   cd bear-infra/terraform/main
   terraform apply -var-file=envs/staging/staging.tfvars
   ```

3. **Deploy production when ready:**
   ```bash
   cd bear-infra/terraform/main
   terraform apply -var-file=envs/prod/prod.tfvars
   ```

---

Your app now supports multiple environments! 🐻✨
