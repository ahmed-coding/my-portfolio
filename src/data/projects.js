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
      'A Python-native MCP control plane that gives AI coding tools persistent task state, memory, terminal and browser capabilities.',
      'نواة تحكم بلغة Python عبر MCP تمنح أدوات البرمجة بالذكاء الاصطناعي حالة مهام وذاكرة وقدرات للتعامل مع الطرفية والمتصفح بشكل مستمر.',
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
      'A microservices-based real-estate backend with a Django API gateway and FastAPI services for AI, search and real-time communication.',
      'نظام خلفي عقاري مبني على الخدمات المصغّرة، تقوده بوابة Django وتدعمه خدمات FastAPI للذكاء الاصطناعي والبحث والتواصل الفوري.',
    ],
    problem: [
      'Real-estate products often combine fast catalog queries with slower AI, search and messaging workloads. Treating them as one process makes the platform harder to scale and maintain.',
      'تجمع منصات العقارات بين استعلامات الكتالوج السريعة وأحمال الذكاء الاصطناعي والبحث والمراسلة الأبطأ. التعامل معها كعملية واحدة يجعل التوسع والصيانة أصعب.',
    ],
    work: [
      ['I kept Django as the API gateway and separated AI, search and real-time messaging into services. Heavy jobs run through Celery workers.', 'استخدمت Django بوابة للطلبات، وفصلت الذكاء الاصطناعي والبحث والمراسلة الفورية في خدمات مستقلة، وأسندت المهام الطويلة إلى Celery.'],
      ['I combined Elasticsearch search, WebSocket communication, Celery workers and a RAG-based assistant so each workload can evolve independently.', 'جمعت بين بحث Elasticsearch والتواصل عبر WebSocket وعمال Celery ومساعد مبني على RAG بحيث يمكن تطوير كل حمل بشكل مستقل.'],
    ],
  },
  {
    slug: 'hotel-operations', category: 'systems', dates: ['2026-11', '2026-12'],
    name: ['Hotel Operations Suite', 'نظام إدارة الفنادق'],
    stack: ['C#', '.NET', 'Django', 'Django REST Framework', 'MySQL', 'PostgreSQL'],
    summary: [
      'G4 is a hotel operations product that connects a Windows desktop workflow with a separate company platform for accounts, licensing and retention.',
      'G4 منتج لإدارة عمليات الفنادق يربط سير عمل مكتبيًا على Windows بمنصة مستقلة لحسابات العملاء والتراخيص والاحتفاظ بالبيانات.',
    ],
    problem: [
      'Hotel teams need one local workflow for reservations, check-in/out, room readiness and housekeeping, while the software company needs a separate tenant-scoped platform for its customers and contracts.',
      'تحتاج فرق الفندق إلى مسار محلي واحد للحجوزات والوصول والمغادرة وجاهزية الغرف والتدبير الفندقي، بينما تحتاج الشركة المطوّرة إلى منصة مستقلة تفصل العملاء والعقود حسب المنشأة.',
    ],
    work: [
      ['I shaped the Windows desktop module around reservations, reception, check-in/out, guest packages, room readiness, housekeeping and hotel-local continuity.', 'صمّمت وحدة Windows المكتبية حول الحجوزات والاستقبال والوصول والمغادرة وباقات النزلاء وجاهزية الغرف والتدبير الفندقي واستمرارية العمل محليًا.'],
      ['I separated the company platform into a Django and Django REST Framework service for customer accounts, licensing, entitlements, billing, support, releases, recovery and scoped audit.', 'فصلت منصة الشركة في خدمة مبنية على Django وDjango REST Framework لإدارة حسابات العملاء والتراخيص والصلاحيات والفوترة والدعم والإصدارات والاستعادة وسجل التدقيق المقيّد بالنطاق.'],
    ],
  },
  {
    slug: 'agent-workspace', category: 'ai', dates: ['2026-10', '2026-11'],
    name: ['Sovereign MAS Agent Suite', 'منظومة وكلاء MAS السياديين'],
    stack: ['Python', 'Frappe', 'Bench', 'MCP', 'Security scanning'],
    summary: [
      'A modular Frappe app suite for role-specific AI agents, with a governed security scanner and separate components for expert, BI, developer, decision and public-facing work.',
      'منظومة تطبيقات Frappe معيارية لوكلاء ذكاء اصطناعي متخصصين، مع ماسح أمني محكوم ومكوّنات منفصلة للخبير والتحليلات والمطوّر والقرار والواجهات العامة.',
    ],
    problem: [
      'A multi-agent system needs clear boundaries between roles, governed tools and evidence that can be checked before changes move forward.',
      'يحتاج نظام الوكلاء المتعددين إلى حدود واضحة بين الأدوار وأدوات محكومة وأدلة يمكن التحقق منها قبل تمرير التغييرات.',
    ],
    work: [
      ['I organized the suite as installable Frappe apps on the version-16 branch, separating agent responsibilities instead of presenting them as one undifferentiated codebase.', 'نظّمت المنظومة كتطبيقات Frappe قابلة للتثبيت على فرع version-16، مع فصل مسؤوليات الوكلاء بدل عرضها كقاعدة كود واحدة غير مميّزة.'],
      ['The security app exposes a governed artefact scan with severity buckets, safe/unsafe gate logic, hashing and a weekly full-scan workflow.', 'يقدّم تطبيق الأمان فحصًا محكومًا للملفات مع تصنيف للخطورة ومنطق قرار آمن/غير آمن وبصمة تجزئة ومسار فحص أسبوعي شامل.'],
    ],
  },
  {
    slug: 'fashion', category: 'api', dates: ['2023-12', '2024-02'], collaboration: true,
    name: ['Fashion Commerce', 'منصة فاشن للتجارة الإلكترونية'],
    stack: ['Python', 'Django REST Framework', 'Android', 'Java', 'ReportLab'],
    repos: ['Ahmed-M-SH/Fashion-APIs', 'Ahmed-M-SH/Fashion-V2', 'Ahmed-M-SH/Fashion'],
    summary: [
      'A team e-commerce project split across Django APIs, Android applications and web modules for the Fashion product.',
      'مشروع تجارة إلكترونية جماعي موزّع بين واجهات Django وتطبيقات Android ووحدات ويب لمنتج Fashion.',
    ],
    problem: [
      'A shopper sees the same purchase as a cart, an order and an invoice. The Android app and the backend need to agree on products and promotions at every step.',
      'تظهر عملية الشراء للعميل كسلة ثم طلب ثم فاتورة. يحتاج تطبيق أندرويد والخادم إلى عرض بيانات متسقة للمنتجات والعروض في كل مرحلة.',
    ],
    work: [
      ['I contributed across the team repositories for the API, Android and web parts of the product, keeping the storefront and service layers aligned.', 'ساهمت عبر مستودعات الفريق الخاصة بالواجهات البرمجية وتطبيق Android والجزء الويب من المنتج، مع الحفاظ على اتساق طبقات المتجر والخدمات.'],
      ['The public code is split by responsibility: Fashion-APIs, Fashion-V2 and Fashion, with additional Android and web repositories maintained by the team.', 'ينقسم الكود العام حسب المسؤولية إلى Fashion-APIs وFashion-V2 وFashion، مع مستودعات إضافية لتطبيقات Android والويب يديرها الفريق.'],
    ],
  },
  {
    slug: 'jwark', category: 'web', dates: ['2026-02', '2026-04'],
    name: ['Jwark Home Services', 'جوارك للخدمات المنزلية'],
    stack: ['Flutter', 'Dart', 'Firebase', 'Laravel'],
    repos: ['jwark-user-app', 'jwark-provider-app', 'jwark-admin-dashboard'],
    summary: [
      'A home-services product with separate Flutter apps for customers and providers plus a Laravel administration surface.',
      'منتج للخدمات المنزلية يضم تطبيقَي Flutter منفصلين للعملاء ومقدّمي الخدمة، إلى جانب لوحة إدارة مبنية على Laravel.',
    ],
    problem: [
      'A home-service booking has two operational sides: the customer requests a service and the provider manages delivery. The administration team needs a separate control surface.',
      'يمتلك حجز الخدمة المنزلية جانبين تشغيليين: يطلب العميل الخدمة ويدير مقدّمها التنفيذ، بينما يحتاج فريق الإدارة إلى لوحة تحكم مستقلة.',
    ],
    work: [
      ['I worked across the customer and provider Flutter applications, keeping the two sides of the service workflow represented in separate mobile clients.', 'عملت على تطبيقي Flutter للعميل ومقدّم الخدمة، مع تمثيل طرفَي دورة الخدمة في تطبيقين منفصلين.'],
      ['I connected the mobile product work with the Laravel/PHP administration repositories used to manage the service operation.', 'ربطت عمل المنتج على الجوال بمستودعات الإدارة المبنية على Laravel وPHP لإدارة تشغيل الخدمة.'],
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
    name: ['Hamzawi Pro — Arabic-first Multi-Agent Business Suite', 'حمزاوي برو — منظومة أعمال عربية متعددة الوكلاء'],
    stack: ['Frappe', 'Bench', 'Python', 'LangGraph', 'MCP', 'OpenAI-compatible providers', 'Telegram', 'OCR / vision', 'Voice', 'RBAC', 'Audit & rollback'],
    summary: [
      'An Arabic-first Frappe business suite with a supervised multi-persona AI engine for executive, finance, HR, operations, sales, procurement, developer and read-only secretary workflows. It combines LangGraph-style routing, MCP tools, provider failover, Telegram and bilingual briefing artifacts with role gates, approvals, audit trails and rollback safeguards.',
      'منظومة أعمال عربية أولًا مبنية على Frappe، تضم محرك ذكاء متعدد الشخصيات للأدوار التنفيذية والمالية والموارد البشرية والعمليات والمبيعات والمشتريات والمطوّر والسكرتير للقراءة فقط. تجمع توجيهًا على نمط LangGraph وأدوات MCP وتبديلًا بين مزوّدي النماذج وTelegram وتقارير عربية ثنائية اللغة، مع بوابات أدوار وموافقات وتدقيق وضوابط استعادة.',
    ],
    problem: [
      'Business assistants become risky when every user shares one unrestricted agent. Sensitive actions need persona-specific tools, explicit approvals, durable conversation state and a recovery path when a provider or operation fails.',
      'يصبح مساعد الأعمال خطرًا عندما يستخدم الجميع وكيلًا واحدًا بلا قيود. تحتاج الإجراءات الحساسة إلى أدوات خاصة بكل شخصية، وموافقات صريحة، وحالة محادثة محفوظة، ومسار استعادة عند تعطل المزوّد أو فشل العملية.',
    ],
    work: [
      ['I shaped the AI core around eight governed personas, a supervisor router and tool-node whitelists. MCP exposes the same read, draft and developer-safe operations as the native path, so RBAC, persona permissions and audit behavior remain consistent.', 'بنيت نواة الذكاء حول ثماني شخصيات محكومة، وموجّه supervisor وقوائم سماح للأدوات. وتعرض MCP العمليات نفسها لمسارات القراءة والمسودات وبيئة المطوّر الآمنة، بحيث تبقى RBAC والصلاحيات والتدقيق متسقة مع المسار الأصلي.'],
      ['I added provider verification and ordered failover, 30-day thread checkpoints, prompt-injection refusal, attachment guidance, Telegram identity binding and deduplication, voice transcription with partial-result preservation, approval cards, restore controls and Arabic/XLSX/PDF briefing outputs.', 'أضفت التحقق من مزوّدي النماذج والتبديل المرتّب بينهم، ونقاط حفظ للمحادثات مع تقليمها، ورفض حقن التعليمات، وتوجيه المرفقات غير المدعومة، وربط هوية Telegram ومنع التكرار، وتفريغ الصوت مع حفظ النتيجة الجزئية، وبطاقات الموافقة وضوابط الاستعادة ومخرجات إحاطات عربية بصيغ XLSX وPDF.'],
    ],
  },
  {
    slug: 'conversation-api', category: 'api', dates: ['2026-08', '2026-11'],
    name: ['AI Marketing, Sales & Customer Intelligence Platform', 'منصة التسويق والمبيعات وذكاء العملاء بالذكاء الاصطناعي'],
    stack: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'Celery', 'Redis', 'RAG', 'Multi-tenant SaaS', 'CRM', 'Multimodal AI'],
    summary: [
      'A multi-tenant SaaS foundation for AI marketing, sales, customer support, CRM, customer intelligence and revenue automation. Its Django API uses explicit workspace scoping and separates conversations, CRM, knowledge, campaigns, studio, billing, tenancy, audit and voice workflows instead of treating the product as a traditional chatbot.',
      'أساس SaaS متعدد المستأجرين للتسويق والمبيعات والدعم وCRM وذكاء العملاء وأتمتة الإيرادات بالذكاء الاصطناعي. تستخدم واجهة Django نطاق workspace صريحًا، وتفصل المحادثات وCRM والمعرفة والحملات والاستوديو والفوترة والمستأجرين والتدقيق والصوت، بدل اختزال المنتج في chatbot تقليدي.',
    ],
    problem: [
      'Companies need AI that can understand customer and company context, move a conversation from intent to qualification and purchase, and still obey tenant boundaries, CRM rules, campaign lifecycles, billing state and human-handoff decisions.',
      'تحتاج الشركات إلى ذكاء يفهم سياق العميل والشركة وينقل المحادثة من اكتشاف النية إلى التأهيل والشراء، مع الالتزام بعزل المستأجرين وقواعد CRM ودورة الحملات وحالة الفوترة وقرارات التحويل للبشر.',
    ],
    work: [
      ['I organized the backend into real domain apps for tenancy, conversations, CRM, knowledge, campaigns, studio, billing, audit, assistance and voice. Workspace scope is explicit through X-Workspace-ID and fails closed when the tenant context is missing.', 'نظّمت الخادم في تطبيقات نطاق حقيقية للمستأجرين والمحادثات وCRM والمعرفة والحملات والاستوديو والفوترة والتدقيق والمساعدة والصوت. ويُمرّر نطاق workspace صراحة عبر X-Workspace-ID، ويفشل النظام مغلقًا عند غياب سياق المستأجر.'],
      ['I modeled append-only messages with idempotency, optimistic conversation versions and AI/human state transitions; CRM proposals require operator acceptance, while campaign, studio, billing and voice flows expose lifecycle, quarantine, approval, retry and audit controls.', 'صمّمت الرسائل كوقائع append-only مع idempotency وإصدارات متفائلة للمحادثة وانتقالات واضحة بين AI والبشر؛ ولا تتحول مقترحات CRM إلى leads إلا بعد قبول المشغّل، بينما تعرض مسارات الحملات والاستوديو والفوترة والصوت ضوابط دورة حياة وحجر وموافقة وإعادة محاولة وتدقيق.'],
    ],
  },
]
