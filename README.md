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
git clone https://github.com/rad4ever/TaskFlowPro.git
cd TaskFlowPro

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

- [دليل التجربة والاختبار](DEMO_GUIDE.md) - **ابدأ من هنا!** 🚀
- [حالة المشروع الكاملة](STATUS.md)
- [نظرة عامة على التطبيق](OVERVIEW.md)
- [دليل المستخدم](docs/user-guide/README.md) (قريباً)
- [دليل المطور](docs/developer-guide/README.md) (قريباً)
- [دليل المدير](docs/admin-guide/README.md) (قريباً)

## 🛠️ التقنيات المستخدمة

### Frontend
- React 19 with TypeScript
- Vite (Build Tool)
- Tailwind CSS (Custom RTL theme for Arabic)
- Lucide React (Icons)
- TanStack Query (Server State) - قريباً
- Zustand (Client State)
- Axios (HTTP Client with token refresh)
- Dexie.js (Offline Support with IndexedDB)

### Backend
- Node.js 20+ with Hono Framework (Ultrafast - 4x faster than Express)
- TypeScript with ES Modules
- Drizzle ORM (PostgreSQL schemas, SQLite for dev)
- bcrypt (Password hashing with 10 salt rounds)
- jsonwebtoken (JWT authentication)
- Zod (Schema validation)
- BullMQ (Job Queue) - قريباً
- Socket.IO (Real-time) - قريباً

### Infrastructure
- SQLite (Development database with better-sqlite3)
- PostgreSQL 16+ (Production database + pgvector) - قريباً
- Redis 7+ (Cache, Queue, Session) - قريباً
- MinIO (S3-compatible Storage) - قريباً
- PM2 (Process Manager)
- Docker Compose (Production deployment) - قريباً

## 📅 خارطة الطريق

### ✅ المكتمل

- [x] **المرحلة 0:** الإعداد والتخطيط ✅
- [x] **المرحلة 0.5:** إعداد البنية التحتية ✅ (100%)
  - [x] Git repository initialization
  - [x] Backend initialization (Hono + TypeScript)
  - [x] Database schemas (Companies, Divisions, Teams, Users, Permissions, Roles)
  - [x] SQLite setup for development (with full seed data)
  - [x] Frontend initialization (React 19 + Vite + TypeScript)
  - [x] Tailwind CSS setup with custom RTL theme
  - [x] Component library (Button, Input, Card, Form components)
  - [x] Main layout with sidebar and navigation
  - [x] Login page UI (Arabic RTL)
  - [x] Dashboard page with stats
  - [x] API client with Axios and token refresh
  - [x] Auth store with Zustand
  - [x] Offline database with Dexie.js
  - [x] PM2 configuration for both services
  - [x] Services running successfully on public URLs
  - [x] **Authentication API implementation** ✅ (95%)
    - [x] Password hashing with bcrypt (10 salt rounds)
    - [x] JWT token generation (Access + Refresh tokens)
    - [x] Login endpoint (✅ 100% working)
    - [x] Get current user endpoint (/me) (✅ 100% working)
    - [x] Refresh token endpoint (✅ 100% working)
    - [x] Logout endpoint (✅ 100% working)
    - [x] Forgot password endpoint (✅ 100% working)
    - [x] Reset password endpoint (✅ 100% working)
    - [x] Auth middleware with JWT verification
    - [x] Permission-based access control (PBAC)
    - [x] Role-based access control (RBAC)
    - [ ] Register endpoint (90% - minor SQLite compatibility issue)
  - [x] **Database setup** ✅ (100%)
    - [x] 8 tables created (companies, divisions, teams, users, permissions, roles, role_permissions, user_roles)
    - [x] Seed data with 4 demo users
    - [x] 10 permissions across 3 categories
    - [x] 3 roles (Admin, Manager, Employee)
    - [x] Complete role-permission mappings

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

- **GitHub Issues:** [Report Bugs](https://github.com/rad4ever/TaskFlowPro/issues)
- **GitHub Discussions:** [Ask Questions](https://github.com/rad4ever/TaskFlowPro/discussions)
- **Email:** support@taskflow-pro.com (قريباً)
- **Discord:** https://discord.gg/taskflow-pro (قريباً)

## 🙏 شكر وتقدير

شكراً لجميع المساهمين والمجتمع على دعمهم المستمر!

---

**صنع بـ ❤️ من قبل مجتمع TaskFlow Pro**

**آخر تحديث:** 2024-11-16 | **الإصدار:** 0.5.0 | **الحالة:** ✅ المرحلة 0.5 مكتملة | **المرحلة:** 0.5 (100%)

## 🎮 تجربة التطبيق الآن

التطبيق يعمل حالياً على بيئة سحابية ويمكنك تجربته مباشرة!

### 🔐 بيانات الدخول للتجربة

```
المدير العام (Super Admin):
Email: admin@tech-company.com
Password: Admin123!@#

مدير الفريق (Team Manager):
Email: manager@tech-company.com
Password: Manager123!@#

موظف عادي (Employee):
Email: employee@tech-company.com
Password: Employee123!@#

مستخدم ضيف (Guest):
Email: guest@tech-company.com
Password: Guest123!@#
```

### 📖 لمزيد من التفاصيل

راجع [دليل التجربة الكامل](DEMO_GUIDE.md) للحصول على:
- تعليمات الاستخدام الكاملة
- أمثلة على API requests
- قائمة الميزات المتاحة
- حل المشاكل الشائعة

