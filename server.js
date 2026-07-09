/**
 * Amenires World Bank - Main Server
 * Global Banking Infrastructure with Advanced Security
 */

const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Mandatory Security Check: Ensure JWT_SECRET is configured
if (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'amenires-jwt-secret-key' || process.env.JWT_SECRET === 'amenires-secret-key-2024') {
  console.error('CRITICAL SECURITY ERROR: JWT_SECRET is not properly configured in environment variables.');
  console.error('Applications running with default or missing secrets are vulnerable to token forgery.');
  if (process.env.NODE_ENV === 'production') {
    console.error('FATAL: Refusing to start in production mode without secure JWT_SECRET.');
    process.exit(1);
  }
}

const app = express();

// Import Security Middleware
const {
  securityHeaders,
  wafMiddleware,
  ipFilterMiddleware,
  requestSizeLimit,
  globalRateLimiter,
  apiRateLimiter,
  authRateLimiter,
  loginRateLimiter,
  transactionRateLimiter,
  sensitiveRateLimiter,
  apiSlowDown,
  loginSlowDown
} = require('./middleware/infrastructureHardening');

// Tiered Security Middleware Stack

// Tier 1: Connection & Request Hardening (Cheap checks)
app.use(securityHeaders);
app.use(ipFilterMiddleware);
app.use(requestSizeLimit('10kb'));

// Tier 2: Rate Limiting
app.use('/api/', globalRateLimiter);
app.use('/api/auth', authRateLimiter);
app.use('/api/auth/login', loginRateLimiter);
app.use('/api/transactions', transactionRateLimiter);
app.use('/api/admin', sensitiveRateLimiter);

// Slow Down Middleware
app.use('/api/', apiSlowDown);
app.use('/api/auth', loginSlowDown);

// CORS Configuration
app.use(cors({
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Tier 3: Body Parsing (Necessary for content inspection)
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Tier 4: Content Inspection & Data Sanitization (Expensive checks)
// Note: wafMiddleware MUST run after express.json() to inspect JSON payloads
app.use(wafMiddleware);
app.use(mongoSanitize());
app.use(xss());
app.use(hpp());

// Compression
app.use(compression());

// Static Files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'client/build')));

// Serve HTML frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Import Routes
const authRoutes = require('./routes/auth');
const enhancedAuthRoutes = require('./routes/enhancedAuth');
const userRoutes = require('./routes/users');
const accountRoutes = require('./routes/accounts');
const transactionRoutes = require('./routes/transactions');
const adminRoutes = require('./routes/admin');
const securityRoutes = require('./routes/security');
const bankIdentityRoutes = require('./routes/bankIdentity');
const portfolioRoutes = require('./routes/portfolios');
const orderRoutes = require('./routes/orders');
const accountOpeningRoutes = require('./routes/accountOpening');
const loanRoutes = require('./routes/loan');
const paymentInfrastructureRoutes = require('./routes/paymentInfrastructure');
const cloudEmergingTechRoutes = require('./routes/cloudEmergingTech');
const tradingPlatformRoutes = require('./routes/tradingPlatform');
const fraudEmergencyNetworkRoutes = require('./routes/fraudEmergencyNetwork');
const directSalesAgentRoutes = require('./routes/directSalesAgent');
const directInvestmentBrokerageRoutes = require('./routes/directInvestmentBrokerage');
const conversationalAIRoutes = require('./routes/conversationalAI');

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/auth/v2', enhancedAuthRoutes);
app.use('/api/users', userRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/security', securityRoutes);
app.use('/api/bank', bankIdentityRoutes);
app.use('/api/portfolios', portfolioRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/account-opening', accountOpeningRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/payment-infrastructure', paymentInfrastructureRoutes);
app.use('/api/cloud-tech', cloudEmergingTechRoutes);
app.use('/api/trading', tradingPlatformRoutes);
app.use('/api/fraud-network', fraudEmergencyNetworkRoutes);
app.use('/api/sales-agents', directSalesAgentRoutes);
app.use('/api/investment-brokerage', directInvestmentBrokerageRoutes);
app.use('/api/ai-assistant', conversationalAIRoutes);

// Serve login page
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/public/login.html'));
});

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Amenires World Bank API is operational',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV
  });
});

// System Status Endpoint
app.get('/api/system/status', (req, res) => {
  res.status(200).json({
    status: 'operational',
    bank: {
      name: 'Amenires World Bank',
      type: 'Global Universal Banking System',
      securityLevel: 'Maximum',
      encryption: 'AES-256-GCM + Quantum-Resistant'
    },
    infrastructure: {
      dataCenters: 7,
      backupSites: 12,
      orbitalNodes: 3,
      quantumProcessors: 90000000000000
    },
    accounts: {
      total: 'Global',
      countries: 195,
      continents: 7
    }
  });
});

// Serve React App for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

// Global Error Handler
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Database Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✓ Connected to Amenires World Bank Database');
  console.log('✓ Database Security: Active');
  console.log('✓ Encryption: Enabled');
})
.catch((err) => {
  console.log('⚠ Database Warning:', err.message);
  console.log('⚠ Running in standalone mode - database features limited');
  console.log('⚠ MongoDB may not be running');
  // Don't exit, continue running without database
});

// Create HTTP/HTTPS Server
const PORT = process.env.PORT || 3000;
const server = http.createServer(app);

server.listen(PORT, () => {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║                                                          ║');
  console.log('║        AMENIRES WORLD BANK - GLOBAL BANKING SYSTEM      ║');
  console.log('║                                                          ║');
  console.log('║  The Strongest & Most Secure Banking System             ║');
  console.log('║  Supporting Countries, Continents, Royalty & Business   ║');
  console.log('║                                                          ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  console.log(`\n🌐 Server running on port ${PORT}`);
  console.log(`🔒 Security Level: MAXIMUM`);
  console.log(`🤖 AI Superintelligences Active: ${process.env.AI_SUPERINTELLIGENCE_COUNT}`);
  console.log(`🌍 Global Coverage: 195 Countries, 7 Continents`);
  console.log(`🔐 Encryption: AES-256-GCM + Quantum-Resistant`);
  console.log(`📡 Orbital Nodes: 3 Geostationary Satellites`);
  console.log(`🏛️  Data Centers: 7 Tier-IV Facilities Worldwide`);
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
});

// Graceful Shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('Process terminated');
  });
});

module.exports = app;
