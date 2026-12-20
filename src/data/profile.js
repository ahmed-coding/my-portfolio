export const site = 'https://ahmed-coding.vercel.app/'
export const email = 'ahmed.128hemzh@gmail.com'
export const github = 'https://github.com/ahmed-coding'
export const linkedin = 'https://www.linkedin.com/in/ahmed-coding/'
export const phone = '+967 783 772 110'
export const whatsapp = `https://wa.me/${phone.replace(/\D/g, '')}`
export const telegram = 'https://t.me/ahmed_hamza123'
export const instagram = 'https://www.instagram.com/ahmed_coding/'
export const networks = [
  { icon: 'github', label: 'GitHub', href: github },
  { icon: 'linkedin', label: 'LinkedIn', href: linkedin },
  { icon: 'whatsapp', label: 'WhatsApp', href: whatsapp },
  { icon: 'telegram', label: 'Telegram', href: telegram },
  { icon: 'instagram', label: 'Instagram', href: instagram },
]
export const resume = 'Ahmed_Hamzah_Resume.pdf'
export const name = ['Ahmed M. Hamzah', 'أحمد محب حمزه']
export const role = ['Senior Backend & AI Engineer', 'مهندس أول للأنظمة الخلفية والذكاء الاصطناعي']
export const description = [
  'Ahmed Moheb Hamzah, founder of Hamzawi Soft in Sana’a, Yemen. 5+ years building Python and Django backends, AI agents, business systems and mobile APIs.',
  'أحمد محب حمزه، مؤسس حمزاوي سوفت في صنعاء، اليمن. أكثر من خمس سنوات في تطوير البرمجيات، مع خبرة في بايثون وDjango ووكلاء الذكاء الاصطناعي وأنظمة الأعمال.',
]

export const questions = [
  {
    question: ['What can you build for my business?', 'كيف يمكنك مساعدة شركتي برمجيًا؟'],
    answer: [
      'I design APIs and build web, desktop and mobile tools around your team’s daily work. For example, I connected hotel reception and housekeeping so both teams can track the same room from check-in to checkout.',
      'أصمّم واجهات برمجية وأطوّر تطبيقات للويب والكمبيوتر والجوال تناسب طريقة عمل فريقك. في نظام إدارة الفنادق مثلًا، ربطت الاستقبال والتدبير الفندقي ليتمكّن الفريقان من متابعة حالة الغرفة من وصول النزيل إلى مغادرته.',
    ],
    project: 'hotel-operations',
  },
  {
    question: ['Can an AI assistant work with our internal documents?', 'هل يمكن لمساعد ذكي الإجابة من مستنداتنا الداخلية؟'],
    answer: [
      'Yes. I use retrieval-augmented generation (RAG) to find relevant passages before the model answers. In my Frappe workspace, each site has separate storage and access rules control which tools agents can use.',
      'نعم. أستخدم تقنية التوليد المعزّز بالاسترجاع (RAG) للعثور على المقاطع ذات الصلة قبل توليد الإجابة. في منصة الوكلاء التي طوّرتها باستخدام Frappe، لكل موقع مساحة تخزين مستقلة، وتحدّد الصلاحيات الأدوات التي يُسمح للوكيل باستخدامها.',
    ],
    project: 'agent-workspace',
  },
  {
    question: ['Can you join an existing development team?', 'هل تعمل مع فرق تطوير لديها مشروع قائم؟'],
    answer: [
      'Yes. I’ve led a team of five backend developers and contributed to shared Django and Android repositories. On Fashion Commerce, I worked with the team on the APIs, shopping cart, checkout and PDF invoices.',
      'نعم. قدت فريقًا من خمسة مطوّرين للأنظمة الخلفية، وساهمت في مستودعات مشتركة لمشاريع Django وأندرويد. في منصة فاشن عملت مع الفريق على الواجهات البرمجية وسلة التسوق وإتمام الطلبات وفواتير PDF.',
    ],
    project: 'fashion',
  },
  {
    question: ['What should I include in a project brief?', 'ما المعلومات التي تحتاجها للبدء بمشروعي؟'],
    answer: [
      'Tell me who will use the product, which task takes the most time today and what a successful first release should do. If you have an existing system, include the integrations you need and any deadline. A short message in Arabic or English is enough to start.',
      'أخبرني من سيستخدم المنتج، وما المهمة التي تستغرق أكبر وقت حاليًا، وما الذي تريد إنجازه في النسخة الأولى. إذا كان لديك نظام قائم، اذكر الأنظمة المطلوب الربط معها وأي موعد محدد للتسليم. تكفي رسالة قصيرة بالعربية أو الإنجليزية.',
    ],
  },
]

export const experience = [
  {
    company: ['Hamzawi Soft', 'حمزاوي سوفت'],
    title: ['Founder & Software Engineer', 'المؤسس ومهندس برمجيات'],
    period: ['Aug 2026 – Present', 'أغسطس ٢٠٢٦ – الآن'],
    detail: [
      'I founded Hamzawi Soft in Sana’a to build custom software for businesses. I work with teams to map their processes, choose the architecture and deliver web, mobile and AI tools in Arabic and English.',
      'أسست حمزاوي سوفت في صنعاء لتطوير برمجيات مخصّصة للشركات. أعمل مع الفرق على فهم إجراءاتها، واختيار معمارية النظام، وتطوير تطبيقات الويب والجوال وأدوات الذكاء الاصطناعي بالعربية والإنجليزية.',
    ],
  },
  {
    company: ['Independent', 'عمل مستقل'],
    title: ['Backend & Trading Systems Developer', 'مطوّر أنظمة خلفية وأنظمة تداول'],
    period: ['Mar 2022 – Present', 'مارس ٢٠٢٢ – الآن'],
    detail: [
      'I took five backend systems from requirements to production, serving over 10,000 users. My work included real estate search, ML price estimates and tools for testing trading strategies.',
      'طوّرت خمسة أنظمة خلفية من تحليل المتطلبات حتى التشغيل تخدم أكثر من ١٠ آلاف مستخدم. شملت أعمالي البحث العقاري وتقدير الأسعار بالتعلّم الآلي وأدوات اختبار استراتيجيات التداول.',
    ],
  },
  {
    company: ['NQ7 Group', 'مجموعة NQ7'],
    title: ['Senior Django Developer & Team Lead', 'مطوّر Django أول وقائد فريق'],
    period: ['Jan 2021 – Oct 2024', 'يناير ٢٠٢١ – أكتوبر ٢٠٢٤'],
    detail: [
      'I led five backend developers and coordinated with frontend and mobile teams. We built over 40 REST endpoints and maintained internal platforms for three institutions with 5,000+ daily users.',
      'قدت فريقًا من خمسة مطورين ونسّقت مع فرق الواجهات والجوال. طوّرنا أكثر من ٤٠ نقطة اتصال REST، وتولّينا تشغيل منصات داخلية لثلاث مؤسسات يستخدمها أكثر من ٥ آلاف شخص يوميًا.',
    ],
  },
]

export const skills = [
  {
    name: ['Backend engineering', 'الأنظمة الخلفية'], icon: 'code',
    tools: 'Python · Django · DRF · FastAPI · PHP · Laravel · Frappe · C# · .NET · REST · WebSockets',
  },
  {
    name: ['Applied AI', 'الذكاء الاصطناعي التطبيقي'], icon: 'spark',
    tools: 'AI agents · MCP · RAG · Embeddings · OCR · Speech-to-text · PPO · CNN-LSTM · Pandas · NumPy',
  },
  {
    name: ['Data & infrastructure', 'البيانات والبنية التحتية'], icon: 'server',
    tools: 'PostgreSQL · MySQL · SQLite · Redis · Celery · Elasticsearch · Docker · AWS · Linux · CI/CD',
  },
  {
    name: ['Web & mobile', 'الويب والجوال'], icon: 'screen',
    tools: 'React · Next.js · TypeScript · JavaScript · Tailwind CSS · Flutter · Dart · Android · Java · Firebase · RTL · SEO',
  },
  {
    name: ['Security & quality', 'الأمان والجودة'], icon: 'shield',
    tools: 'JWT · OAuth · RBAC · Tenant isolation · OpenAPI · pytest · Playwright · Vitest · Git',
  },
  {
    name: ['Technical leadership', 'القيادة التقنية'], icon: 'layers',
    tools: [
      'Product discovery · Architecture · Team leadership · Code review · Technical documentation · Delivery planning',
      'تحليل احتياجات العملاء · معمارية الأنظمة · قيادة الفرق · مراجعة الكود · التوثيق التقني · تخطيط التسليم',
    ],
  },
]
