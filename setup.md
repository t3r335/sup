# إعداد بوت Discord للتقييم

## الخطوات المطلوبة:

### 1. إنشاء ملف .env
أنشئ ملف `.env` في المجلد الرئيسي وأضف:

```
DISCORD_BOT_TOKEN=توكن_البوت_الجديد_هنا
GUILD_ID=معرف_الخادم_هنا
STAFF_ROLE_ID=معرف_دور_الموظفين_هنا
EVALUATION_CHANNEL_ID=معرف_قناة_التقييم_هنا
LOG_LEVEL=info
```

### 2. إنشاء توكن جديد
1. اذهب إلى https://discord.com/developers/applications
2. أنشئ تطبيق جديد أو أعد تعيين التوكن القديم
3. انسخ التوكن الجديد إلى DISCORD_BOT_TOKEN

### 3. الحصول على المعرفات
- فعّل وضع المطور في Discord
- انقر بالزر الأيمن → Copy ID:
  - على الخادم → GUILD_ID
  - على دور الموظفين → STAFF_ROLE_ID  
  - على قناة التقييم → EVALUATION_CHANNEL_ID

### 4. صلاحيات البوت
تأكد من أن البوت يملك:
- View Channels
- Send Messages
- Add Reactions
- Manage Messages

### 5. تشغيل البوت
```bash
npm install
node index.js
```

## ملاحظات مهمة:
- استخدم توكن جديد لتجنب التكرار
- تأكد من صلاحيات البوت في القناة
- البوت سيرسل رسالة واحدة فقط لكل تقييم