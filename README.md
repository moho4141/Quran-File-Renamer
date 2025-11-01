# Quran File Renamer / أداة إعادة تسمية ملفات القرآن الكريم

## 📚 English Documentation

### Overview
**Quran File Renamer** is a Node.js command-line utility that automatically renames audio files of Quranic chapters (Surahs) from numeric format to descriptive Arabic names with numbers. This tool is perfect for organizing your Quranic audio collection in a user-friendly manner.

### What It Does
The application:
- Reads a JSON mapping file containing Surah information
- Processes MP3 audio files named with numbers only (e.g., `001.mp3`)
- Renames them to include the Arabic Surah name (e.g., `001 سورة الفاتحة.mp3`)
- Saves the renamed files to the output directory
- Automatically pads single and double-digit numbers with leading zeros

### Features
✨ **Automatic File Processing** - Batch process all Quranic chapters at once  
✨ **Arabic Names** - Includes proper Arabic Surah names  
✨ **Consistent Naming** - Maintains numeric order with zero-padding  
✨ **Non-Destructive** - Copies files instead of moving them, preserving originals  
✨ **Complete Quran Support** - Handles all 114 Surahs of the Quran  

### System Requirements
- **Node.js** (v12.0.0 or higher)
- **npm** (Node Package Manager)
- Audio files in MP3 format
- At least 500MB free disk space (depending on audio quality)

### Installation

1. **Clone or download the repository:**
```bash
git clone <repository-url>
cd quran_rename
```

2. **Install dependencies:**
```bash
npm install
```

### Project Structure
```
quran_rename/
├── index.js           # Main application file
├── json.json          # Mapping file with Surah information
├── package.json       # Project dependencies
├── data/              # Input folder for original MP3 files
└── result/            # Output folder for renamed MP3 files
```

### Usage

#### Step 1: Prepare Your Audio Files
Place all your Quranic audio files in the `data/` folder with numeric naming format:
- Single digit: `1.mp3`, `2.mp3`, ..., `9.mp3`
- Double digit: `10.mp3`, `11.mp3`, ..., `99.mp3`
- Triple digit: `100.mp3`, `101.mp3`, ..., `114.mp3`

The application will automatically add leading zeros during processing.

#### Step 2: Run the Application
```bash
npm start
```

Or directly:
```bash
node index.js
```

#### Step 3: Check the Results
After execution, visit the `result/` folder to find your renamed files:
- `001 سورة الفاتحة.mp3` (Surah Al-Faatiha)
- `002 سورة البقرة.mp3` (Surah Al-Baqara)
- `003 سورة آل عمران.mp3` (Surah Aal-i-Imraan)
- ... and so on for all 114 Surahs

### File Naming Format
The output files follow this naming convention:
```
[PAD_NUMBER] [ARABIC_NAME].mp3
```

Examples:
- `001 سورة الفاتحة.mp3` - Chapter 1 (The Opening)
- `010 سورة يونس.mp3` - Chapter 10 (Yunus)
- `100 سورة العاديات.mp3` - Chapter 100 (The Chargers)

### JSON Data Structure
The `json.json` file contains metadata for all 114 Surahs with the following structure:
```json
[
  {
    "number": 1,
    "name": "سورة الفاتحة",
    "transliteration_en": "Al-Faatiha",
    "translation_en": "The Opening",
    "total_verses": 7,
    "revelation_type": "Meccan"
  },
  ...
]
```

### Troubleshooting

**Problem: "ERROR: ENOENT: no such file or directory"**
- **Cause:** MP3 files are not in the `data/` folder
- **Solution:** Ensure all audio files are placed in the `data/` directory with correct numeric names

**Problem: Renamed files have strange characters**
- **Cause:** Character encoding issues
- **Solution:** Ensure your system supports UTF-8 encoding for Arabic text

**Problem: Application runs but no output in `result/` folder**
- **Cause:** File copy operation failed or permission denied
- **Solution:** Check folder permissions and ensure `result/` directory is writable

**Problem: "ERROR: Unexpected token in JSON"**
- **Cause:** `json.json` file is corrupted or has syntax errors
- **Solution:** Validate the JSON file syntax or restore from backup

### Command Reference
```bash
npm start              # Run the application
npm test              # Run tests (if configured)
```

### Performance Tips
- Process files during off-peak hours if working with many files
- Ensure sufficient disk space for both source and output files
- Close other applications to improve processing speed

### License
ISC License

### Support
For issues or questions, please check the error messages displayed in the console and refer to the Troubleshooting section above.

---

## 📚 التوثيق باللغة العربية

### نظرة عامة
**أداة إعادة تسمية ملفات القرآن الكريم** هي تطبيق سطر أوامر مكتوب بـ Node.js يعيد تسمية ملفات الصوت لسور القرآن الكريم تلقائياً من الصيغة الرقمية إلى أسماء عربية وصفية مع أرقام. هذه الأداة مثالية لتنظيم مجموعتك من ملفات صوت القرآن الكريم بطريقة سهلة الاستخدام.

### ماذا تفعل الأداة
التطبيق يقوم بـ:
- قراءة ملف JSON يحتوي على معلومات السور
- معالجة ملفات MP3 المسماة برقم فقط (مثل: `001.mp3`)
- إعادة تسمية الملفات لتشمل اسم السورة بالعربية (مثل: `001 سورة الفاتحة.mp3`)
- حفظ الملفات المعاد تسميتها في مجلد الإخراج
- إضافة الأصفار المتقدمة تلقائياً للأرقام أحادية وثنائية الخانات

### المميزات
✨ **معالجة تلقائية** - معالجة دفعية لجميع سور القرآن الكريم دفعة واحدة  
✨ **أسماء عربية أصلية** - تتضمن أسماء السور الكريمة بالعربية  
✨ **تسمية متسقة** - الحفاظ على الترتيب الرقمي مع إضافة الأصفار  
✨ **حفظ الملفات الأصلية** - نسخ الملفات بدلاً من نقلها، مما يحافظ على الملفات الأصلية  
✨ **دعم كامل القرآن** - يدعم جميع 114 سورة من سور القرآن الكريم  

### المتطلبات الأساسية
- **Node.js** (الإصدار 12.0.0 أو أحدث)
- **npm** (مدير الحزم)
- ملفات صوتية بصيغة MP3
- مساحة خالية على القرص الصلب بحد أدنى 500 ميجابايت (حسب جودة الصوت)

### التثبيت

1. **استنساخ أو تحميل المستودع:**
```bash
git clone <رابط-المستودع>
cd quran_rename
```

2. **تثبيت المكتبات المطلوبة:**
```bash
npm install
```

### هيكل المشروع
```
quran_rename/
├── index.js           # ملف التطبيق الرئيسي
├── json.json          # ملف الخريطة يحتوي على معلومات السور
├── package.json       # الحزم المطلوبة للمشروع
├── data/              # مجلد الإدخال للملفات الصوتية الأصلية
└── result/            # مجلد الإخراج للملفات المعاد تسميتها
```

### طريقة الاستخدام

#### الخطوة 1: تحضير ملفات الصوت
ضع جميع ملفات القرآن الكريم في مجلد `data/` بصيغة الأسماء الرقمية:
- رقم فردي: `1.mp3`, `2.mp3`, ..., `9.mp3`
- رقم ثنائي: `10.mp3`, `11.mp3`, ..., `99.mp3`
- رقم ثلاثي: `100.mp3`, `101.mp3`, ..., `114.mp3`

سيتم إضافة الأصفار المتقدمة تلقائياً أثناء المعالجة.

#### الخطوة 2: تشغيل التطبيق
```bash
npm start
```

أو مباشرة:
```bash
node index.js
```

#### الخطوة 3: التحقق من النتائج
بعد تنفيذ الأمر، تفقد مجلد `result/` للعثور على الملفات المعاد تسميتها:
- `001 سورة الفاتحة.mp3` (سورة الفاتحة)
- `002 سورة البقرة.mp3` (سورة البقرة)
- `003 سورة آل عمران.mp3` (سورة آل عمران)
- ... وهكذا لجميع 114 سورة

### صيغة تسمية الملف
تتبع الملفات المخرجة هذا النمط:
```
[الرقم_المبطن] [اسم_السورة_بالعربية].mp3
```

أمثلة:
- `001 سورة الفاتحة.mp3` - السورة 1 (الفاتحة)
- `010 سورة يونس.mp3` - السورة 10 (يونس)
- `100 سورة العاديات.mp3` - السورة 100 (العاديات)

### هيكل بيانات JSON
يحتوي ملف `json.json` على البيانات الوصفية لجميع 114 سورة بالهيكل التالي:
```json
[
  {
    "number": 1,
    "name": "سورة الفاتحة",
    "transliteration_en": "Al-Faatiha",
    "translation_en": "The Opening",
    "total_verses": 7,
    "revelation_type": "Meccan"
  },
  ...
]
```

### استكشاف الأخطاء والمشاكل

**المشكلة: "ERROR: ENOENT: no such file or directory"**
- **السبب:** ملفات MP3 غير موجودة في مجلد `data/`
- **الحل:** تأكد من وضع جميع الملفات الصوتية في مجلد `data/` بأسماء رقمية صحيحة

**المشكلة: الملفات المعاد تسميتها تحتوي على أحرف غريبة**
- **السبب:** مشاكل في ترميز الأحرف
- **الحل:** تأكد من دعم نظامك لترميز UTF-8 للنصوص العربية

**المشكلة: يعمل التطبيق لكن لا توجد ملفات في مجلد `result/`**
- **السبب:** فشل عملية النسخ أو رفض الأذونات
- **الحل:** تحقق من أذونات المجلد والتأكد من أن مجلد `result/` قابل للكتابة

**المشكلة: "ERROR: Unexpected token in JSON"**
- **السبب:** ملف `json.json` تالف أو يحتوي على أخطاء في الصيغة
- **الحل:** تحقق من صحة صيغة JSON أو أعد الملف من نسخة احتياطية

### مرجع الأوامر
```bash
npm start              # تشغيل التطبيق
npm test              # تشغيل الاختبارات (إن وجدت)
```

### نصائح الأداء
- قم بمعالجة الملفات في ساعات الذروة المنخفضة إذا كنت تعمل مع ملفات كثيرة
- تأكد من وجود مساحة كافية على القرص لكل من ملفات المصدر والملفات المخرجة
- أغلق التطبيقات الأخرى لتحسين سرعة المعالجة

### الترخيص
رخصة ISC

### الدعم والمساعدة
للمساعدة في المشاكل أو الأسئلة، يرجى مراجعة رسائل الخطأ المعروضة في وحدة التحكم ورجوع إلى قسم استكشاف الأخطاء أعلاه.

---

**Last Updated:** November 1, 2025
