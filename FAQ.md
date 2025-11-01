# Frequently Asked Questions / الأسئلة الشائعة

## English FAQ

### General Questions

**Q: What is this tool used for?**  
A: This tool automatically renames Quranic audio files from numeric format (e.g., `1.mp3`) to descriptive format with Arabic Surah names (e.g., `001 سورة الفاتحة.mp3`).

**Q: Is it safe to use?**  
A: Yes! The tool copies files instead of moving them, so your original audio files remain untouched.

**Q: Can I use it on Windows, Mac, or Linux?**  
A: Yes, this tool works on all platforms as long as Node.js is installed.

**Q: How many Surahs does it support?**  
A: It supports all 114 Surahs of the Quran.

**Q: What audio formats does it support?**  
A: Currently, it's designed for MP3 files. You can modify the code to support other formats if needed.

---

### Installation & Setup

**Q: What is Node.js? Do I need to install it?**  
A: Node.js is a JavaScript runtime environment. Yes, you need to install it from [nodejs.org](https://nodejs.org).

**Q: How do I install npm?**  
A: npm comes bundled with Node.js. When you install Node.js, npm is automatically installed.

**Q: Can I run this on an old computer?**  
A: Yes, as long as it has Node.js v12.0.0 or higher.

**Q: Do I need internet connection to run this?**  
A: No, once Node.js is installed, you can run this offline.

---

### Usage Questions

**Q: What should I name my audio files?**  
A: Use numeric names with extensions: `1.mp3`, `2.mp3`, ..., `114.mp3` for the 114 Surahs.

**Q: Do I need to pad numbers with zeros (001, 002)?**  
A: No, the tool will automatically add leading zeros. Just use simple numbers: `1.mp3`, `10.mp3`, `100.mp3`.

**Q: Where should I put my audio files?**  
A: In the `data/` folder inside the project directory.

**Q: Where will the renamed files be saved?**  
A: In the `result/` folder. Your original files in the `data/` folder remain unchanged.

**Q: Can I run the tool multiple times?**  
A: Yes, you can. It will process all files in the `data/` folder each time you run it.

**Q: What if I already have files in the `result/` folder?**  
A: The tool will overwrite them. If you want to keep them, move them to a backup folder first.

---

### Troubleshooting

**Q: I'm getting "ERROR: ENOENT: no such file or directory"**  
A: This means the tool can't find your MP3 files. Make sure they're in the `data/` folder with numeric names (1.mp3, 2.mp3, etc.).

**Q: The renamed files don't show Arabic text correctly**  
A: Your system or file manager might not support UTF-8 encoding. Ensure your OS is set to use UTF-8.

**Q: The tool runs but doesn't create output files**  
A: Check if you have write permissions in the `result/` folder. Try creating a test file manually in that folder.

**Q: Can I use file names like "Surah 1.mp3"?**  
A: No, the tool expects numeric names only. Rename your files to numeric format first.

**Q: The application keeps crashing**  
A: Try clearing the `result/` folder first. Also, ensure your MP3 files are not corrupted.

---

### Advanced Questions

**Q: Can I modify the output file naming format?**  
A: Yes! Edit the `index.js` file and modify line 20 to change the naming convention.

**Q: Can I add more metadata like verse count to the filenames?**  
A: Yes, you can modify `index.js` to include additional information from `json.json`.

**Q: What if I want to use different Surah names?**  
A: Edit the `json.json` file to change the Surah names.

**Q: Can I process files from a different folder?**  
A: Yes, modify line 11 in `index.js` to point to your folder.

**Q: How do I revert changes if something goes wrong?**  
A: Since the original files are preserved in the `data/` folder, you can delete the `result/` folder and start over.

---

### Performance

**Q: Why is it slow with many files?**  
A: File copying takes time depending on file size and disk speed. Large high-quality MP3 files will take longer.

**Q: Can I process multiple batches of Surahs?**  
A: Yes, just place a new batch in the `data/` folder, run the tool, then move the results to a backup.

**Q: What's the maximum number of files I can process?**  
A: There's no hard limit, but it depends on your disk space and available RAM. Processing 114 Surahs should work on any modern computer.

---

## العربية - الأسئلة الشائعة

### أسئلة عامة

**س: ما الغرض من هذه الأداة؟**  
ج: هذه الأداة تعيد تسمية ملفات القرآن الكريم الصوتية تلقائياً من صيغة رقمية (مثل `1.mp3`) إلى صيغة وصفية تتضمن أسماء السور بالعربية (مثل `001 سورة الفاتحة.mp3`).

**س: هل من الآمن استخدامها؟**  
ج: نعم! الأداة تنسخ الملفات بدلاً من نقلها، لذلك ملفاتك الأصلية تبقى محفوظة.

**س: هل يمكنني استخدامها على Windows أو Mac أو Linux؟**  
ج: نعم، هذه الأداة تعمل على جميع المنصات طالما تم تثبيت Node.js.

**س: كم عدد السور المدعومة؟**  
ج: تدعم جميع 114 سورة من سور القرآن الكريم.

**س: ما صيغ الصوت المدعومة؟**  
ج: حالياً الأداة مصممة لملفات MP3. يمكنك تعديل الكود لدعم صيغ أخرى إذا أردت.

---

### التثبيت والإعداد

**س: ما هو Node.js؟ هل يجب تثبيته؟**  
ج: Node.js هو بيئة تشغيل JavaScript. نعم، يجب تثبيته من [nodejs.org](https://nodejs.org).

**س: كيف أثبت npm؟**  
ج: npm يأتي مع Node.js. عند تثبيت Node.js يتم تثبيت npm تلقائياً.

**س: هل يمكن تشغيلها على جهاز قديم؟**  
ج: نعم، طالما لديك Node.js الإصدار 12.0.0 أو أحدث.

**س: هل أحتاج إلى اتصال إنترنت؟**  
ج: لا، بعد تثبيت Node.js يمكنك التشغيل بدون إنترنت.

---

### أسئلة الاستخدام

**س: كيف أسمي ملفات الصوت؟**  
ج: استخدم أسماء رقمية مع الامتداد: `1.mp3`, `2.mp3`, ..., `114.mp3` للسور 114.

**س: هل يجب إضافة أصفار (001, 002)؟**  
ج: لا، الأداة ستضيف الأصفار تلقائياً. استخدم فقط الأرقام: `1.mp3`, `10.mp3`, `100.mp3`.

**س: أين أضع ملفات الصوت؟**  
ج: في مجلد `data/` داخل مجلد المشروع.

**س: أين ستُحفظ الملفات المعاد تسميتها؟**  
ج: في مجلد `result/`. ملفاتك الأصلية في مجلد `data/` تبقى دون تغيير.

**س: هل يمكن تشغيل الأداة عدة مرات؟**  
ج: نعم، يمكنك تشغيلها مرات عديدة. ستعالج جميع الملفات في `data/` في كل مرة.

**س: ماذا إذا كان هناك ملفات موجودة في `result/`؟**  
ج: الأداة ستستبدلها. إذا أردت حفظها، انقلها إلى مجلد احتياطي أولاً.

---

### استكشاف الأخطاء

**س: أحصل على خطأ "ERROR: ENOENT: no such file or directory"**  
ج: هذا يعني أن الأداة لا تجد ملفات MP3. تأكد من وضعها في `data/` بأسماء رقمية (1.mp3, 2.mp3, إلخ).

**س: الملفات المعاد تسميتها لا تظهر النصوص العربية بشكل صحيح**  
ج: قد لا يدعم نظام التشغيل أو مدير الملفات ترميز UTF-8. تأكد من أن نظامك مضبوط على UTF-8.

**س: الأداة تعمل لكن لا تنشئ ملفات إخراج**  
ج: تحقق من أذونات الكتابة في `result/`. حاول إنشاء ملف اختبار يدوياً في ذلك المجلد.

**س: هل يمكن استخدام أسماء مثل "Surah 1.mp3"؟**  
ج: لا، الأداة تتوقع أسماء رقمية فقط. أعد تسمية الملفات إلى صيغة رقمية أولاً.

**س: التطبيق يتعطل باستمرار**  
ج: جرب مسح مجلد `result/` أولاً. تأكد أيضاً من عدم تلف ملفات MP3.

---

### أسئلة متقدمة

**س: هل يمكن تعديل صيغة اسم الملف؟**  
ج: نعم! عدّل ملف `index.js` وغير السطر 20 لتغيير صيغة التسمية.

**س: هل يمكن إضافة معلومات أخرى مثل عدد الآيات؟**  
ج: نعم، يمكنك تعديل `index.js` لإضافة معلومات إضافية من `json.json`.

**س: ماذا إذا أردت استخدام أسماء سور مختلفة؟**  
ج: عدّل ملف `json.json` لتغيير أسماء السور.

**س: هل يمكن معالجة ملفات من مجلد مختلف؟**  
ج: نعم، عدّل السطر 11 في `index.js` للإشارة إلى مجلدك.

**س: كيف أرجع التغييرات إذا حدث خطأ؟**  
ج: بما أن الملفات الأصلية محفوظة في `data/`، يمكنك حذف `result/` والبدء من جديد.

---

### الأداء

**س: لماذا يكون بطيئاً مع ملفات كثيرة؟**  
ج: نسخ الملفات يأخذ وقتاً حسب حجم الملف وسرعة القرص. ملفات MP3 كبيرة ستأخذ وقتاً أطول.

**س: هل يمكن معالجة دفعات متعددة من السور؟**  
ج: نعم، ضع دفعة جديدة في `data/`، شغّل الأداة، ثم انقل النتائج إلى نسخة احتياطية.

**س: ما الحد الأقصى لعدد الملفات التي يمكن معالجتها؟**  
ج: لا يوجد حد قاسي، لكنه يعتمد على مساحة القرص والذاكرة المتاحة. معالجة 114 سورة ستعمل على أي جهاز حديث.

---

**Last Updated:** November 1, 2025
