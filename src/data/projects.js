// Dates span creation to last push for owned repos and authored commits for collaborations.
// Private projects use descriptive labels. Only link public source repositories.
export const categories = {
  all: ['All', 'الكل'],
  ai: ['AI & ML', 'الذكاء الاصطناعي'],
  systems: ['Business systems', 'أنظمة الأعمال'],
  web: ['Web & mobile', 'الويب والجوال'],
  api: ['APIs', 'واجهات API'],
}

export const repoUrl = repo => `https://github.com/${repo.includes('/') ? repo : `ahmed-coding/${repo}`}`

export const projects = [
  {
    slug: 'gravitas-core', category: 'ai', dates: ['2026-02'],
    name: ['Gravitas Core', 'Gravitas Core'],
    stack: ['Python', 'MCP', 'SQLite', 'Playwright'],
    repos: ['Gravitas-Core'],
    summary: [
      'A Python MCP server that lets coding agents pick up unfinished work after a restart.',
      'خادم MCP بلغة Python يمكّن وكلاء البرمجة من استئناف المهام بعد إعادة التشغيل.',
    ],
    problem: [
      'Switching models mid-task can cost an agent its working context. A new session needs to know what changed, which checks failed and what to try next.',
      'عند تبديل النموذج أثناء البرمجة قد يفقد الوكيل سياق العمل. تحتاج الجلسة الجديدة إلى معرفة ما تغيّر، وأي الاختبارات فشلت، وما الخطوة التالية.',
    ],
    work: [
      ['I built a task ledger in SQLite that records each transition from planning to execution and verification. It keeps failed attempts alongside the current state.', 'بنيت سجلًا للمهام في SQLite يتتبّع الانتقال من التخطيط إلى التنفيذ والتحقّق، ويحفظ المحاولات الفاشلة مع حالة المهمة.'],
      ['I connected browser checks in Playwright to the same workflow. A handover package carries the goal, constraints and evidence into the next session.', 'ربطت اختبارات المتصفح عبر Playwright بمسار العمل نفسه، وجمعت الهدف والقيود ونتائج الاختبارات في ملخص تستلمه الجلسة التالية.'],
    ],
  },
  {
    slug: 'real-estate', category: 'ai', dates: ['2024-01', '2026-03'],
    name: ['AI Real Estate Platform', 'منصة العقارات الذكية'],
    stack: ['Django', 'FastAPI', 'PostgreSQL', 'Elasticsearch', 'Celery', 'WebSockets', 'RAG'],
    repos: ['RealEstate-Project', 'RealEstate-Web'],
    summary: [
      'Property discovery, price estimates and real-time chat for a catalog of 2,000+ listings.',
      'بحث وتقدير أسعار ومحادثات فورية في منصة تضم أكثر من ٢٬٠٠٠ إعلان عقاري.',
    ],
    problem: [
      'A buyer needs fast search results while a seller may be generating a description or estimating a price. Putting every request through the same process makes lightweight interactions wait for slower ones.',
      'يحتاج المشتري إلى نتائج بحث سريعة في الوقت الذي يطلب فيه البائع تقدير السعر أو توليد وصف للعقار. جمع هذه الطلبات في مسار واحد يبطئ التفاعلات البسيطة.',
    ],
    work: [
      ['I kept Django as the API gateway and separated AI, search and real-time messaging into services. Heavy jobs run through Celery workers.', 'استخدمت Django بوابة للطلبات، وفصلت الذكاء الاصطناعي والبحث والمراسلة الفورية في خدمات مستقلة، وأسندت المهام الطويلة إلى Celery.'],
      ['I combined Elasticsearch filters with a retrieval-based assistant so people can explore the catalog with structured criteria or a question in their own words.', 'جمعت بين مرشحات Elasticsearch ومساعد يسترجع معلومات العقارات ليتمكن المستخدم من تحديد شروط البحث أو طرح سؤال بلغته.'],
    ],
  },
  {
    slug: 'hotel-operations', category: 'systems', dates: ['2026-11', '2026-12'],
    name: ['Hotel Operations Suite', 'نظام إدارة الفنادق'],
    stack: ['C#', '.NET', 'Django', 'Django REST Framework'],
    summary: [
      'A desktop workspace for hotel staff and a separate platform for customer accounts and licensing.',
      'تطبيق مكتبي لموظفي الفندق، ومنصة مستقلة لإدارة حسابات العملاء والتراخيص.',
    ],
    problem: [
      'Reception and housekeeping need a shared view of room readiness. The company operating the software also needs to manage subscriptions across properties while keeping each hotel’s records separate.',
      'يحتاج الاستقبال والتدبير الفندقي إلى معرفة جاهزية الغرف لحظة بلحظة، وتحتاج الشركة المشغّلة إلى إدارة الاشتراكات مع فصل سجلات كل فندق.',
    ],
    work: [
      ['I worked on a Windows application in C# and .NET that connects reservations, arrivals, room status and checkout in one hotel-local workflow.', 'طوّرت ضمن تطبيق Windows باستخدام C# و.NET مسارًا يربط الحجوزات والوصول وحالة الغرفة والمغادرة على مستوى الفندق.'],
      ['I separated licensing, billing and support into a Django platform with a versioned REST API and audit records scoped to each property.', 'فصلت التراخيص والفوترة والدعم في منصة Django بواجهة REST ذات إصدارات وسجل تدقيق خاص بكل منشأة.'],
    ],
  },
  {
    slug: 'agent-workspace', category: 'ai', dates: ['2026-10', '2026-11'],
    name: ['Multi-Agent Workspace', 'منصة الوكلاء الذكيين'],
    stack: ['Python', 'Frappe', 'React', 'TypeScript', 'Embeddings'],
    summary: [
      'A shared workspace for AI agents, with document retrieval, tool permissions and task evaluation.',
      'مساحة عمل مشتركة لوكلاء الذكاء الاصطناعي، تشمل استرجاع المستندات وصلاحيات الأدوات وتقييم المهام.',
    ],
    problem: [
      'An agent answering a question needs the right documents and a controlled set of tools. With several teams sharing infrastructure, both have to respect the boundaries of each workspace.',
      'يحتاج الوكيل إلى وثائق محددة وأدوات مسموح بها للإجابة عن الأسئلة. وعندما تشترك فرق عدة في البنية التحتية يجب أن تحترم كل عملية حدود مساحة العمل.',
    ],
    work: [
      ['I split the runtime, knowledge store and tool registry into Frappe apps. Document ingestion handles chunking, embeddings and separate storage for each site.', 'فصلت التشغيل ومخزن المعرفة وسجل الأدوات في تطبيقات Frappe. تشمل معالجة الوثائق تقسيم النصوص وتوليد التضمينات وتخزين بيانات كل موقع على حدة.'],
      ['I connected a bilingual React interface to document ingestion and added task evaluations, access rules and data retention checks.', 'ربطت واجهة React ثنائية اللغة بإدخال المستندات، وأضفت تقييمات للمهام وقواعد للصلاحيات والتحقق من فترات الاحتفاظ بالبيانات.'],
    ],
  },
  {
    slug: 'fashion', category: 'api', dates: ['2023-12', '2024-02'], collaboration: true,
    name: ['Fashion Commerce', 'منصة فاشن للتجارة الإلكترونية'],
    stack: ['Python', 'Django REST Framework', 'Android', 'Java', 'ReportLab'],
    repos: ['Ahmed-M-SH/Fashion-APIs', 'Ahmed-M-SH/Fashion-V2', 'Ahmed-M-SH/Fashion'],
    summary: [
      'A team project spanning Django APIs, an Android shopping cart, promotions and PDF invoices.',
      'مشروع جماعي شاركت فيه بتطوير واجهات Django وسلة التسوّق على أندرويد والعروض وفواتير PDF.',
    ],
    problem: [
      'A shopper sees the same purchase as a cart, an order and an invoice. The Android app and the backend need to agree on products and promotions at every step.',
      'تظهر عملية الشراء للعميل كسلة ثم طلب ثم فاتورة. يحتاج تطبيق أندرويد والخادم إلى عرض بيانات متسقة للمنتجات والعروض في كل مرحلة.',
    ],
    work: [
      ['I contributed to the team’s Django REST APIs for products, carts, favorites, promotions and orders, and added PDF invoice export.', 'ساهمت مع الفريق في تطوير واجهات Django REST للمنتجات والسلة والمفضّلة والعروض والطلبات، وأضفت تصدير الفواتير بصيغة PDF.'],
      ['On Android, I integrated the product API and worked on sign-in, cart updates and checkout screens in Java. My contributions span three shared repositories.', 'على أندرويد، ربطت واجهة المنتجات وطوّرت أجزاء من تسجيل الدخول وتحديث السلة وشاشات إتمام الشراء بلغة Java. تتوزع مساهماتي على ثلاثة مستودعات مشتركة.'],
    ],
  },
  {
    slug: 'jwark', category: 'web', dates: ['2026-02', '2026-04'],
    name: ['Jwark Home Services', 'جوارك للخدمات المنزلية'],
    stack: ['Flutter', 'Dart', 'Firebase', 'Laravel'],
    repos: ['jwark-user-app', 'jwark-provider-app', 'jwark-admin-dashboard'],
    summary: [
      'Arabic localization and booking flows across customer and provider apps for home services.',
      'تخصيص تجربة الحجز وتعريب تطبيقي العميل ومقدّم الخدمة ضمن منصة للخدمات المنزلية.',
    ],
    problem: [
      'A booking involves two people looking at the same appointment from different sides. Both apps need consistent language and phone sign-in that fits the local market.',
      'يشاهد العميل ومقدّم الخدمة الحجز نفسه من زاويتين مختلفتين. يحتاج الطرفان إلى مصطلحات متّسقة وتجربة دخول برقم الهاتف تناسب السوق المحلي.',
    ],
    work: [
      ['I adapted an existing Flutter booking solution, revising onboarding, phone verification and Arabic wording in both mobile apps.', 'خصّصت حل حجوزات قائمًا على Flutter، وعدّلت خطوات التعريف بالتطبيق والتحقق من الهاتف والنصوص العربية في التطبيقين.'],
      ['I worked across the provider profile, customer journey and Laravel administration panel to align the service configuration.', 'عملت على ملف مقدّم الخدمة ورحلة العميل ولوحة الإدارة المبنية على Laravel لتوحيد إعدادات الخدمات.'],
    ],
  },
  {
    slug: 'warranty', category: 'systems', dates: ['2026-06', '2026-09'],
    name: ['Warranty Management', 'إدارة الضمانات'],
    stack: ['PHP', 'Laravel', 'QR codes', 'PDF'],
    summary: [
      'Warranty activation at the point of sale, public verification and dealer claim tracking.',
      'تفعيل الضمان عند البيع، والتحقق العام من صلاحيته، ومتابعة مطالبات الوكلاء.',
    ],
    problem: [
      'A customer wants to verify a warranty quickly. A dealer needs to file a claim against the same record, and administrators need to know how the warranty was activated.',
      'يريد العميل التحقق من الضمان بسرعة، ويحتاج الوكيل إلى رفع مطالبة مرتبطة بالسجل نفسه، بينما تحتاج الإدارة إلى معرفة مصدر التفعيل.',
    ],
    work: [
      ['I linked code generation and dealer assignment to activation and claim review. QR codes connect physical products to the verification page.', 'ربطت إنشاء دفعات الرموز وتوزيعها على الوكلاء بمراحل التفعيل ومراجعة المطالبات. تقود رموز QR المطبوعة على المنتجات إلى صفحة التحقق.'],
      ['I preserved the original activation source in the record, then added report filters and PDF exports for administrators.', 'ثبّتُّ مصدر التفعيل الأصلي في السجل، وأضفت مرشحات للتقارير وإمكانية تصديرها بصيغة PDF للإدارة.'],
    ],
  },
  {
    slug: 'sanad', category: 'web', dates: ['2026-06'],
    name: ['Sanad', 'سَنَد'],
    stack: ['PHP', 'MySQL', 'Arabic RTL'],
    repos: ['sanad'],
    summary: [
      'An Arabic marketplace for lending and donating medical equipment in Yemen.',
      'منصة يمنية لإعارة الأجهزة الطبية والتبرع بها بين أفراد المجتمع.',
    ],
    problem: [
      'A family may have a wheelchair it no longer needs while someone nearby is struggling to find one. Finding a suitable device and arranging a handover are separate tasks.',
      'قد تحتفظ أسرة بكرسي متحرك لم تعد تحتاج إليه، بينما تبحث عنه أسرة قريبة. العثور على الجهاز المناسب وتنظيم تسليمه يحتاجان إلى خطوتين مختلفتين.',
    ],
    work: [
      ['I built a searchable catalog with location filters and device details so families can see what is available nearby.', 'بنيت دليلًا للأجهزة يتيح البحث حسب الموقع والاطلاع على التفاصيل لمعرفة ما هو متاح بالقرب من الأسرة.'],
      ['I separated donor, beneficiary and administrator dashboards so an equipment listing and an incoming request can each be reviewed.', 'فصلت لوحات المتبرع والمستفيد والمشرف لتسهيل مراجعة إعلانات الأجهزة وطلبات الاستعارة كلٌّ على حدة.'],
    ],
  },
  {
    slug: 'workforce', category: 'systems', dates: ['2026-05', '2026-08'],
    name: ['Workforce Operations', 'إدارة شؤون العاملين'],
    stack: ['Django', 'PostgreSQL', 'Celery', 'Redis', 'RBAC'],
    summary: [
      'An Arabic operations portal for employee records, contract history and document renewals.',
      'بوابة عربية لإدارة سجلات الموظفين وتاريخ العقود وتجديد الوثائق.',
    ],
    problem: [
      'Changing a worker’s current status can hide the history behind it. HR teams need a clear timeline of contracts and residency documents, plus notice before important deadlines.',
      'قد يؤدي تعديل الحالة الحالية للموظف إلى ضياع تفاصيل حالاته السابقة. تحتاج الموارد البشرية إلى تسلسل واضح للعقود ووثائق الإقامة مع تنبيهات قبل انتهاء الصلاحية.',
    ],
    work: [
      ['I modeled visas, arrivals and changes of employment as separate records, with server-side rules for each transition.', 'صمّمت سجلات مستقلة للتأشيرات والوصول وتغيّرات العمل، مع قواعد يتحقّق منها الخادم عند الانتقال بين الحالات.'],
      ['I combined role-based access with an audit trail and scheduled expiry alerts so teams can trace changes and plan renewals.', 'جمعت صلاحيات الأدوار وسجل التدقيق وتنبيهات انتهاء الوثائق المجدولة لتمكين الفرق من تتبع التغييرات والتخطيط للتجديد.'],
    ],
  },
  {
    slug: 'trading-lab', category: 'ai', dates: ['2024-10', '2026-01'],
    name: ['Algorithmic Trading Lab', 'مختبر التداول الخوارزمي'],
    stack: ['Python', 'Django', 'Pandas', 'NumPy', 'PPO', 'CNN-LSTM'],
    repos: ['drl-model', 'bot-admin-dashbord', 'dqn-models'],
    summary: [
      'A Django control panel and reinforcement learning experiments for testing trading strategies.',
      'لوحة تحكم وتجارب في التعلّم المعزّز لاختبار استراتيجيات التداول.',
    ],
    problem: [
      'Comparing strategies requires a repeatable simulation and a clear record of how each run was configured.',
      'تتطلب مقارنة الاستراتيجيات محاكاة قابلة للتكرار وسجلًا واضحًا بإعدادات كل تجربة.',
    ],
    work: [
      ['I built a Django dashboard for configuring strategies and monitoring bots, then developed backtests using historical market data.', 'بنيت لوحة Django لضبط الاستراتيجيات ومراقبة الروبوتات، وطوّرت اختبارات تستند إلى بيانات السوق التاريخية.'],
      ['I experimented with a CNN-LSTM model and a PPO agent, using technical indicators and normalized inputs to compare simulated trading decisions.', 'جرّبت نموذج CNN-LSTM ووكيل PPO مع مؤشرات فنية وبيانات مُطبّعة لمقارنة قرارات التداول في المحاكاة.'],
    ],
  },
  {
    slug: 'business-assistant', category: 'systems', dates: ['2026-09', '2026-10'],
    name: ['Arabic Business Assistant', 'مساعد الأعمال العربي'],
    stack: ['Frappe', 'Python', 'OCR', 'Telegram', 'MCP'],
    summary: [
      'A bilingual business assistant connecting document reading, chat and staff permissions.',
      'مساعد أعمال ثنائي اللغة يربط قراءة المستندات والمحادثات بصلاحيات الموظفين.',
    ],
    problem: [
      'Staff need a way to ask about business records from chat while keeping the access rules they already have in the main application.',
      'يحتاج الموظفون إلى الاستعلام عن سجلات العمل من المحادثة مع الحفاظ على صلاحياتهم المعتمدة في التطبيق الرئيسي.',
    ],
    work: [
      ['I worked on an Arabic-first Frappe application with a chat interface, document text recognition and a Telegram integration.', 'طوّرت وظائف في تطبيق Frappe يضع العربية أولًا، تشمل واجهة محادثة وقراءة النصوص من المستندات والتكامل مع Telegram.'],
      ['I added tests for bilingual conversations, role-specific access and the approval path for proposed actions.', 'أضفت اختبارات للمحادثة باللغتين وصلاحيات الأدوار ومسار الموافقة على الإجراءات المقترحة.'],
    ],
  },
  {
    slug: 'conversation-api', category: 'api', dates: ['2026-08', '2026-11'],
    name: ['Customer Conversation API', 'واجهة محادثات العملاء'],
    stack: ['Django', 'Django REST Framework', 'Speech-to-text', 'pytest'],
    summary: [
      'Multi-tenant Django APIs for CRM conversations, voice messages and AI assistance.',
      'واجهات Django متعددة المستأجرين لمحادثات العملاء والرسائل الصوتية والمساعدة الذكية.',
    ],
    problem: [
      'A voice note may arrive more than once when a client retries. A sales or support team needs a single conversation history even if connections are unreliable.',
      'قد تُرسل الملاحظة الصوتية أكثر من مرة عند إعادة المحاولة. يحتاج فريق المبيعات والدعم إلى سجل محادثة واحد حتى مع ضعف الاتصال.',
    ],
    work: [
      ['I worked on a modular Django backend separating tenant settings, CRM, conversations and voice processing.', 'عملت على نظام Django مقسّم إلى وحدات منفصلة لإعدادات الشركات وإدارة علاقات العملاء والمحادثات ومعالجة الصوت.'],
      ['I added speech-to-text workflows, duplicate request handling and validation for clients fetching new messages since their last update.', 'أضفت تحويل الصوت إلى نص ومعالجة الطلبات المكررة والتحقق من طلبات جلب الرسائل الجديدة منذ آخر تحديث.'],
    ],
  },
]
