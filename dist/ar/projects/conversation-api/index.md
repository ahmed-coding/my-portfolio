# منصة التسويق والمبيعات وذكاء العملاء بالذكاء الاصطناعي

[الصفحة الأصلية](https://ahmed-coding.vercel.app/ar/projects/conversation-api/)

أساس SaaS متعدد المستأجرين للتسويق والمبيعات والدعم وCRM وذكاء العملاء وأتمتة الإيرادات بالذكاء الاصطناعي. تستخدم واجهة Django نطاق workspace صريحًا، وتفصل المحادثات وCRM والمعرفة والحملات والاستوديو والفوترة والمستأجرين والتدقيق والصوت، بدل اختزال المنتج في chatbot تقليدي.

أحمد محب حمزه · عمل خاص

نشاط GitHub: أغسطس ٢٠٢٦ – نوفمبر ٢٠٢٦

## التحدي

تحتاج الشركات إلى ذكاء يفهم سياق العميل والشركة وينقل المحادثة من اكتشاف النية إلى التأهيل والشراء، مع الالتزام بعزل المستأجرين وقواعد CRM ودورة الحملات وحالة الفوترة وقرارات التحويل للبشر.

## طريقة العمل

نظّمت الخادم في تطبيقات نطاق حقيقية للمستأجرين والمحادثات وCRM والمعرفة والحملات والاستوديو والفوترة والتدقيق والمساعدة والصوت. ويُمرّر نطاق workspace صراحة عبر X-Workspace-ID، ويفشل النظام مغلقًا عند غياب سياق المستأجر.

صمّمت الرسائل كوقائع append-only مع idempotency وإصدارات متفائلة للمحادثة وانتقالات واضحة بين AI والبشر؛ ولا تتحول مقترحات CRM إلى leads إلا بعد قبول المشغّل، بينما تعرض مسارات الحملات والاستوديو والفوترة والصوت ضوابط دورة حياة وحجر وموافقة وإعادة محاولة وتدقيق.

## التقنيات

Python · Django · Django REST Framework · PostgreSQL · Celery · Redis · RAG · Multi-tenant SaaS · CRM · Multimodal AI

## التواصل

- [أحمد محب حمزه](https://ahmed-coding.vercel.app/ar/)
- [السيرة الذاتية (PDF)](https://ahmed-coding.vercel.app/Ahmed_Hamzah_Resume.pdf)
- [ahmed.128hemzh@gmail.com](mailto:ahmed.128hemzh@gmail.com)
- [GitHub](https://github.com/ahmed-coding)
- [LinkedIn](https://www.linkedin.com/in/ahmed-coding/)
- [WhatsApp](https://wa.me/967783772110)
- [Telegram](https://t.me/ahmed_hamza123)
- [Instagram](https://www.instagram.com/ahmed_coding/)
