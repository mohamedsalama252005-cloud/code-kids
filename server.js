const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
require('dotenv').config();

const app = express();

// ===== MIDDLEWARE =====
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// ===== DATABASE CONNECTION =====
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/codekids', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// ===== MODELS =====
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  age: { type: Number, min: 8, max: 14 },
  avatar: { type: String, default: '🧒' },
  level: { type: String, enum: ['beginner','intermediate','advanced'], default: 'beginner' },
  xp: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastLogin: { type: Date },
  enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  achievements: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  titleAr: { type: String, required: true },
  description: { type: String },
  descriptionAr: { type: String },
  level: { type: String, enum: ['beginner','intermediate','advanced'], required: true },
  category: { type: String, enum: ['programming','ai','games','web','challenges'] },
  thumbnail: { type: String, default: '💻' },
  duration: { type: Number }, // in minutes
  lessonsCount: { type: Number, default: 0 },
  studentsCount: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  instructor: { type: String },
  lessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const lessonSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  title: { type: String, required: true },
  titleAr: { type: String },
  content: { type: String },
  contentAr: { type: String },
  videoUrl: { type: String },
  duration: { type: Number }, // in minutes
  order: { type: Number, required: true },
  type: { type: String, enum: ['video','text','quiz','project'], default: 'video' },
  isActive: { type: Boolean, default: true }
});

const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  completedLessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  currentLesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
  percentage: { type: Number, default: 0 },
  startedAt: { type: Date, default: Date.now },
  lastAccessedAt: { type: Date, default: Date.now },
  completedAt: { type: Date }
});

const User = mongoose.model('User', userSchema);
const Course = mongoose.model('Course', courseSchema);
const Lesson = mongoose.model('Lesson', lessonSchema);
const Progress = mongoose.model('Progress', progressSchema);

// ===== JWT MIDDLEWARE =====
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'غير مصرح' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'codekids_secret_2025');
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ success: false, message: 'رمز غير صالح' });
  }
};

// ===== AUTH ROUTES =====

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, age } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'جميع الحقول مطلوبة' });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'البريد الإلكتروني مستخدم بالفعل' });
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = new User({ name, email, password: hashedPassword, age });
    await user.save();
    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name },
      process.env.JWT_SECRET || 'codekids_secret_2025',
      { expiresIn: '7d' }
    );
    res.status(201).json({
      success: true,
      message: 'تم إنشاء الحساب بنجاح',
      token,
      user: { id: user._id, name: user.name, email: user.email, age: user.age, level: user.level, xp: user.xp }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: err.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'البريد وكلمة المرور مطلوبان' });
    }
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success: false, message: 'بيانات غير صحيحة' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ success: false, message: 'بيانات غير صحيحة' });

    user.lastLogin = new Date();
    user.streak += 1;
    await user.save();

    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name },
      process.env.JWT_SECRET || 'codekids_secret_2025',
      { expiresIn: '7d' }
    );
    res.json({
      success: true,
      message: 'تم تسجيل الدخول بنجاح',
      token,
      user: { id: user._id, name: user.name, email: user.email, level: user.level, xp: user.xp, streak: user.streak }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: err.message });
  }
});

// Get current user
app.get('/api/auth/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password').populate('enrolledCourses', 'titleAr thumbnail');
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم' });
  }
});

// ===== COURSES ROUTES =====

// Get all courses
app.get('/api/courses', async (req, res) => {
  try {
    const { level, category, search } = req.query;
    const filter = { isActive: true };
    if (level) filter.level = level;
    if (category) filter.category = category;
    if (search) filter.titleAr = { $regex: search, $options: 'i' };

    const courses = await Course.find(filter).select('-lessons').sort({ studentsCount: -1 });
    res.json({ success: true, courses, count: courses.length });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم' });
  }
});

// Get single course with lessons
app.get('/api/courses/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('lessons');
    if (!course) return res.status(404).json({ success: false, message: 'الدورة غير موجودة' });
    res.json({ success: true, course });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم' });
  }
});

// Enroll in course
app.post('/api/courses/:id/enroll', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: 'الدورة غير موجودة' });

    if (user.enrolledCourses.includes(req.params.id)) {
      return res.status(400).json({ success: false, message: 'أنت مسجل بالفعل في هذه الدورة' });
    }

    user.enrolledCourses.push(req.params.id);
    course.studentsCount += 1;
    await user.save();
    await course.save();

    // Create progress entry
    const progress = new Progress({ user: req.user.id, course: req.params.id });
    await progress.save();

    res.json({ success: true, message: 'تم التسجيل في الدورة بنجاح' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم' });
  }
});

// ===== LESSONS ROUTES =====

// Get lesson
app.get('/api/lessons/:id', authMiddleware, async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate('course', 'titleAr');
    if (!lesson) return res.status(404).json({ success: false, message: 'الدرس غير موجود' });
    res.json({ success: true, lesson });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم' });
  }
});

// Complete lesson
app.post('/api/lessons/:id/complete', authMiddleware, async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return res.status(404).json({ success: false, message: 'الدرس غير موجود' });

    const progress = await Progress.findOne({ user: req.user.id, course: lesson.course });
    if (!progress) return res.status(400).json({ success: false, message: 'لم تسجل في هذه الدورة' });

    if (!progress.completedLessons.includes(req.params.id)) {
      progress.completedLessons.push(req.params.id);
    }
    progress.lastAccessedAt = new Date();

    const course = await Course.findById(lesson.course);
    progress.percentage = Math.round((progress.completedLessons.length / course.lessonsCount) * 100);

    if (progress.percentage === 100) progress.completedAt = new Date();
    await progress.save();

    // Award XP
    const user = await User.findById(req.user.id);
    user.xp += 10;
    await user.save();

    res.json({ success: true, message: 'تم إكمال الدرس! +10 XP', progress: progress.percentage, xp: user.xp });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم' });
  }
});

// ===== PROGRESS ROUTES =====

// Get user's progress
app.get('/api/progress', authMiddleware, async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user.id })
      .populate('course', 'titleAr thumbnail level')
      .populate('currentLesson', 'titleAr order');
    res.json({ success: true, progress });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم' });
  }
});

// ===== DASHBOARD ROUTE =====
app.get('/api/dashboard', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    const progress = await Progress.find({ user: req.user.id }).populate('course', 'titleAr thumbnail');
    const completedCourses = progress.filter(p => p.percentage === 100).length;
    const completedLessons = progress.reduce((sum, p) => sum + p.completedLessons.length, 0);

    res.json({
      success: true,
      dashboard: {
        user: { name: user.name, level: user.level, xp: user.xp, streak: user.streak, achievements: user.achievements },
        stats: { enrolledCourses: user.enrolledCourses.length, completedCourses, completedLessons, streak: user.streak },
        inProgressCourses: progress.filter(p => p.percentage < 100 && p.percentage > 0)
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم' });
  }
});

// ===== SERVE FRONTEND =====
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 CodeKids Server running on http://localhost:${PORT}`);
  console.log(`📚 API available at http://localhost:${PORT}/api`);
});

module.exports = app;
