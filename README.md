# TaskFlow Pro

![Version](https://img.shields.io/badge/version-0.2.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-in%20development-yellow.svg)

## 📋 نظرة عامة

**TaskFlow Pro** هو نظام إدارة مهام وتقييم ومتابعة متكامل **مفتوح المصدر بالكامل** مصمم لتحويل الطلبات التقنية والخدمية في المؤسسات إلى عمليات مُدارة بذكاء.

### ✨ الميزات الرئيسية

- 🎯 **إدارة طلبات متقدمة** - نماذج ديناميكية قابلة للتخصيص الكامل
- 🤖 **ذكاء اصطناعي مدمج** - اقتراحات ذكية وتنبؤات استباقية
- 📚 **قاعدة معرفية ذكية** - تنمو تلقائياً مع بحث دلالي
- ⚡ **أتمتة فائقة** - Workflows مرئية بدون كود
- 📊 **تقارير شاملة** - لوحات تحكم قابلة للتخصيص
- 🎮 **Gamification** - نظام نقاط وشارات لتحفيز الفريق
- 🔒 **أمان متقدم** - MFA، SSO، تشفير، Audit Logs
- 📱 **دعم أوفلاين** - يعمل بدون اتصال مع مزامنة ذكية
- 🌍 **Multi-tenancy** - عزل كامل بين الشركات
- 💰 **مجاني تماماً** - لا قيود، لا رسوم

## 🚀 البدء السريع

### المتطلبات

- Node.js 20+ LTS
- Docker & Docker Compose (للبيئة الإنتاجية)
- PM2 (للتطوير)
- Git

### التثبيت

```bash
# Clone Repository
git clone https://github.com/your-org/taskflow-pro.git
cd taskflow-pro

# Install Dependencies
cd backend && npm install
cd ../frontend && npm install
cd ..

# طريقة 1: التشغيل باستخدام PM2 (موصى به للتطوير)
# تشغيل Backend و Frontend معاً
pm2 start ecosystem.config.cjs

# التحقق من الحالة
pm2 list

# عرض اللوجز
pm2 logs --nostream

# إعادة التشغيل
pm2 restart all

# الإيقاف
pm2 stop all

# طريقة 2: التشغيل اليدوي (عبر نوافذ منفصلة)
# Terminal 1 (Backend):
cd backend && npm run dev

# Terminal 2 (Frontend):
cd frontend && npm run dev

# طريقة 3: مع Docker (للإنتاج)
docker-compose -f docker-compose.dev.yml up -d
cd backend && npm run db:migrate
```

### الوصول للتطبيق

#### 🌐 روابط الوصول الحالية (البيئة السحابية):

- **Frontend:** https://5173-i86i1q0q7e76r6j41swvq-b237eb32.sandbox.novita.ai/
- **Backend API:** https://3001-i86i1q0q7e76r6j41swvq-b237eb32.sandbox.novita.ai/
- **API Info:** https://3001-i86i1q0q7e76r6j41swvq-b237eb32.sandbox.novita.ai/api
- **Health Check:** https://3001-i86i1q0q7e76r6j41swvq-b237eb32.sandbox.novita.ai/health

#### 🏠 روابط محلية (عند التشغيل على جهازك):

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001
- **API Docs:** http://localhost:3001/docs
- **MinIO Console:** http://localhost:9001 (عند استخدام Docker)

## 📚 الوثائق

- [دليل المستخدم](docs/user-guide/README.md)
- [دليل المطور](docs/developer-guide/README.md)
- [دليل المدير](docs/admin-guide/README.md)
- [API Reference](http://localhost:3000/docs)

## 🛠️ التقنيات المستخدمة

### Frontend
- React 18+ with TypeScript
- Vite (Build Tool)
- Tailwind CSS + Shadcn/UI
- TanStack Query (Server State)
- Zustand (Client State)
- Dexie.js (Offline Support)

### Backend
- Node.js 20+ with Hono Framework
- TypeScript
- Drizzle ORM (PostgreSQL)
- BullMQ (Job Queue)
- Socket.IO (Real-time)

### Infrastructure
- PostgreSQL 16+ (Database + pgvector)
- Redis 7+ (Cache, Queue, Session)
- MinIO (S3-compatible Storage)
- Traefik (Reverse Proxy)
- Prometheus + Grafana (Monitoring)

## 📅 خارطة الطريق

### ✅ المكتمل

- [x] **المرحلة 0:** الإعداد والتخطيط ✅
- [x] **المرحلة 0.5:** إعداد البنية التحتية 🔄 (80%)
  - [x] Git repository initialization
  - [x] Docker Compose configuration (PostgreSQL, Redis, MinIO)
  - [x] Backend initialization (Hono + TypeScript)
  - [x] Database schemas (Companies, Divisions, Teams, Users, Permissions)
  - [x] Frontend initialization (React + Vite + TypeScript)
  - [x] Tailwind CSS setup with custom theme
  - [x] Component library (Button, Input, Card)
  - [x] Main layout with sidebar and navigation
  - [x] Login page UI
  - [x] Dashboard page with stats
  - [x] API client with token refresh
  - [x] Auth store with Zustand
  - [x] Offline database with Dexie.js
  - [x] PM2 configuration for both services
  - [x] Services running successfully
  - [ ] Authentication API implementation (المرحلة التالية)
  - [ ] Database migrations execution (المرحلة التالية)

### 📋 القادم

- [ ] **المرحلة 1:** MVP - الميزات الأساسية
  - [ ] إكمال Authentication API
  - [ ] User Management CRUD
  - [ ] Permission system implementation
  - [ ] Request management
  - [ ] Comments and attachments
  - [ ] Basic notifications
- [ ] **المرحلة 2:** SLA وتتبع الوقت 📋
- [ ] **المرحلة 3:** Workflows والأتمتة 📋
- [ ] **المرحلة 4:** قاعدة المعرفة 📋
- [ ] **المرحلة 5:** الميزات الذكية (AI) 📋
- [ ] **المرحلة 6:** التقارير ولوحات التحكم 📋

[خطة التطوير الكاملة](docs/ROADMAP.md)

## 🤝 المساهمة

نرحب بجميع المساهمات! يرجى قراءة [دليل المساهمة](CONTRIBUTING.md) قبل البدء.

### كيفية المساهمة

1. Fork المشروع
2. أنشئ branch جديد (`git checkout -b feature/amazing-feature`)
3. Commit تغييراتك (`git commit -m 'Add amazing feature'`)
4. Push إلى Branch (`git push origin feature/amazing-feature`)
5. افتح Pull Request

## 📄 الترخيص

هذا المشروع مرخص بموجب [MIT License](LICENSE) - راجع ملف LICENSE للتفاصيل.

## 📞 الاتصال والدعم

- **GitHub Issues:** [Report Bugs](https://github.com/your-org/taskflow-pro/issues)
- **GitHub Discussions:** [Ask Questions](https://github.com/your-org/taskflow-pro/discussions)
- **Email:** support@taskflow-pro.com (قريباً)
- **Discord:** https://discord.gg/taskflow-pro (قريباً)

## 🙏 شكر وتقدير

شكراً لجميع المساهمين والمجتمع على دعمهم المستمر!

---

**صنع بـ ❤️ من قبل مجتمع TaskFlow Pro**

**آخر تحديث:** 2025-11-12 | **الإصدار:** 0.2.0 | **الحالة:** 🔄 قيد التطوير | **المرحلة:** 0.5 (80%)
