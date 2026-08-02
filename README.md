# 🚀 CodeKids — منصة تعليمية للأطفال

<div align="center">

![CodeKids](https://img.shields.io/badge/CodeKids-v1.0.0-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?style=for-the-badge&logo=mongodb)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**منصة تعليمية احترافية لتعليم البرمجة والذكاء الاصطناعي للأطفال (8–14 سنة)**

</div>

---

## 📋 نظرة عامة

CodeKids هي منصة تعليمية متكاملة تهدف إلى تمكين الجيل القادم من اكتساب مهارات البرمجة والذكاء الاصطناعي بأسلوب ممتع ومحفز.

---

## 🗂️ هيكل المشروع

```
CodeKids/
├── 📁 frontend/
│   └── index.html          # التطبيق الكامل (SPA)
├── 📁 backend/
│   ├── server.js           # خادم Express الرئيسي
│   ├── package.json        # تبعيات Node.js
│   └── .env.example        # متغيرات البيئة
├── 📁 database/
│   └── seed.js             # بيانات تجريبية
└── README.md
```

---

## 🎨 الصفحات المنجزة

| الصفحة | الوصف |
|--------|-------|
| 🏠 **الرئيسية** | Hero + Video + Features + Paths + Characters + Stats + CTA + Footer |
| 🛤️ **المسارات** | عرض جميع مسارات التعلم |
| ℹ️ **عن المنصة** | Mission + Values + Team |
| 📧 **تواصل** | نموذج اتصال + معلومات |
| 🔑 **تسجيل الدخول** | نموذج كامل |
| 📝 **التسجيل** | نموذج إنشاء حساب |
| 📊 **لوحة التحكم** | Stats + Continue Learning + Achievements |
| 📚 **الدورة** | Course Info + Lessons List + Progress |
| 🎓 **الدرس** | Video + Content + Navigation |

---

## ⚙️ التقنيات المستخدمة

### Frontend
- HTML5 + CSS3 + Vanilla JavaScript
- Google Fonts: Cairo, Tajawal, Inter
- Font Awesome 6.5
- Responsive Design (Mobile/Tablet/Desktop)
- CSS Animations & Transitions
- SPA Routing (JavaScript)

### Backend
- **Node.js** + **Express.js**
- **JWT** Authentication
- **bcryptjs** Password hashing
- **CORS** configuration

### Database
- **MongoDB** + **Mongoose ODM**
- Collections: Users, Courses, Lessons, Progress

---

## 🚀 تشغيل المشروع

### المتطلبات
- Node.js 18+
- MongoDB (local أو Atlas)

### الخطوات

```bash
# 1. تثبيت التبعيات
cd backend
npm install

# 2. إعداد المتغيرات
cp .env.example .env
# عدّل القيم في ملف .env

# 3. تشغيل الخادم
npm run dev

# 4. (اختياري) إضافة بيانات تجريبية
npm run seed
```

### 5. افتح المتصفح
```
http://localhost:5000
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | تسجيل مستخدم جديد |
| POST | `/api/auth/login` | تسجيل الدخول |
| GET | `/api/auth/me` | بيانات المستخدم الحالي |

### Courses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | جميع الدورات |
| GET | `/api/courses/:id` | دورة محددة |
| POST | `/api/courses/:id/enroll` | التسجيل في دورة |

### Lessons
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/lessons/:id` | درس محدد |
| POST | `/api/lessons/:id/complete` | إكمال درس |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | بيانات لوحة التحكم |
| GET | `/api/progress` | تقدم المستخدم |

---

## 🎨 لوحة الألوان

```css
--blue:        #2563EB   /* Primary Blue */
--blue-light:  #60A5FA   /* Light Blue */
--blue-soft:   #DBEAFE   /* Soft Blue */
--orange:      #F97316   /* Primary Orange */
--orange-light:#FDBA74   /* Light Orange */
--dark:        #1F2933   /* Dark Gray */
--gray:        #6B7280   /* Medium Gray */
--gray-light:  #F3F4F6   /* Light Gray */
```

---

## 📱 Responsive Breakpoints

| Device | Width |
|--------|-------|
| Desktop | > 1024px |
| Tablet | 768px – 1024px |
| Mobile | < 768px |

---

## 🔧 ميزات قابلة للتطوير

- [ ] إضافة نظام الاختبارات (Quizzes)
- [ ] نظام الشهادات PDF
- [ ] تطبيق موبايل (React Native)
- [ ] لوحة تحكم المعلمين
- [ ] نظام الدفع والاشتراكات
- [ ] إشعارات البريد الإلكتروني
- [ ] المحادثة الفورية
- [ ] تتبع الإنجازات التفصيلي

---

## 📄 License

MIT License — صُنع بـ ❤️ لجيل المستقبل
