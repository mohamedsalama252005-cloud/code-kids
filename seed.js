const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/codekids';

mongoose.connect(MONGODB_URI).then(() => console.log('✅ Connected for seeding'));

// Schemas (inline for seed script)
const Course = mongoose.model('Course', new mongoose.Schema({
  title: String, titleAr: String, description: String, descriptionAr: String,
  level: String, category: String, thumbnail: String, duration: Number,
  lessonsCount: Number, studentsCount: Number, rating: Number, instructor: String,
  lessons: [mongoose.Schema.Types.ObjectId], isActive: Boolean
}));

const Lesson = mongoose.model('Lesson', new mongoose.Schema({
  course: mongoose.Schema.Types.ObjectId, title: String, titleAr: String,
  content: String, contentAr: String, videoUrl: String,
  duration: Number, order: Number, type: String, isActive: Boolean
}));

const courses = [
  {
    title: 'Python for Beginners', titleAr: 'Python للمبتدئين',
    description: 'Start your programming journey with Python',
    descriptionAr: 'ابدأ رحلتك في البرمجة مع Python - اللغة الأسهل والأكثر شعبية',
    level: 'beginner', category: 'programming', thumbnail: '🐍',
    duration: 720, lessonsCount: 24, studentsCount: 380, rating: 4.9,
    instructor: 'لين', isActive: true
  },
  {
    title: 'Intro to AI', titleAr: 'مقدمة في الذكاء الاصطناعي',
    description: 'Discover the world of Artificial Intelligence',
    descriptionAr: 'اكتشف عالم الذكاء الاصطناعي وتعلم الآلة بطريقة مبسطة وممتعة',
    level: 'intermediate', category: 'ai', thumbnail: '🤖',
    duration: 600, lessonsCount: 18, studentsCount: 215, rating: 4.8,
    instructor: 'رأي', isActive: true
  },
  {
    title: 'Game Development', titleAr: 'تطوير الألعاب',
    description: 'Build your own games from scratch',
    descriptionAr: 'تعلم كيف تصنع ألعابك الإلكترونية الخاصة بخطوات ممتعة',
    level: 'intermediate', category: 'games', thumbnail: '🎮',
    duration: 480, lessonsCount: 16, studentsCount: 290, rating: 4.9,
    instructor: 'سالم', isActive: true
  },
  {
    title: 'Web Design Basics', titleAr: 'أساسيات تصميم المواقع',
    description: 'Learn HTML and CSS to build beautiful websites',
    descriptionAr: 'تعلم HTML وCSS لبناء مواقع ويب جميلة باستخدام أدوات بسيطة',
    level: 'beginner', category: 'web', thumbnail: '🎨',
    duration: 540, lessonsCount: 20, studentsCount: 160, rating: 4.7,
    instructor: 'لين', isActive: true
  },
  {
    title: 'Scratch Programming', titleAr: 'البرمجة بـ Scratch',
    description: 'Visual programming for young kids',
    descriptionAr: 'البرمجة المرئية للأطفال الصغار بطريقة بالغة الإثارة والمتعة',
    level: 'beginner', category: 'programming', thumbnail: '🎯',
    duration: 360, lessonsCount: 12, studentsCount: 520, rating: 5.0,
    instructor: 'سالم', isActive: true
  },
  {
    title: 'Weekly Coding Challenges', titleAr: 'تحديات البرمجة الأسبوعية',
    description: 'Challenge yourself every week',
    descriptionAr: 'اختبر مهاراتك بتحديات برمجية أسبوعية ممتعة واربح شارات',
    level: 'advanced', category: 'challenges', thumbnail: '🏆',
    duration: 60, lessonsCount: 10, studentsCount: 140, rating: 4.8,
    instructor: 'رأي', isActive: true
  }
];

async function seedDB() {
  await Course.deleteMany({});
  await Lesson.deleteMany({});
  
  for (const courseData of courses) {
    const course = new Course(courseData);
    await course.save();
    
    // Create sample lessons for each course
    const lessonTitles = [
      ['مقدمة في الدورة', 'تثبيت الأدوات', 'أول برنامج', 'المتغيرات', 'الشروط'],
    ];
    
    const baseTitles = ['مقدمة', 'الأساسيات', 'التطبيق الأول', 'المفاهيم المتقدمة', 'مشروع عملي'];
    const lessons = [];
    
    for (let i = 0; i < Math.min(5, courseData.lessonsCount); i++) {
      const lesson = new Lesson({
        course: course._id,
        title: `Lesson ${i+1}`,
        titleAr: `${baseTitles[i] || 'درس ' + (i+1)}`,
        contentAr: `محتوى تعليمي غني للدرس رقم ${i+1} في دورة ${courseData.titleAr}`,
        duration: Math.floor(Math.random() * 15) + 8,
        order: i + 1,
        type: i === 4 ? 'project' : 'video',
        isActive: true
      });
      await lesson.save();
      lessons.push(lesson._id);
    }
    
    course.lessons = lessons;
    await course.save();
  }
  
  console.log('✅ Database seeded successfully!');
  console.log(`📚 Created ${courses.length} courses with sample lessons`);
  mongoose.disconnect();
}

seedDB().catch(console.error);
