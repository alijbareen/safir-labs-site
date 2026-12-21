// ClickStore landing page: copy for he / ar / en and the missed-inquiry calculator.
// Claims here must match what ClickStore does today (branch feat/verticals-platform).
import { initLang } from "./cs-lang.js";

const COPY = {
  he: {
    title: "ClickStore: עוזר וואטסאפ לעסקים קטנים | Safir Labs",
    metaDescription:
      "ClickStore עונה ללקוחות בוואטסאפ בעברית, בערבית ובאנגלית, שולח קישור לקביעת תור, מסדר את הפניות בלוח אחד ושומר על שבת. נבנה לעסקים קטנים בישראל.",
    skip: "דילוג לתוכן",
    navHelp: "מרכז עזרה",
    badge: "לעסקים קטנים בישראל",
    heroTitle: "אף פנייה בוואטסאפ לא נשארת בלי מענה",
    heroSub:
      "ClickStore עונה ללקוחות שלכם בעברית, בערבית או באנגלית, אוסף את הפרטים, שולח קישור לקביעת תור ומסדר כל פנייה בלוח אחד. כשאתם עונים בעצמכם מהטלפון, הוא מפנה לכם את השיחה.",
    bookDemo: "קביעת הדגמה",
    seeHow: "איך זה עובד",
    ctaNote: "הדגמה של 15 דקות, בלי התחייבות",
    chatCaption: "דוגמה לשיחה בוואטסאפ עם ClickStore",
    chatName: "מיזוג הצפון",
    chatStatus: "עונה אוטומטית",
    chat1: "היי, כמה עולה ניקוי מזגן?",
    chat2: "היי! כאן מיזוג הצפון. ניקוי מזגן מתחיל ב-250 ₪. באיזו עיר אתם?",
    whoCustomer: "הלקוח:",
    whoBot: "ClickStore:",
    footerLabel: "קישורים",
    chat3: "בחיפה",
    chat4: "מעולה. אפשר לבחור מועד לביקור כאן:",
    chatLink: "בחירת מועד",
    indHeading: "חבילות מוכנות לפי סוג העסק",
    indSub: "כל חבילה מגיעה עם שאלות, תשובות ותזכורות שמתאימות לתחום. תחומים נוספים יתווספו בהדרגה.",
    ind1: "חנויות ובוטיקים",
    ind2: "סוכנויות נסיעות",
    ind3: "טכנאים ושירותי שטח",
    ind4: "מספרות וסלוני יופי",
    featuresHeading: "מה ClickStore עושה בשבילכם",
    f1Title: "עונה בשפה של הלקוח",
    f1Body:
      "לפי ההודעה הראשונה ClickStore מזהה אם הלקוח כותב בעברית, בערבית או באנגלית, עונה על שאלות נפוצות מהמידע של העסק ושואל את שאלות ההמשך אחת אחת.",
    f2Title: "קביעת תורים בלי טלפונים",
    f2Body:
      "הלקוח מקבל קישור, בוחר שירות ומועד פנוי ומקבל אישור בוואטסאפ. בחבילות עם תורים יוצאת תזכורת 24 שעות לפני, ואם מישהו מבטל, התור מוצע אוטומטית לבא ברשימת ההמתנה.",
    f3Title: "כל הפניות בלוח אחד",
    f3Body:
      "כל פנייה נכנסת ללוח לידים עם שלב ברור: חדשה, פרטים התקבלו, הצעה נשלחה, נקבע, הושלם. בחבילות עם הצעות מחיר, אם הצעה לא נסגרה, הלקוח מקבל תזכורת עדינה אחרי 48 שעות.",
    f4Title: "מצב שבת",
    f4Body:
      "זמני כניסת השבת וצאתה מחושבים לפי מיקום העסק. בשבת הלקוח מקבל תשובה מנומסת אחת, והודעות מתוזמנות מחכות למוצאי שבת. חגים יתווספו בקרוב.",
    f5Title: "אתם בשליטה",
    f5Body:
      "עניתם ללקוח בעצמכם מאפליקציית WhatsApp Business? הבוט שותק בשיחה הזאת 4 שעות כברירת מחדל, ואם צריך, נכוון את הזמן בשבילכם.",
    f6Title: "פרטיות הלקוחות",
    f6Body:
      "טלפונים ושמות של לקוחות נשמרים מוצפנים. לקוח שכותב \"הסר\" או \"STOP\" מוסר מיד מהודעות שיווקיות, ושיווק נשלח רק למי שהסכים לקבל אותו.",
    howHeading: "איך מתחילים",
    s1Title: "מכירים בהדגמה",
    s1Body: "בשיחה קצרה מבינים את העסק ובוחרים יחד את החבילה שמתאימה לו.",
    s2Title: "מגדירים שירותים ושעות",
    s2Body: "מחירים, שאלות נפוצות, שעות פעילות ומצב שבת, בעברית, בערבית או באנגלית.",
    s3Title: "מחברים את המספר",
    s3Body: "החיבור עובר דרך WhatsApp Business Platform הרשמית של Meta, והמספר ממשיך לעבוד גם באפליקציה בטלפון.",
    statusNote:
      "חיבור למספר אמיתי ייפתח אחרי ש-Meta או ספק וואטסאפ רשמי יאשרו את ClickStore. עד אז תקופת הניסיון רצה במצב בדיקה או על מספר הדגמה.",
    calcHeading: "כמה שווה כל פנייה שלא נענתה?",
    calcSub: "הכניסו את המספרים של העסק. זו הערכה גסה, לא הבטחה.",
    calcMissedLabel: "פניות שלא נענו בשבוע",
    calcRateLabel: "כמה מהן היו נסגרות (%)",
    calcValueLabel: "שווי עבודה ממוצעת (₪)",
    calcPriceLabel: "מחיר חודשי להשוואה (₪)",
    calcMonthLabel: "הכנסה אפשרית בחודש",
    calcYearLabel: "בשנה",
    calcFormula: "החישוב: פניות בשבוע × 52 ÷ 12 × אחוז סגירה × שווי עבודה.",
    verdictMore: "זה בערך פי {ratio} מהמחיר החודשי שהכנסתם.",
    verdictLess: "במספרים האלה המחיר גבוה מההכנסה שאפשר להרוויח.",
    pricingHeading: "מחיר ותקופת ניסיון",
    pricingBadge: "14 ימי ניסיון",
    pricingTitle: "המחיר נקבע בהדגמה",
    pricingBody:
      "עדיין אין מחירון קבוע. בשיחה נתאים חבילה לפי סוג העסק וכמות הפניות, ותקבלו 14 ימי ניסיון עם כל היכולות.",
    pricingNote: "בלי כרטיס אשראי מראש",
    faqHeading: "שאלות נפוצות",
    q1: "מה קורה למספר הוואטסאפ שלי?",
    a1: "המספר נשאר שלכם. בחיבור הרשמי של Meta אפשר להמשיך לענות מאפליקציית WhatsApp Business בטלפון, במקביל ל-ClickStore.",
    q2: "ומה אם הבוט לא יודע לענות?",
    a2: "אחרי שהבוט אסף את הפרטים ואין לו תשובה, הוא משאיר את השיחה לכם. הפנייה מחכה בלוח ואתם עונים מהטלפון.",
    q3: "אפשר להפסיק?",
    a3: "כן. אין התחייבות בתקופת הניסיון, ואפשר להפסיק בכל שלב בפנייה אלינו.",
    q4: "מי רואה את המידע על הלקוחות?",
    a4: "המידע שייך לעסק שלכם ומופיע רק בלוח הניהול שלו. כל עסק מופרד מהאחרים, ואפשר לבקש ייצוא או מחיקה של המידע של כל לקוח.",
    moreHelp: "לכל המדריכים במרכז העזרה",
    bottomTitle: "רוצים לראות את זה על העסק שלכם?",
    bottomSub: "בהדגמה נראה לכם איך ClickStore עונה ללקוחות שלכם, ממלא את הלוח ושומר על השבת.",
    navHome: "דף הבית",
    navPrivacy: "פרטיות",
    navTerms: "תנאים",
    navSupport: "תמיכה",
    mailSubject: "ClickStore: בקשה להדגמה",
  },
  ar: {
    title: "ClickStore: مساعد واتساب للمصالح الصغيرة | Safir Labs",
    metaDescription:
      "ClickStore يرد على زبائنك في واتساب بالعربية والعبرية والإنجليزية، يرسل رابطاً لحجز موعد، يرتّب كل الاستفسارات في لوحة واحدة ويحترم السبت. مصمَّم للمصالح الصغيرة في البلاد.",
    skip: "انتقل إلى المحتوى",
    navHelp: "مركز المساعدة",
    badge: "للمصالح الصغيرة في البلاد",
    heroTitle: "ولا رسالة واتساب تبقى بدون رد",
    heroSub:
      "ClickStore يرد على زبائنك بالعربية أو العبرية أو الإنجليزية، يجمع التفاصيل، يرسل رابطاً لحجز موعد ويرتّب كل استفسار في لوحة واحدة. وعندما ترد بنفسك من هاتفك، يترك لك المحادثة.",
    bookDemo: "احجز عرضاً تجريبياً",
    seeHow: "كيف يعمل",
    ctaNote: "عرض مدته 15 دقيقة، بدون التزام",
    chatCaption: "مثال على محادثة واتساب مع ClickStore",
    chatName: "تكييف الشمال",
    chatStatus: "يرد تلقائياً",
    chat1: "مرحبا، قديش تنظيف المكيف؟",
    chat2: "أهلا! معك تكييف الشمال. تنظيف المكيف بيبلّش من 250 ₪. بأي بلد إنت؟",
    whoCustomer: "الزبون:",
    whoBot: "ClickStore:",
    footerLabel: "روابط",
    chat3: "بحيفا",
    chat4: "تمام. بتقدر تختار موعد للزيارة من هون:",
    chatLink: "اختيار موعد",
    indHeading: "باقات جاهزة حسب نوع المصلحة",
    indSub: "كل باقة تأتي مع أسئلة وأجوبة وتذكيرات تناسب المجال. سنضيف مجالات أخرى تدريجياً.",
    ind1: "محلات وبوتيكات",
    ind2: "مكاتب سفر وسياحة",
    ind3: "فنيّون وخدمات ميدانية",
    ind4: "صالونات وحلاقة",
    featuresHeading: "ماذا يفعل ClickStore لمصلحتك",
    f1Title: "يرد بلغة الزبون",
    f1Body:
      "من أول رسالة يعرف ClickStore إن كان الزبون يكتب بالعربية أو العبرية أو الإنجليزية، يجيب عن الأسئلة الشائعة من معلومات مصلحتك ويطرح أسئلة المتابعة واحداً تلو الآخر.",
    f2Title: "حجز مواعيد بدون مكالمات",
    f2Body:
      "يحصل الزبون على رابط، يختار الخدمة والموعد المتاح ويستلم تأكيداً في واتساب. في الباقات التي فيها مواعيد يصل تذكير قبل 24 ساعة، وإذا ألغى أحدهم يُعرض الموعد تلقائياً على التالي في قائمة الانتظار.",
    f3Title: "كل الاستفسارات في لوحة واحدة",
    f3Body:
      "كل استفسار يدخل إلى لوحة الزبائن مع مرحلة واضحة: جديد، وصلت التفاصيل، أُرسل عرض سعر، تم الحجز، اكتمل. في الباقات التي فيها عروض أسعار، إذا لم يُغلق العرض يصل الزبون تذكير لطيف بعد 48 ساعة.",
    f4Title: "وضع السبت",
    f4Body:
      "مواعيد دخول السبت وخروجه تُحسب حسب موقع مصلحتك. خلال السبت يحصل الزبون على رد مهذّب واحد، والرسائل المجدولة تنتظر حتى خروج السبت. الأعياد قريباً.",
    f5Title: "القرار بيدك",
    f5Body:
      "رددت على الزبون بنفسك من تطبيق WhatsApp Business؟ يتوقف البوت عن الرد في هذه المحادثة 4 ساعات افتراضياً، وإذا احتجت نعدّل المدة لك.",
    f6Title: "خصوصية الزبائن",
    f6Body:
      "أرقام الهواتف والأسماء تُحفظ مشفّرة. الزبون الذي يكتب \"إلغاء\" أو \"توقف\" يُزال فوراً من الرسائل التسويقية، والتسويق يصل فقط لمن وافق على استلامه.",
    howHeading: "كيف تبدأ",
    s1Title: "نتعرّف في العرض",
    s1Body: "في مكالمة قصيرة نفهم طبيعة مصلحتك ونختار معاً الباقة المناسبة لها.",
    s2Title: "تضبط الخدمات والأوقات",
    s2Body: "الأسعار، الأسئلة الشائعة، ساعات العمل ووضع السبت، بالعربية أو العبرية أو الإنجليزية.",
    s3Title: "نربط رقمك",
    s3Body: "الربط يتم عبر منصة WhatsApp Business الرسمية من Meta، ويبقى الرقم يعمل في التطبيق على هاتفك.",
    statusNote:
      "ربط رقم حقيقي يُفتح بعد موافقة Meta أو مزوّد واتساب رسمي على ClickStore. حتى ذلك الحين تعمل فترة التجربة في وضع الاختبار أو على رقم تجريبي.",
    calcHeading: "كم تساوي كل رسالة بقيت بدون رد؟",
    calcSub: "أدخل أرقام مصلحتك. هذا تقدير تقريبي وليس وعداً.",
    calcMissedLabel: "استفسارات بدون رد في الأسبوع",
    calcRateLabel: "كم منها كان سيتحوّل إلى شغل (%)",
    calcValueLabel: "متوسط قيمة الشغل (₪)",
    calcPriceLabel: "سعر شهري للمقارنة (₪)",
    calcMonthLabel: "دخل محتمل في الشهر",
    calcYearLabel: "في السنة",
    calcFormula: "الحساب: استفسارات في الأسبوع × 52 ÷ 12 × نسبة الإغلاق × قيمة الشغل.",
    verdictMore: "هذا أكثر بحوالي {ratio} مرة من السعر الشهري الذي أدخلته.",
    verdictLess: "بهذه الأرقام السعر أعلى من الدخل الذي يمكن استرجاعه.",
    pricingHeading: "السعر وفترة التجربة",
    pricingBadge: "تجربة 14 يوماً",
    pricingTitle: "السعر يُحدَّد في العرض",
    pricingBody:
      "لا توجد قائمة أسعار ثابتة بعد. في المكالمة نختار باقة حسب نوع مصلحتك وعدد الاستفسارات، وتحصل على 14 يوماً تجربة مع كل الميزات.",
    pricingNote: "بدون بطاقة ائتمان مسبقاً",
    faqHeading: "أسئلة شائعة",
    q1: "ماذا يحدث لرقم الواتساب الخاص بي؟",
    a1: "الرقم يبقى لك. مع الربط الرسمي من Meta تستطيع أن تستمر بالرد من تطبيق WhatsApp Business على هاتفك، إلى جانب ClickStore.",
    q2: "وإذا لم يعرف البوت الجواب؟",
    a2: "بعد أن يجمع البوت التفاصيل ولا يجد جواباً، يترك المحادثة لك. الاستفسار ينتظرك في اللوحة وترد من هاتفك.",
    q3: "هل أستطيع التوقف؟",
    a3: "نعم. لا يوجد التزام خلال فترة التجربة، وتستطيع التوقف في أي وقت بالتواصل معنا.",
    q4: "من يرى معلومات الزبائن؟",
    a4: "المعلومات تخص مصلحتك وتظهر فقط في لوحة الإدارة الخاصة بها. كل مصلحة منفصلة عن غيرها، ويمكن طلب تصدير أو حذف معلومات أي زبون.",
    moreHelp: "كل الأدلة في مركز المساعدة",
    bottomTitle: "تريد أن تراه يعمل مع مصلحتك؟",
    bottomSub: "في العرض نريك كيف يرد ClickStore على زبائنك، يملأ اللوحة ويحترم السبت.",
    navHome: "الرئيسية",
    navPrivacy: "الخصوصية",
    navTerms: "الشروط",
    navSupport: "الدعم",
    mailSubject: "ClickStore: طلب عرض تجريبي",
  },
  en: {
    title: "ClickStore: a WhatsApp assistant for small businesses | Safir Labs",
    metaDescription:
      "ClickStore answers WhatsApp customers in Hebrew, Arabic and English, sends a booking link, keeps every inquiry on one board and respects Shabbat. Built for small businesses in Israel.",
    skip: "Skip to content",
    navHelp: "Help center",
    badge: "For small businesses in Israel",
    heroTitle: "No WhatsApp inquiry left unanswered",
    heroSub:
      "ClickStore answers your customers in Hebrew, Arabic or English, collects the details, sends a booking link and keeps every inquiry on one board. When you reply yourself from your phone, it steps aside.",
    bookDemo: "Book a demo",
    seeHow: "How it works",
    ctaNote: "15-minute demo, no commitment",
    chatCaption: "Example WhatsApp chat with ClickStore",
    chatName: "North Cooling",
    chatStatus: "Replies automatically",
    chat1: "Hi, how much is an AC cleaning?",
    chat2: "Hi! This is North Cooling. An AC cleaning starts at ₪250. Which city are you in?",
    whoCustomer: "Customer:",
    whoBot: "ClickStore:",
    footerLabel: "Links",
    chat3: "Haifa",
    chat4: "Great. You can pick a time for the visit here:",
    chatLink: "Pick a time",
    indHeading: "Ready-made packs for your type of business",
    indSub: "Each pack comes with questions, answers and reminders that fit the trade. More trades are on the way.",
    ind1: "Shops & boutiques",
    ind2: "Travel agencies",
    ind3: "Field technicians",
    ind4: "Salons & barbers",
    featuresHeading: "What ClickStore does for you",
    f1Title: "Replies in the customer's language",
    f1Body:
      "From the first message, ClickStore sees whether the customer writes in Hebrew, Arabic or English, answers common questions from your business info and asks follow-up questions one at a time.",
    f2Title: "Bookings without phone calls",
    f2Body:
      "The customer gets a link, picks a service and an open time, and gets a WhatsApp confirmation. Packs with bookings send a reminder 24 hours before, and when someone cancels, the slot is offered to the next person on the waitlist.",
    f3Title: "Every inquiry on one board",
    f3Body:
      "Each inquiry lands on a lead board with a clear stage: new, details received, quote sent, booked, completed. In packs with quotes, an open quote gets a gentle follow-up after 48 hours.",
    f4Title: "Shabbat mode",
    f4Body:
      "Shabbat start and end times are calculated for your location. On Shabbat a customer gets one polite reply, and scheduled messages wait until Shabbat ends. Holidays are coming soon.",
    f5Title: "You stay in control",
    f5Body:
      "Replied to a customer yourself from the WhatsApp Business app? The bot stays quiet in that chat for 4 hours by default, and we can adjust that for you.",
    f6Title: "Customer privacy",
    f6Body:
      "Customer phone numbers and names are stored encrypted. A customer who writes \"STOP\" is removed from marketing at once, and marketing only goes to people who agreed to it.",
    howHeading: "How to get started",
    s1Title: "Meet on a demo",
    s1Body: "In a short call we learn about your business and pick the right pack together.",
    s2Title: "Set services and hours",
    s2Body: "Prices, FAQs, opening hours and Shabbat mode, in Hebrew, Arabic or English.",
    s3Title: "Connect your number",
    s3Body: "The connection goes through Meta's official WhatsApp Business Platform, and the number keeps working in the app on your phone.",
    statusNote:
      "Connecting a real number opens once Meta or an official WhatsApp provider approves ClickStore. Until then, trials run in test mode or on a demo number.",
    calcHeading: "What is an unanswered inquiry worth?",
    calcSub: "Enter your own numbers. This is a rough estimate, not a promise.",
    calcMissedLabel: "Unanswered inquiries per week",
    calcRateLabel: "Share that would have booked (%)",
    calcValueLabel: "Average job value (₪)",
    calcPriceLabel: "Monthly price to compare (₪)",
    calcMonthLabel: "Possible revenue per month",
    calcYearLabel: "Per year",
    calcFormula: "Formula: inquiries per week × 52 ÷ 12 × close rate × job value.",
    verdictMore: "That is about {ratio}× the monthly price you entered.",
    verdictLess: "At these numbers the price is higher than the revenue you would recover.",
    pricingHeading: "Pricing and trial",
    pricingBadge: "14-day trial",
    pricingTitle: "Pricing on the demo call",
    pricingBody:
      "There is no fixed price list yet. On the call we match a plan to your type of business and inquiry volume, and you get a 14-day trial with every feature.",
    pricingNote: "No credit card upfront",
    faqHeading: "Common questions",
    q1: "What happens to my WhatsApp number?",
    a1: "It stays yours. With Meta's official connection you can keep replying from the WhatsApp Business app on your phone, alongside ClickStore.",
    q2: "What if the bot doesn't know the answer?",
    a2: "Once the bot has collected the details and has no answer, it leaves the chat to you. The inquiry waits on your board and you reply from your phone.",
    q3: "Can I stop?",
    a3: "Yes. There is no commitment during the trial, and you can stop at any time by contacting us.",
    q4: "Who can see my customers' data?",
    a4: "The data belongs to your business and shows only in its dashboard. Each business is kept separate, and you can ask for any customer's data to be exported or deleted.",
    moreHelp: "All guides in the help center",
    bottomTitle: "Want to see it on your business?",
    bottomSub: "On the demo we show you how ClickStore answers your customers, fills the board and respects Shabbat.",
    navHome: "Home",
    navPrivacy: "Privacy",
    navTerms: "Terms",
    navSupport: "Support",
    mailSubject: "ClickStore demo request",
  },
};

const $ = (id) => document.getElementById(id);
const inputs = ["calc-missed", "calc-rate", "calc-value", "calc-price"].map($);
const monthOut = $("calc-month-out");
const yearOut = $("calc-year-out");
const verdictEl = $("calc-verdict");
let dict = COPY.he;

const fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const shekel = (n) => "₪" + fmt.format(Math.round(n));

function read(input) {
  const n = Number(input.value);
  if (!Number.isFinite(n) || n < 0) return 0;
  const max = Number(input.max);
  return Number.isFinite(max) && max > 0 ? Math.min(n, max) : n;
}

function updateCalc() {
  const [missed, rate, value, price] = inputs.map(read);
  const yearly = missed * 52 * (rate / 100) * value;
  const monthly = yearly / 12;
  monthOut.textContent = shekel(monthly);
  yearOut.textContent = shekel(yearly);

  let verdict = "";
  if (price > 0 && monthly > 0) {
    verdict =
      monthly >= price
        ? dict.verdictMore.replace("{ratio}", (monthly / price).toFixed(1))
        : dict.verdictLess;
  }
  verdictEl.textContent = verdict;
}

if (inputs.every(Boolean)) {
  inputs.forEach((input) => {
    input.addEventListener("input", updateCalc);
    // Show the value actually used once the field is left (empty, negative or above max).
    input.addEventListener("change", () => {
      const used = read(input);
      if (String(used) !== input.value) input.value = String(used);
      updateCalc();
    });
  });
}

initLang({
  copy: COPY,
  onChange: (_lang, d) => {
    dict = d;
    if (inputs.every(Boolean)) updateCalc();
  },
});
