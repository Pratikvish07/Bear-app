# 🐻 Bear App - Application & Backend Repository

Full-stack mobile application with React Native frontend and Java Lambda backend for user registration.

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Repository Structure](#repository-structure)
- [Quick Start](#quick-start)
- [Development](#development)
- [Testing](#testing)
- [Deployment](#deployment)
- [Environment Management](#environment-management)

## 🎯 Overview

Bear App is a cross-platform mobile application built with:
- **Frontend**: React Native (Expo + TypeScript)
- **Backend**: Java 21 AWS Lambda
- **Authentication**: AWS Cognito
- **Database**: DynamoDB
- **Infrastructure**: Managed in separate `bear-infra` repository

## 🏗️ Architecture

```
┌─────────────────┐
│  React Native   │
│   Mobile App    │
└────────┬────────┘
         │ HTTPS
         ▼
┌─────────────────┐
│  API Gateway    │
│   HTTP API      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐      ┌──────────────┐
│  Lambda (Java)  │─────▶│   Cognito    │
│  Registration   │      │  User Pool   │
└────────┬────────┘      └──────────────┘
         │
         ▼
┌─────────────────┐
│    DynamoDB     │
│  Users Table    │
└─────────────────┘
```

## 📁 Repository Structure

```
bear-app/
├── app/                          # React Native application
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   ├── screens/             # App screens
│   │   │   ├── RegisterScreen.tsx
│   │   │   ├── ConfirmScreen.tsx
│   │   │   └── HomeScreen.tsx
│   │   ├── services/            # API & Auth services
│   │   │   ├── api.ts
│   │   │   └── auth.ts
│   │   ├── utils/               # Utilities
│   │   │   └── validation.ts
│   │   ├── types/               # TypeScript types
│   │   └── config/              # Configuration
│   │       └── amplify.ts
│   ├── App.tsx                  # Main app component
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.dev
│   ├── .env.staging
│   └── .env.prod
│
├── backend/                      # Java Lambda backend
│   ├── src/
│   │   ├── main/java/com/bear/registration/
│   │   │   ├── RegistrationHandler.java
│   │   │   └── model/
│   │   │       ├── UserRequest.java
│   │   │       └── UserResponse.java
│   │   └── test/java/com/bear/registration/
│   │       └── RegistrationHandlerTest.java
│   ├── pom.xml
│   └── README.md
│
├── .github/workflows/            # CI/CD pipelines
│   ├── app.yml                  # React Native CI/CD
│   └── backend.yml              # Lambda CI/CD
│
├── tests/                        # Integration tests
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Java** 21 ([Download](https://adoptium.net/))
- **Maven** 3.8+ ([Install](https://maven.apache.org/install.html))
- **Expo CLI**: `npm install -g expo-cli`
- **AWS CLI** (configured)

### 1. Clone Repository

```bash
git clone <repository-url>
cd bear-app
```

### 2. Setup Frontend

```bash
cd app
npm install
cp .env.example .env
# Edit .env with your AWS configuration
npm start
```

### 3. Setup Backend

```bash
cd backend
mvn clean install
mvn test
```

### 4. Run the App

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## 💻 Development

### Frontend Development

#### Install Dependencies
```bash
cd app
npm install
```

#### Run Development Server
```bash
npm start
```

#### Available Scripts
- `npm start` - Start Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

#### Environment Variables

Create environment-specific files:
- `.env.dev` - Development
- `.env.staging` - Staging
- `.env.prod` - Production

Required variables:
```env
AWS_REGION=us-west-2
USER_POOL_ID=us-west-2_xxxxx
CLIENT_ID=xxxxxxxxx
API_ENDPOINT=https://api.example.com
ENV=dev
```

### Backend Development

#### Build
```bash
cd backend
mvn clean package
```

#### Run Tests
```bash
mvn test
```

#### Run Checkstyle
```bash
mvn checkstyle:check
```

#### Local Testing with SAM
```bash
sam local invoke RegistrationFunction -e event.json
```

## 🧪 Testing

### Frontend Tests

```bash
cd app

# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

### Backend Tests

```bash
cd backend

# Run all tests
mvn test

# Run specific test
mvn test -Dtest=RegistrationHandlerTest

# Generate coverage report
mvn jacoco:report
```

### Integration Tests

```bash
# Run integration tests
npm run test:integration
```

## 🚢 Deployment

### Automated Deployment (CI/CD)

Deployments are automated via GitHub Actions:

| Branch    | Environment | Auto-Deploy | Approval Required |
|-----------|-------------|-------------|-------------------|
| `develop` | dev         | ✅ Yes      | ❌ No             |
| `staging` | staging     | ✅ Yes      | ✅ Yes            |
| `main`    | prod        | ✅ Yes      | ✅ Yes            |

### Manual Deployment

#### Deploy Frontend (EAS)

```bash
cd app

# Build for development
eas build --platform all --profile dev

# Build for production
eas build --platform all --profile prod

# Submit to stores
eas submit --platform all
```

#### Deploy Backend (Lambda)

```bash
cd backend

# Build JAR
mvn clean package

# Update Lambda function
aws lambda update-function-code \
  --function-name bear-dev-registration \
  --zip-file fileb://target/registration-lambda-1.0.0.jar
```

## 🌍 Environment Management

### Branch → Environment Mapping

```
develop  → dev      (Development)
staging  → staging  (Pre-production)
main     → prod     (Production)
```

### Environment Configuration

Each environment has:
1. **Terraform workspace** in `bear-infra` repo
2. **Environment variables** in GitHub Secrets
3. **App configuration** in `.env.{env}` files
4. **EAS build profile** in `eas.json`

### Required GitHub Secrets

Configure per environment in GitHub repository settings:

#### App Secrets
- `EXPO_TOKEN` - Expo authentication token
- `AWS_REGION` - AWS region
- `USER_POOL_ID` - Cognito User Pool ID
- `CLIENT_ID` - Cognito Client ID
- `API_ENDPOINT` - API Gateway endpoint

#### Backend Secrets
- `AWS_ROLE_ARN` - IAM role for GitHub Actions

### Fetching Infrastructure Outputs

After deploying infrastructure, fetch outputs:

```bash
# From bear-infra repository
cd ../bear-infra
terraform output -json > outputs.json

# Extract values
USER_POOL_ID=$(terraform output -raw user_pool_id)
CLIENT_ID=$(terraform output -raw client_id)
API_ENDPOINT=$(terraform output -raw api_endpoint)
```

## 📱 App Features

### Registration Flow

1. **User Input**: Name, email, password
2. **Validation**: Client-side validation with Zod
3. **API Call**: POST to `/register` endpoint
4. **Cognito**: User created in Cognito User Pool
5. **DynamoDB**: User metadata stored
6. **Confirmation**: Email verification code sent
7. **Verify**: User confirms email
8. **Success**: Redirect to home screen

### Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

### UI/UX Features

- ✅ Real-time password strength indicator
- ✅ Form validation with error messages
- ✅ Show/hide password toggle
- ✅ Loading states
- ✅ Responsive design
- ✅ Modern Material Design (React Native Paper)

## 🔧 Configuration Files

### `package.json`
Frontend dependencies and scripts

### `pom.xml`
Backend dependencies and Maven configuration

### `tsconfig.json`
TypeScript compiler options

### `app.json`
Expo configuration

### `eas.json` (to be created)
EAS Build configuration

### `.eslintrc.js`
ESLint rules

### `.prettierrc.js`
Code formatting rules

## 🐛 Troubleshooting

### Common Issues

#### 1. Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 2. Expo Not Starting
```bash
# Clear Expo cache
expo start -c
```

#### 3. TypeScript Errors
```bash
# Regenerate types
npm run type-check
```

#### 4. Backend Build Fails
```bash
# Clean and rebuild
mvn clean install -U
```

#### 5. Lambda Deployment Fails
- Verify IAM permissions
- Check Lambda function name
- Ensure JAR file exists

### Debug Mode

#### Frontend
```bash
# Enable debug logging
REACT_NATIVE_DEBUGGER=true npm start
```

#### Backend
```bash
# Enable Maven debug
mvn -X test
```

## 📚 Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [AWS Amplify Documentation](https://docs.amplify.aws/)
- [AWS Lambda Java](https://docs.aws.amazon.com/lambda/latest/dg/lambda-java.html)
- [React Native Paper](https://callstack.github.io/react-native-paper/)

## 🤝 Contributing

1. Create feature branch from `develop`
2. Make changes
3. Run tests: `npm test` and `mvn test`
4. Run linters: `npm run lint`
5. Commit with conventional commits
6. Create PR to `develop`
7. Wait for CI checks to pass
8. Request review

### Commit Convention

```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Code style changes
refactor: Code refactoring
test: Add tests
chore: Maintenance tasks
```

## 📄 License

[Your License Here]

---

**Maintained by**: Development Team  
**Last Updated**: 2024  
**Version**: 1.0.0
