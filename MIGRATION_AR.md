# نقل المشروع لحساب n8n جديد (لما الحصة تخلص)
1) في الحساب القديم (لسه بيفتح): لكل workflow اضغط ... ثم Download، حمّل: OnboardX (الأساسي) وFlexiPay Website. (الـ credentials مش بتتحمّل.)
2) اعمل حساب n8n Cloud جديد بإيميل تاني. من Create workflow ثم ... ثم Import from file، استورد الاتنين.
3) اعمل Credentials جديدة: Google Sheets، Google Drive، Google Gemini (PaLM)، Telegram، وركّبها على النودز اللي بتطلبها. الشيت والفولدرات زي ما هي، فالبيانات القديمة كلها هتفضل.
4) في شيت Config، غيّر public_base_url للرابط الجديد: https://<الحساب-الجديد>.app.n8n.cloud/webhook
5) لكل Webhook شغّل CORS = * لو الموقع على GitHub Pages، وبعدين Publish للـ workflows.
6) الموقع: ابعتلي الرابط الجديد وأنا أعيد بناء الموقع والـ QR codes عليه، أو افتح الموقع مرة واحدة بـ ?api=https://<الحساب-الجديد>.app.n8n.cloud/webhook وهو هيفتكره.
   (ملحوظة: QR codes المطبوعة بتفتح الرابط القديم، فلازم تتعاد من النسخة الجديدة.)
7) وفّر التنفيذات: ارفع الموقع على GitHub Pages علشان فتح الصفحة ميتحسبش، ولا تفتح صفحة #system كتير.
