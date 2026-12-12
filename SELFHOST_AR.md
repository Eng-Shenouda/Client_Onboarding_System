# تشغيل المشروع ببلاش وللأبد (n8n على جهازك + ngrok + GitHub Pages)

الفكرة: n8n Community Edition مجاني بلا حد للـ Executions ولا مدة تجربة. الموقع على GitHub Pages، والـ API على n8n بتاعك.

## 0) قبل ما تجربة n8n Cloud تخلص
- من كل workflow في n8n Cloud: القايمة (⋯) ← **Download** واحفظ الملفات. الـ Credentials مش بتتصدّر، هتتعمل من جديد (Google Sheets, Drive, Gemini, Telegram).
- احتفظ بـ Google Sheet والـ Drive folder زي ما هم (البيانات كلها هناك).

## 1) ngrok (مجاني، دومين ثابت)
1. سجّل على https://ngrok.com ببريدك.
2. من Dashboard ← **Your Authtoken** انسخه.
3. من Dashboard ← **Domains** ← **Create Domain**: هيديك دومين ثابت مجاني شكله `xxxx.ngrok-free.app`.

## 2) Docker
1. نزّل **Docker Desktop** وشغّله.
2. حط فولدر `selfhost` على جهازك، وانسخ `.env.example` باسم `.env` واملا التلات قيم (الـ authtoken، الدومين، ونص عشوائي للـ encryption key).
3. افتح Terminal في الفولدر واكتب: `docker compose up -d`
4. افتح http://localhost:5678 واعمل حساب Owner (مجاني ومحلي).

## 3) نقل المشروع
1. **Import from File** لكل workflow نزّلته.
2. اعمل الـ Credentials من جديد واربطها بالنودات: Google Sheets (OAuth)، Google Drive، Gemini (API key)، Telegram (bot token).
3. في كل Webhook ← Options ← **Allowed Origins (CORS)** = دومين موقعك بس، مثلاً `https://<user>.github.io` (بدل `*`).
4. اعمل **Publish** لكل workflow.
5. في شيت Config خلّي `public_base_url` = `https://<دومينك>.ngrok-free.app/webhook`
6. لصق أكواد الـ Code nodes الجديدة (Account_API_code_v3.js و Admin_Router_code.js) زي ما اتشرح قبل كده.

## 4) الموقع على GitHub Pages
1. ارفع محتويات `github-pages` على ريبو Public وفعّل Pages (Settings ← Pages ← main / root).
2. افتح الموقع مرة واحدة بالشكل ده علشان يحفظ عنوان الـ API: `https://<user>.github.io/<repo>/?api=https://<دومينك>.ngrok-free.app/webhook`
   (العنوان بيتحفظ في المتصفح. لو غيرته افتح `?api=reset`).
3. على الموبايل افتح نفس اللينك مرة واحدة بالـ `?api=`.

## 5) يوم العرض
- شغّل Docker Desktop وتأكد إن الـ containers شغالة (`docker compose ps`).
- افتح الموقع وجرّب التسجيل والمسح قبل ما تبدأ.
- احتياطي: `demo.html` على نفس الـ GitHub Pages بيشتغل من غير n8n نهائي.

## ملاحظات
- لو الجهاز اتقفل، المشروع الحي بيقف لحد ما يشتغل تاني. بياناتك آمنة في الشيت والـ volume بتاع Docker.
- خد نسخة احتياطية من `N8N_ENCRYPTION_KEY`، ومن الـ workflows (Download) بعد أي تعديل.
- ngrok المجاني ممكن يعرض صفحة تحذير عند فتح الدومين من المتصفح مباشرة. ده مش بيأثر على استدعاءات الـ API من الموقع. لو أثّر عندك، ابعتلي الخطأ.

## الأمان
- الدومين العام بيوصّل لـ `/webhook/*` بس، عن طريق nginx. واجهة n8n (التحرير، الـ credentials، الـ REST API) مقفولة من برّه وبتتفتح من جهازك على http://localhost:5678 بس.
- فيه حد للطلبات: 5 في الثانية لكل IP، و6 في الدقيقة لمسار الـ OCR علشان حصة Gemini.
- n8n شغال جوه Docker وملوش وصول لملفات جهازك.
- لسه أي حد معاه اللينك يقدر يكلّم الـ webhooks بتاعتك، زي أي API عام. فاستخدم بيانات تجريبية بس ومتحطش بيانات حقيقية لناس.
- لا تبعت لحد لينك n8n الداخلي ولا الـ authtoken ولا الـ encryption key.
- لو عايز تقفل الموقع للناس بعد العرض: `docker compose stop ngrok`.

## حماية اللابتوب (مهم)
- الـ containers شغالة بدون صلاحيات زيادة (`cap_drop: ALL` و`no-new-privileges`) وبحد للذاكرة والمعالج، وملهاش أي فولدر من جهازك.
- مترفعش حاجة زي `C:\` أو فولدر المستندات في الـ volumes أبداً، ولا تشغّل Docker بوضع `--privileged`.
- حدّث n8n قبل العرض: `docker compose pull && docker compose up -d`.
- شغّل المشروع قبل العرض بساعة، واقفله بعده: `docker compose down`. مفيش داعي يفضل مفتوح طول الوقت.
- فعّل Windows Defender / تحديثات النظام، ومتفتحش الـ webhooks لحد غير اللي هيجرّب المشروع.
