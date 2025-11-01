# Quick Start Guide / دليل البدء السريع

## 🚀 Quick Start (English)

### In 3 Steps:

**Step 1: Prepare Files**
```bash
# Copy your Quran audio files to the data/ folder
# Name them: 1.mp3, 2.mp3, 3.mp3, ... 114.mp3
cp your-audio-files/* data/
```

**Step 2: Run**
```bash
npm install   # First time only
npm start     # Rename all files
```

**Step 3: Collect Results**
```bash
# Your renamed files are in the result/ folder
# Example: "001 سورة الفاتحة.mp3"
ls result/
```

### Example
```
Before:  1.mp3, 2.mp3, 10.mp3, 100.mp3
After:   001 سورة الفاتحة.mp3
         002 سورة البقرة.mp3
         010 سورة يونس.mp3
         100 سورة العاديات.mp3
```

---

## 🚀 دليل البدء السريع (العربية)

### في 3 خطوات:

**الخطوة 1: تحضير الملفات**
```bash
# انسخ ملفات القرآن الصوتية إلى مجلد data/
# سمِّها: 1.mp3, 2.mp3, 3.mp3, ... 114.mp3
cp your-audio-files/* data/
```

**الخطوة 2: التشغيل**
```bash
npm install   # في المرة الأولى فقط
npm start     # لإعادة تسمية جميع الملفات
```

**الخطوة 3: جمع النتائج**
```bash
# ملفاتك المعاد تسميتها موجودة في مجلد result/
# مثال: "001 سورة الفاتحة.mp3"
ls result/
```

### مثال
```
قبل:  1.mp3, 2.mp3, 10.mp3, 100.mp3
بعد:   001 سورة الفاتحة.mp3
       002 سورة البقرة.mp3
       010 سورة يونس.mp3
       100 سورة العاديات.mp3
```

---

## Common Issues / المشاكل الشائعة

| Issue | Solution |
|-------|----------|
| "No such file" error | Put MP3 files in `data/` folder |
| No output files | Check `result/` folder permissions |
| Strange characters | Ensure UTF-8 encoding |
| Application hangs | Check file size, restart |

---

| المشكلة | الحل |
|--------|------|
| خطأ "No such file" | ضع ملفات MP3 في مجلد `data/` |
| عدم وجود ملفات إخراج | تحقق من أذونات مجلد `result/` |
| أحرف غريبة | تأكد من ترميز UTF-8 |
| التطبيق معلق | تحقق من حجم الملفات، أعد التشغيل |

---

**Need help?** Check `README.md` for detailed documentation.  
**تحتاج مساعدة؟** تحقق من `README.md` للحصول على التوثيق التفصيلي.
