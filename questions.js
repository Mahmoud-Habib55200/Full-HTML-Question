/**
 * questions.js
 * بنك أسئلة HTML — بيانات الأسئلة فقط.
 *
 * كل سؤال عبارة عن Object بالشكل التالي:
 * {
 *   id: رقم فريد للسؤال (يزيد بالترتيب),
 *   question: "نص السؤال",
 *   answer: "نص الإجابة (يدعم HTML بسيط زي <code> و <br> و <strong>)",
 *   topic: "اسم الموضوع" (لازم يكون من ضمن القيم الموجودة في TOPICS بالأسفل),
 *   level: "مبتدئ" | "متوسط" | "متقدم"
 * }
 *
 * ==========================================================
 * إزاي تضيف أسئلة جديدة (من 301 لحد 500)؟
 * ==========================================================
 * 1. انسخ آخر id المستخدم وزوّده بواحد.
 * 2. اختر topic من القائمة الموجودة في كائن TOPICS تحت (أو أضف topic
 *    جديد في TOPICS لو الموضوع مش موجود، والموقع هيتعامل معاه تلقائي
 *    في الفلاتر والإحصائيات من غير أي تعديل تاني في الكود).
 * 3. اختر level مناسب: "مبتدئ" أو "متوسط" أو "متقدم".
 * 4. اكتب سؤال وإجابة واضحين ومبسّطين باللغة العربية.
 * 5. ضيف الـ Object الجديد في نهاية مصفوفة QUESTIONS.
 *
 * مثال:
 * {
 *   id: 201,
 *   question: "إيه هو الفرق بين عنصر <div> و <section>؟",
 *   answer: "عنصر <code>&lt;div&gt;</code> عنصر عام مفيهوش أي معنى دلالي...",
 *   topic: "العناصر الدلالية والـ block/inline",
 *   level: "متوسط"
 * }
 *
 * كرر نفس الخطوات لحد ما توصل لـ 500 سؤال. حاول توزّع الأسئلة الجديدة
 * على كل المواضيع بالتساوي عشان يفضل بنك الأسئلة متوازن.
 * ==========================================================
 */

// قائمة المواضيع المستخدمة في التصنيف والفلترة
const TOPICS = [
  "أساسيات HTML والهيكل الأساسي",
  "العناوين والفقرات والنصوص",
  "القوائم والصور والروابط",
  "الجداول",
  "الوسائط (فيديو وصوت)",
  "الديفات والـ span والـ classes والـ ids",
  "العناصر الدلالية والـ block/inline",
  "الفورمز (Forms)",
  "الخصائص (Attributes)",
  "أسئلة متقدمة وعامة",
  "المحتوى المُضمّن (iframe)"
];

// قائمة المستويات المستخدمة في التصنيف والفلترة
const LEVELS = ["مبتدئ", "متوسط", "متقدم"];

const QUESTIONS = [
  // ================= أساسيات HTML والهيكل الأساسي =================
  {
    id: 1,
    question: "إيه هو HTML؟",
    answer: "HTML اختصار لـ HyperText Markup Language، وهي لغة توصيف (مش لغة برمجة) بتُستخدم لبناء هيكل صفحات الويب عن طريق عناصر (Elements) وعلامات (Tags) بتوضّح للمتصفح كل جزء في الصفحة عبارة عن إيه (عنوان، فقرة، صورة، رابط... إلخ).",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 2,
    question: "إيه هو الفرق بين HTML Element و HTML Tag؟",
    answer: "الـ Tag هو العلامة نفسها زي <code>&lt;p&gt;</code> أو <code>&lt;/p&gt;</code>، أما الـ Element فهو التاج الفاتح + المحتوى + التاج المُقفل مع بعض، يعني <code>&lt;p&gt;نص&lt;/p&gt;</code> بالكامل ده اللي بيتسمى Element.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 3,
    question: "اكتب الهيكل الأساسي (Boilerplate) لأي صفحة HTML.",
    answer: "الهيكل الأساسي بيكون كالتالي:<br><code>&lt;!DOCTYPE html&gt;<br>&lt;html lang=\"ar\"&gt;<br>&lt;head&gt;<br>&nbsp;&nbsp;&lt;meta charset=\"UTF-8\"&gt;<br>&nbsp;&nbsp;&lt;title&gt;عنوان الصفحة&lt;/title&gt;<br>&lt;/head&gt;<br>&lt;body&gt;<br>&nbsp;&nbsp;المحتوى هنا<br>&lt;/body&gt;<br>&lt;/html&gt;</code>",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 4,
    question: "إيه وظيفة <code>&lt;!DOCTYPE html&gt;</code>؟",
    answer: "بيخبر المتصفح إن المستند ده مكتوب بأحدث نسخة من HTML وهي HTML5، عشان المتصفح يعرضه في وضع (Standards Mode) الصحيح بدل ما يشتغل في وضع التوافق القديم (Quirks Mode).",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 5,
    question: "إيه الفرق بين <code>&lt;head&gt;</code> و <code>&lt;body&gt;</code>؟",
    answer: "<code>&lt;head&gt;</code> بيحتوي على معلومات وصفية (Meta Data) عن الصفحة زي العنوان وربط ملفات CSS، وده مبيظهرش للمستخدم في الصفحة نفسها. أما <code>&lt;body&gt;</code> فبيحتوي على كل المحتوى الظاهر فعلياً للمستخدم زي النصوص والصور والروابط.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 6,
    question: "إيه وظيفة الوسم <code>&lt;title&gt;</code>؟",
    answer: "بيحدد العنوان اللي بيظهر في تبويب المتصفح (Browser Tab)، وكمان بيُستخدم كعنوان الصفحة في نتائج محركات البحث زي Google.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 7,
    question: "إيه معنى <code>lang=\"ar\"</code> في وسم <code>&lt;html&gt;</code>؟",
    answer: "بيحدد لغة محتوى الصفحة (هنا العربية)، وده بيساعد محركات البحث وقارئات الشاشة (Screen Readers) وأدوات الترجمة تتعرف على اللغة الصحيحة للمحتوى وتتعامل معاه بشكل مناسب.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 8,
    question: "هل عناصر HTML حساسة لحالة الأحرف (Case Sensitive)؟",
    answer: "لأ، أسماء العناصر في HTML مش حساسة لحالة الأحرف، يعني <code>&lt;DIV&gt;</code> و <code>&lt;div&gt;</code> بيشتغلوا نفس الشغل، لكن المتعارف عليه والأفضل (Best Practice) إنك تكتبهم بحروف صغيرة (lowercase) دايماً.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 9,
    question: "إيه هي العناصر الفارغة (Empty Elements / Void Elements)؟ اذكر مثال.",
    answer: "هي عناصر مالهاش محتوى داخلي ومش محتاجة تاج إغلاق، زي <code>&lt;br&gt;</code> و <code>&lt;img&gt;</code> و <code>&lt;input&gt;</code> و <code>&lt;hr&gt;</code>. ممكن تُكتب <code>&lt;br /&gt;</code> بشكل self-closing لكن ده مش إجباري في HTML5.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متوسط"
  },
  {
    id: 10,
    question: "إزاي تكتب تعليق (Comment) في HTML؟",
    answer: "بتُستخدم الصيغة <code>&lt;!-- التعليق هنا --&gt;</code>، والتعليقات دي مبتظهرش في الصفحة للمستخدم لكن بتفيد المبرمج في توضيح الكود.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 11,
    question: "إيه هو الفرق بين HTML و CSS و JavaScript؟",
    answer: "HTML مسؤولة عن هيكل ومحتوى الصفحة (البناء)، CSS مسؤولة عن الشكل والتنسيق (الألوان والخطوط والمسافات)، أما JavaScript فمسؤولة عن التفاعل والسلوك الديناميكي للصفحة (زي الاستجابة لأحداث المستخدم).",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 12,
    question: "إيه وظيفة وسم <code>&lt;meta charset=\"UTF-8\"&gt;</code>؟",
    answer: "بيحدد ترميز الأحرف المستخدم في الصفحة، و UTF-8 هو الترميز الأشمل لأنه بيدعم كل اللغات تقريباً بما فيها العربية والرموز التعبيرية (Emoji)، وبدونه ممكن تظهر الحروف العربية بشكل غير مفهوم.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 13,
    question: "إيه الفرق بين HTML4 و HTML5؟",
    answer: "HTML5 أضافت عناصر دلالية جديدة (زي <code>&lt;header&gt;</code> و <code>&lt;footer&gt;</code> و <code>&lt;article&gt;</code>)، ودعم مباشر للفيديو والصوت من غير Plugins، وخصائص جديدة للفورمز، وواجهات برمجية جديدة زي Local Storage و Canvas، مع تبسيط كبير في كتابة الـ Doctype.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متوسط"
  },
  {
    id: 14,
    question: "إيه هو DOM؟",
    answer: "DOM اختصار لـ Document Object Model، وهو تمثيل شجري (Tree Structure) لصفحة HTML بيتم إنشاؤه بواسطة المتصفح، بيسمح للغات زي JavaScript إنها توصل لعناصر الصفحة وتعدّل فيها أو تضيف وتحذف عناصر بشكل ديناميكي.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متوسط"
  },
  {
    id: 15,
    question: "إزاي تربط ملف CSS خارجي بصفحة HTML؟",
    answer: "باستخدام وسم <code>&lt;link&gt;</code> جوه الـ <code>&lt;head&gt;</code> بالشكل ده: <code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },

  // ================= العناوين والفقرات والنصوص =================
  {
    id: 16,
    question: "كام مستوى للعناوين في HTML واذكرهم؟",
    answer: "فيه 6 مستويات من <code>&lt;h1&gt;</code> (الأهم والأكبر) لحد <code>&lt;h6&gt;</code> (الأقل أهمية والأصغر)، وبيُنصح إنك تستخدم <code>&lt;h1&gt;</code> مرة واحدة بس في الصفحة كعنوان رئيسي.",
    topic: "العناوين والفقرات والنصوص",
    level: "مبتدئ"
  },
  {
    id: 17,
    question: "ليه مهم نستخدم العناوين بترتيبها الصحيح (h1 بعدها h2 وهكذا) ومنقفزش من h1 لـ h4 مباشرة؟",
    answer: "عشان الترتيب الهرمي الصحيح للعناوين بيحسّن الوصولية (Accessibility) لمستخدمي قارئات الشاشة، وكمان بيساعد محركات البحث (SEO) تفهم هيكل ومحتوى الصفحة بشكل أفضل.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 18,
    question: "إيه وظيفة وسم <code>&lt;p&gt;</code>؟",
    answer: "بيُستخدم لتعريف فقرة نصية (Paragraph)، والمتصفح بيضيف تلقائياً مسافة (Margin) فوق وتحت كل فقرة.",
    topic: "العناوين والفقرات والنصوص",
    level: "مبتدئ"
  },
  {
    id: 19,
    question: "إيه الفرق بين <code>&lt;br&gt;</code> و <code>&lt;p&gt;</code>؟",
    answer: "<code>&lt;br&gt;</code> بيعمل كسر سطر (Line Break) بسيط جوه نفس الفقرة من غير ما يضيف أي مسافات، أما <code>&lt;p&gt;</code> فبيُنشئ فقرة جديدة كاملة وبيضيف مسافات (Margins) قبلها وبعدها تلقائياً.",
    topic: "العناوين والفقرات والنصوص",
    level: "مبتدئ"
  },
  {
    id: 20,
    question: "إيه وظيفة <code>&lt;strong&gt;</code> و <code>&lt;em&gt;</code>؟",
    answer: "<code>&lt;strong&gt;</code> بيدل على أهمية النص وبيعرضه Bold (سميك)، و <code>&lt;em&gt;</code> بيدل على التشديد (Emphasis) وبيعرضه Italic (مائل). الفرق عن <code>&lt;b&gt;</code> و <code>&lt;i&gt;</code> إن الأولانيين ليهم معنى دلالي (Semantic) للمعنى مش بس شكل بصري.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 21,
    question: "إيه الفرق بين <code>&lt;strong&gt;</code> و <code>&lt;b&gt;</code>؟",
    answer: "<code>&lt;strong&gt;</code> عنصر دلالي (Semantic) معناه إن النص ده مهم فعلاً، وقارئ الشاشة بيقرأه بنبرة مختلفة. أما <code>&lt;b&gt;</code> فبيعمل نفس التأثير البصري (Bold) بس من غير أي معنى دلالي، يعني بس تنسيق شكلي.",
    topic: "العناوين والفقرات والنصوص",
    level: "متقدم"
  },
  {
    id: 22,
    question: "إزاي تكتب نص كمؤشر لكود برمجي في HTML؟",
    answer: "باستخدام وسم <code>&lt;code&gt;</code>، وبيُستخدم عادة جوه <code>&lt;pre&gt;</code> لو عايز تحافظ على التنسيق والمسافات زي ما هي.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 23,
    question: "إيه وظيفة وسم <code>&lt;pre&gt;</code>؟",
    answer: "بيحافظ على التنسيق الأصلي للنص زي ما هو مكتوب (المسافات وكسور الأسطر)، بعكس باقي HTML اللي بيتجاهل المسافات الزيادة تلقائياً.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 24,
    question: "إيه وظيفة <code>&lt;blockquote&gt;</code>؟",
    answer: "بيُستخدم لعرض اقتباس طويل (Quotation) من مصدر خارجي، والمتصفح غالباً بيعرضه بمسافة بادئة (Indentation) من الجهتين.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 25,
    question: "إيه الفرق بين <code>&lt;blockquote&gt;</code> و <code>&lt;q&gt;</code>؟",
    answer: "<code>&lt;blockquote&gt;</code> بيُستخدم لاقتباس طويل بيأخذ سطر أو فقرة كاملة (عنصر Block)، أما <code>&lt;q&gt;</code> فبيُستخدم لاقتباس قصير جوه السطر (Inline) والمتصفح بيحطه تلقائياً بين علامتي تنصيص.",
    topic: "العناوين والفقرات والنصوص",
    level: "متقدم"
  },
  {
    id: 26,
    question: "إزاي تكتب نص مشطوب (Strikethrough) في HTML؟",
    answer: "باستخدام وسم <code>&lt;del&gt;</code> اللي بيدل على إن الجزء ده اتشال أو اتحذف من المستند (زي في تتبع التعديلات)، أو <code>&lt;s&gt;</code> اللي بيدل بس على إن النص بقى مش صحيح أو مش مرتبط بالموضوع.",
    topic: "العناوين والفقرات والنصوص",
    level: "متقدم"
  },
  {
    id: 27,
    question: "إيه وظيفة <code>&lt;mark&gt;</code>؟",
    answer: "بيُستخدم لتظليل أو تمييز جزء من النص (بيظهر بخلفية صفراء افتراضياً)، زي ما بيحصل لما تسلط الضوء على نتيجة بحث معينة جوه النص.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 28,
    question: "إيه الفرق بين <code>&lt;sub&gt;</code> و <code>&lt;sup&gt;</code>؟",
    answer: "<code>&lt;sub&gt;</code> بيعرض النص Subscript (منخفض عن السطر) زي في المعادلات الكيميائية H<sub>2</sub>O، و <code>&lt;sup&gt;</code> بيعرض النص Superscript (مرتفع عن السطر) زي في الأسس الرياضية x<sup>2</sup>.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 29,
    question: "إزاي تضيف خط فاصل أفقي بين محتوى الصفحة؟",
    answer: "باستخدام وسم <code>&lt;hr&gt;</code>، وهو عنصر فارغ (Empty Element) بيرسم خط أفقي وبيدل دلالياً على تغيير في الموضوع.",
    topic: "العناوين والفقرات والنصوص",
    level: "مبتدئ"
  },
  {
    id: 30,
    question: "إيه وظيفة <code>&lt;abbr&gt;</code>؟",
    answer: "بيُستخدم لتعريف اختصار أو كلمة مختصرة، مع إمكانية إضافة الشرح الكامل ليها عن طريق خاصية <code>title</code>، وبيظهر الشرح ده كـ Tooltip لما تمرر الماوس فوق الاختصار.",
    topic: "العناوين والفقرات والنصوص",
    level: "متقدم"
  },

  // ================= القوائم والصور والروابط =================
  {
    id: 31,
    question: "إيه الفرق بين <code>&lt;ul&gt;</code> و <code>&lt;ol&gt;</code>؟",
    answer: "<code>&lt;ul&gt;</code> (Unordered List) قائمة غير مرقمة بتظهر عناصرها بنقاط (Bullets)، أما <code>&lt;ol&gt;</code> (Ordered List) فقائمة مرقمة بتظهر عناصرها بأرقام مرتبة تلقائياً.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 32,
    question: "إزاي تعرّف عنصر جوه قائمة؟",
    answer: "باستخدام وسم <code>&lt;li&gt;</code> (List Item) جوه <code>&lt;ul&gt;</code> أو <code>&lt;ol&gt;</code>، وكل <code>&lt;li&gt;</code> بيمثل عنصر واحد في القائمة.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 33,
    question: "إيه وظيفة <code>&lt;dl&gt;</code> و <code>&lt;dt&gt;</code> و <code>&lt;dd&gt;</code>؟",
    answer: "دول بيُستخدموا لعمل قائمة تعريفات (Description List): <code>&lt;dl&gt;</code> الحاوية الرئيسية، <code>&lt;dt&gt;</code> المصطلح (Term)، <code>&lt;dd&gt;</code> شرح أو تعريف المصطلح ده.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 34,
    question: "إزاي تعمل قائمة متداخلة (Nested List)؟",
    answer: "بتحط وسم <code>&lt;ul&gt;</code> أو <code>&lt;ol&gt;</code> جديد جوه عنصر <code>&lt;li&gt;</code> موجود في القائمة الرئيسية، وده بيسمح بعمل قوائم فرعية جوه بعض.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 35,
    question: "إزاي تضيف صورة في صفحة HTML، واكتب مثال؟",
    answer: "باستخدام وسم <code>&lt;img&gt;</code> مع خاصية <code>src</code> لتحديد مصدر الصورة و <code>alt</code> لوصفها، مثال: <code>&lt;img src=\"logo.png\" alt=\"شعار الشركة\"&gt;</code>.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 36,
    question: "إيه أهمية خاصية <code>alt</code> في وسم <code>&lt;img&gt;</code>؟",
    answer: "بتوفر نص بديل يظهر لو الصورة متحملتش، وبيقرأه قارئ الشاشة لذوي الإعاقة البصرية، وكمان محركات البحث بتستخدمه عشان تفهم محتوى الصورة (مهم جداً للـ SEO والـ Accessibility).",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 37,
    question: "إزاي تحدد عرض وارتفاع الصورة في HTML؟",
    answer: "باستخدام خاصيتي <code>width</code> و <code>height</code> مثال: <code>&lt;img src=\"pic.jpg\" alt=\"وصف\" width=\"300\" height=\"200\"&gt;</code>، وده بيفيد في تقليل الـ Layout Shift أثناء تحميل الصفحة.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 38,
    question: "إزاي تعمل رابط (Hyperlink) في HTML؟",
    answer: "باستخدام وسم <code>&lt;a&gt;</code> مع خاصية <code>href</code> اللي بتحدد الوجهة، مثال: <code>&lt;a href=\"https://example.com\"&gt;زور الموقع&lt;/a&gt;</code>.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 39,
    question: "إزاي تخلي الرابط يفتح في تبويب جديد؟",
    answer: "بإضافة خاصية <code>target=\"_blank\"</code> لوسم <code>&lt;a&gt;</code>. ومن الأفضل إضافة <code>rel=\"noopener noreferrer\"</code> معاها لأسباب أمنية تتعلق بحماية الصفحة الأصلية.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 40,
    question: "إزاي تعمل رابط يوصل لإيميل مباشرة؟",
    answer: "باستخدام <code>mailto:</code> جوه خاصية href، مثال: <code>&lt;a href=\"mailto:test@example.com\"&gt;راسلنا&lt;/a&gt;</code>، وده بيفتح برنامج البريد الافتراضي عند الضغط عليه.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 41,
    question: "إزاي تعمل رابط للانتقال لجزء معين في نفس الصفحة (Anchor Link)؟",
    answer: "أولاً تحدد id للعنصر المستهدف زي <code>&lt;h2 id=\"section1\"&gt;</code>، بعدين تعمل رابط بيشاور عليه بـ <code>&lt;a href=\"#section1\"&gt;اذهب للقسم&lt;/a&gt;</code>.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 42,
    question: "إيه الفرق بين الروابط النسبية (Relative) والمطلقة (Absolute)؟",
    answer: "الرابط المطلق بيحتوي على العنوان الكامل زي <code>https://example.com/page.html</code>، أما النسبي فبيكون مسار بالنسبة لمكان الملف الحالي زي <code>page.html</code> أو <code>../images/logo.png</code>.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 43,
    question: "إيه وظيفة وسم <code>&lt;picture&gt;</code>؟",
    answer: "بيسمح بعرض صور مختلفة حسب حجم الشاشة أو نوع الملف المدعوم، عن طريق عدة عناصر <code>&lt;source&gt;</code> بداخله وعنصر <code>&lt;img&gt;</code> احتياطي (Fallback)، وده مفيد جداً في التصميم المتجاوب (Responsive Images).",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 44,
    question: "إزاي تخلي الصورة نفسها رابط قابل للضغط؟",
    answer: "بتحط وسم <code>&lt;img&gt;</code> جوه وسم <code>&lt;a&gt;</code>، مثال: <code>&lt;a href=\"home.html\"&gt;&lt;img src=\"logo.png\" alt=\"الرئيسية\"&gt;&lt;/a&gt;</code>.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 45,
    question: "إيه هو Image Map ووظيفته؟",
    answer: "خاصية بتسمح بتقسيم صورة واحدة لمناطق قابلة للضغط، كل منطقة برابط مختلف، وده بيتعمل باستخدام <code>&lt;map&gt;</code> و <code>&lt;area&gt;</code> مع خاصية <code>usemap</code> في وسم <code>&lt;img&gt;</code>.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },

  // ================= الجداول =================
  {
    id: 46,
    question: "إزاي تعمل جدول بسيط في HTML؟",
    answer: "بتستخدم <code>&lt;table&gt;</code> كحاوية رئيسية، وجواها <code>&lt;tr&gt;</code> لكل صف، وجوه كل صف <code>&lt;td&gt;</code> لكل خلية بيانات.",
    topic: "الجداول",
    level: "مبتدئ"
  },
  {
    id: 47,
    question: "إيه الفرق بين <code>&lt;td&gt;</code> و <code>&lt;th&gt;</code>؟",
    answer: "<code>&lt;td&gt;</code> (Table Data) بتمثل خلية بيانات عادية، أما <code>&lt;th&gt;</code> (Table Header) فبتمثل خلية عنوان، وبتظهر افتراضياً Bold ومتمركزة، ومهمة دلالياً لربط العنوان بالبيانات (مفيدة جداً للـ Accessibility).",
    topic: "الجداول",
    level: "مبتدئ"
  },
  {
    id: 48,
    question: "إيه وظيفة <code>&lt;thead&gt;</code> و <code>&lt;tbody&gt;</code> و <code>&lt;tfoot&gt;</code>؟",
    answer: "بيُستخدموا لتقسيم الجدول دلالياً لثلاث أجزاء: <code>&lt;thead&gt;</code> لصف العناوين، <code>&lt;tbody&gt;</code> لجسم البيانات الرئيسي، <code>&lt;tfoot&gt;</code> لصف التذييل (زي الإجمالي مثلاً).",
    topic: "الجداول",
    level: "متوسط"
  },
  {
    id: 49,
    question: "إزاي تدمج خليتين أفقياً في نفس الصف؟",
    answer: "باستخدام خاصية <code>colspan</code> على وسم <code>&lt;td&gt;</code> أو <code>&lt;th&gt;</code> وتحديد عدد الأعمدة اللي عايز تدمجها، مثال: <code>&lt;td colspan=\"2\"&gt;نص&lt;/td&gt;</code>.",
    topic: "الجداول",
    level: "متوسط"
  },
  {
    id: 50,
    question: "إزاي تدمج خليتين رأسياً عبر أكتر من صف؟",
    answer: "باستخدام خاصية <code>rowspan</code> على وسم <code>&lt;td&gt;</code> أو <code>&lt;th&gt;</code>، مثال: <code>&lt;td rowspan=\"3\"&gt;نص&lt;/td&gt;</code>، وده بيخلي الخلية تمتد عبر 3 صفوف.",
    topic: "الجداول",
    level: "متوسط"
  },
  {
    id: 51,
    question: "إزاي تضيف عنوان (Title) للجدول؟",
    answer: "باستخدام وسم <code>&lt;caption&gt;</code> مباشرة جوه <code>&lt;table&gt;</code>، وده أفضل من عمل عنوان خارج الجدول لأنه مرتبط دلالياً بيه.",
    topic: "الجداول",
    level: "متوسط"
  },
  {
    id: 52,
    question: "ليه استخدام الجداول لتنسيق الصفحة (Layout Tables) بقى ممارسة غير محبذة؟",
    answer: "لأن الجداول اتعملت أصلاً لعرض البيانات المنظمة (زي الأرقام والقوائم)، مش للتحكم في شكل الصفحة العام، واستخدامها للتنسيق بيعقّد الكود، بيضر بالـ Accessibility، ومش متجاوب. البديل الصحيح هو CSS (زي Flexbox و Grid).",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 53,
    question: "إزاي تربط خلية بيانات بعنوان معين لأغراض الوصولية؟",
    answer: "بتديله id للـ <code>&lt;th&gt;</code> وتستخدم خاصية <code>headers</code> في الـ <code>&lt;td&gt;</code> المرتبطة بيه، وده بيساعد قارئات الشاشة تربط كل خلية بالعنوان المناسب ليها خصوصاً في الجداول المعقدة.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 54,
    question: "إيه خاصية <code>scope</code> في وسم <code>&lt;th&gt;</code>؟",
    answer: "بتحدد إذا كان العنوان بتاع صف (<code>scope=\"row\"</code>) أو عمود (<code>scope=\"col\"</code>)، وده بيساعد قارئات الشاشة توضح للمستخدم العنوان المرتبط بكل خلية.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 55,
    question: "اكتب مثال لجدول بسيط فيه صف عناوين وصف بيانات واحد.",
    answer: "الكود بيكون: <code>&lt;table&gt;<br>&nbsp;&nbsp;&lt;tr&gt;&lt;th&gt;الاسم&lt;/th&gt;&lt;th&gt;العمر&lt;/th&gt;&lt;/tr&gt;<br>&nbsp;&nbsp;&lt;tr&gt;&lt;td&gt;أحمد&lt;/td&gt;&lt;td&gt;25&lt;/td&gt;&lt;/tr&gt;<br>&lt;/table&gt;</code>",
    topic: "الجداول",
    level: "مبتدئ"
  },

  // ================= الوسائط (فيديو وصوت) =================
  {
    id: 56,
    question: "إزاي تضيف فيديو في صفحة HTML5؟",
    answer: "باستخدام وسم <code>&lt;video&gt;</code> مع خاصية <code>src</code> أو عنصر <code>&lt;source&gt;</code> بداخله، مثال: <code>&lt;video src=\"movie.mp4\" controls&gt;&lt;/video&gt;</code>.",
    topic: "الوسائط (فيديو وصوت)",
    level: "مبتدئ"
  },
  {
    id: 57,
    question: "إيه وظيفة خاصية <code>controls</code> في وسم <code>&lt;video&gt;</code>؟",
    answer: "بتظهر أدوات التحكم الافتراضية بتاعة المتصفح (تشغيل، إيقاف، مستوى الصوت، شريط التقدم) للمستخدم عشان يتحكم في الفيديو.",
    topic: "الوسائط (فيديو وصوت)",
    level: "مبتدئ"
  },
  {
    id: 58,
    question: "إزاي تضيف صوت في صفحة HTML؟",
    answer: "باستخدام وسم <code>&lt;audio&gt;</code>، مثال: <code>&lt;audio src=\"song.mp3\" controls&gt;&lt;/audio&gt;</code>، ونفس فكرة الفيديو تماماً.",
    topic: "الوسائط (فيديو وصوت)",
    level: "مبتدئ"
  },
  {
    id: 59,
    question: "ليه بنستخدم أكتر من <code>&lt;source&gt;</code> جوه وسم <code>&lt;video&gt;</code>؟",
    answer: "عشان نوفر نفس الفيديو بصيغ مختلفة (زي mp4 و webm)، والمتصفح بيختار أول صيغة يقدر يشغلها، وده بيضمن التوافق مع أكبر عدد من المتصفحات.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متوسط"
  },
  {
    id: 60,
    question: "إيه وظيفة خاصية <code>autoplay</code> وإيه مشاكلها؟",
    answer: "بتخلي الفيديو أو الصوت يشتغل تلقائياً بمجرد تحميل الصفحة. المشكلة إن أغلب المتصفحات الحديثة بتمنع التشغيل التلقائي بصوت (لازم يكون مصحوب بـ <code>muted</code>) لأنه بيضايق المستخدم ويستهلك بيانات من غير إذنه.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متوسط"
  },
  {
    id: 61,
    question: "إيه وظيفة خاصية <code>loop</code> في وسائط الفيديو والصوت؟",
    answer: "بتخلي الفيديو أو الصوت يعيد تشغيل نفسه تلقائياً بشكل متكرر لما يوصل للنهاية.",
    topic: "الوسائط (فيديو وصوت)",
    level: "مبتدئ"
  },
  {
    id: 62,
    question: "إيه وظيفة عنصر <code>&lt;track&gt;</code> جوه <code>&lt;video&gt;</code>؟",
    answer: "بيُستخدم لإضافة ترجمة نصية (Subtitles) أو تعليقات توضيحية (Captions) للفيديو، وده مهم جداً للوصولية لذوي الإعاقة السمعية.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متقدم"
  },
  {
    id: 63,
    question: "إيه الفرق بين خاصية <code>muted</code> و <code>controls</code>؟",
    answer: "<code>muted</code> بتخلي الصوت مقفول من البداية، أما <code>controls</code> فبتظهر شريط التحكم اللي المستخدم يقدر يتحكم بيه في الصوت والتشغيل، وهما مستقلين عن بعض.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متوسط"
  },
  {
    id: 64,
    question: "إزاي تحدد صورة تظهر قبل تشغيل الفيديو (Poster)؟",
    answer: "باستخدام خاصية <code>poster</code> في وسم <code>&lt;video&gt;</code>، مثال: <code>&lt;video poster=\"thumbnail.jpg\" controls&gt;&lt;/video&gt;</code>.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متوسط"
  },
  {
    id: 65,
    question: "إيه اللي بيحصل لو المتصفح مبيدعمش وسم <code>&lt;video&gt;</code>؟",
    answer: "بيتم عرض أي محتوى بديل مكتوب جوه الوسم بين <code>&lt;video&gt;</code> و <code>&lt;/video&gt;</code>، زي رسالة نصية أو رابط تحميل الفيديو مباشرة.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متقدم"
  },

  // ================= الديفات والـ span والـ classes والـ ids =================
  {
    id: 66,
    question: "إيه وظيفة وسم <code>&lt;div&gt;</code>؟",
    answer: "عنصر Block عام مالوش أي معنى دلالي، بيُستخدم كحاوية (Container) لتجميع عناصر تانية مع بعض عشان نطبق عليها تنسيق أو تحكم واحد بـ CSS أو JavaScript.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "مبتدئ"
  },
  {
    id: 67,
    question: "إيه وظيفة وسم <code>&lt;span&gt;</code>؟",
    answer: "عنصر Inline عام مالوش معنى دلالي، بيُستخدم لتنسيق جزء صغير من النص جوه السطر (زي كلمة واحدة) من غير ما يعمل كسر سطر جديد.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "مبتدئ"
  },
  {
    id: 68,
    question: "إيه الفرق بين <code>&lt;div&gt;</code> و <code>&lt;span&gt;</code>؟",
    answer: "<code>&lt;div&gt;</code> عنصر Block بياخد السطر كله وبيُستخدم لتجميع عناصر كبيرة، أما <code>&lt;span&gt;</code> فعنصر Inline بياخد بس المساحة اللي محتواه محتاجها وبيُستخدم لتنسيق جزء بسيط جوه السطر.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "مبتدئ"
  },
  {
    id: 69,
    question: "إيه الفرق بين خاصية <code>class</code> و <code>id</code>؟",
    answer: "<code>class</code> ممكن تتكرر على أكتر من عنصر في نفس الصفحة وبتُستخدم لتنسيق مجموعة عناصر بنفس الطريقة، أما <code>id</code> فلازم يكون فريد (Unique) ومايتكررش، وبيُستخدم عادة لتحديد عنصر واحد بالذات.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "مبتدئ"
  },
  {
    id: 70,
    question: "إزاي تضيف أكتر من class لنفس العنصر؟",
    answer: "بتكتبهم جوه نفس خاصية class مفصولين بمسافة، مثال: <code>&lt;div class=\"card active large\"&gt;&lt;/div&gt;</code>.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "مبتدئ"
  },
  {
    id: 71,
    question: "إيه أهمية استخدام class و id في الربط مع CSS و JavaScript؟",
    answer: "بيسمحوا باستهداف عناصر معينة بدقة: في CSS بنستخدم <code>.className</code> أو <code>#idName</code> عشان نطبق تنسيق، وفي JavaScript بنستخدم <code>getElementById</code> أو <code>getElementsByClassName</code> أو <code>querySelector</code> عشان نتحكم في العنصر.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متوسط"
  },
  {
    id: 72,
    question: "هل ممكن نستخدم نفس قيمة الـ id في أكتر من عنصر في نفس الصفحة؟",
    answer: "لأ، مفروض إن قيمة الـ id تكون فريدة ومتكررش في نفس الصفحة، لأن الهدف منها إنها تحدد عنصر واحد بس بشكل قاطع، وتكرارها بيسبب مشاكل غير متوقعة في CSS و JavaScript.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متوسط"
  },
  {
    id: 73,
    question: "إمتى تفضّل تستخدم <code>&lt;div&gt;</code> بدل عنصر دلالي زي <code>&lt;section&gt;</code>؟",
    answer: "لما تكون الحاوية للتجميع البصري أو التنظيمي بس مالهاش معنى دلالي واضح في هيكل المستند (زي wrapper عام لتنسيق CSS)، أما لو المحتوى ليه معنى واضح (قسم مستقل، مقال، ملاحة) فالأفضل تستخدم العنصر الدلالي المناسب.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متوسط"
  },
  {
    id: 74,
    question: "إزاي تستهدف عنصر بمعرف id معين باستخدام CSS؟",
    answer: "باستخدام علامة الـ hash قبل اسم الـ id، مثال: لو عندك <code>&lt;div id=\"header\"&gt;</code>، هتستهدفه في CSS بـ <code>#header { ... }</code>.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "مبتدئ"
  },
  {
    id: 75,
    question: "إزاي تستهدف كل العناصر اللي عندها class معين باستخدام CSS؟",
    answer: "باستخدام النقطة قبل اسم الـ class، مثال: لو عندك عناصر بـ <code>class=\"card\"</code>، هتستهدفهم في CSS بـ <code>.card { ... }</code>.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "مبتدئ"
  },

  // ================= العناصر الدلالية والـ block/inline =================
  {
    id: 76,
    question: "إيه معنى Semantic Elements (العناصر الدلالية)؟",
    answer: "هي عناصر بتوصّف معنى واضح لمحتواها للمتصفح والمطور وقارئات الشاشة، زي <code>&lt;header&gt;</code> و <code>&lt;footer&gt;</code> و <code>&lt;article&gt;</code>، بعكس <code>&lt;div&gt;</code> اللي معناش أي معنى.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 77,
    question: "ليه استخدام العناصر الدلالية أفضل من الاعتماد الكامل على <code>&lt;div&gt;</code>؟",
    answer: "بتحسّن الـ SEO لأن محركات البحث بتفهم أهمية كل جزء في الصفحة، وبتحسّن الـ Accessibility لأن قارئات الشاشة بتقدر تتنقل بسهولة بين الأقسام، وكمان بتخلي الكود أوضح وأسهل في الصيانة للمبرمجين.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 78,
    question: "إيه وظيفة <code>&lt;header&gt;</code>؟",
    answer: "بيمثل الجزء العلوي التمهيدي من صفحة أو قسم، وغالباً بيحتوي على الشعار والعنوان الرئيسي وأحياناً قائمة التنقل.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 79,
    question: "إيه وظيفة <code>&lt;footer&gt;</code>؟",
    answer: "بيمثل تذييل الصفحة أو القسم، وعادة بيحتوي على معلومات زي حقوق النشر وروابط تواصل وسياسة الخصوصية.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 80,
    question: "إيه وظيفة <code>&lt;nav&gt;</code>؟",
    answer: "بيُستخدم لتحديد مجموعة روابط التنقل الرئيسية في الموقع (زي القائمة العلوية)، وقارئات الشاشة بتتعرف عليه كقسم تنقل منفصل عن باقي المحتوى.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 81,
    question: "إيه الفرق بين <code>&lt;section&gt;</code> و <code>&lt;article&gt;</code>؟",
    answer: "<code>&lt;article&gt;</code> بيمثل محتوى مستقل بذاته وممكن يتفهم لوحده حتى لو اتنقل لمكان تاني (زي بوست أو خبر)، أما <code>&lt;section&gt;</code> فبيمثل قسم منطقي من الصفحة مرتبط بموضوع عام لكن مش بالضرورة مستقل بذاته.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 82,
    question: "إيه وظيفة <code>&lt;aside&gt;</code>؟",
    answer: "بيمثل محتوى جانبي غير مرتبط بشكل مباشر بالمحتوى الرئيسي، زي الشريط الجانبي (Sidebar) أو إعلانات أو معلومات إضافية.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 83,
    question: "إيه وظيفة <code>&lt;main&gt;</code>؟",
    answer: "بيحدد المحتوى الرئيسي والفريد للصفحة، ومفروض يُستخدم مرة واحدة بس في كل صفحة، ومبيشملش محتوى متكرر زي الـ header والـ footer والـ navigation.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 84,
    question: "إيه هو الفرق بين Block-level Elements و Inline Elements؟",
    answer: "عناصر الـ Block (زي <code>&lt;div&gt;</code> و <code>&lt;p&gt;</code> و <code>&lt;h1&gt;</code>) بتاخد عرض السطر كله وبتبدأ في سطر جديد، وتقدر تحدد لها width وheight. أما عناصر الـ Inline (زي <code>&lt;span&gt;</code> و <code>&lt;a&gt;</code>) فبتاخد بس المساحة اللي محتواها محتاجها وبتفضل في نفس السطر.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 85,
    question: "اذكر أمثلة لعناصر Block وعناصر Inline.",
    answer: "أمثلة Block: <code>&lt;div&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;h1&gt;-&lt;h6&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;table&gt;</code>. أمثلة Inline: <code>&lt;span&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;img&gt;</code>.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "مبتدئ"
  },
  {
    id: 86,
    question: "إيه وظيفة <code>&lt;figure&gt;</code> و <code>&lt;figcaption&gt;</code>؟",
    answer: "<code>&lt;figure&gt;</code> بيغلف محتوى مستقل زي صورة أو رسم بياني، و <code>&lt;figcaption&gt;</code> بيضيف له وصف أو تعليق توضيحي، وده بيربط الصورة بشرحها دلالياً.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 87,
    question: "إيه وظيفة <code>&lt;time&gt;</code>؟",
    answer: "بيُستخدم لعرض تاريخ أو وقت بشكل مفهوم للآلة (Machine-readable) عن طريق خاصية <code>datetime</code>، مثال: <code>&lt;time datetime=\"2026-08-15\"&gt;15 أغسطس 2026&lt;/time&gt;</code>.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 88,
    question: "هل ممكن نغيّر عنصر Block لـ Inline أو العكس؟",
    answer: "أيوه، عن طريق خاصية <code>display</code> في CSS، زي <code>display: inline;</code> أو <code>display: block;</code> أو <code>display: inline-block;</code> اللي بتجمع مميزات النوعين.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },

  // ================= الفورمز (Forms) =================
  {
    id: 89,
    question: "إيه وظيفة وسم <code>&lt;form&gt;</code>؟",
    answer: "بيمثل نموذج (استمارة) بيجمع بيانات المستخدم عن طريق عناصر إدخال مختلفة، وبيتم إرسال البيانات دي لسيرفر معين عن طريق خاصيتي <code>action</code> و <code>method</code>.",
    topic: "الفورمز (Forms)",
    level: "مبتدئ"
  },
  {
    id: 90,
    question: "إيه الفرق بين <code>method=\"GET\"</code> و <code>method=\"POST\"</code>؟",
    answer: "<code>GET</code> بيبعت البيانات ظاهرة في الـ URL وده مناسب للبحث ومش آمن للبيانات الحساسة، أما <code>POST</code> فبيبعت البيانات مخفية جوه جسم الطلب (Request Body) وده أنسب للبيانات الحساسة زي كلمات المرور وبيانات التسجيل.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 91,
    question: "إيه وظيفة وسم <code>&lt;input&gt;</code> وإيه أهم خاصية بتحدد نوعه؟",
    answer: "بيُستخدم لإنشاء حقل إدخال بيانات، وأهم خاصية ليه هي <code>type</code> اللي بتحدد نوعه زي text أو email أو password أو number أو date.",
    topic: "الفورمز (Forms)",
    level: "مبتدئ"
  },
  {
    id: 92,
    question: "اذكر 5 أنواع مختلفة لخاصية <code>type</code> في <code>&lt;input&gt;</code>.",
    answer: "من أشهر الأنواع: <code>text</code> لنص عادي، <code>email</code> للبريد الإلكتروني مع تحقق تلقائي، <code>password</code> لإخفاء المدخلات، <code>number</code> للأرقام، <code>checkbox</code> لاختيار متعدد، <code>radio</code> لاختيار واحد من مجموعة، و <code>date</code> لاختيار تاريخ.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 93,
    question: "إيه أهمية وسم <code>&lt;label&gt;</code> وإزاي تربطه بحقل الإدخال؟",
    answer: "بيوضّح للمستخدم وصف حقل الإدخال، وبيتحسّن الـ Accessibility والاستخدام لأن الضغط على الـ label بيوديك مباشرة لحقل الإدخال المرتبط بيه. الربط بيتم عن طريق خاصية <code>for</code> في الـ label اللي لازم تساوي قيمة <code>id</code> بتاعة الـ input.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 94,
    question: "إيه الفرق بين <code>&lt;input type=\"radio\"&gt;</code> و <code>&lt;input type=\"checkbox\"&gt;</code>؟",
    answer: "الـ Radio Button بيسمح باختيار خيار واحد فقط من مجموعة خيارات (بشرط يشتركوا في نفس قيمة <code>name</code>)، أما الـ Checkbox فبيسمح باختيار أكتر من خيار في نفس الوقت بشكل مستقل.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 95,
    question: "إيه وظيفة وسم <code>&lt;select&gt;</code> و <code>&lt;option&gt;</code>؟",
    answer: "<code>&lt;select&gt;</code> بيعمل قائمة منسدلة (Dropdown)، وكل <code>&lt;option&gt;</code> جواها بيمثل خيار من الخيارات المتاحة للمستخدم يختار منها.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 96,
    question: "إيه وظيفة وسم <code>&lt;textarea&gt;</code>؟",
    answer: "بيُستخدم لإنشاء حقل إدخال نص طويل متعدد الأسطر، بعكس <code>&lt;input type=\"text\"&gt;</code> اللي بيقبل سطر واحد بس.",
    topic: "الفورمز (Forms)",
    level: "مبتدئ"
  },
  {
    id: 97,
    question: "إيه وظيفة خاصية <code>required</code> و <code>placeholder</code>؟",
    answer: "<code>required</code> بتخلي المتصفح يمنع إرسال الفورم لو الحقل ده فاضي (تحقق أساسي من جهة العميل). <code>placeholder</code> بتعرض نص إرشادي شفاف جوه الحقل بيختفي بمجرد ما المستخدم يكتب فيه.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 98,
    question: "إيه الفرق بين زرار <code>type=\"submit\"</code> و <code>type=\"button\"</code> و <code>type=\"reset\"</code>؟",
    answer: "<code>submit</code> بيرسل بيانات الفورم للسيرفر، <code>reset</code> بيمسح كل البيانات المدخلة ويرجعها للحالة الافتراضية، أما <code>button</code> فزرار عادي مالوش سلوك تلقائي وبيحتاج JavaScript عشان يعمل حاجة.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 99,
    question: "إيه وظيفة <code>&lt;fieldset&gt;</code> و <code>&lt;legend&gt;</code>؟",
    answer: "<code>&lt;fieldset&gt;</code> بيجمع مجموعة عناصر مرتبطة في الفورم جوه إطار واحد، و <code>&lt;legend&gt;</code> بيديله عنوان توضيحي، وده مفيد لتقسيم فورم كبير لأقسام منطقية.",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  },
  {
    id: 100,
    question: "إيه وظيفة خاصية <code>name</code> في عناصر الفورم؟",
    answer: "بتحدد اسم الحقل اللي هيتبعت بيه للسيرفر ضمن بيانات الفورم، ولازم كل حقل يبقاله <code>name</code> فريد (أو مشترك في حالة الـ radio buttons) عشان السيرفر يقدر يستقبل ويحدد كل قيمة صح.",
    topic: "الفورمز (Forms)",
    level: "مبتدئ"
  },

  // ==========================================================
  // الدفعة الثانية من الأسئلة (101 - 200)
  // ==========================================================

  // ================= أساسيات HTML والهيكل الأساسي (تابع) =================
  {
    id: 101,
    question: "إيه وظيفة meta viewport وليه مهم في التصميم المتجاوب؟",
    answer: "بيتحكم في طريقة عرض الصفحة على شاشات الموبايل، وبيُكتب غالباً بالشكل: <code>&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;</code>. من غيره المتصفح بيعرض الصفحة بعرض شاشة كمبيوتر افتراضي (حوالي 980px) وده بيخلي التصميم يظهر مصغّر وغير قابل للاستخدام على الموبايل.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 102,
    question: "إيه وظيفة meta description ولية مهمة للـ SEO؟",
    answer: "بتوفر وصف مختصر لمحتوى الصفحة، وغالباً محركات البحث زي Google بتعرضه تحت عنوان الصفحة في نتائج البحث، فوصف جذاب وواضح بيزوّد نسبة الضغط على الرابط (CTR). مثال: <code>&lt;meta name=\"description\" content=\"مرجع شامل لأسئلة HTML...\"&gt;</code>.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متوسط"
  },
  {
    id: 103,
    question: "هل meta keywords لسه مهمة للـ SEO في الوقت الحالي؟",
    answer: "لأ، محركات البحث الكبرى زي Google توقفت عن الاعتماد على وسم <code>&lt;meta name=\"keywords\"&gt;</code> من سنين بسبب إساءة استخدامه، والتركيز دلوقتي بقى على جودة المحتوى ووصف الصفحة الحقيقي بدل حشو الكلمات المفتاحية.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متوسط"
  },
  {
    id: 104,
    question: "إيه وظيفة meta robots؟",
    answer: "بتوجّه محركات البحث تتعامل مع الصفحة إزاي، مثال: <code>&lt;meta name=\"robots\" content=\"noindex, nofollow\"&gt;</code> بتمنع فهرسة الصفحة ومنع تتبع الروابط اللي فيها، وده مفيد لصفحات زي لوحة التحكم اللي مش عايزها تظهر في نتائج البحث.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متقدم"
  },
  {
    id: 105,
    question: "إزاي تضيف أيقونة (Favicon) لموقعك؟",
    answer: "باستخدام وسم <code>&lt;link&gt;</code> جوه الـ head، مثال: <code>&lt;link rel=\"icon\" type=\"image/png\" href=\"favicon.png\"&gt;</code>، وهي الأيقونة الصغيرة اللي بتظهر في تبويب المتصفح جنب عنوان الصفحة.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 106,
    question: "إيه وظيفة وسم <code>&lt;base&gt;</code>؟",
    answer: "بيحدد رابط أساسي (Base URL) لكل الروابط النسبية في الصفحة، بيُكتب جوه الـ head بالشكل <code>&lt;base href=\"https://example.com/\"&gt;</code>، وبيتم استخدامه مرة واحدة بس في الصفحة.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متقدم"
  },
  {
    id: 107,
    question: "ليه بيُفضّل وضع وسوم <code>&lt;script&gt;</code> قبل نهاية <code>&lt;/body&gt;</code> مباشرة بدل وضعها في الـ head؟",
    answer: "عشان المتصفح يحمّل ويعرض محتوى HTML للمستخدم الأول من غير ما ينتظر تحميل وتنفيذ ملفات JavaScript اللي ممكن تبطّئ ظهور الصفحة، وده بيحسّن سرعة العرض الأولي (First Contentful Paint).",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متوسط"
  },
  {
    id: 108,
    question: "إيه الفرق بين خاصيتي <code>defer</code> و <code>async</code> في وسم <code>&lt;script&gt;</code>؟",
    answer: "<code>async</code> بتخلي الملف يتحمّل بالتوازي مع تحليل الصفحة وينفّذ فوراً بمجرد ما يخلص تحميل من غير ترتيب معين، أما <code>defer</code> فبيحمّل الملف بالتوازي برضه لكن بينفذه بعد خلاص تحليل الصفحة بالكامل وبنفس ترتيب ظهور السكريبتات.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متقدم"
  },
  {
    id: 109,
    question: "إيه وظيفة وسم <code>&lt;noscript&gt;</code>؟",
    answer: "بيعرض محتوى بديل للمستخدمين اللي عندهم JavaScript متعطّل أو غير مدعوم في متصفحهم، زي رسالة توضّح إن الموقع محتاج JavaScript عشان يشتغل صح.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متوسط"
  },
  {
    id: 110,
    question: "ليه لازم وسم <code>&lt;meta charset=\"UTF-8\"&gt;</code> يكون أول عنصر تقريباً جوه الـ head؟",
    answer: "لأن المتصفح لازم يعرف ترميز الصفحة قبل ما يبدأ يقرأ أي نص فيها بلغات غير إنجليزية، فلو اتحطّ متأخر ممكن المتصفح يكون بدأ يفسّر جزء من المحتوى بترميز غلط قبل ما يوصل للسطر ده، وده بيسبب ظهور رموز غريبة بدل الحروف الصحيحة.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متقدم"
  },

  // ================= العناوين والفقرات والنصوص (تابع: HTML Entities) =================
  {
    id: 111,
    question: "إيه هي HTML Entities وليه بنحتاجها؟",
    answer: "هي رموز خاصة بتُستخدم لعرض حروف أو رموز مش ممكن تتكتب مباشرة في HTML لأنها بتتعارض مع صياغة اللغة نفسها (زي <code>&lt;</code> و <code>&gt;</code>) أو رموز مش موجودة على الكيبورد بسهولة (زي حقوق النشر ©)، وبتُكتب بالشكل <code>&amp;name;</code> أو <code>&amp;#code;</code>.",
    topic: "العناوين والفقرات والنصوص",
    level: "مبتدئ"
  },
  {
    id: 112,
    question: "إزاي تكتب الرموز <code>&lt;</code> و <code>&gt;</code> و <code>&amp;</code> كنص عادي جوه صفحة HTML من غير ما المتصفح يفهمها كجزء من وسم؟",
    answer: "بتستخدم الـ Entities الخاصة بيهم: <code>&amp;lt;</code> لعرض <code>&lt;</code>، و <code>&amp;gt;</code> لعرض <code>&gt;</code>، و <code>&amp;amp;</code> لعرض <code>&amp;</code> نفسها، لأن الرموز دي أساسية في صياغة HTML فمينفعش تتكتب مباشرة.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 113,
    question: "إيه وظيفة <code>&amp;nbsp;</code>؟",
    answer: "بترمز لمسافة غير قابلة للكسر (Non-Breaking Space)، بتُستخدم لما تحب تمنع المتصفح من عمل كسر سطر بين كلمتين (زي إبقاء رقم ووحدة قياس في نفس السطر)، وكمان بتفيد في إضافة مسافات زيادة لأن HTML بيدمج المسافات المتكررة العادية في مسافة واحدة.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 114,
    question: "إزاي تعرض رموز زي © و ® و ™ في صفحة HTML؟",
    answer: "باستخدام الـ Entities الخاصة بيهم: <code>&amp;copy;</code> لعرض ©، و <code>&amp;reg;</code> لعرض ®، و <code>&amp;trade;</code> لعرض ™.",
    topic: "العناوين والفقرات والنصوص",
    level: "مبتدئ"
  },
  {
    id: 115,
    question: "إيه الفرق بين الـ Entity المسماة (Named) زي <code>&amp;copy;</code> والـ Entity الرقمية (Numeric) زي <code>&amp;#169;</code>؟",
    answer: "الاتنين بيطلعوا نفس النتيجة (©)، لكن الـ Named أسهل في القراءة والتذكر للمبرمج، أما الـ Numeric فبتعتمد على رقم الرمز في جدول Unicode وبتشتغل حتى لو الاسم المخصص للرمز مش مدعوم في كل المتصفحات القديمة.",
    topic: "العناوين والفقرات والنصوص",
    level: "متقدم"
  },
  {
    id: 116,
    question: "إيه وظيفة وسم <code>&lt;kbd&gt;</code>؟",
    answer: "بيُستخدم لعرض نص بيمثل إدخال من لوحة المفاتيح (Keyboard Input)، زي توثيق اختصار معين مثلاً اضغط <code>&lt;kbd&gt;Ctrl + S&lt;/kbd&gt;</code> للحفظ، وبيظهر المتصفح النص جواه بخط Monospace غالباً.",
    topic: "العناوين والفقرات والنصوص",
    level: "متقدم"
  },
  {
    id: 117,
    question: "إيه الفرق بين وسمي <code>&lt;var&gt;</code> و <code>&lt;samp&gt;</code>؟",
    answer: "<code>&lt;var&gt;</code> بيدل على متغير في تعبير رياضي أو برمجي (زي x في معادلة)، أما <code>&lt;samp&gt;</code> فبيدل على مُخرج (Output) ناتج من برنامج أو نظام، زي رسالة خطأ ظاهرة على الشاشة.",
    topic: "العناوين والفقرات والنصوص",
    level: "متقدم"
  },
  {
    id: 118,
    question: "إيه وظيفة وسم <code>&lt;wbr&gt;</code>؟",
    answer: "اختصار لـ Word Break Opportunity، بيحدد نقطة اختيارية ممكن المتصفح يعمل عندها كسر سطر لو احتاج، وده مفيد جداً مع الكلمات الطويلة جداً أو الروابط اللي ممكن تكسر تصميم الصفحة لو فضلت في سطر واحد.",
    topic: "العناوين والفقرات والنصوص",
    level: "متقدم"
  },

  // ================= القوائم والصور والروابط (تابع) =================
  {
    id: 119,
    question: "إيه وظيفة خاصية <code>start</code> في وسم <code>&lt;ol&gt;</code>؟",
    answer: "بتحدد الرقم اللي القائمة المرقمة هتبدأ بيه بدل ما تبدأ من 1 تلقائياً، مثال: <code>&lt;ol start=\"5\"&gt;</code> هتخلي أول عنصر يبدأ برقم 5.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 120,
    question: "إيه وظيفة خاصية <code>reversed</code> في وسم <code>&lt;ol&gt;</code>؟",
    answer: "بتخلي ترقيم القائمة يبقى تنازلي (من الأكبر للأصغر) بدل التصاعدي الافتراضي، مثال: <code>&lt;ol reversed&gt;</code>.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 121,
    question: "إيه وظيفة خاصية <code>type</code> في وسم <code>&lt;ol&gt;</code>؟",
    answer: "بتغيّر شكل الترقيم، وبتقبل القيم: <code>1</code> أرقام (افتراضي)، <code>A</code> حروف كبيرة، <code>a</code> حروف صغيرة، <code>I</code> أرقام رومانية كبيرة، <code>i</code> أرقام رومانية صغيرة.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 122,
    question: "إزاي تغيّر رقم عنصر معين جوه قائمة مرقمة يدوياً؟",
    answer: "باستخدام خاصية <code>value</code> على وسم <code>&lt;li&gt;</code> نفسه، مثال: <code>&lt;li value=\"10\"&gt;عنصر&lt;/li&gt;</code>، وهتلاقي كل العناصر اللي بعده بتكمل ترقيم من الرقم ده.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 123,
    question: "إيه وظيفة خاصية <code>download</code> في وسم <code>&lt;a&gt;</code>؟",
    answer: "بتخلي الرابط لما يتضغط ينزّل الملف مباشرة بدل ما يفتحه في المتصفح، مثال: <code>&lt;a href=\"file.pdf\" download&gt;تحميل الملف&lt;/a&gt;</code>. وممكن كمان تديها قيمة عشان تحدد اسم الملف بعد التنزيل.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 124,
    question: "إزاي تعمل رابط يتصل برقم تليفون مباشرة من الموبايل؟",
    answer: "باستخدام <code>tel:</code> جوه خاصية href، مثال: <code>&lt;a href=\"tel:+201234567890\"&gt;اتصل بينا&lt;/a&gt;</code>، وعند الضغط عليه من موبايل بيفتح تطبيق الاتصال تلقائياً.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 125,
    question: "إيه وظيفة خاصية <code>srcset</code> في وسم <code>&lt;img&gt;</code>؟",
    answer: "بتسمح توفّر نسخ مختلفة من نفس الصورة بأحجام متعددة، والمتصفح بيختار النسخة الأنسب حسب حجم وكثافة شاشة الجهاز، وده بيحسّن الأداء وسرعة التحميل بدل ما تحمّل صورة كبيرة على شاشة موبايل صغيرة.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 126,
    question: "إزاي تُستخدم خاصية <code>sizes</code> مع <code>srcset</code>؟",
    answer: "<code>sizes</code> بتوضّح للمتصفح المساحة اللي الصورة هتاخدها فعلياً على الشاشة عند نقاط توقف (breakpoints) مختلفة، وده بيساعد المتصفح يختار أنسب صورة من الـ <code>srcset</code> بدقة أكبر بدل ما يعتمد بس على حجم الشاشة الكلي.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 127,
    question: "إيه فايدة خاصية <code>loading=\"lazy\"</code> في وسم <code>&lt;img&gt;</code>؟",
    answer: "بتخلي المتصفح يأجّل تحميل الصورة لحد ما المستخدم يوصل قريب منها أثناء التمرير (Scroll)، بدل ما يحمّل كل صور الصفحة فوراً من البداية، وده بيسرّع تحميل الصفحة الأولي خصوصاً لو فيها صور كتير.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 128,
    question: "اذكر بعض قيم خاصية <code>rel</code> الشائعة على الروابط الخارجية وإيه معناها.",
    answer: "<code>nofollow</code> بتقول لمحركات البحث متتبعيش الرابط ده في حساب الترتيب، <code>sponsored</code> بتوضّح إن الرابط ده إعلان أو محتوى ممول، <code>ugc</code> بتوضّح إن الرابط جاي من محتوى كتبه مستخدم (زي تعليق)، وكلهم بيساعدوا محركات البحث تفهم طبيعة الرابط.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 129,
    question: "غير <code>_blank</code>، إيه القيم التانية الممكنة لخاصية <code>target</code> في الروابط؟",
    answer: "<code>_self</code> (الافتراضي) بيفتح الرابط في نفس التبويب، <code>_parent</code> بيفتحه في الإطار الأب لو الصفحة جوه iframe، و <code>_top</code> بيفتحه في أعلى نافذة بالكامل خارج أي إطارات متداخلة.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 130,
    question: "إيه الفرق بين خاصية <code>src</code> وخاصية <code>href</code>؟",
    answer: "<code>src</code> (Source) بتُستخدم لتضمين مورد لازم للصفحة عشان تكتمل زي صورة أو فيديو أو سكريبت (زي في <code>&lt;img&gt;</code> و <code>&lt;script&gt;</code>)، أما <code>href</code> (Hypertext Reference) فبتُستخدم للربط بمورد خارجي منفصل زي صفحة تانية أو ملف CSS (زي في <code>&lt;a&gt;</code> و <code>&lt;link&gt;</code>).",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },

  // ================= الجداول (تابع) =================
  {
    id: 131,
    question: "إيه وظيفة <code>&lt;colgroup&gt;</code> و <code>&lt;col&gt;</code>؟",
    answer: "بيسمحوا بتطبيق تنسيق على عمود كامل في الجدول دفعة واحدة من غير ما تكرر الكود على كل خلية، بتتحط مباشرة بعد وسم <code>&lt;table&gt;</code> مثال: <code>&lt;colgroup&gt;&lt;col style=\"background:#eee\"&gt;&lt;/colgroup&gt;</code>.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 132,
    question: "هل ممكن نحط جدول جوه خلية جدول تاني (Nested Table)؟",
    answer: "أيوه ممكن تقنياً، بس ده بيُعتبر ممارسة غير محبذة (Bad Practice) في أغلب الحالات لأنه بيعقّد الكود ويصعّب الصيانة والاستجابة للشاشات المختلفة، والأفضل غالباً تفكر في تصميم بديل بـ CSS.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 133,
    question: "خاصية <code>border</code> على وسم <code>&lt;table&gt;</code> — هل لسه بتُستخدم؟",
    answer: "هي خاصية قديمة (Deprecated) من HTML4 كانت بتضيف حدود حوالين الجدول، لكن دلوقتي الأفضل تحديد الحدود بـ CSS باستخدام خاصية <code>border</code> في CSS مع <code>border-collapse: collapse;</code> عشان تتحكم بشكل أدق واحترافي أكتر.",
    topic: "الجداول",
    level: "متوسط"
  },
  {
    id: 134,
    question: "إيه بديل خاصيتي <code>cellpadding</code> و <code>cellspacing</code> القديمتين؟",
    answer: "الاتنين خصائص HTML قديمة بتتحكم في المسافة جوه وبين خلايا الجدول، والبديل الحديث هو استخدام <code>padding</code> في CSS للمسافة الداخلية للخلايا، و <code>border-spacing</code> للمسافة بين الخلايا.",
    topic: "الجداول",
    level: "متوسط"
  },
  {
    id: 135,
    question: "إزاي تخلي جدول كبير يبقى قابل للتمرير أفقياً على شاشات الموبايل الصغيرة بدل ما يكسر التصميم؟",
    answer: "بتحط الجدول جوه عنصر <code>&lt;div&gt;</code> وتدّي الـ div ده تنسيق CSS بـ <code>overflow-x: auto;</code>، وده بيخلي المستخدم يقدر يعمل Scroll أفقي جوه الحاوية دي بدل ما الجدول يكسر عرض الصفحة كلها.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 136,
    question: "مثال عملي: إمتى تستخدم <code>&lt;tfoot&gt;</code> بشكل فعلي في جدول بيانات؟",
    answer: "مثلاً في جدول فاتورة أو مبيعات، بتحط صف الإجمالي (Total) أو المجموع الكلي جوه <code>&lt;tfoot&gt;</code> عشان يتفصل دلالياً عن باقي بيانات الجدول في <code>&lt;tbody&gt;</code>، وبعض المتصفحات بتثبته أسفل الجدول حتى مع الـ Scroll.",
    topic: "الجداول",
    level: "متوسط"
  },
  {
    id: 137,
    question: "هل ممكن يكون في أكتر من <code>&lt;tbody&gt;</code> في نفس الجدول؟",
    answer: "أيوه ممكن، وده مفيد لتقسيم بيانات الجدول لمجموعات منطقية، لكن مينفعش يكون في أكتر من <code>&lt;thead&gt;</code> أو <code>&lt;tfoot&gt;</code> واحد في نفس الجدول.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 138,
    question: "إيه فايدة خاصية <code>table-layout</code> في CSS مع الجداول؟",
    answer: "بالقيمة <code>table-layout: fixed;</code> بيحدد عرض الأعمدة بناءً على عرض أول صف بس، وده بيخلي الجدول يترندر أسرع خصوصاً في الجداول الكبيرة، بعكس القيمة الافتراضية <code>auto</code> اللي بتخلي المتصفح يحسب عرض كل عمود بناءً على محتواه كله الأول.",
    topic: "الجداول",
    level: "متقدم"
  },

  // ================= الوسائط (فيديو وصوت) (تابع) =================
  {
    id: 139,
    question: "إيه وظيفة خاصية <code>preload</code> في وسم <code>&lt;video&gt;</code> أو <code>&lt;audio&gt;</code>؟",
    answer: "بتحدد للمتصفح هل يحمّل الوسائط مقدماً قبل ما المستخدم يضغط تشغيل، وبتاخد القيم: <code>none</code> ملا تحمّلش حاجة، <code>metadata</code> حمّل بس معلومات زي المدة، <code>auto</code> حمّل الملف كامل مقدماً لو ممكن.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متقدم"
  },
  {
    id: 140,
    question: "إيه وظيفة خاصية <code>playsinline</code> في وسم <code>&lt;video&gt;</code>؟",
    answer: "بتخلي الفيديو يتشغل جوه الصفحة نفسها على أجهزة الموبايل بدل ما يفتح تلقائياً في وضع ملء الشاشة، وده مهم خصوصاً على أجهزة iOS.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متقدم"
  },
  {
    id: 141,
    question: "إيه الفرق بين وسمي <code>&lt;embed&gt;</code> و <code>&lt;object&gt;</code>؟",
    answer: "الاتنين بيُستخدموا لتضمين محتوى خارجي (زي PDF أو ملفات Flash قديماً)، لكن <code>&lt;object&gt;</code> بيدعم محتوى بديل (Fallback content) جواه لو النوع مش مدعوم، أما <code>&lt;embed&gt;</code> فأبسط وعنصر فارغ (Void Element) من غير محتوى بديل.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متقدم"
  },
  {
    id: 142,
    question: "اذكر الفرق باختصار بين صيغ الفيديو الشائعة MP4 و WebM في استخدام وسم <code>&lt;video&gt;</code>.",
    answer: "<code>MP4</code> صيغة مدعومة على نطاق واسع في كل المتصفحات والأجهزة تقريباً، أما <code>WebM</code> فصيغة مفتوحة المصدر بحجم أصغر غالباً لكن دعمها أقل شمولية، ولذلك بيُنصح بتوفير الاتنين عبر أكتر من <code>&lt;source&gt;</code> لضمان التوافق.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متوسط"
  },

  // ================= الديفات والـ span والـ classes والـ ids (تابع) =================
  {
    id: 143,
    question: "إيه هي خصائص <code>data-*</code> وإزاي بنوصلها من JavaScript؟",
    answer: "هي خصائص مخصّصة بتسمح لك تخزن بيانات إضافية جوه عنصر HTML من غير ما تأثر على شكله، مثال: <code>&lt;div data-user-id=\"42\"&gt;&lt;/div&gt;</code>، وفي JavaScript بتوصلها عن طريق <code>element.dataset.userId</code>.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متقدم"
  },
  {
    id: 144,
    question: "هل ممكن يكون لعنصر واحد أكتر من قيمة id؟",
    answer: "لأ، العنصر بياخد قيمة <code>id</code> واحدة بس، بعكس <code>class</code> اللي ممكن يكون له أكتر من قيمة مفصولة بمسافات. لو محتاج تحدد العنصر بأكتر من طريقة، استخدم class إضافية بجانب الـ id.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متوسط"
  },
  {
    id: 145,
    question: "إزاي تستخدم أكتر من وسم <code>&lt;span&gt;</code> جوه بعض في نفس الجملة؟",
    answer: "كل <code>&lt;span&gt;</code> بيقدر يغلف جزء مختلف من النص بتنسيق مستقل، مثال: <code>&lt;p&gt;السعر &lt;span class=\"old-price\"&gt;100&lt;/span&gt; بقى &lt;span class=\"new-price\"&gt;70&lt;/span&gt; جنيه&lt;/p&gt;</code>، وده بيسمح بتنسيق كل جزء بشكل منفصل بـ CSS.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متوسط"
  },
  {
    id: 146,
    question: "إمتى تستخدم <code>id</code> وإمتى تستخدم <code>class</code> كأفضل ممارسة في تنظيم الكود؟",
    answer: "استخدم <code>id</code> للعناصر الفريدة اللي بتظهر مرة واحدة بس في الصفحة زي الهيدر الرئيسي أو الفوتر، واستخدم <code>class</code> للمكونات المتكررة زي الكروت أو الأزرار، عشان تقدر تعيد استخدام نفس التنسيق على أكتر من عنصر بسهولة.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متوسط"
  },

  // ================= العناصر الدلالية والـ block/inline (تابع) =================
  {
    id: 147,
    question: "إيه وظيفة وسمي <code>&lt;details&gt;</code> و <code>&lt;summary&gt;</code>؟",
    answer: "بيعملوا عنصر قابل للطي والفتح (زي Accordion) من غير أي JavaScript، <code>&lt;summary&gt;</code> بيكون العنوان الظاهر دايماً واللي بيضغط عليه المستخدم، و <code>&lt;details&gt;</code> بيغلف المحتوى اللي بيظهر أو يختفي عند الضغط.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 148,
    question: "إيه وظيفة وسم <code>&lt;address&gt;</code>؟",
    answer: "بيُستخدم لعرض معلومات تواصل (زي بريد إلكتروني، عنوان، رقم تليفون) الخاصة بصاحب المستند أو المقال، والمتصفحات بتعرضه عادة بخط مائل (Italic).",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 149,
    question: "إيه وظيفة وسم <code>&lt;hgroup&gt;</code>؟",
    answer: "بيُستخدم لتجميع عنوان رئيسي مع عنوان فرعي أو نصوص توضيحية مرتبطة بيه (زي <code>&lt;h1&gt;</code> مع فقرة وصف قصيرة تحته) كوحدة دلالية واحدة.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 150,
    question: "إيه وظيفة وسم <code>&lt;output&gt;</code>؟",
    answer: "بيُستخدم لعرض نتيجة حساب أو عملية بيتم تنفيذها غالباً عن طريق JavaScript، زي عرض ناتج جمع رقمين في فورم تفاعلي.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 151,
    question: "إيه وظيفة وسم <code>&lt;progress&gt;</code>؟",
    answer: "بيعرض شريط تقدّم بصري لمهمة معينة (زي نسبة تحميل ملف)، مثال: <code>&lt;progress value=\"70\" max=\"100\"&gt;&lt;/progress&gt;</code> بيعرض شريط ممتلئ 70%.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 152,
    question: "إيه الفرق بين <code>&lt;progress&gt;</code> و <code>&lt;meter&gt;</code>؟",
    answer: "<code>&lt;progress&gt;</code> بيمثل تقدّم مهمة بتتزايد بمرور الوقت لحد ما تخلص (زي نسبة تحميل)، أما <code>&lt;meter&gt;</code> فبيمثل قياس ثابت جوه مدى معروف زي مساحة تخزين مستخدمة من إجمالي معين، أو تقييم بالنجوم.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 153,
    question: "إيه وظيفة وسم <code>&lt;dialog&gt;</code>؟",
    answer: "عنصر HTML5 بيمثل نافذة حوارية (Modal/Popup) أصلية في المتصفح، وممكن تظهرها أو تخفيها عن طريق JavaScript بميثودز زي <code>showModal()</code> و <code>close()</code> من غير الحاجة لمكتبات خارجية.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 154,
    question: "إيه مميزات <code>display: inline-block;</code> مقارنة بـ block و inline العاديين؟",
    answer: "عنصر الـ inline-block بيفضل في نفس السطر زي عنصر Inline، لكن في نفس الوقت بيسمحلك تحدد له <code>width</code> و <code>height</code> و <code>margin</code> عمودي زي عنصر Block، وده بيخليه مفيد جداً لعناصر زي الأزرار أو الكروت المصفوفة جنب بعض.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 155,
    question: "إيه وظيفة وسم <code>&lt;template&gt;</code>؟",
    answer: "بيسمح لك تكتب جزء من HTML جوه الصفحة من غير ما يترندر أو يظهر للمستخدم مباشرة، وبيُستخدم غالباً كقالب (Template) بتستنسخه وتضيفه للصفحة ديناميكياً عن طريق JavaScript وقت الحاجة.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 156,
    question: "إيه الفرق باختصار بين <code>&lt;canvas&gt;</code> و <code>&lt;svg&gt;</code> كعناصر رسم في HTML5؟",
    answer: "<code>&lt;canvas&gt;</code> بيوفر مساحة رسم Pixel-based بيتم التحكم فيها بالكامل عن طريق JavaScript، مناسب للرسومات المعقدة والألعاب. أما <code>&lt;svg&gt;</code> فرسومات متجهية (Vector) معرّفة مباشرة في HTML/XML، وبتفضل واضحة (Sharp) مهما كبّرت حجمها، ومناسبة أكتر للأيقونات والرسوم البيانية الثابتة.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },

  // ================= الفورمز (Forms) (تابع) =================
  {
    id: 157,
    question: "إيه فايدة <code>&lt;input type=\"date\"&gt;</code>؟",
    answer: "بيعرض للمستخدم أداة اختيار تاريخ (Date Picker) جاهزة من المتصفح نفسه من غير الحاجة لمكتبة خارجية، وبيرجع القيمة بصيغة موحدة (YYYY-MM-DD).",
    topic: "الفورمز (Forms)",
    level: "مبتدئ"
  },
  {
    id: 158,
    question: "إيه فايدة <code>&lt;input type=\"color\"&gt;</code>؟",
    answer: "بيعرض للمستخدم أداة اختيار لون (Color Picker) جاهزة من المتصفح، والقيمة الناتجة بتكون بصيغة Hex زي <code>#6366f1</code>.",
    topic: "الفورمز (Forms)",
    level: "مبتدئ"
  },
  {
    id: 159,
    question: "إيه فايدة <code>&lt;input type=\"range\"&gt;</code>؟",
    answer: "بيعرض شريط تمرير (Slider) بيسمح للمستخدم يختار قيمة رقمية من مدى معين بالسحب، وبيتحدد المدى بخاصيتي <code>min</code> و <code>max</code>.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 160,
    question: "إيه فايدة <code>&lt;input type=\"file\"&gt;</code> وخاصية <code>accept</code>؟",
    answer: "بيسمح للمستخدم يرفع ملف من جهازه، وخاصية <code>accept</code> بتحدد أنواع الملفات المسموح باختيارها، مثال: <code>&lt;input type=\"file\" accept=\"image/*\"&gt;</code> بيقبل صور بس.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 161,
    question: "إيه فايدة <code>&lt;input type=\"email\"&gt;</code>؟",
    answer: "بيتحقق تلقائياً من المتصفح إن القيمة المدخلة بصيغة بريد إلكتروني صحيحة (فيها @ ونطاق) قبل إرسال الفورم، من غير ما تكتب كود تحقق إضافي، وعلى الموبايل بيظهر كيبورد مخصص لكتابة الإيميلات.",
    topic: "الفورمز (Forms)",
    level: "مبتدئ"
  },
  {
    id: 162,
    question: "إزاي تستخدم <code>&lt;input type=\"number\"&gt;</code> مع خصائص min و max و step مع بعض؟",
    answer: "مثال: <code>&lt;input type=\"number\" min=\"0\" max=\"100\" step=\"5\"&gt;</code> بيقبل بس أرقام من 0 لـ100 وبيزود أو ينقص بمقدار 5 في كل مرة يضغط فيها المستخدم على أسهم الزيادة/النقصان.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 163,
    question: "إيه فايدة <code>&lt;input type=\"tel\"&gt;</code>؟",
    answer: "مخصص لإدخال أرقام التليفونات، وعلى الأجهزة المحمولة بيظهر كيبورد أرقام مخصص لتسهيل الإدخال، لكنه مبيعملش تحقق صارم على صيغة الرقم زي الإيميل لاختلاف صيغ الأرقام حول العالم.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 164,
    question: "إيه فايدة <code>&lt;input type=\"url\"&gt;</code>؟",
    answer: "بيتحقق تلقائياً إن القيمة المدخلة رابط بصيغة صحيحة (تبدأ بـ http:// أو https:// مثلاً) قبل إرسال الفورم.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 165,
    question: "إيه وظيفة خاصية <code>pattern</code> في عناصر الإدخال؟",
    answer: "بتسمح تحدد Regular Expression مخصص لازم القيمة المدخلة تطابقه، مثال: <code>&lt;input pattern=\"[0-9]{5}\"&gt;</code> بيقبل بس 5 أرقام بالظبط، وده مفيد للتحقق من صيغ خاصة زي الرمز البريدي.",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  },
  {
    id: 166,
    question: "إيه وظيفة خاصية <code>novalidate</code> على وسم <code>&lt;form&gt;</code>؟",
    answer: "بتوقف التحقق التلقائي (Built-in Validation) اللي المتصفح بيعمله على حقول الفورم قبل الإرسال، وده مفيد لو عايز تعمل التحقق بنفسك عن طريق JavaScript بشكل مخصص.",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  },
  {
    id: 167,
    question: "إيه وظيفة خاصية <code>autofocus</code>؟",
    answer: "بتخلي حقل إدخال معين ياخد التركيز (Focus) تلقائياً بمجرد ما الصفحة تحمّل، من غير ما المستخدم يضطر يضغط عليه الأول، ومفيدة في فورمات زي تسجيل الدخول أو البحث.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 168,
    question: "إيه الفرق بين خاصيتي <code>disabled</code> و <code>readonly</code>؟",
    answer: "<code>disabled</code> بتعطّل الحقل تماماً (المستخدم مايقدرش يعدّل فيه ولا قيمته بتتبعت مع الفورم عند الإرسال)، أما <code>readonly</code> فبتمنع التعديل بس القيمة لسه بتتبعت مع الفورم، والحقل يقدر لسه ياخد Focus.",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  },
  {
    id: 169,
    question: "إيه وظيفة وسم <code>&lt;datalist&gt;</code>؟",
    answer: "بيوفر قائمة اقتراحات (Autocomplete) لحقل <code>&lt;input&gt;</code> بيظهرها المستخدم أثناء الكتابة، وبيترتبط بالحقل عن طريق خاصية <code>list</code> اللي لازم تساوي id الخاص بـ <code>&lt;datalist&gt;</code>.",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  },
  {
    id: 170,
    question: "إيه وظيفة وسم <code>&lt;optgroup&gt;</code>؟",
    answer: "بيُستخدم لتجميع مجموعة <code>&lt;option&gt;</code> مرتبطة جوه <code>&lt;select&gt;</code> تحت عنوان واحد، وده بيسهّل على المستخدم تصفح قائمة طويلة من الخيارات المقسّمة لفئات.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },

  // ================= الخصائص (Attributes) =================
  {
    id: 171,
    question: "إيه المقصود بالـ Global Attributes في HTML؟",
    answer: "هي خصائص ممكن تتستخدم على أي عنصر HTML تقريباً بغض النظر عن نوعه، زي <code>id</code> و <code>class</code> و <code>style</code> و <code>title</code> و <code>lang</code> و <code>dir</code> و <code>hidden</code>، على عكس الخصائص المخصصة اللي بتشتغل على وسم معين بس زي <code>href</code> اللي بتشتغل على <code>&lt;a&gt;</code>.",
    topic: "الخصائص (Attributes)",
    level: "متوسط"
  },
  {
    id: 172,
    question: "إيه هي خاصية <code>style</code> وليه الإفراط في استخدامها مش ممارسة محبذة؟",
    answer: "بتسمح بكتابة تنسيق CSS مباشرة جوه الوسم نفسه، مثال: <code>&lt;p style=\"color:red;\"&gt;</code>. لكن الإفراط في استخدامها بيخلط بين بنية الصفحة (HTML) وشكلها (CSS)، ويصعّب الصيانة، والأفضل تجميع كل التنسيق في ملف CSS منفصل.",
    topic: "الخصائص (Attributes)",
    level: "متوسط"
  },
  {
    id: 173,
    question: "إيه وظيفة خاصية <code>title</code> العامة على أي عنصر؟",
    answer: "بتضيف نص توضيحي (Tooltip) بيظهر لما تمرر الماوس فوق العنصر لفترة، وبتفيد في توضيح معلومة إضافية من غير ما تشغل مساحة ظاهرة في تصميم الصفحة.",
    topic: "الخصائص (Attributes)",
    level: "مبتدئ"
  },
  {
    id: 174,
    question: "إيه وظيفة خاصية <code>hidden</code>؟",
    answer: "بتخفي العنصر بالكامل من العرض (بمعادلة <code>display: none;</code> تقريباً)، مثال: <code>&lt;div hidden&gt;محتوى مخفي&lt;/div&gt;</code>، وبتفيد كنقطة بداية بسيطة لإخفاء وإظهار عناصر بـ JavaScript.",
    topic: "الخصائص (Attributes)",
    level: "متوسط"
  },
  {
    id: 175,
    question: "إيه وظيفة خاصية <code>contenteditable</code>؟",
    answer: "بتخلي محتوى العنصر قابل للتعديل مباشرة من المستخدم جوه المتصفح، مثال: <code>&lt;div contenteditable=\"true\"&gt;عدّل فيا&lt;/div&gt;</code>، وبتُستخدم في بناء محررات نصوص بسيطة (Rich Text Editors).",
    topic: "الخصائص (Attributes)",
    level: "متقدم"
  },
  {
    id: 176,
    question: "إيه وظيفة خاصية <code>draggable</code>؟",
    answer: "بتخلي العنصر قابل للسحب (Drag) باستخدام واجهة برمجية HTML5 Drag and Drop API، مثال: <code>&lt;div draggable=\"true\"&gt;&lt;/div&gt;</code>، ومحتاجة كود JavaScript إضافي عشان تتحكم في سلوك الإفلات (Drop).",
    topic: "الخصائص (Attributes)",
    level: "متقدم"
  },
  {
    id: 177,
    question: "إيه وظيفة خاصية <code>tabindex</code>؟",
    answer: "بتتحكم في ترتيب انتقال التركيز (Focus) بين العناصر لما المستخدم يستخدم زرار Tab في الكيبورد، فـ <code>tabindex=\"0\"</code> بيدخل العنصر في الترتيب الطبيعي، وقيمة سالبة زي <code>tabindex=\"-1\"</code> بتشيله من ترتيب التنقل بالـ Tab لكن تسمح بالتركيز عليه برمجياً.",
    topic: "الخصائص (Attributes)",
    level: "متقدم"
  },
  {
    id: 178,
    question: "إيه وظيفة خاصية <code>spellcheck</code>؟",
    answer: "بتتحكم في تفعيل أو تعطيل التدقيق الإملائي التلقائي بتاع المتصفح على حقول النص، مثال: <code>&lt;textarea spellcheck=\"false\"&gt;&lt;/textarea&gt;</code> لتعطيله في حقل معين.",
    topic: "الخصائص (Attributes)",
    level: "متوسط"
  },
  {
    id: 179,
    question: "إيه وظيفة خاصية <code>aria-label</code>؟",
    answer: "بتوفر وصف نصي للعنصر يقدر قارئ الشاشة يقرأه، مفيدة جداً للعناصر اللي معندهاش نص ظاهر واضح (زي زرار فيه أيقونة بس من غير كلمات)، مثال: <code>&lt;button aria-label=\"إغلاق\"&gt;✕&lt;/button&gt;</code>.",
    topic: "الخصائص (Attributes)",
    level: "متقدم"
  },
  {
    id: 180,
    question: "إيه وظيفة خاصية <code>aria-hidden</code>؟",
    answer: "بتخفي العنصر من قارئات الشاشة تحديداً (من غير ما تخفيه بصرياً من الصفحة)، وبتُستخدم غالباً مع عناصر زخرفية بحتة زي أيقونات مالهاش معنى وظيفي عشان متشغلش وقت المستخدم اللي بيستخدم قارئ شاشة.",
    topic: "الخصائص (Attributes)",
    level: "متقدم"
  },
  {
    id: 181,
    question: "إيه وظيفة خاصية <code>role</code> في سياق الوصولية (ARIA)؟",
    answer: "بتحدد الدور الوظيفي للعنصر لقارئات الشاشة، خصوصاً لو استخدمت عنصر عام زي <code>&lt;div&gt;</code> بشكل بيتصرف زي مكوّن تاني، مثال: <code>&lt;div role=\"button\"&gt;</code> بتوضّح إن الـ div ده بيتصرف كزرار حتى لو مش وسم <code>&lt;button&gt;</code> فعلياً.",
    topic: "الخصائص (Attributes)",
    level: "متقدم"
  },
  {
    id: 182,
    question: "إيه وظيفة خاصية <code>dir</code> على مستوى عنصر معين (مش على الصفحة كلها)؟",
    answer: "بتحدد اتجاه النص لعنصر معين بغض النظر عن اتجاه باقي الصفحة، مثال: لو الصفحة كلها RTL بس فيه فقرة بالإنجليزي، ممكن تحطها جوه <code>&lt;p dir=\"ltr\"&gt;English text&lt;/p&gt;</code> عشان تتعرض من الشمال لليمين بشكل صحيح.",
    topic: "الخصائص (Attributes)",
    level: "متقدم"
  },

  // ================= أسئلة متقدمة وعامة =================
  {
    id: 183,
    question: "إيه فايدة استخدام أدوات التحقق من صحة الكود زي W3C Validator؟",
    answer: "بتفحص كود HTML وتكشف الأخطاء زي وسوم متنسيتش تقفلها أو خصائص مكتوبة غلط أو تداخل خاطئ بين العناصر، وده بيساعد تضمن إن الصفحة هتتعرض بشكل متوقع وصحيح على أكبر عدد من المتصفحات.",
    topic: "أسئلة متقدمة وعامة",
    level: "متوسط"
  },
  {
    id: 184,
    question: "اذكر 3 من أشهر الأخطاء الشائعة اللي بيقع فيها المبتدئين في كتابة HTML.",
    answer: "من أشهرها: نسيان إغلاق الوسوم (زي نسيان <code>&lt;/div&gt;</code>)، تداخل الوسوم بشكل غلط (زي فتح <code>&lt;b&gt;</code> قبل <code>&lt;i&gt;</code> وقفل <code>&lt;b&gt;</code> قبل <code>&lt;i&gt;</code>)، وكتابة أكتر من عنصر بنفس الـ id في نفس الصفحة.",
    topic: "أسئلة متقدمة وعامة",
    level: "مبتدئ"
  },
  {
    id: 185,
    question: "ليه لازم تكتب وصف حقيقي في خاصية <code>alt</code> بدل ما تسيبها فاضية أو تكتب \"image\" لكل صورة مهمة؟",
    answer: "لأن قارئ الشاشة هيقرأ اللي انت كاتبه بالظبط، فوصف فاضي أو غير دقيق بيحرم المستخدم من فهم محتوى الصورة، ومحركات البحث كمان بتعتمد على الوصف ده في فهرسة الصورة صح؛ الاستثناء الوحيد إن الصورة زخرفية بحتة (مالهاش معنى)، ففي الحالة دي بتسيب <code>alt=\"\"</code> فاضية عمداً.",
    topic: "أسئلة متقدمة وعامة",
    level: "متوسط"
  },
  {
    id: 186,
    question: "إيه الفرق باختصار بين HTML و XHTML؟",
    answer: "XHTML نسخة من HTML بتتبع قواعد XML الصارمة، يعني لازم كل الوسوم تتقفل (حتى الفارغة زي <code>&lt;br /&gt;</code>)، والخصائص لازم تكون بحروف صغيرة وبين علامتي تنصيص إجبارياً، وأي خطأ بسيط بيوقف عرض الصفحة بالكامل؛ أما HTML العادي (خصوصاً HTML5) فأكتر مرونة وتسامح مع الأخطاء الصغيرة.",
    topic: "أسئلة متقدمة وعامة",
    level: "متقدم"
  },
  {
    id: 187,
    question: "ليه استخدام Inline Event Handlers زي <code>onclick=\"...\"</code> مباشرة جوه وسوم HTML مش ممارسة محبذة في المشاريع الكبيرة؟",
    answer: "بيخلط بين بنية الصفحة (HTML) وسلوكها (JavaScript)، وبيصعّب قراءة الكود وصيانته وإعادة استخدامه، والأفضل تفصل الاهتمامات (Separation of Concerns) بإضافة الأحداث من ملف JavaScript منفصل باستخدام <code>addEventListener</code>.",
    topic: "أسئلة متقدمة وعامة",
    level: "متقدم"
  },
  {
    id: 188,
    question: "إيه معنى Progressive Enhancement في سياق كتابة HTML؟",
    answer: "مبدأ بيقول ابنِ الصفحة الأول بـ HTML نظيف وشغّال ومفهوم حتى من غير CSS أو JavaScript، وبعدين ضيف طبقات تحسين (تنسيق وتفاعل) فوقه تدريجياً، عشان الموقع يفضل قابل للاستخدام حتى لو حاجة من الطبقات دي فشلت أو مش مدعومة عند مستخدم معين.",
    topic: "أسئلة متقدمة وعامة",
    level: "متقدم"
  },
  {
    id: 189,
    question: "ليه يُفضّل تكتب تاج الإغلاق لكل العناصر غير الفارغة حتى لو المتصفح بيسامح أحياناً في تجاهله؟",
    answer: "عشان تضمن هيكل واضح وصريح لصفحتك، وتتجنب سلوك غير متوقع لبعض المتصفحات في التعامل مع الوسوم المفتوحة، وكمان ده بيسهّل قراءة الكود وصيانته على أي مبرمج تاني هيشتغل عليه بعدك.",
    topic: "أسئلة متقدمة وعامة",
    level: "متوسط"
  },
  {
    id: 190,
    question: "إيه أهم حاجة تعملها عشان تتأكد إن صفحة HTML هتشتغل بشكل متوافق على أكتر من متصفح (Cross-Browser Compatibility)؟",
    answer: "تستخدم عناصر HTML قياسية ومعروفة بدل حلول غير موثّقة، تتحقق من كودك بأداة زي W3C Validator، وتجرّب الصفحة فعلياً على أكتر من متصفح (Chrome, Firefox, Safari, Edge) وأكتر من حجم شاشة قبل ما تعتبر الشغل خلص.",
    topic: "أسئلة متقدمة وعامة",
    level: "متوسط"
  },

  // ================= المحتوى المُضمّن (iframe) =================
  {
    id: 191,
    question: "إيه هو وسم <code>&lt;iframe&gt;</code> ووظيفته؟",
    answer: "بيسمح لك تضمّن صفحة أو مستند HTML كامل تاني جوه صفحتك الحالية، زي تضمين فيديو يوتيوب أو خريطة جوجل ماب جوه موقعك.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "مبتدئ"
  },
  {
    id: 192,
    question: "إيه وظيفة خاصية <code>src</code> في وسم <code>&lt;iframe&gt;</code>؟",
    answer: "بتحدد رابط الصفحة أو المورد اللي عايز تضمّنه جوه الـ iframe، مثال: <code>&lt;iframe src=\"https://example.com\"&gt;&lt;/iframe&gt;</code>.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "مبتدئ"
  },
  {
    id: 193,
    question: "إزاي تحدد حجم الـ iframe في الصفحة؟",
    answer: "باستخدام خاصيتي <code>width</code> و <code>height</code> مباشرة على الوسم، أو الأفضل التحكم فيهم عن طريق CSS للحصول على تصميم متجاوب أفضل.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "مبتدئ"
  },
  {
    id: 194,
    question: "إيه وظيفة خاصية <code>sandbox</code> في وسم <code>&lt;iframe&gt;</code>؟",
    answer: "بتفرض قيود أمنية على المحتوى المضمّن جوه الـ iframe (زي منع تنفيذ JavaScript أو منع فتح نوافذ منبثقة)، وده بيحمي صفحتك من محتوى خارجي غير موثوق فيه بالكامل.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "متقدم"
  },
  {
    id: 195,
    question: "إيه وظيفة خاصية <code>allowfullscreen</code>؟",
    answer: "بتسمح للمحتوى جوه الـ iframe (زي فيديو مضمّن) إنه يتشغل في وضع ملء الشاشة (Fullscreen) لما المستخدم يطلب كده.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "متوسط"
  },
  {
    id: 196,
    question: "هل ممكن نستخدم <code>loading=\"lazy\"</code> مع وسم <code>&lt;iframe&gt;</code> برضه؟",
    answer: "أيوه، بالظبط زي ما بتشتغل مع <code>&lt;img&gt;</code>، بتخلي المتصفح يأجّل تحميل محتوى الـ iframe لحد ما المستخدم يقرب منه بالتمرير، وده بيحسّن سرعة تحميل الصفحة لو فيها أكتر من iframe.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "متوسط"
  },
  {
    id: 197,
    question: "ليه مهم تضيف خاصية <code>title</code> لوسم <code>&lt;iframe&gt;</code>؟",
    answer: "عشان قارئات الشاشة تقدر توصف للمستخدم محتوى الـ iframe ده عن إيه قبل ما تدخله، خصوصاً إن الـ iframe غالباً بيحتوي على صفحة كاملة تانية مالهاش عنوان واضح من سياق الصفحة الأصلية.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "متقدم"
  },
  {
    id: 198,
    question: "إيه المخاطر الأمنية اللي ممكن تنتج عن تضمين iframe من مصدر غير موثوق؟",
    answer: "من أشهرها هجوم الـ Clickjacking، وفيه بيتم إخفاء iframe شفاف فوق عناصر الصفحة عشان يخدع المستخدم إنه بيضغط على حاجة بينما هو فعلياً بيضغط على حاجة تانية مخفية، ولذلك مهم تستخدم خاصية <code>sandbox</code> ومتضمنش مصادر مش موثوقة.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "متقدم"
  },
  {
    id: 199,
    question: "إيه وظيفة خاصية <code>name</code> في وسم <code>&lt;iframe&gt;</code>؟",
    answer: "بتديله اسم فريد، وبعدين تقدر تستخدم الاسم ده كقيمة لخاصية <code>target</code> في وسم <code>&lt;a&gt;</code> أو <code>&lt;form&gt;</code> عشان الرابط أو نتيجة الفورم تفتح جوه الـ iframe ده تحديداً بدل ما تفتح في الصفحة كلها.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "متقدم"
  },
  {
    id: 200,
    question: "إيه وظيفة خاصية <code>referrerpolicy</code> في وسم <code>&lt;iframe&gt;</code>؟",
    answer: "بتتحكم في مقدار المعلومات (زي رابط الصفحة المصدر) اللي بتتبعت للموقع المضمّن في الـ iframe عند تحميله، وده بيفيد في الحفاظ على خصوصية المستخدمين وتقليل تسريب بيانات غير ضرورية.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "متقدم"
  },

  // ==========================================================
  // الدفعة الثالثة من الأسئلة (201 - 300)
  // تركيز خاص على: أسئلة كود، Best Practices وأخطاء شائعة، وسيناريوهات عملية
  // ==========================================================

  // ================= أسئلة كود: توقّع الناتج =================
  {
    id: 201,
    question: "إيه اللي هيظهر في المتصفح لما تشغّل الكود ده؟<br><code>&lt;ul&gt;<br>&nbsp;&nbsp;&lt;li&gt;HTML&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;CSS&lt;/li&gt;<br>&lt;/ul&gt;</code>",
    answer: "هيظهر قائمة غير مرقمة (Bulleted List) فيها عنصرين: نقطة جنبها \"HTML\" وتحتها نقطة جنبها \"CSS\"، كل عنصر في سطر منفصل.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 202,
    question: "إيه اللي هيظهر فعلياً في الصفحة من الكود ده؟<br><code>&lt;p&gt;مرحباً    بيك     في HTML&lt;/p&gt;</code>",
    answer: "هيظهر \"مرحباً بيك في HTML\" بمسافة واحدة بس بين كل كلمة، لأن المتصفح بيدمج تلقائياً أي مسافات متكررة في مسافة واحدة جوه النص العادي، بغض النظر عن عدد المسافات اللي كتبتها في الكود.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 203,
    question: "إيه اللي هيظهر في تبويب المتصفح (Browser Tab) من الكود ده؟<br><code>&lt;head&gt;<br>&nbsp;&nbsp;&lt;title&gt;موقعي الأول&lt;/title&gt;<br>&lt;/head&gt;</code>",
    answer: "هيظهر النص \"موقعي الأول\" في تبويب المتصفح، لأن ده اللي بيحدده وسم <code>&lt;title&gt;</code>.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 204,
    question: "إيه اللي هيظهر من الكود ده؟<br><code>&lt;p&gt;السعر &lt;strong&gt;100&lt;/strong&gt; جنيه بس &lt;em&gt;اليوم&lt;/em&gt;&lt;/p&gt;</code>",
    answer: "هتظهر جملة \"السعر 100 جنيه بس اليوم\" في سطر واحد، وكلمة \"100\" هتظهر Bold (سميكة) لأنها جوه <code>&lt;strong&gt;</code>، وكلمة \"اليوم\" هتظهر Italic (مائلة) لأنها جوه <code>&lt;em&gt;</code>.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 205,
    question: "إيه ترقيم العناصر اللي هيظهر من الكود ده؟<br><code>&lt;ol start=\"3\"&gt;<br>&nbsp;&nbsp;&lt;li&gt;أول عنصر&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;تاني عنصر&lt;/li&gt;<br>&lt;/ol&gt;</code>",
    answer: "هيظهر \"أول عنصر\" برقم 3، و\"تاني عنصر\" برقم 4، لأن خاصية <code>start=\"3\"</code> غيّرت رقم البداية من 1 لـ3.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 206,
    question: "إيه اللي هيظهر من الكود ده؟<br><code>&lt;table&gt;<br>&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;td colspan=\"2\"&gt;بيانات مدمجة&lt;/td&gt;<br>&nbsp;&nbsp;&lt;/tr&gt;<br>&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;أ&lt;/td&gt;&lt;td&gt;ب&lt;/td&gt;<br>&nbsp;&nbsp;&lt;/tr&gt;<br>&lt;/table&gt;</code>",
    answer: "الصف الأول هيظهر خلية واحدة ممتدة عبر عرض عمودين مكتوب فيها \"بيانات مدمجة\"، والصف التاني هيظهر خليتين منفصلتين \"أ\" و\"ب\" كل واحدة في عمود لوحدها.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 207,
    question: "إيه اللي هيحصل لما تفتح الصفحة اللي فيها الكود ده لو ملف الصورة \"photo.jpg\" مش موجود أصلاً؟<br><code>&lt;img src=\"photo.jpg\" alt=\"صورة المنتج\"&gt;</code>",
    answer: "هيظهر مكان الصورة أيقونة كسر الصورة الافتراضية بتاعة المتصفح، وجنبها أو مكانها هيظهر النص \"صورة المنتج\" لأنه القيمة المكتوبة في خاصية <code>alt</code>.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 208,
    question: "إيه اللي هيظهر من الكود ده؟<br><code>&lt;details&gt;<br>&nbsp;&nbsp;&lt;summary&gt;اضغط هنا&lt;/summary&gt;<br>&nbsp;&nbsp;&lt;p&gt;ده المحتوى المخفي&lt;/p&gt;<br>&lt;/details&gt;</code>",
    answer: "هيظهر بس نص \"اضغط هنا\" مع سهم صغير جنبه، والفقرة \"ده المحتوى المخفي\" هتفضل مخفية لحد ما المستخدم يضغط على \"اضغط هنا\"، عندها هتظهر الفقرة تحته.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 209,
    question: "إيه اللي هيحصل لو المستخدم ضغط زرار الإرسال في الفورم ده من غير ما يكتب حاجة في الحقل؟<br><code>&lt;form&gt;<br>&nbsp;&nbsp;&lt;input type=\"text\" name=\"username\" required&gt;<br>&nbsp;&nbsp;&lt;button type=\"submit\"&gt;إرسال&lt;/button&gt;<br>&lt;/form&gt;</code>",
    answer: "المتصفح هيمنع إرسال الفورم تلقائياً وهيظهر رسالة تحذير مدمجة بتقول إن الحقل ده لازم يتملى، وده بسبب خاصية <code>required</code>.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 210,
    question: "كام عنصر جوه الصفحة هيتأثر بتنسيق CSS اللي بيستهدف <code>.highlight</code> من الكود ده؟<br><code>&lt;p class=\"highlight\"&gt;نص أول&lt;/p&gt;<br>&lt;span class=\"highlight bold\"&gt;نص تاني&lt;/span&gt;<br>&lt;div id=\"highlight\"&gt;نص تالت&lt;/div&gt;</code>",
    answer: "عنصرين بس (الـ <code>&lt;p&gt;</code> والـ <code>&lt;span&gt;</code>)، لأن الاتنين عندهم class اسمه highlight فعلاً. أما الـ <code>&lt;div&gt;</code> فمش هيتأثر رغم إن فيه كلمة \"highlight\" لأنها موجودة في خاصية <code>id</code> مش <code>class</code>، والمحدد <code>.highlight</code> في CSS بيستهدف الـ class بس.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متقدم"
  },
  {
    id: 211,
    question: "إيه اللي هيحصل لو المتصفح لقى وسم <code>&lt;script src=\"app.js\" defer&gt;&lt;/script&gt;</code> جوه الـ head وملف app.js فيه كود بيغيّر محتوى عنصر في الـ body؟",
    answer: "السكريبت هيتحمّل بالتوازي مع باقي الصفحة، لكن التنفيذ هيتأجل لحد ما المتصفح يخلص بناء الصفحة كاملة (DOM)، فالكود هيلاقي العنصر المطلوب موجود فعلاً في الصفحة ويقدر يعدّل فيه بنجاح من غير أخطاء.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متقدم"
  },
  {
    id: 212,
    question: "الرابط ده هيفتح في نفس التبويب ولا تبويب جديد؟<br><code>&lt;a href=\"page2.html\"&gt;الصفحة التانية&lt;/a&gt;</code>",
    answer: "هيفتح في نفس التبويب، لأن السلوك الافتراضي لأي رابط من غير خاصية <code>target</code> هو <code>target=\"_self\"</code>.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 213,
    question: "إيه اللي هيظهر من الكود ده؟<br><code>&lt;p&gt;الماء صيغته الكيميائية H&lt;sub&gt;2&lt;/sub&gt;O&lt;/p&gt;</code>",
    answer: "هيظهر النص \"الماء صيغته الكيميائية H2O\" ورقم الـ2 هيظهر صغير ومنخفض شوية عن باقي السطر (Subscript) بسبب وسم <code>&lt;sub&gt;</code>.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 214,
    question: "إيه اللي هيظهر من الكود ده؟<br><code>&lt;div&gt;عنصر أول&lt;/div&gt;&lt;div&gt;عنصر تاني&lt;/div&gt;<br>&lt;span&gt;عنصر تالت&lt;/span&gt;&lt;span&gt;عنصر رابع&lt;/span&gt;</code>",
    answer: "العنصرين الأول والتاني هيظهروا كل واحد في سطر منفصل لأن <code>&lt;div&gt;</code> عنصر Block، أما العنصرين التالت والرابع فهيظهروا جنب بعض في نفس السطر لأن <code>&lt;span&gt;</code> عنصر Inline.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 215,
    question: "إيه اللي هيحصل لو المتصفح مش عارف يشغّل صيغة الفيديو الأولى في الكود ده؟<br><code>&lt;video controls&gt;<br>&nbsp;&nbsp;&lt;source src=\"movie.webm\" type=\"video/webm\"&gt;<br>&nbsp;&nbsp;&lt;source src=\"movie.mp4\" type=\"video/mp4\"&gt;<br>&nbsp;&nbsp;الفيديو مش مدعوم<br>&lt;/video&gt;</code>",
    answer: "المتصفح هيتجاهل مصدر الـ webm تلقائياً وهيجرب المصدر التاني (mp4)، ولو نجح هيشغّله عادي. الرسالة \"الفيديو مش مدعوم\" هتظهر بس لو فشل المتصفح يشغّل أي مصدر من الاتنين.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متقدم"
  },

  // ================= أسئلة كود: اكتشاف الخطأ =================
  {
    id: 216,
    question: "إيه الغلط في الكود ده وإزاي تصلّحه؟<br><code>&lt;body&gt;<br>&nbsp;&nbsp;&lt;head&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;title&gt;صفحتي&lt;/title&gt;<br>&nbsp;&nbsp;&lt;/head&gt;<br>&lt;/body&gt;</code>",
    answer: "الغلط إن وسم <code>&lt;head&gt;</code> اتحط جوه <code>&lt;body&gt;</code>، وده غلط في الترتيب لأن <code>&lt;head&gt;</code> لازم يكون قبل <code>&lt;body&gt;</code> مباشرة وعلى نفس مستواه، مش متداخل جواه. الشكل الصح: <code>&lt;head&gt;...&lt;/head&gt;&lt;body&gt;...&lt;/body&gt;</code>.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 217,
    question: "إيه الغلط في الكود ده؟<br><code>&lt;ul&gt;<br>&nbsp;&nbsp;&lt;li&gt;تفاح<br>&nbsp;&nbsp;&lt;li&gt;موز&lt;/li&gt;<br>&lt;/ul&gt;</code>",
    answer: "أول عنصر <code>&lt;li&gt;تفاح&lt;/li&gt;</code> نسي تاج الإغلاق <code>&lt;/li&gt;</code>. الأفضل تقفل كل الوسوم صراحة عشان تتجنب أي سلوك غير متوقع: <code>&lt;li&gt;تفاح&lt;/li&gt;</code>.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 218,
    question: "إيه المشكلة في الكود ده؟<br><code>&lt;div id=\"box\"&gt;المحتوى الأول&lt;/div&gt;<br>&lt;div id=\"box\"&gt;المحتوى التاني&lt;/div&gt;</code>",
    answer: "المشكلة إن نفس قيمة الـ <code>id=\"box\"</code> اتكررت على عنصرين، وده غلط لأن الـ id لازم يكون فريد في الصفحة كلها. الحل إنك تستخدم قيم id مختلفة (زي box1 و box2)، أو تستخدم class لو عايز نفس التنسيق على الاتنين.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متوسط"
  },
  {
    id: 219,
    question: "إيه الغلط في الكود ده وإيه أضراره؟<br><code>&lt;img src=\"team-photo.jpg\"&gt;</code>",
    answer: "الغلط إن الوسم ناقص خاصية <code>alt</code>، وده بيضر الوصولية لمستخدمي قارئات الشاشة وبيضر السيو، وممكن يظهر مكانها مربع فاضي لو الصورة اتأخرت في التحميل. التصحيح: <code>&lt;img src=\"team-photo.jpg\" alt=\"صورة فريق العمل\"&gt;</code>.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 220,
    question: "إيه الغلط في الكود ده اللي هيمنع الضغط على النص \"اسم المستخدم\" من تفعيل الحقل؟<br><code>&lt;label&gt;اسم المستخدم&lt;/label&gt;<br>&lt;input type=\"text\" id=\"username\"&gt;</code>",
    answer: "الـ <code>&lt;label&gt;</code> مش مربوط بالـ input لأنه ناقص خاصية <code>for</code>. التصحيح: <code>&lt;label for=\"username\"&gt;اسم المستخدم&lt;/label&gt;&lt;input type=\"text\" id=\"username\"&gt;</code>، وبكده الضغط على النص هياخد الـ Focus للحقل مباشرة.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 221,
    question: "إيه الغلط في الكود ده؟<br><code>&lt;table&gt;<br>&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;الاسم&lt;/td&gt;&lt;td&gt;العمر&lt;/td&gt;<br>&nbsp;&nbsp;&lt;/tr&gt;<br>&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;أحمد&lt;/td&gt;&lt;td&gt;25&lt;/td&gt;<br>&nbsp;&nbsp;&lt;/tr&gt;<br>&lt;/table&gt;</code>",
    answer: "الصف الأول اللي فيه \"الاسم\" و\"العمر\" مفروض يكون صف عناوين، فكان لازم يستخدم <code>&lt;th&gt;</code> بدل <code>&lt;td&gt;</code> عشان يتوصف دلالياً كعنوان (وبيظهر Bold ومتمركز تلقائياً)، بدل ما يتعامل معاه كصف بيانات عادي زي أي صف تاني.",
    topic: "الجداول",
    level: "متوسط"
  },
  {
    id: 222,
    question: "إيه المشكلة الدلالية في الكود ده؟<br><code>&lt;div class=\"main-navigation\"&gt;<br>&nbsp;&nbsp;&lt;a href=\"/\"&gt;الرئيسية&lt;/a&gt;<br>&nbsp;&nbsp;&lt;a href=\"/about\"&gt;من نحن&lt;/a&gt;<br>&lt;/div&gt;</code>",
    answer: "استخدام <code>&lt;div&gt;</code> هنا مش غلط تقني هيبوّظ العرض، لكنه غلط دلالي (Semantic) لأن ده فعلياً قائمة تنقل رئيسية، فكان المفروض تستخدم وسم <code>&lt;nav&gt;</code> بدل <code>&lt;div&gt;</code> عشان قارئات الشاشة ومحركات البحث تفهم إن ده قسم تنقل.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 223,
    question: "إيه الغلط في الكود ده؟<br><code>&lt;html&gt;<br>&lt;body&gt;<br>&nbsp;&nbsp;&lt;h1&gt;أهلاً بيك&lt;/h1&gt;<br>&lt;/body&gt;<br>&lt;/html&gt;</code>",
    answer: "الصفحة ناقصة وسم <code>&lt;!DOCTYPE html&gt;</code> في الأول ووسم <code>&lt;head&gt;</code> بالكامل (اللي المفروض يحتوي على الأقل على <code>&lt;meta charset&gt;</code> و <code>&lt;title&gt;</code>)، وده ممكن يخلي المتصفح يعرض الصفحة في وضع التوافق القديم (Quirks Mode) بدل الوضع القياسي.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 224,
    question: "إيه الغلط الأمني في الكود ده؟<br><code>&lt;a href=\"https://external-site.com\" target=\"_blank\"&gt;زور الموقع&lt;/a&gt;</code>",
    answer: "الرابط بيفتح موقع خارجي في تبويب جديد بـ <code>target=\"_blank\"</code> من غير خاصية <code>rel=\"noopener noreferrer\"</code>، وده بيسمح للصفحة الخارجية بالوصول لكائن <code>window.opener</code> بتاع صفحتك الأصلية بشكل قد يُستغل أمنياً. التصحيح: إضافة <code>rel=\"noopener noreferrer\"</code> للرابط.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 225,
    question: "إيه الغلط في الكود ده؟<br><code>&lt;button onclick=alert('تم')&gt;احفظ&lt;/button&gt;</code>",
    answer: "قيمة خاصية <code>onclick</code> لازم تتحط بين علامتي تنصيص، فالكتابة الصح تكون <code>&lt;button onclick=\"alert('تم')\"&gt;احفظ&lt;/button&gt;</code>، وإلا المتصفح ممكن يفشل في تفسير الخاصية صح خصوصاً لو فيها مسافات أو رموز خاصة.",
    topic: "الخصائص (Attributes)",
    level: "متوسط"
  },

  // ================= أسئلة كود: اكتب الكود بنفسك =================
  {
    id: 226,
    question: "اكتب كود HTML لعمل قائمة مرقمة فيها 3 خطوات لعمل شاي.",
    answer: "<code>&lt;ol&gt;<br>&nbsp;&nbsp;&lt;li&gt;سخّن الميه&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;حط كيس الشاي&lt;/li&gt;<br>&nbsp;&nbsp;&lt;li&gt;سيبه دقيقتين وقدّمه&lt;/li&gt;<br>&lt;/ol&gt;</code>",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 227,
    question: "اكتب كود لعمل رابط يفتح صفحة \"contact.html\" في تبويب جديد وبشكل آمن.",
    answer: "<code>&lt;a href=\"contact.html\" target=\"_blank\" rel=\"noopener noreferrer\"&gt;تواصل معنا&lt;/a&gt;</code>",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 228,
    question: "اكتب كود لحقل إدخال بريد إلكتروني إجباري (المستخدم لازم يملاه) وله نص إرشادي \"example@mail.com\".",
    answer: "<code>&lt;input type=\"email\" name=\"email\" placeholder=\"example@mail.com\" required&gt;</code>",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 229,
    question: "اكتب كود جدول بسيط فيه صف عناوين واحد يحتوي على \"المنتج\" و\"السعر\"، وبعده صف بيانات واحد \"قلم\" و\"5 جنيه\".",
    answer: "<code>&lt;table&gt;<br>&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;th&gt;المنتج&lt;/th&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;th&gt;السعر&lt;/th&gt;<br>&nbsp;&nbsp;&lt;/tr&gt;<br>&nbsp;&nbsp;&lt;tr&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;قلم&lt;/td&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;td&gt;5 جنيه&lt;/td&gt;<br>&nbsp;&nbsp;&lt;/tr&gt;<br>&lt;/table&gt;</code>",
    topic: "الجداول",
    level: "متوسط"
  },
  {
    id: 230,
    question: "اكتب هيكل HTML دلالي بسيط لصفحة فيها header، محتوى رئيسي، وfooter.",
    answer: "<code>&lt;header&gt;&lt;h1&gt;اسم الموقع&lt;/h1&gt;&lt;/header&gt;<br>&lt;main&gt;&lt;p&gt;المحتوى الرئيسي هنا&lt;/p&gt;&lt;/main&gt;<br>&lt;footer&gt;&lt;p&gt;جميع الحقوق محفوظة&lt;/p&gt;&lt;/footer&gt;</code>",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 231,
    question: "اكتب كود لصورة \"banner.jpg\" عرضها 600 وارتفاعها 300 ووصفها \"بانر ترويجي للعرض الصيفي\".",
    answer: "<code>&lt;img src=\"banner.jpg\" alt=\"بانر ترويجي للعرض الصيفي\" width=\"600\" height=\"300\"&gt;</code>",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 232,
    question: "اكتب كود لقائمة منسدلة (select) فيها 3 مدن: القاهرة، الإسكندرية، أسوان.",
    answer: "<code>&lt;select name=\"city\"&gt;<br>&nbsp;&nbsp;&lt;option value=\"cairo\"&gt;القاهرة&lt;/option&gt;<br>&nbsp;&nbsp;&lt;option value=\"alex\"&gt;الإسكندرية&lt;/option&gt;<br>&nbsp;&nbsp;&lt;option value=\"aswan\"&gt;أسوان&lt;/option&gt;<br>&lt;/select&gt;</code>",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 233,
    question: "اكتب كود لعنوان رئيسي \"مدونتي\" وتحته فقرة نصها \"أهلاً بيكم في مدونتي الشخصية\".",
    answer: "<code>&lt;h1&gt;مدونتي&lt;/h1&gt;<br>&lt;p&gt;أهلاً بيكم في مدونتي الشخصية&lt;/p&gt;</code>",
    topic: "العناوين والفقرات والنصوص",
    level: "مبتدئ"
  },
  {
    id: 234,
    question: "اكتب كود لعنصر قابل للطي (Accordion) بعنوان \"الأسئلة الشائعة\" ومحتوى \"هنجاوب هنا على أسئلتكم\" من غير أي JavaScript.",
    answer: "<code>&lt;details&gt;<br>&nbsp;&nbsp;&lt;summary&gt;الأسئلة الشائعة&lt;/summary&gt;<br>&nbsp;&nbsp;&lt;p&gt;هنجاوب هنا على أسئلتكم&lt;/p&gt;<br>&lt;/details&gt;</code>",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 235,
    question: "اكتب كود لتضمين فيديو خارجي برابط \"https://example.com/video\" جوه الصفحة بعرض 560 وارتفاع 315 مع عنوان وصفي لأغراض الوصولية.",
    answer: "<code>&lt;iframe src=\"https://example.com/video\" width=\"560\" height=\"315\" title=\"فيديو توضيحي\"&gt;&lt;/iframe&gt;</code>",
    topic: "المحتوى المُضمّن (iframe)",
    level: "متقدم"
  },

  // ================= أسئلة كود: قارن بين قطعتين =================
  {
    id: 236,
    question: "إيه الفرق العملي بين القطعتين دول؟<br>الأولى: <code>&lt;script src=\"app.js\"&gt;&lt;/script&gt;</code><br>الثانية: <code>&lt;script src=\"app.js\" defer&gt;&lt;/script&gt;</code>",
    answer: "القطعة الأولى بتوقف تحليل الصفحة (Parsing) تماماً لحد ما السكريبت يتحمّل وينفّذ بالكامل قبل ما يكمل باقي الصفحة، أما القطعة التانية فبتخلي السكريبت يتحمّل بالتوازي مع الصفحة وينفّذ بس بعد ما تخلص الصفحة تحليلها، وده بيدي أداء أفضل وتحميل أسرع.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متقدم"
  },
  {
    id: 237,
    question: "إيه الفرق بين القطعتين دول من ناحية الوصولية (Accessibility)؟<br>الأولى: <code>&lt;img src=\"cat.jpg\"&gt;</code><br>الثانية: <code>&lt;img src=\"cat.jpg\" alt=\"قطة بيضاء بتلعب بكرة صوف\"&gt;</code>",
    answer: "القطعة الأولى مالهاش وصف بديل، فقارئ الشاشة هيقول بس \"صورة\" من غير أي تفاصيل، أما التانية فقارئ الشاشة هيقرأ الوصف الكامل \"قطة بيضاء بتلعب بكرة صوف\"، وده بيدي تجربة أوضح بكتير للمستخدمين اللي معندهمش رؤية.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 238,
    question: "إيه الفرق في الأداء والاستخدام بين القطعتين دول؟<br>الأولى: <code>&lt;div id=\"card1\"&gt;&lt;/div&gt;&lt;div id=\"card2\"&gt;&lt;/div&gt;&lt;div id=\"card3\"&gt;&lt;/div&gt;</code><br>الثانية: <code>&lt;div class=\"card\"&gt;&lt;/div&gt;&lt;div class=\"card\"&gt;&lt;/div&gt;&lt;div class=\"card\"&gt;&lt;/div&gt;</code>",
    answer: "القطعة الأولى بتديك تحكم فردي في كل عنصر لوحده عن طريق id مختلف، لكنها مش عملية لو عايز تنسيق موحد. القطعة التانية بتستخدم نفس الـ class على العناصر الثلاثة، وده أفضل بكتير لو عايز تطبق نفس تنسيق CSS على كل الكروت مرة واحدة من غير تكرار الكود.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متقدم"
  },
  {
    id: 239,
    question: "إيه الفرق في السلوك بين القطعتين دول؟<br>الأولى: <code>&lt;input type=\"text\" disabled&gt;</code><br>الثانية: <code>&lt;input type=\"text\" readonly&gt;</code>",
    answer: "في القطعة الأولى الحقل معطّل تماماً، المستخدم مايقدرش يضغط عليه ولا قيمته بتتبعت مع الفورم لو موجودة. في القطعة التانية الحقل يقدر ياخد Focus ويتقرأ، بس المستخدم مايقدرش يعدّل فيه، وقيمته بتتبعت عادي مع الفورم عند الإرسال.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 240,
    question: "إيه الفرق الدلالي بين القطعتين دول؟<br>الأولى: <code>&lt;div&gt;&lt;h2&gt;مقال عن HTML&lt;/h2&gt;&lt;p&gt;...&lt;/p&gt;&lt;/div&gt;</code><br>الثانية: <code>&lt;article&gt;&lt;h2&gt;مقال عن HTML&lt;/h2&gt;&lt;p&gt;...&lt;/p&gt;&lt;/article&gt;</code>",
    answer: "القطعة الأولى تقنياً هتظهر بنفس الشكل بالظبط، لكن <code>&lt;div&gt;</code> مالوش معنى دلالي، بينما <code>&lt;article&gt;</code> في القطعة التانية بيوضّح لمحركات البحث وقارئات الشاشة إن ده محتوى مستقل بذاته وقابل يتفهم لوحده حتى لو اتنقل لمكان تاني (زي إعادة نشره في RSS Feed مثلاً).",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },

  // ================= Best Practices وأخطاء شائعة =================
  {
    id: 241,
    question: "ليه بيُعتبر غلط شائع إن المبتدئ يكتب أكتر من وسم <code>&lt;html&gt;</code> أو أكتر من <code>&lt;body&gt;</code> واحد في نفس الصفحة؟",
    answer: "لأن المستند لازم يكون له جذر واحد بس (<code>&lt;html&gt;</code> واحد) وجسم واحد بس (<code>&lt;body&gt;</code> واحد)، وتكرارهم بيدي هيكل غير صحيح للمتصفح، وبيخليه يحاول يصلّح الخطأ بطريقته الخاصة اللي ممكن تختلف من متصفح لمتصفح وتسبب نتائج غير متوقعة.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 242,
    question: "إيه الخطأ الشائع اللي بيحصل لما مبتدئ يستخدم وسم <code>&lt;br&gt;</code> بشكل متكرر عشان يعمل مسافة بين فقرتين؟",
    answer: "استخدام كذا <code>&lt;br&gt;</code> متتالية بس عشان تعمل مسافة فراغ هو استغلال غلط للوسم لأغراض تنسيقية بصرية، والصح إنك تستخدم فقرات <code>&lt;p&gt;</code> منفصلة وتتحكم في المسافة بينها بخاصية <code>margin</code> في CSS.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 243,
    question: "ليه بناء الصفحة بالكامل من <code>&lt;div&gt;</code> بس (Div Soup) بيُعتبر ممارسة سيئة؟",
    answer: "لأنها بتفقد الصفحة أي معنى دلالي، فمحركات البحث وقارئات الشاشة معاهاش أي فكرة عن أهمية كل جزء، وبيصعّب على أي مبرمج تاني يفهم بنية الكود بسرعة. الأفضل استخدام العناصر الدلالية المناسبة (header, nav, main, article, footer...) كل ما أمكن.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 244,
    question: "إيه الخطأ الشائع لما مبتدئ يبني فورم تسجيل دخول بحقل باسورد من نوع <code>type=\"text\"</code>؟",
    answer: "ده بيخلي كلمة المرور تظهر واضحة على الشاشة أثناء الكتابة بدل ما تتخفى، وده مشكلة أمان وخصوصية. الصح استخدام <code>&lt;input type=\"password\"&gt;</code> اللي بيخفي المدخلات تلقائياً بنقط أو نجوم.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 245,
    question: "ليه استخدام روابط بنص زي \"اضغط هنا\" فقط (من غير سياق) بيُعتبر ممارسة سيئة؟",
    answer: "لأن قارئات الشاشة بتوفر للمستخدمين اللي عندهم إعاقة بصرية إمكانية استعراض كل الروابط في الصفحة لوحدهم بمعزل عن باقي النص، فلو كل الروابط اسمها \"اضغط هنا\" مش هيقدروا يميزوا الرابط ده بيودّي لإيه. الأفضل تكتب نص وصفي زي \"حمّل تقرير المبيعات\".",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 246,
    question: "إيه الخطأ الشائع لما مبتدئ يستخدم جدول عشان يرتب عناصر التصميم العامة للصفحة (زي عمل أعمدة للـ Header والـ Sidebar)؟",
    answer: "الجداول اتصممت لعرض بيانات منظمة مش لتخطيط الصفحة، واستخدامها في التخطيط بيعقّد الكود، بيضر بالوصولية، ومش بيستجيب كويس للشاشات المختلفة. الأفضل استخدام CSS Flexbox أو Grid للتخطيط العام للصفحة.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 247,
    question: "ليه كتابة كل كود CSS جوه خاصية <code>style</code> في كل عنصر على حدة (Inline CSS) بيُعتبر ممارسة سيئة في مشروع متوسط أو كبير؟",
    answer: "بيخلي التنسيق متبعثر في كل مكان جوه HTML بدل ما يكون منظم في مكان واحد، وبيصعّب تعديل الشكل العام لاحقاً، وبيمنعك من إعادة استخدام نفس التنسيق على عناصر تانية بسهولة. الأفضل تجميع كل التنسيق في ملف CSS خارجي منفصل.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متوسط"
  },
  {
    id: 248,
    question: "إيه الخطأ الشائع في استخدام العناوين (h1-h6) لما مبتدئ يختار حجم العنوان بس عشان \"شكله كبير يعجبه\"؟",
    answer: "العناوين لازم تُستخدم حسب الترتيب الهرمي المنطقي للمحتوى مش حسب الحجم البصري المرغوب، فمينفعش تختار <code>&lt;h3&gt;</code> بس لأن حجمه عجبك وانت أصلاً محتاج <code>&lt;h1&gt;</code>. لو عايز تغيّر الحجم البصري فقط، استخدم CSS بدل ما تغيّر مستوى العنوان الدلالي.",
    topic: "العناوين والفقرات والنصوص",
    level: "متوسط"
  },
  {
    id: 249,
    question: "ليه إعطاء أسماء classes غير واضحة زي <code>class=\"div1\"</code> أو <code>class=\"box2\"</code> ممارسة سيئة؟",
    answer: "لأن الاسم مبيوصفش وظيفة أو محتوى العنصر، وده بيصعّب على أي مبرمج (حتى إنت بعد فترة) يفهم الغرض من العنصر ده من غير ما يرجع يقرا الكود كامل. الأفضل أسماء وصفية زي <code>class=\"product-card\"</code> أو <code>class=\"nav-menu\"</code>.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متوسط"
  },
  {
    id: 250,
    question: "إيه المشكلة في رفع صور بحجم أصلي كبير جداً (زي 4000×3000 بكسل) وعرضها بحجم صغير بس عن طريق خاصيتي width/height؟",
    answer: "المتصفح لسه بيحمّل الصورة بحجمها الأصلي الكامل حتى لو هتتعرض صغيرة، وده بيهدر باندويدث ووقت تحميل بلا داعي. الأفضل تجهّز نسخة من الصورة بالحجم المناسب فعلياً قبل الرفع، أو تستخدم <code>srcset</code> لتوفير أحجام متعددة.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 251,
    question: "ليه استخدام <code>tabindex</code> بقيم موجبة كبيرة (زي 5، 10) على عناصر كتير بيُعتبر ممارسة سيئة؟",
    answer: "لأنه بيكسر الترتيب الطبيعي للتنقل بالـ Tab اللي المستخدم متعوّد عليه (بيبدأ يقفز بترتيب غريب حسب الأرقام)، وده بيربك مستخدمي لوحة المفاتيح وقارئات الشاشة. الأفضل تعتمد على ترتيب العناصر الطبيعي في HTML، وتستخدم <code>tabindex=\"0\"</code> بس لو محتاج تضيف عنصر مش قابل للـ Focus افتراضياً للترتيب الطبيعي.",
    topic: "الخصائص (Attributes)",
    level: "متقدم"
  },
  {
    id: 252,
    question: "ليه الاعتماد على اللون بس للتفرقة بين حالتين (زي \"أخضر يعني ناجح\" و\"أحمر يعني فاشل\") من غير أي نص أو أيقونة بيُعتبر مشكلة وصولية؟",
    answer: "لأن مستخدمين عندهم عمى ألوان (Color Blindness) ممكن ميقدروش يميزوا الفرق بين اللونين، فالأفضل تضيف مؤشر إضافي زي نص أو أيقونة (✓ للناجح و✕ للفاشل) بجانب اللون، مش الاعتماد على اللون لوحده كوسيلة توصيل معلومة.",
    topic: "أسئلة متقدمة وعامة",
    level: "متقدم"
  },
  {
    id: 253,
    question: "إيه الخطأ الشائع في استخدام <code>&lt;b&gt;</code> و <code>&lt;i&gt;</code> بدل <code>&lt;strong&gt;</code> و <code>&lt;em&gt;</code> لما يكون النص فعلاً مهم أو مُشدّد عليه؟",
    answer: "<code>&lt;b&gt;</code> و <code>&lt;i&gt;</code> بيعملوا نفس التأثير البصري بس من غير معنى دلالي، فلو النص فعلاً مهم أو مُشدّد، الأفضل تستخدم <code>&lt;strong&gt;</code> و <code>&lt;em&gt;</code> عشان قارئ الشاشة يوصّل المعنى ده صوتياً برضه، ومحرك البحث يفهم أهميته.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 254,
    question: "إيه المشكلة في بناء فورم كامل بدون أي وسم <code>&lt;label&gt;</code> والاعتماد على <code>placeholder</code> بس كوصف للحقل؟",
    answer: "الـ placeholder بيختفي بمجرد ما المستخدم يبدأ يكتب، فلو نسي إيه الحقل ده هيلاقي نفسه تايه، وقارئ الشاشة في بعض الحالات مش بيتعامل مع الـ placeholder بنفس وضوح الـ label. الأفضل دايماً تستخدم <code>&lt;label&gt;</code> حقيقي مربوط بالحقل، وتقدر تضيف placeholder كمساعدة إضافية بجانبه.",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  },
  {
    id: 255,
    question: "ليه تسمية ملفات HTML بأسماء فيها مسافات أو حروف عربية (زي \"الصفحة الرئيسية.html\") ممارسة غير محبذة؟",
    answer: "لأن المسافات والحروف الخاصة ممكن تتحول لرموز غريبة (Encoding) في الروابط (زي %20 للمسافة)، وده بيصعّب كتابة الروابط ومشاركتها وممكن يسبب مشاكل على بعض السيرفرات. الأفضل استخدام حروف إنجليزية صغيرة وشرطة \"-\" بدل المسافة، زي \"home-page.html\".",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "متوسط"
  },
  {
    id: 256,
    question: "إيه المشكلة في استخدام روابط نسبية غلط زي <code>href=\"images/logo.png\"</code> في صفحة موجودة داخل مجلد فرعي؟",
    answer: "المسار النسبي بيتحسب من مكان الصفحة الحالية مش من جذر الموقع، فلو الصفحة نفسها جوه مجلد فرعي، الرابط ده ممكن يدور على مجلد images غلط ومايلاقيش الصورة. الحل إما تصحح المسار النسبي بدقة (زي <code>../images/logo.png</code>) أو تستخدم مسار مطلق من جذر الموقع زي <code>/images/logo.png</code>.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 257,
    question: "إيه المشكلة في جدول بيانات كبير من غير <code>&lt;caption&gt;</code> ولا أي وسم <code>&lt;th&gt;</code>؟",
    answer: "من غيرهم قارئ الشاشة مش هيقدر يعرّف المستخدم بمحتوى الجدول أو يربط كل خلية بعنوانها الصحيح، فالجدول هيبقى صعب الفهم لمستخدمي الوصولية، حتى لو شكله واضح بصرياً لمستخدم عادي شايف الشاشة.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 258,
    question: "إيه المشكلة في استخدام <code>&lt;h1&gt;</code> عدة مرات في نفس الصفحة لعناوين مختلفة تماماً؟",
    answer: "بيربك التسلسل الهرمي للصفحة ويصعّب على محركات البحث وقارئات الشاشة تحديد إيه الموضوع الرئيسي الفعلي للصفحة. الأفضل استخدام <code>&lt;h1&gt;</code> واحد بس للعنوان الرئيسي، والعناوين الفرعية التانية تكون <code>&lt;h2&gt;</code> أو أقل.",
    topic: "العناوين والفقرات والنصوص",
    level: "مبتدئ"
  },
  {
    id: 259,
    question: "إيه مشكلة تشغيل فيديو تلقائياً بصوت عالي (<code>autoplay</code> بدون <code>muted</code>) بمجرد ما المستخدم يفتح الصفحة؟",
    answer: "غالباً المتصفحات الحديثة أصلاً بتمنع ده وممنعتش الفيديو يشتغل خالص، وحتى لو اشتغل فده بيضايق المستخدم فجأة، بيستهلك بيانات الإنترنت من غير إذنه، وممكن يخليه يسيب الصفحة فوراً. الأفضل تسيب التشغيل قرار للمستخدم، أو لو محتاج autoplay فلازم يكون مصحوب بـ <code>muted</code>.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متوسط"
  },
  {
    id: 260,
    question: "ليه بناء موقع كامل من غير اختبار إمكانية الوصول بلوحة المفاتيح بس (من غير ماوس) بيُعتبر إغفال شائع؟",
    answer: "لأن مستخدمين كتير (خصوصاً ذوي الإعاقات الحركية) بيتصفحوا المواقع بلوحة المفاتيح بس عن طريق Tab، فلو عناصر تفاعلية زي أزرار مبنية من <code>&lt;div&gt;</code> مش قابلة للوصول بالـ Tab، الموقع هيبقى مستحيل الاستخدام لفئة كاملة من المستخدمين. اختبار التنقل بلوحة المفاتيح لازم يبقى جزء أساسي من مراجعة أي صفحة.",
    topic: "أسئلة متقدمة وعامة",
    level: "متقدم"
  },
  {
    id: 261,
    question: "إيه الخطأ الشائع لما مبتدئ يستخدم وسم <code>&lt;a&gt;</code> بدل <code>&lt;button&gt;</code> لعمل زرار بيشغّل كود JavaScript من غير ما يودّي لصفحة تانية؟",
    answer: "استخدام <code>&lt;a&gt;</code> بخاصية <code>href=\"#\"</code> أو من غيرها لأغراض غير التنقل بين الصفحات بيربك المعنى الدلالي (الرابط المفروض يودّي لمكان)، وممكن يسبب مشاكل في سلوك المتصفح (زي القفز لأعلى الصفحة). الأفضل تستخدم <code>&lt;button&gt;</code> لأي إجراء تفاعلي مش بيغيّر الصفحة الحالية.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 262,
    question: "إيه المشكلة في استخدام أكتر من وسم <code>&lt;main&gt;</code> واحد في نفس الصفحة؟",
    answer: "<code>&lt;main&gt;</code> مفروض يمثل المحتوى الرئيسي الفريد للصفحة، فتكراره بيربك قارئات الشاشة والمتصفح في تحديد أنهي جزء هو فعلاً المحتوى الأساسي، ومعظم الأدوات بتتوقع وسم <code>&lt;main&gt;</code> واحد بس ظاهر (Visible) لكل صفحة.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 263,
    question: "ليه الاعتماد على خاصية <code>required</code> بس من غير أي تحقق إضافي من جهة السيرفر (Server-side Validation) يُعتبر خطأ شائع وخطير؟",
    answer: "لأن التحقق اللي بيعمله المتصفح (زي <code>required</code> أو <code>pattern</code>) سهل جداً تخطيه أو تعطيله من المستخدم (زي تعديل الكود من أدوات المطور، أو إرسال الطلب مباشرة بدون فورم)، فلازم يكون فيه تحقق تاني من البيانات على السيرفر نفسه قبل ما يقبلها أو يخزنها، عشان الأمان الحقيقي.",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  },
  {
    id: 264,
    question: "إيه الخطأ الشائع في نسيان وسم <code>&lt;meta charset=\"UTF-8\"&gt;</code> في صفحة عربية؟",
    answer: "من غيره المتصفح ممكن يحاول يخمّن ترميز الصفحة بنفسه وأحياناً بيخمّن غلط، فتظهر الحروف العربية كرموز غريبة (Mojibake) بدل النص المفهوم. الحل إضافة <code>&lt;meta charset=\"UTF-8\"&gt;</code> كأول عنصر تقريباً جوه الـ head.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 265,
    question: "إيه المشكلة في كتابة كل نص الصفحة جوه الصور (زي تصميم بانر فيه نص مكتوب داخل الصورة نفسها) بدل نص HTML عادي؟",
    answer: "النص اللي جوه الصورة مش قابل للتحديد أو النسخ، محرك البحث مش بيقرأه كنص حقيقي، وقارئ الشاشة مش هيقدر يوصله غير عن طريق الـ alt (لو موجود ومفصّل بما يكفي). الأفضل دايماً استخدام نص HTML حقيقي فوق أو بجانب الصور، مش الاعتماد على نص مرسوم جوه الصورة.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 266,
    question: "إيه المشكلة في نسخ كود HTML من موقع تاني ولصقه في مشروعك من غير ما تفهم كل سطر فيه؟",
    answer: "ممكن يجيب معاه أخطاء أو ممارسات قديمة (زي خصائص deprecated)، أو كود مش متوافق مع باقي هيكل صفحتك، أو حتى سكريبتات خارجية مش عايزها. الأفضل تفهم كل جزء بتضيفه لمشروعك وتتأكد إنه مناسب ومتوافق مع الكود بتاعك.",
    topic: "أسئلة متقدمة وعامة",
    level: "متوسط"
  },
  {
    id: 267,
    question: "إيه المشكلة في استخدام صور بدل جداول حقيقية لعرض بيانات (زي جدول أسعار في صورة PNG)؟",
    answer: "البيانات جوه الصورة مش قابلة للتحديد أو النسخ أو البحث فيها، ومحرك البحث مش هيقدر يفهرسها، وقارئ الشاشة مش هيقدر يقرأها. الأفضل استخدام جدول HTML حقيقي حتى لو الشكل احتاج تنسيق CSS إضافي.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 268,
    question: "إيه المشكلة في وضع classes كتير أوي (زي 15 class) على عنصر واحد بدل تنظيم التنسيق بشكل أوضح؟",
    answer: "بيخلي الكود صعب القراءة والتتبع، وبيزوّد احتمال التعارض بين قواعد CSS المختلفة، وبيصعّب معرفة إيه الـ class المسؤول عن إيه بالظبط. الأفضل تنظيم الـ classes بشكل منطقي (زي استخدام منهجية تسمية معروفة) وتبسيط عدد الـ classes لكل عنصر قدر الإمكان.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متوسط"
  },
  {
    id: 269,
    question: "إيه الخطأ في استخدام نفس نص alt لكل الصور في الصفحة زي \"صورة\" في كل مكان؟",
    answer: "ده بيفقد الغرض الأساسي من alt وهو وصف محتوى كل صورة بشكل مختلف ودقيق، فمستخدم قارئ الشاشة هيسمع \"صورة\" على كل صورة في الصفحة من غير ما يعرف الفرق بينهم. كل صورة لازم يكون لها وصف alt خاص بيها يعبّر عن محتواها الفعلي.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 270,
    question: "إيه المشكلة في استخدام <code>&lt;section&gt;</code> لأي تقسيم بصري في الصفحة حتى لو مالوش عنوان أو موضوع واضح؟",
    answer: "<code>&lt;section&gt;</code> المفروض يمثل قسم له موضوع منطقي واضح (وغالباً بيتصاحب بعنوان)، فاستخدامه لمجرد تقسيم بصري بدون معنى واضح بيفقده الغرض الدلالي منه. لو الهدف بس تجميع بصري من غير معنى، الأنسب تستخدم <code>&lt;div&gt;</code> بدلاً منه.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },

  // ================= سيناريوهات عملية =================
  {
    id: 271,
    question: "لو عايز تعمل قسم في صفحتك يحتوي على معلومات جانبية زي إعلانات أو مقالات ذات صلة، مش جزء من المحتوى الأساسي، تستخدم أنهي element؟",
    answer: "تستخدم وسم <code>&lt;aside&gt;</code>، لأنه اتصمم خصيصاً لتمثيل محتوى جانبي غير مرتبط بشكل مباشر بالمحتوى الرئيسي.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "مبتدئ"
  },
  {
    id: 272,
    question: "عندك فورم لازم المستخدم يختار تاريخ ميلاده منه، إيه أنسب نوع input تستخدمه؟",
    answer: "<code>&lt;input type=\"date\"&gt;</code>، لأنه بيدّي أداة اختيار تاريخ جاهزة من المتصفح نفسه من غير الحاجة لمكتبة خارجية، وبيرجّع قيمة موحدة سهلة المعالجة.",
    topic: "الفورمز (Forms)",
    level: "مبتدئ"
  },
  {
    id: 273,
    question: "عندك زرار في الموقع لازم يخلي المستخدم يحمّل ملف PDF مباشرة بدل ما يفتحه في تبويب جديد، إزاي تعمل كده؟",
    answer: "تستخدم خاصية <code>download</code> على وسم <code>&lt;a&gt;</code>، مثال: <code>&lt;a href=\"brochure.pdf\" download&gt;تحميل الكتيّب&lt;/a&gt;</code>.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 274,
    question: "عندك 20 كارت منتج في صفحة، وعايز تطبق نفس التنسيق (لون خلفية، حواف دائرية) على كل الكروت دي بضربة واحدة، تستخدم class ولا id لكل كارت؟",
    answer: "تستخدم <code>class</code> واحد مشترك (زي <code>class=\"product-card\"</code>) على كل الكروت، لأن الـ class مصمم للاستخدام المتكرر على أكتر من عنصر بنفس الوقت، بعكس id اللي المفروض يبقى فريد لكل عنصر.",
    topic: "الديفات والـ span والـ classes والـ ids",
    level: "متوسط"
  },
  {
    id: 275,
    question: "عندك حقل في فورم لازم يقبل بس أرقام من 1 لـ5 (تقييم بالنجوم مثلاً)، إزاي تحدد ده بـ HTML؟",
    answer: "تستخدم <code>&lt;input type=\"number\" min=\"1\" max=\"5\"&gt;</code>، والخاصيتين <code>min</code> و <code>max</code> بيحددوا المدى المسموح للقيمة المدخلة.",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 276,
    question: "عندك جدول بيانات طويل جداً (100 صف) وعايز صف العناوين يفضل مفصول دلالياً عن باقي البيانات كخطوة أولى قبل ما تثبته بصرياً بـ CSS، تستخدم أنهي وسم لصف العناوين ده؟",
    answer: "تحط صف العناوين جوه <code>&lt;thead&gt;</code>، وده بيفصله دلالياً عن باقي بيانات الجدول في <code>&lt;tbody&gt;</code>، وبعدين تقدر تستخدم CSS (زي <code>position: sticky;</code>) عشان تثبته فعلياً وهو المستخدم بيعمل Scroll.",
    topic: "الجداول",
    level: "متوسط"
  },
  {
    id: 277,
    question: "عندك موقع فيه صفحة \"من نحن\" وعايز تعمل رابط ليها من زرار في القائمة العلوية، الصفحتين في نفس المجلد، إزاي تكتب الرابط؟",
    answer: "تستخدم رابط نسبي بسيط زي <code>&lt;a href=\"about.html\"&gt;من نحن&lt;/a&gt;</code>، لأن الملفين في نفس المجلد فمش محتاج مسار معقد.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 278,
    question: "عندك بلوج وعايز تعرض تاريخ نشر كل مقال بشكل يفهمه المتصفح والآلة (مش نص عادي بس)، تستخدم أنهي وسم؟",
    answer: "تستخدم وسم <code>&lt;time&gt;</code> مع خاصية <code>datetime</code>، مثال: <code>&lt;time datetime=\"2026-08-15\"&gt;15 أغسطس 2026&lt;/time&gt;</code>.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 279,
    question: "عندك بودكاست صوتي عايز تضيفه في الصفحة مع أزرار تحكم عادية (تشغيل/إيقاف)، تستخدم أنهي وسم؟",
    answer: "تستخدم <code>&lt;audio src=\"episode1.mp3\" controls&gt;&lt;/audio&gt;</code>، وخاصية <code>controls</code> بتظهر أدوات التحكم الافتراضية بتاعة المتصفح.",
    topic: "الوسائط (فيديو وصوت)",
    level: "مبتدئ"
  },
  {
    id: 280,
    question: "عندك فورم فيه اختيار \"طريقة الدفع\" والمستخدم لازم يختار وسيلة واحدة بس من بين 3 خيارات (نقدي، فيزا، محفظة إلكترونية)، تستخدم checkbox ولا radio button؟",
    answer: "تستخدم <code>radio button</code>، لأنه مصمم بالظبط لحالة اختيار خيار واحد فقط من مجموعة خيارات (بشرط كل الخيارات تشترك في نفس قيمة <code>name</code>).",
    topic: "الفورمز (Forms)",
    level: "متوسط"
  },
  {
    id: 281,
    question: "عندك موقع بطيء بسبب كثرة الصور في صفحة واحدة، وعايز تحسّن سرعة التحميل الأولي من غير ما تقلل عدد الصور، إيه أسرع حل تطبقه في HTML؟",
    answer: "تضيف خاصية <code>loading=\"lazy\"</code> لوسوم <code>&lt;img&gt;</code> اللي مش ظاهرة في أول شاشة (Above the fold)، وده بيأجّل تحميلهم لحد ما المستخدم يقرب منهم بالتمرير.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 282,
    question: "عندك صفحة منتج وعايز تعرض صورة المنتج مع تعليق توضيحي تحتها (زي \"المنتج باللون الأزرق\")، إيه أنسب وسمين تستخدمهم مع بعض؟",
    answer: "تستخدم <code>&lt;figure&gt;</code> عشان يغلف الصورة، وجواه <code>&lt;figcaption&gt;</code> للتعليق التوضيحي، مثال: <code>&lt;figure&gt;&lt;img src=\"product.jpg\" alt=\"المنتج\"&gt;&lt;figcaption&gt;المنتج باللون الأزرق&lt;/figcaption&gt;&lt;/figure&gt;</code>.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 283,
    question: "عندك فورم رفع صور شخصية، وعايز تقبل بس ملفات JPG وPNG وتمنع أي نوع تاني، إزاي تعمل ده في الـ input نفسه؟",
    answer: "تستخدم <code>&lt;input type=\"file\" accept=\"image/png, image/jpeg\"&gt;</code>، وخاصية <code>accept</code> بتوجّه نافذة اختيار الملف تعرض بس الأنواع دي كبداية (لكن لازم يترافق مع تحقق فعلي من السيرفر برضه).",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  },
  {
    id: 284,
    question: "عندك زرار في الموقع شكله أيقونة \"×\" بس من غير أي نص، وعايز قارئ الشاشة يفهم إنه زرار \"إغلاق النافذة\"، إزاي تعمل ده؟",
    answer: "تضيف خاصية <code>aria-label=\"إغلاق\"</code> على الزرار، مثال: <code>&lt;button aria-label=\"إغلاق\"&gt;×&lt;/button&gt;</code>، وده بيوفر وصف نصي لقارئ الشاشة حتى لو مفيش نص ظاهر.",
    topic: "الخصائص (Attributes)",
    level: "متقدم"
  },
  {
    id: 285,
    question: "عندك موقع فيه أيقونة صغيرة عايز تظهر في تبويب المتصفح جنب اسم الصفحة، إيه الوسم اللي تستخدمه؟",
    answer: "تستخدم <code>&lt;link rel=\"icon\" type=\"image/png\" href=\"favicon.png\"&gt;</code> جوه الـ head.",
    topic: "أساسيات HTML والهيكل الأساسي",
    level: "مبتدئ"
  },
  {
    id: 286,
    question: "عندك موقع عايز تضمّن فيه خريطة جوجل ماب لموقع الشركة، إيه الوسم الأنسب لعرضها جوه صفحتك؟",
    answer: "تستخدم وسم <code>&lt;iframe&gt;</code> مع خاصية <code>src</code> برابط تضمين الخريطة من جوجل ماب.",
    topic: "المحتوى المُضمّن (iframe)",
    level: "متوسط"
  },
  {
    id: 287,
    question: "عندك موقع لمتجر إلكتروني، وعايز تعمل قائمة توضّح خطوات إتمام عملية الشراء بالترتيب (1، 2، 3)، تستخدم <code>&lt;ul&gt;</code> ولا <code>&lt;ol&gt;</code>؟",
    answer: "تستخدم <code>&lt;ol&gt;</code> (Ordered List)، لأن ترتيب الخطوات مهم دلالياً هنا (خطوة 1 لازم تحصل قبل خطوة 2)، بعكس <code>&lt;ul&gt;</code> اللي بتُستخدم لعناصر مالهاش ترتيب مهم.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 288,
    question: "عندك فورم بحث في الموقع وعايز حقل البحث ياخد التركيز (Focus) تلقائياً بمجرد ما الصفحة تفتح من غير ما المستخدم يضغط عليه، إزاي تعمل ده؟",
    answer: "تضيف خاصية <code>autofocus</code> لحقل البحث، مثال: <code>&lt;input type=\"search\" autofocus&gt;</code>.",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  },
  {
    id: 289,
    question: "عندك تطبيق ويب وعايز تعرض للمستخدم نسبة اكتمال ملفه الشخصي (زي 60% مكتمل) بشريط بصري، إيه أنسب وسم تستخدمه؟",
    answer: "تستخدم وسم <code>&lt;progress value=\"60\" max=\"100\"&gt;&lt;/progress&gt;</code>، وهو مصمم بالظبط لعرض تقدّم مهمة بصرياً.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متقدم"
  },
  {
    id: 290,
    question: "عندك موقع فيه قسم \"تواصل معنا\" وعايز رقم التليفون الظاهر يكون قابل للضغط عشان يفتح تطبيق الاتصال على الموبايل مباشرة، إزاي تعمل ده؟",
    answer: "تستخدم <code>&lt;a href=\"tel:+201234567890\"&gt;01234567890&lt;/a&gt;</code>، والـ <code>tel:</code> بتخلي المتصفح على الموبايل يفتح تطبيق الاتصال بالرقم ده.",
    topic: "القوائم والصور والروابط",
    level: "متوسط"
  },
  {
    id: 291,
    question: "عندك صفحة خاصة بلوحة تحكم الإدارة (Admin Panel) وعايز تمنع محركات البحث من فهرستها وإظهارها في نتائج البحث، إزاي تعمل ده في HTML؟",
    answer: "تضيف <code>&lt;meta name=\"robots\" content=\"noindex, nofollow\"&gt;</code> جوه الـ head بتاع الصفحة دي.",
    topic: "أسئلة متقدمة وعامة",
    level: "متقدم"
  },
  {
    id: 292,
    question: "عندك جدول أسعار فيه عمود واحد (السعر) عايز تخليه يظهر بلون خلفية مختلف لكل صفوف الجدول، إيه أسرع وسم HTML يساعدك تستهدف العمود ده بـ CSS من غير ما تكرر التنسيق على كل خلية؟",
    answer: "تستخدم <code>&lt;colgroup&gt;</code> و <code>&lt;col&gt;</code>، بحيث تحدد الـ col بتاع عمود السعر وتديله class أو style مباشرة يطبق على العمود كله دفعة واحدة.",
    topic: "الجداول",
    level: "متقدم"
  },
  {
    id: 293,
    question: "عندك فورم اقتراح بلد للشحن، وعايز تدّي المستخدم اقتراحات أثناء الكتابة (Autocomplete) بدل قائمة منسدلة تقليدية طويلة، إيه الوسم المناسب؟",
    answer: "تستخدم وسم <code>&lt;datalist&gt;</code> مربوط بحقل <code>&lt;input&gt;</code> عن طريق خاصية <code>list</code>، وده بيوفر اقتراحات بتظهر أثناء الكتابة مع إمكانية الكتابة الحرة برضه.",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  },
  {
    id: 294,
    question: "عندك موقع إخباري وعايز تعرض جزء تفصيلي إضافي (\"اقرأ المزيد\") لمقال طويل بشكل قابل للطي من غير JavaScript، إيه أنسب وسمين؟",
    answer: "تستخدم <code>&lt;details&gt;</code> و <code>&lt;summary&gt;</code>، بحيث <code>&lt;summary&gt;</code> يكون نص \"اقرأ المزيد\" و<code>&lt;details&gt;</code> يغلف باقي المحتوى المخفي اللي بيظهر عند الضغط.",
    topic: "العناصر الدلالية والـ block/inline",
    level: "متوسط"
  },
  {
    id: 295,
    question: "عندك موقع فيه شعار (Logo) الشركة في الهيدر، وعايز الضغط عليه يودّي المستخدم للصفحة الرئيسية، إزاي تعمل الشعار ده قابل للضغط؟",
    answer: "تحط وسم <code>&lt;img&gt;</code> بتاع الشعار جوه وسم <code>&lt;a href=\"index.html\"&gt;</code>، مثال: <code>&lt;a href=\"index.html\"&gt;&lt;img src=\"logo.png\" alt=\"الرئيسية\"&gt;&lt;/a&gt;</code>.",
    topic: "القوائم والصور والروابط",
    level: "مبتدئ"
  },
  {
    id: 296,
    question: "عندك عنصر جوه صفحة عربية RTL لازم يعرض كود برمجي أو نص إنجليزي بالاتجاه الصحيح (من الشمال لليمين)، إزاي تعمل ده على مستوى العنصر ده بس؟",
    answer: "تضيف خاصية <code>dir=\"ltr\"</code> على العنصر ده تحديداً، مثال: <code>&lt;code dir=\"ltr\"&gt;function test() {}&lt;/code&gt;</code>، وده بيغيّر اتجاهه من غير ما يأثر على باقي الصفحة.",
    topic: "الخصائص (Attributes)",
    level: "متقدم"
  },
  {
    id: 297,
    question: "عندك موقع تعليمي فيه فيديوهات شرح، وعايز توفر ترجمة نصية (Subtitles) لصم أو ضعاف السمع، إيه الوسم اللي تستخدمه جوه <code>&lt;video&gt;</code>؟",
    answer: "تستخدم وسم <code>&lt;track&gt;</code> جوه <code>&lt;video&gt;</code> مع ملف ترجمة مناسب، مثال: <code>&lt;track kind=\"subtitles\" src=\"ar-subs.vtt\" srclang=\"ar\" label=\"عربي\"&gt;</code>.",
    topic: "الوسائط (فيديو وصوت)",
    level: "متقدم"
  },
  {
    id: 298,
    question: "عندك موقع بيحتاج يشتغل بشكل معقول حتى لو JavaScript فشل يتحمّل عند المستخدم لأي سبب (شبكة بطيئة مثلاً)، إيه المبدأ اللي تتبعه في بناء HTML من الأساس؟",
    answer: "تتبع مبدأ الـ Progressive Enhancement، يعني تبني الصفحة الأساسية بـ HTML نظيف شغّال ومفهوم لوحده، وبعدين تضيف طبقات تحسين (تفاعل بـ JavaScript) فوقه تدريجياً، عشان الوظيفة الأساسية تفضل شغالة حتى لو الطبقات الإضافية فشلت.",
    topic: "أسئلة متقدمة وعامة",
    level: "متقدم"
  },
  {
    id: 299,
    question: "عندك موقع عالمي بيدعم شاشات بأحجام وكثافات بكسل مختلفة (موبايل عادي وموبايل بشاشة Retina)، وعايز توفر نسخة أعلى دقة من نفس الصورة للشاشات عالية الكثافة من غير ما تبطئ الأجهزة العادية، إيه الحل في HTML؟",
    answer: "تستخدم خاصية <code>srcset</code> على وسم <code>&lt;img&gt;</code> عشان توفر أكتر من نسخة من نفس الصورة بدقات مختلفة، والمتصفح بيختار تلقائياً النسخة المناسبة لكثافة شاشة الجهاز.",
    topic: "القوائم والصور والروابط",
    level: "متقدم"
  },
  {
    id: 300,
    question: "عندك فورم تسجيل وعايز تتأكد إن كود الرمز البريدي المدخل يتكون بالظبط من 5 أرقام قبل ما يتبعت، إزاي تفرض الشرط ده في HTML من غير JavaScript؟",
    answer: "تستخدم خاصية <code>pattern</code> بتعبير نمطي (Regular Expression) على الـ input، مثال: <code>&lt;input type=\"text\" pattern=\"[0-9]{5}\" title=\"لازم يتكون من 5 أرقام\"&gt;</code>، والمتصفح هيمنع الإرسال لو القيمة مش مطابقة للنمط ده.",
    topic: "الفورمز (Forms)",
    level: "متقدم"
  }
];
