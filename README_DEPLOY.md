# نشر موقع «مفكّرة رجب الخير» والتحديثات المباشرة (GitHub Pages)

1. أنشئ مستودعاً عاماً على GitHub (مثلاً `rajab-khair`) وارفع محتويات مجلد `website/` إليه (أو فعّل GitHub Pages على فرع `main` ومجلد `/website` أو جذر مستودع مخصص).
2. أنشئ إصداراً جديداً في **GitHub Releases** (مثلاً `v2.1.0`) وارفع ملف `app-release.apk` باسم `rajab-khair-release.apk`.
3. عدّل اسم المستخدم `USERNAME` في ملفين فقط: `website/version.json` و`lib/data/config/app_config.dart`.
4. عند كل إصدار مستقبلي: ارفع الـ APK الجديد في GitHub Releases وحدّث `latest_version` و`build_number` و`changelog` في `website/version.json`.
5. سيتحدث الموقع تلقائياً، وسيتلقى مستخدمو التطبيق إشعار التحديث الجديد مع زر التحميل مباشرةً.
