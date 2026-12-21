# ClickStore — Business Owner FAQ (`he` / `ar` / `en`)

> **Internal sales doc, not published on safirlabs.com.** Answers were checked against ClickStore `feat/verticals-platform` on 2026-12-21. Items still marked **`[CONFIRM]`** are business decisions for Ali (pricing, Meta fees, hosting, support access, cancellation), not code questions.
>
> Facts from the code: owner takeover pause defaults to 4 hours (`WA_HUMAN_TAKEOVER_MINUTES`, per-chat pause/resume exists in the API, dashboard button not built yet); customer phones and names are encrypted with AES-256-GCM; every row is tenant-scoped; export/erase endpoints exist (dashboard buttons not built yet); holidays are not in the Shabbat Sentinel yet; a real number connects only after Meta (Cloud API) or 360dialog approval; until then tenants run in sandbox (messages logged, not sent).

---

## עברית (`he`)

### 1. כמה זה עולה?
מתחילים ב-**14 ימי ניסיון** עם כל היכולות, בלי כרטיס אשראי. המחיר החודשי עדיין לא מפורסם ונקבע בשיחת ההדגמה לפי סוג העסק וכמות הפניות. `[CONFIRM: המחיר הסופי, והאם עלויות ההודעות של Meta כלולות]`

### 2. מה קורה למספר הוואטסאפ הקיים שלי?
המספר נשאר שלך. החיבור עובר דרך הפלטפורמה הרשמית של Meta, ואפשר להמשיך לענות מאפליקציית WhatsApp Business בטלפון במקביל לבוט. אפשר גם לחבר מספר ייעודי. החיבור למספר אמיתי ייפתח אחרי ש-Meta תאשר את ClickStore; עד אז הניסיון רץ במצב בדיקה או על מספר הדגמה.

### 3. מי רואה את הנתונים של הלקוחות שלי?
רק העסק שלך, בלוח הניהול שלו. כל עסק מופרד מהאחרים, ומספרי טלפון ושמות של לקוחות נשמרים מוצפנים. `[CONFIRM: גישה של צוות התמיכה, מיקום האחסון ותקופת השמירה]`

### 4. אפשר לכבות את הבוט?
כשאתה עונה ללקוח מהטלפון, הבוט שותק בשיחה הזאת 4 שעות כברירת מחדל. בשבת הוא שולח רק תשובה אחת. כפתור השהיה בלוח הניהול יתווסף בקרוב; עד אז אנחנו יכולים להשהות אותו בשבילך.

### 5. מה קורה אם הבוט עונה תשובה לא נכונה?
אפשר להיכנס לשיחה ולענות בעצמך מהטלפון, והבוט זז הצידה. כשאין לבוט תשובה, הוא משאיר את השיחה לך. את התשובות הנפוצות אנחנו מעדכנים איתך בזמן ההקמה. `[CONFIRM: מתי בעל העסק יוכל לערוך תשובות לבד]`

### 6. איך מבטלים?
אין התחייבות בתקופת הניסיון. מפסיקים בפנייה אלינו. `[CONFIRM: תהליך הביטול אחרי תשלום, תקופת הודעה מוקדמת וניתוק המספר מ-Meta]`

---

## العربية (`ar`)

### 1. قديش السعر؟
البداية بتجربة **14 يوم** مع كل الميزات، بدون بطاقة ائتمان. السعر الشهري لسا مش منشور، ومنتفق عليه بمكالمة العرض حسب نوع المصلحة وعدد الاستفسارات. `[CONFIRM: السعر النهائي، وهل رسوم رسائل Meta مشمولة]`

### 2. شو بصير برقم الواتساب تبعي؟
الرقم بضل إلك. الربط عبر منصة Meta الرسمية، وبتقدر تكمل ترد من تطبيق WhatsApp Business ع تلفونك جنب البوت. وبتقدر كمان تربط رقم خاص للبوت. ربط رقم حقيقي بيفتح بعد ما توافق Meta على ClickStore؛ لحد هداك الوقت التجربة بتشتغل بوضع الاختبار أو ع رقم تجريبي.

### 3. مين بشوف بيانات زبايني؟
بس مصلحتك، بلوحة الإدارة تبعها. كل مصلحة منفصلة عن غيرها، وأرقام الزباين وأسماءهم محفوظة مشفّرة. `[CONFIRM: وصول فريق الدعم، مكان التخزين، ومدة الاحتفاظ]`

### 4. بقدر أطفّي البوت؟
لما ترد ع الزبون من تلفونك، البوت بسكت بهاي المحادثة 4 ساعات بشكل افتراضي. وبالسبت ببعت رد واحد بس. زر إيقاف بلوحة الإدارة جاي قريباً؛ لحد هداك إحنا بنقدر نوقفه عنك.

### 5. شو بصير إذا البوت جاوب غلط؟
بتقدر تفوت ع المحادثة وترد إنت من تلفونك، والبوت بيترك المحادثة إلك. ولما ما يكون عنده جواب، بيترك المحادثة إلك. الأجوبة الشائعة منحدّثها معك وقت التجهيز. `[CONFIRM: إيمتى صاحب المصلحة رح يقدر يعدّل الأجوبة لحاله]`

### 6. كيف بلغي؟
ما في التزام بفترة التجربة. بتوقف بس تحكي معنا. `[CONFIRM: طريقة الإلغاء بعد الدفع، فترة الإشعار، وفصل الرقم عن Meta]`

---

## English (`en`)

### 1. What does it cost?
You start with a **14-day trial** with every feature and no credit card. Pricing isn't published yet and is set on the demo call based on your type of business and inquiry volume. `[CONFIRM: final price, and whether Meta's per-message fees are included]`

### 2. What happens to my existing WhatsApp number?
It stays yours. The connection goes through Meta's official platform, and you can keep replying from the WhatsApp Business app on your phone alongside the bot. A dedicated number also works. Connecting a real number opens once Meta approves ClickStore; until then, trials run in test mode or on a demo number.

### 3. Who sees my customers' data?
Only your business, in its own dashboard. Each business is kept separate, and customer phone numbers and names are stored encrypted. `[CONFIRM: support access policy, hosting region, retention period]`

### 4. Can I turn the bot off?
When you reply to a customer from your phone, the bot stays quiet in that chat for 4 hours by default. On Shabbat it sends one reply only. A pause button in the dashboard is coming soon; until then we can pause it for you.

### 5. What if it answers wrong?
Join the chat and reply from your phone, and the bot steps aside. When the bot has no answer, it leaves the chat to you. We update the common answers with you during setup. `[CONFIRM: when owners can edit answers themselves]`

### 6. How do I cancel?
There is no commitment during the trial; just tell us. `[CONFIRM: cancellation after payment, notice period, disconnecting the number from Meta]`
