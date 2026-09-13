# نور - القرآن الكريم PWA

هذا المشروع هو PWA كامل يعمل اوفلاين.

## كيف تحوله لـ APK
1. ارفع هذا المجلد على استضافة https (مثلاً vercel, netlify, github pages)
2. افتح https://www.pwabuilder.com/ والصق رابط موقعك
3. سيولد لك APK و AAB جاهز للرفع على Google Play

او استخدم APK Studio / Bubblewrap:
npx @bubblewrap/cli init --manifest https://your-site.com/manifest.json
npx @bubblewrap/cli build

## التشغيل محلياً
افتح index.html على سيرفر https محلي.

## المميزات
- 650 جسيم رمل يتذبذب مع التلاوة (light mode)
- تخزين السور في Cache API للاستماع اوفلاين
- PWA قابل للتثبيت
