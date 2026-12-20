# ClickStore — Industry Packs Language Review (`he` & `ar`)

Review of all **customer-facing** strings in `ClickStore` (`src/packs/data/*.json` on branch `feat/verticals-platform`):
- `retail.json`
- `travel.json`
- `field-techs.json`
- `salons.json`

**Review criteria:**
- **Hebrew (`he`):** Friendly, short, natural Israeli WhatsApp tone. Avoid bureaucratic phrasing, slash-heavy gender forms (`ענה/י`, `נציג/ה`), and singular/plural mismatches within the same message.
- **Levantine Arabic (`ar`):** Natural spoken Arabic as Arab Israelis actually write on WhatsApp (e.g., `بتقدر` rather than Lebanese `فيك`, `هسّا` rather than `هلّق`, `مشان`/`عشان`, natural conversational phrasing instead of stiff Modern Standard Arabic).
- **RTL & formatting:** Multi-option prompts on one line with numbers and `₪` ranges (`1. ... 2. ...`) can scramble in RTL WhatsApp bubbles; break options onto separate lines.

> **Note:** Only customer-facing fields are reviewed (`tagline`, `scripts.*`, `intake[].prompt`, `intake[].options[].label`, `faqs[].answer`, `followUps[].template`, `sensitiveDataNotice`, `defaultServices[].name`). Internal LLM `persona` prompts and `pipeline` admin labels are excluded. No pack files were edited.

---

## 1. Retail (`retail.json`)

| Key | Current Text | Problem | Suggested Text |
| :--- | :--- | :--- | :--- |
| `tagline.he` | `חנות אונליין, הזמנות בוואטסאפ וחשבוניות אוטומטיות` | OK (clean, short) | *(Keep as is)* |
| `tagline.ar` | `متجر أونلاين، طلبات عالواتساب وفواتير تلقائية` | OK | *(Keep as is)* |
| `scripts.greeting.he` | `היי! 👋 כאן {{businessName}}. איך אפשר לעזור? אפשר לשאול על מוצר, מידה, משלוח או סטטוס הזמנה.` | OK (friendly and clear) | *(Keep as is)* |
| `scripts.greeting.ar` | `أهلا! 👋 معك {{businessName}}. كيف بقدر أساعدك؟ فيك تسأل عن منتج، مقاس، توصيل أو وضع الطلب.` | Unnatural (`فيك` sounds Lebanese; Arab Israelis use `بتقدر`) | `أهلا! 👋 معك {{businessName}}. كيف بقدر أساعدك؟ بتقدر تسأل عن منتج، مقاس، توصيل أو حالة الطلب.` |
| `scripts.intakeComplete.he` | `תודה {{customerName}}! העברתי את הפרטים לצוות, נחזור אליך ממש בקרוב. בינתיים אפשר לראות את כל הקטלוג כאן: {{link}}` | OK | *(Keep as is)* |
| `scripts.intakeComplete.ar` | `شكراً {{customerName}}! بعتت التفاصيل للفريق، ورح نرجعلك قريب كتير. لهلّق فيك تشوف كل الكتالوج هون: {{link}}` | Unnatural (`لهلّق فيك` is Lebanese/Syrian; use `هسّا بتقدر` or `لحدّ ما نرجعلك بتقدر`) | `شكراً {{customerName}}! وصلت التفاصيل للفريق ورح نرجعلك بأقرب وقت. هسّا بتقدر تشوف كل الكتالوج هون: {{link}}` |
| `scripts.handoff.he` | `אני מעביר/ה אותך לנציג/ה אנושי/ת מהחנות, יחזרו אליך כאן בהקדם.` | Bureaucratic / too formal (slash-heavy `מעביר/ה`, `לנציג/ה אנושי/ת`) | `מעבירים אותך לצוות החנות, נחזור אליך כאן ממש בקרוב.` |
| `scripts.handoff.ar` | `رح حوّلك لحدا من المحل، رح يرجعولك هون بأسرع وقت.` | OK (natural) | *(Keep as is)* |
| `scripts.offHours.he` | `תודה שפנית ל{{businessName}}! אנחנו כרגע מחוץ לשעות הפעילות. ההודעה נשמרה ונחזור אליך כשנפתח. אפשר להזמין בכל שעה דרך האתר: {{link}}` | Slightly long/formal (`מחוץ לשעות הפעילות`) | `היי, תודה שפנית ל{{businessName}}! אנחנו סגורים כרגע, שמרנו את ההודעה ונחזור אליך כשנפתח. בינתיים אפשר להזמין באתר: {{link}}` |
| `scripts.offHours.ar` | `شكراً إنك تواصلت مع {{businessName}}! إحنا هلّق برّا ساعات الدوام. رسالتك محفوظة ورح نرجعلك أول ما نفتح. فيك تطلب بأي وقت من الموقع: {{link}}` | Unnatural (`هلّق`, `فيك`) | `شكراً لتواصلك مع {{businessName}}! إحنا مسكّرين هسّا، رسالتك محفوظة ورح نرجعلك أول ما نفتح. بتقدر تطلب بأي وقت من الموقع: {{link}}` |
| `scripts.shabbat.he` | `שבת שלום! 🕯️ {{businessName}} סגורה בשבת. ההודעה שלך נשמרה ונחזור אליך במוצאי שבת.` | Minor (`סגורה` assumes feminine `חנות`, OK, or `סגורים`) | `שבת שלום! 🕯️ ב{{businessName}} סגורים בשבת. ההודעה נשמרה ונחזור אליך במוצאי שבת.` |
| `scripts.shabbat.ar` | `{{businessName}} مسكّر يوم السبت. رسالتك محفوظة ورح نرجعلك مساء السبت بعد ما نفتح.` | OK | *(Keep as is)* |
| `scripts.optOutConfirm.he` | `הוסרת מרשימת התפוצה של {{businessName}}. לא נשלח לך יותר הודעות שיווקיות. עדכונים על הזמנות קיימות ימשיכו להגיע.` | Too formal (`רשימת התפוצה`) | `הסרנו אותך מהודעות שיווקיות של {{businessName}}. נמשיך לשלוח רק עדכונים על הזמנות קיימות.` |
| `scripts.optOutConfirm.ar` | `تم إلغاء اشتراكك من رسائل {{businessName}} التسويقية. رح توصلك بس تحديثات عن طلباتك الموجودة.` | Too formal (MSA `تم إلغاء اشتراكك`) | `لغينا اشتراكك من رسائل {{businessName}} التسويقية. رح توصلك بس تحديثات عن طلباتك الحالية.` |
| `intake[interest].prompt.he` | `איזה מוצר מעניין אותך? אפשר לכתוב שם, צבע או מידה.` | OK | *(Keep as is)* |
| `intake[interest].prompt.ar` | `شو المنتج اللي مهتم فيه؟ فيك تكتب الاسم، اللون أو المقاس.` | Unnatural (`فيك`) | `أي منتج بهمّك؟ بتقدر تكتب الاسم، اللون أو المقاس.` |
| `intake[city].prompt.he` | `לאיזו עיר המשלוח, או שנוח לך איסוף עצמי?` | OK | *(Keep as is)* |
| `intake[city].prompt.ar` | `لأي بلد بدك التوصيل، ولا بتفضّل تيجي تاخده بنفسك؟` | OK (natural) | *(Keep as is)* |
| `intake[name].prompt.he` | `ואיך קוראים לך?` | OK | *(Keep as is)* |
| `intake[name].prompt.ar` | `وشو اسمك؟` | OK | *(Keep as is)* |
| `faqs[shipping].answer.he` | `משלוחים יוצאים בימים א'–ה' ומגיעים בדרך כלל תוך 2–4 ימי עסקים. אפשר גם איסוף עצמי מהחנות.` | OK | *(Keep as is)* |
| `faqs[shipping].answer.ar` | `التوصيل بيطلع من الأحد للخميس وعادةً بيوصل خلال 2–4 أيام عمل. وفيك كمان تاخد الطلب من المحل.` | Unnatural (`فيك`) | `التوصيل بيطلع من الأحد للخميس وعادةً بوصل خلال 2–4 أيام عمل، وبتقدر كمان تستلم من المحل.` |
| `faqs[returns].answer.he` | `אפשר לבטל עסקה תוך 14 יום מקבלת המוצר לפי חוק הגנת הצרכן, כשהמוצר לא בשימוש ובאריזה המקורית. דמי ביטול עד 5% או 100 ₪, הנמוך מביניהם.` | Too bureaucratic (`לפי חוק הגנת הצרכן`, `הנמוך מביניהם`) | `אפשר להחזיר או לבטל תוך 14 יום מקבלת המוצר (כשהוא חדש ובאריזה המקורית). דמי ביטול הם עד 5% או 100 ₪ (הנמוך מביניהם).` |
| `faqs[returns].answer.ar` | `فيك تلغي الصفقة خلال 14 يوم من استلام المنتج حسب قانون حماية المستهلك، إذا المنتج مش مستعمل وبكرتونته الأصلية. رسوم الإلغاء لحد 5% أو 100 ₪، الأقل منهم.` | Wrong word / too formal (`الصفقة`, `فيك`, `حسب قانون حماية المستهلك`) | `بتقدر ترجّع أو تلغي الطلب خلال 14 يوم من الاستلام إذا المنتج جديد وبعلبته الأصلية. رسوم الإلغاء لحد 5% أو 100 ₪ (الأقل بينهم).` |
| `faqs[payment].answer.he` | `אפשר לשלם באשראי או בביט דרך עמוד תשלום מאובטח. מקבלים חשבונית מס במייל או בוואטסאפ מיד אחרי התשלום.` | OK | *(Keep as is)* |
| `faqs[payment].answer.ar` | `فيك تدفع بالفيزا أو ببيت من صفحة دفع آمنة، وبتوصلك فاتورة ضريبية عالإيميل أو الواتساب بعد الدفع مباشرة.` | Unnatural (`فيك`, `بيت` without context can confuse) | `بتقدر تدفع ببطاقة ائتمان أو عبر Bit من صفحة دفع آمنة، وبتوصلك الفاتورة عالإيميل أو الواتساب دغري بعد الدفع.` |
| `faqs[sizes].answer.he` | `כתבו לי את הגובה והמידה שאתם לובשים בדרך כלל, ואמליץ על המידה המתאימה. אם לא מתאים, אפשר להחליף.` | OK (consistent plural) | *(Keep as is)* |
| `faqs[sizes].answer.ar` | `اكتبلي طولك والمقاس اللي عادةً بتلبسه، وبنصحك بالمقاس المناسب. وإذا ما زبط، فيك تبدّل.` | Unnatural (`فيك`) | `اكتبلي طولك والمقاس اللي عادةً بتلبسه، وبنصحك بالمقاس المناسب. وإذا ما زبط، بتقدر تبدّل.` |
| `faqs[hours].answer.he` | `שעות הפעילות והכתובת מופיעות בעמוד החנות: {{link}}` | OK | *(Keep as is)* |
| `faqs[hours].answer.ar` | `ساعات الدوام والعنوان موجودين بصفحة المحل: {{link}}` | OK | *(Keep as is)* |
| `followUps[review_request].template.he` | `היי {{customerName}}, ההזמנה מ{{businessName}} הגיעה בשלום? נשמח לשמוע מה דעתך 🙏` | OK | *(Keep as is)* |
| `followUps[review_request].template.ar` | `مرحبا {{customerName}}، وصلك طلبك من {{businessName}} بخير؟ حابين نسمع رأيك 🙏` | OK | *(Keep as is)* |

---

## 2. Travel (`travel.json`)

| Key | Current Text | Problem | Suggested Text |
| :--- | :--- | :--- | :--- |
| `tagline.he` | `כל פנייה לחופשה הופכת להצעת מחיר מסודרת, עם תזכורות עד ההמראה` | OK | *(Keep as is)* |
| `tagline.ar` | `كل استفسار عن رحلة بيصير عرض سعر مرتّب، مع تذكيرات لحد الطيران` | OK | *(Keep as is)* |
| `scripts.greeting.he` | `היי! ✈️ כאן {{businessName}}. נשמח לתכנן איתך את הטיול הבא. כמה שאלות קצרות ונכין לך הצעה מותאמת.` | OK | *(Keep as is)* |
| `scripts.greeting.ar` | `أهلا! ✈️ معك {{businessName}}. حابين نخطط معك رحلتك الجاية. كم سؤال قصير وبنجهزلك عرض على قياسك.` | OK | *(Keep as is)* |
| `scripts.intakeComplete.he` | `מעולה {{customerName}}! קיבלנו: {{destination}}, יציאה ב-{{departureDate}}. סוכן/ת יבדוק טיסות ומלונות ונשלח לך הצעה מסודרת בהקדם.` | Slash-heavy (`סוכן/ת יבדוק`) | `מעולה {{customerName}}! קיבלנו: {{destination}}, יציאה ב-{{departureDate}}. הצוות יבדוק טיסות ומלונות ונשלח לך הצעה מסודרת בהקדם.` |
| `scripts.intakeComplete.ar` | `تمام {{customerName}}! وصلنا: {{destination}}، السفر بـ {{departureDate}}. رح يفحص موظف الطيران والفنادق ونبعتلك عرض مرتّب بأقرب وقت.` | Word order (`رح يفحص موظف الطيران` sounds like "airport inspector") | `تمام {{customerName}}! وصلنا: {{destination}}، السفر بـ {{departureDate}}. الموظف رح يفحصلك الطيران والفنادق ونبعتلك عرض مرتّب بأقرب وقت.` |
| `scripts.handoff.he` | `אני מעביר/ה אותך לסוכן/ת נסיעות אנושי/ת, יחזרו אליך כאן בהקדם.` | Slash-heavy / bureaucratic | `מעבירים אותך לסוכן נסיעות שלנו, יחזרו אליך כאן בהקדם.` |
| `scripts.handoff.ar` | `رح حوّلك لموظف سفر، رح يرجعلك هون بأسرع وقت.` | Slightly stiff (`موظف سفر`) | `رح حوّلك لوكيل السفر عندنا، رح يرجعلك هون بأسرع وقت.` |
| `scripts.offHours.he` | `תודה שפנית ל{{businessName}}! המשרד סגור כרגע. ענה/י על השאלות שלי ונכין לך הצעה ברגע שנחזור.` | Slash-heavy (`ענה/י`) | `תודה שפנית ל{{businessName}}! המשרד סגור כרגע. אפשר לענות על השאלות כאן ונכין לך הצעה ברגע שנחזור.` |
| `scripts.offHours.ar` | `شكراً إنك تواصلت مع {{businessName}}! المكتب مسكّر هلّق. جاوبني على الأسئلة ورح نجهزلك العرض أول ما نرجع.` | Unnatural (`هلّق`) | `شكراً لتواصلك مع {{businessName}}! المكتب مسكّر هسّا. جاوبني ع الأسئلة ورح نجهزلك العرض أول ما نرجع.` |
| `scripts.shabbat.he` | `שבת שלום! 🕯️ המשרד של {{businessName}} סגור בשבת. ההודעה נשמרה ונחזור אליך במוצאי שבת. במקרה חירום בחו״ל, פנו לנציגות ישראל הקרובה.` | Singular/plural mix (`אליך` then `פנו`) | `שבת שלום! 🕯️ המשרד של {{businessName}} סגור בשבת. ההודעה נשמרה ונחזור אליך במוצאי שבת. במקרה חירום בחו״ל, יש לפנות לנציגות ישראל הקרובה.` |
| `scripts.shabbat.ar` | `مكتب {{businessName}} مسكّر يوم السبت. رسالتك محفوظة ورح نرجعلك مساء السبت. بحالة طوارئ برّا البلاد، تواصل مع أقرب سفارة أو قنصلية.` | Slightly formal (`تواصل مع`) | `مكتب {{businessName}} مسكّر يوم السبت. رسالتك محفوظة ورح نرجعلك مساء السبت. بحالة طوارئ برّا البلاد، اتصل بأقرب سفارة أو قنصلية.` |
| `scripts.optOutConfirm.he` | `הוסרת מרשימת הדיוור של {{businessName}}. נמשיך לשלוח רק עדכונים על הזמנות קיימות.` | Too formal (`רשימת הדיוור`) | `הסרנו אותך מהודעות שיווקיות של {{businessName}}. נמשיך לשלוח רק עדכונים על הזמנות קיימות.` |
| `scripts.optOutConfirm.ar` | `تم إلغاء اشتراكك من رسائل {{businessName}} التسويقية. رح نبعتلك بس تحديثات عن حجوزاتك الموجودة.` | Too formal (MSA `تم إلغاء اشتراكك`) | `لغينا اشتراكك من رسائل {{businessName}} التسويقية. رح نبعتلك بس تحديثات عن حجوزاتك الحالية.` |
| `scripts.quoteSent.he` | `{{customerName}}, ההצעה לטיול ל{{destination}} מוכנה: {{quoteAmount}} ₪. כל הפרטים כאן: {{link}}. מחירי טיסות משתנים מהר, אז כדאי לאשר בהקדם.` | Slightly repetitive (`לטיול ל{{destination}}`) | `{{customerName}}, ההצעה שלך ל{{destination}} מוכנה: {{quoteAmount}} ₪. כל הפרטים כאן: {{link}}. מחירי טיסות משתנים מהר, כדאי לאשר בהקדם.` |
| `scripts.quoteSent.ar` | `{{customerName}}، عرض رحلتك لـ {{destination}} جاهز: {{quoteAmount}} ₪. كل التفاصيل هون: {{link}}. أسعار الطيران بتتغير بسرعة، فالأفضل تأكد بأقرب وقت.` | OK | *(Keep as is)* |
| `intake[destination].prompt.he` | `לאן חולמים לטוס? (עיר, מדינה, או ״עוד לא החלטנו״)` | OK | *(Keep as is)* |
| `intake[destination].prompt.ar` | `لوين حابب تسافر؟ (مدينة، دولة، أو «لسا ما قررنا»)` | Singular/plural mix (`حابب` vs `قررنا`) | `لوين حابين تسافروا؟ (مدينة، دولة، أو «لسّا ما قررنا»)` |
| `intake[departureDate].prompt.he` | `באיזה תאריך תרצו לצאת? (למשל 14/08)` | OK | *(Keep as is)* |
| `intake[departureDate].prompt.ar` | `بأي تاريخ حابين تسافروا؟ (مثلاً 14/08)` | OK | *(Keep as is)* |
| `intake[returnDate].prompt.he` | `ומתי חוזרים? (אפשר לכתוב ״דלג״ אם עוד לא ידוע)` | OK | *(Keep as is)* |
| `intake[returnDate].prompt.ar` | `وإمتى راجعين؟ (فيك تكتب «تخطي» إذا لسا مش معروف)` | Unnatural (`فيك`, `تخطي` is formal UI) | `وإمتى راجعين؟ (بتقدر تكتب «ديلوج» / «تخطي» إذا لسّا مش معروف)` *(Note: keep keyword matching `تخطي` if parser expects it)* |
| `intake[travelers].prompt.he` | `כמה נוסעים? (כולל ילדים ותינוקות)` | OK | *(Keep as is)* |
| `intake[travelers].prompt.ar` | `كم مسافر؟ (مع الأولاد والأطفال)` | Redundant (`الأولاد والأطفال`) | `كم مسافر؟ (شامل الأولاد والصغار)` |
| `intake[budget].prompt.he` | `מה התקציב בערך לאדם? 1. עד 3,000 ₪  2. 3,000–6,000 ₪  3. מעל 6,000 ₪  4. גמיש` | RTL/punctuation (inline numbers + `₪` ranges can jump in RTL) | Put each option on its own line (`\n1. עד 3,000 ₪\n2. 3,000–6,000 ₪\n3. מעל 6,000 ₪\n4. גמיש`) |
| `intake[budget].prompt.ar` | `قديش الميزانية تقريباً للشخص؟ 1. لحد 3,000 ₪  2. 3,000–6,000 ₪  3. أكتر من 6,000 ₪  4. مرن` | RTL/punctuation + `مرن` (gender: ميزانية is feminine -> `مرنة`) | `قديش الميزانية تقريباً للشخص؟\n1. لحد 3,000 ₪\n2. 3,000–6,000 ₪\n3. أكثر من 6,000 ₪\n4. مرنة` |
| `intake[budget].options[3].label.ar` | `مرن` | Gender agreement (`תקציב`/budget -> `ميزانية` is feminine) | `مرنة` |
| `intake[name].prompt.he` | `על שם מי ההצעה?` | OK | *(Keep as is)* |
| `intake[name].prompt.ar` | `العرض باسم مين؟` | OK | *(Keep as is)* |
| `faqs[visa].answer.he` | `דרישות הוויזה תלויות ביעד ובדרכון שלך. נבדוק עבורך לפני ההזמנה. יעדים נפוצים: ארה״ב דורשת ESTA, בריטניה דורשת ETA, ולרוב מדינות אירופה אין צורך בוויזה לישראלים. ההחלטה הסופית של רשויות היעד.` | Slightly long | `דרישות הוויזה תלויות ביעד ובדרכון שלך — נבדוק עבורך לפני ההזמנה (למשל ESTA לארה״ב, ETA לבריטניה, ולרוב אירופה אין צורך לישראלים). ההחלטה הסופית היא של רשויות היעד.` |
| `faqs[visa].answer.ar` | `شروط الفيزا بتعتمد عالوجهة وعلى جواز سفرك، ورح نفحصلك قبل الحجز. أمثلة: أمريكا بدها ESTA، بريطانيا بدها ETA، ومعظم دول أوروبا ما بدها فيزا لحاملي الجواز الإسرائيلي. القرار النهائي لسلطات الدولة.` | Slightly formal (`لحاملي الجواز الإسرائيلي`) | `شروط الفيزا بتعتمد ع الوجهة وجواز سفرك، ومنفحصلك قبل الحجز (مثلاً أمريكا بدها ESTA، بريطانيا بدها ETA، ومعظم أوروبا ما بدها فيزا للجواز الإسرائيلي). القرار النهائي لسلطات الدولة.` |
| `faqs[passport].answer.he` | `ברוב היעדים הדרכון צריך להיות בתוקף לפחות 6 חודשים מיום החזרה. כדאי לבדוק עכשיו, כי חידוש דרכון יכול לקחת כמה שבועות.` | OK | *(Keep as is)* |
| `faqs[passport].answer.ar` | `بمعظم الدول لازم يكون الجواز صالح 6 شهور على الأقل من يوم الرجعة. افحصه هلّق، لأنه تجديد الجواز ممكن ياخد كم أسبوع.` | Unnatural (`هلّق`) | `بمعظم الدول لازم الجواز يكون ساري 6 شهور ع الأقل من يوم الرجعة. افحصه هسّا، لأن تجديد الجواز ممكن ياخد كم أسبوع.` |
| `faqs[baggage].answer.he` | `הכבודה תלויה בחברת התעופה ובסוג הכרטיס. בטיסות זולות לרוב רק תיק קטן כלול, ומזוודה עולה בנפרד. נפרט את זה בהצעה כדי שלא יהיו הפתעות.` | OK | *(Keep as is)* |
| `faqs[baggage].answer.ar` | `العفش بيعتمد على شركة الطيران ونوع التذكرة. بالطيران الرخيص عادةً بس شنطة صغيرة مشمولة، والشنطة الكبيرة بتنحسب لحال. رح نوضّح هاد بالعرض عشان ما يكون في مفاجآت.` | Minor (`لحال` -> `لحالها`, `هاد` -> `هالإشي`) | `الشنط بتعتمد على شركة الطيران ونوع التذكرة. باللو-كوست عادةً بس شنطة صغيرة مشمولة، والكبيرة بتنحسب لحالها. منوضّح كل إشي بالعرض عشان ما يكون في مفاجآت.` |
| `faqs[insurance].answer.he` | `אנחנו ממליצים בחום על ביטוח נסיעות שכולל רפואה, ביטול טיסה וכבודה. נצרף אפשרויות להצעה.` | OK | *(Keep as is)* |
| `faqs[insurance].answer.ar` | `منصحك كتير بتأمين سفر بيشمل علاج، إلغاء طيران وعفش. رح نضيف خيارات للعرض.` | Typo (`منصحك` missing `ن` -> `مننصحك`) | `مننصحك كتير بتأمين سفر يشمل علاج، إلغاء طيران وشنط. رح نضيفلك خيارات بالعرض.` |
| `faqs[cancellation].answer.he` | `תנאי הביטול שונים לכל טיסה ומלון ויופיעו בהצעה לפני שמשלמים. חלק מהכרטיסים לא ניתנים להחזר.` | OK | *(Keep as is)* |
| `faqs[cancellation].answer.ar` | `شروط الإلغاء بتختلف لكل رحلة وفندق، ورح تكون مكتوبة بالعرض قبل ما تدفع. في تذاكر ما بترجع مصاريها.` | OK | *(Keep as is)* |
| `followUps[quote_nudge].template.he` | `היי {{customerName}}, רציתי לוודא שראית את ההצעה לטיול ל{{destination}}. יש שאלות? מחירים יכולים להשתנות, אז נשמח לשריין לך כבר עכשיו.` | OK | *(Keep as is)* |
| `followUps[quote_nudge].template.ar` | `مرحبا {{customerName}}، حبيت أتأكد إنك شفت عرض رحلتك لـ {{destination}}. عندك أسئلة؟ الأسعار ممكن تتغير، فبنحب نحجزلك من هلّق.` | Unnatural (`من هلّق`) | `مرحبا {{customerName}}، حبيت أتأكد إنك شفت عرض رحلتك لـ {{destination}}. عندك أسئلة؟ الأسعار ممكن تتغير، فإذا حابب منقدر نحجزلك من هسّا.` |
| `followUps[preflight_checklist].template.he` | `{{customerName}}, עוד שבוע ל{{destination}}! ✈️ צ׳קליסט: דרכון בתוקף 6 חודשים, ויזה/ESTA אם צריך, ביטוח נסיעות, צ׳ק-אין אונליין 24 שעות לפני, ומטען לפי ההגבלות של חברת התעופה.` | OK | *(Keep as is)* |
| `followUps[preflight_checklist].template.ar` | `{{customerName}}، ضايل أسبوع لـ {{destination}}! ✈️ قائمة: جواز صالح 6 شهور، فيزا/ESTA إذا لازم، تأمين سفر، تشيك-إن أونلاين قبل 24 ساعة، والشنط حسب شروط شركة الطيران.` | Minor (`قائمة` -> `تذكير سريع`, `صالح` -> `ساري`) | `{{customerName}}، ضايل أسبوع لـ {{destination}}! ✈️ تذكير سريع: جواز ساري 6 شهور، فيزا/ESTA إذا لازم، تأمين سفر، تشيك-إن أونلاين قبل 24 ساعة، والشنط حسب شروط شركة الطيران.` |
| `followUps[welcome_back].template.he` | `ברוכים השבים {{customerName}}! איך היה ב{{destination}}? נשמח לשמוע, ולתכנן איתך את הטיול הבא.` | OK | *(Keep as is)* |
| `followUps[welcome_back].template.ar` | `الحمدلله عالسلامة {{customerName}}! كيف كانت {{destination}}؟ حابين نسمع منك، ونخطط معك الرحلة الجاية.` | OK (very natural) | *(Keep as is)* |

---

## 3. Field Technicians (`field-techs.json`)

| Key | Current Text | Problem | Suggested Text |
| :--- | :--- | :--- | :--- |
| `tagline.he` | `קריאות שירות מסודרות: תקלה, עיר, תמונה ודחיפות, ותזכורת לטיפול שנתי` | OK | *(Keep as is)* |
| `tagline.ar` | `طلبات صيانة مرتّبة: العطل، البلد، صورة والاستعجال، وتذكير بالصيانة السنوية` | OK | *(Keep as is)* |
| `scripts.greeting.he` | `שלום! 🔧 כאן {{businessName}}. ספרו לי מה התקלה ונתאם טכנאי בהקדם.` | OK | *(Keep as is)* |
| `scripts.greeting.ar` | `مرحبا! 🔧 معك {{businessName}}. احكيلي شو العطل ومنرتب فني بأسرع وقت.` | OK | *(Keep as is)* |
| `scripts.intakeComplete.he` | `תודה {{customerName}}! קיבלנו את הקריאה ב{{city}}: {{issue}}. נחזור אליך עם מועד לביקור או הצעת מחיר. אפשר גם לבחור מועד כאן: {{link}}` | OK | *(Keep as is)* |
| `scripts.intakeComplete.ar` | `شكراً {{customerName}}! وصلنا طلبك بـ {{city}}: {{issue}}. رح نرجعلك بموعد زيارة أو عرض سعر. وفيك كمان تختار موعد من هون: {{link}}` | Unnatural (`فيك`) | `شكراً {{customerName}}! وصلنا طلبك بـ {{city}}: {{issue}}. رح نرجعلك بموعد زيارة أو عرض سعر، وبتقدر كمان تختار موعد من هون: {{link}}` |
| `scripts.handoff.he` | `אני מעביר/ה אותך לטכנאי/ת, יחזרו אליך כאן בהקדם.` | Slash-heavy | `מעבירים אותך לטכנאי, נחזור אליך כאן בהקדם.` |
| `scripts.handoff.ar` | `رح حوّلك للفني، رح يرجعلك هون بأسرع وقت.` | OK | *(Keep as is)* |
| `scripts.offHours.he` | `תודה שפנית ל{{businessName}}! אנחנו מחוץ לשעות הפעילות. ספרו לי על התקלה ונחזור אליך ראשונים בבוקר. אם יש ריח גז או ניצוצות, נתקו את החשמל/הגז והתקשרו למוקד החירום 102.` | Mixed plural/singular (`ספרו` + `אליך` + `ראשונים`) | `תודה שפנית ל{{businessName}}! אנחנו סגורים כרגע. כתבו לי מה התקלה ונחזור אליכם על הבוקר. אם יש ריח גז או ניצוצות — נתקו חשמל/גז והתקשרו ל-102.` |
| `scripts.offHours.ar` | `شكراً إنك تواصلت مع {{businessName}}! إحنا برّا ساعات الدوام. احكيلي عن العطل ورح نرجعلك أول إشي الصبح. إذا في ريحة غاز أو شرار، افصل الكهربا/الغاز واتصل بالطوارئ 102.` | OK (natural) | *(Keep as is)* |
| `scripts.shabbat.he` | `שבת שלום! 🕯️ {{businessName}} לא עובדים בשבת. השאירו פרטים ונחזור אליכם במוצאי שבת. במקרה של סכנה, התקשרו למוקד החירום 102.` | OK | *(Keep as is)* |
| `scripts.shabbat.ar` | `{{businessName}} ما بشتغلوا يوم السبت. اترك التفاصيل ومنرجعلك مساء السبت. إذا في خطر، اتصل بالطوارئ 102.` | OK | *(Keep as is)* |
| `scripts.optOutConfirm.he` | `הוסרת מרשימת התזכורות של {{businessName}}. לא נשלח יותר תזכורות לטיפול שנתי.` | Slightly stiff (`הוסרת מרשימת`) | `הסרנו אותך מתזכורות הטיפול השנתי של {{businessName}}.` |
| `scripts.optOutConfirm.ar` | `تم إلغاء اشتراكك من تذكيرات {{businessName}}. ما رح نبعتلك تذكيرات بالصيانة السنوية.` | Too formal (MSA `تم إلغاء اشتراكك`) | `لغينا اشتراكك من تذكيرات {{businessName}}. ما رح نرجع نبعتلك تذكير للصيانة السنوية.` |
| `scripts.bookingConfirmed.he` | `✅ נקבע ביקור: {{serviceName}} ב-{{date}} בשעה {{time}} עם {{staffName}}. לביטול או שינוי: {{link}}` | OK | *(Keep as is)* |
| `scripts.bookingConfirmed.ar` | `✅ تحدد موعد زيارة: {{serviceName}} بـ {{date}} الساعة {{time}} مع {{staffName}}. للإلغاء أو التغيير: {{link}}` | OK | *(Keep as is)* |
| `scripts.bookingCancelled.he` | `הביקור ב-{{date}} בשעה {{time}} בוטל. נשמח לקבוע מועד חדש: {{link}}` | OK | *(Keep as is)* |
| `scripts.bookingCancelled.ar` | `انلغت الزيارة بـ {{date}} الساعة {{time}}. منحب نحدد موعد جديد: {{link}}` | Minor (`منحب نحدد` -> `بتقدر تحجز موعد جديد`) | `انلغت الزيارة بـ {{date}} الساعة {{time}}. بتقدر تحجز موعد جديد من هون: {{link}}` |
| `scripts.waitlistOffer.he` | `התפנה מועד! {{serviceName}} ב-{{date}} בשעה {{time}}. לשריון לחצו כאן תוך זמן קצר, לפני שהמועד יעבור לבא בתור: {{link}}` | OK | *(Keep as is)* |
| `scripts.waitlistOffer.ar` | `فضي موعد! {{serviceName}} بـ {{date}} الساعة {{time}}. لتحجزه اضغط هون بسرعة قبل ما ينعطى للي بعدك: {{link}}` | OK (very natural) | *(Keep as is)* |
| `scripts.quoteSent.he` | `{{customerName}}, הצעת המחיר לתיקון: {{quoteAmount}} ₪ (כולל מע״מ). לאישור ובחירת מועד: {{link}}` | OK | *(Keep as is)* |
| `scripts.quoteSent.ar` | `{{customerName}}، عرض السعر للتصليح: {{quoteAmount}} ₪ (شامل الضريبة). للموافقة واختيار موعد: {{link}}` | OK | *(Keep as is)* |
| `intake[issue].prompt.he` | `מה התקלה? תארו בקצרה (למשל: המזגן מטפטף, אין מים חמים).` | OK | *(Keep as is)* |
| `intake[issue].prompt.ar` | `شو العطل؟ احكيلي باختصار (مثلاً: المكيف بنقّط، ما في مي سخنة).` | OK (very natural) | *(Keep as is)* |
| `intake[deviceType].prompt.he` | `באיזה תחום? 1. מיזוג  2. דוד/מים חמים  3. מכשיר חשמלי  4. חשמל  5. אינסטלציה  6. אחר` | RTL formatting (put numbered items on new lines) | `באיזה תחום?\n1. מיזוג\n2. דוד/מים חמים\n3. מכשיר חשמלי\n4. חשמל\n5. אינסטלציה\n6. אחר` |
| `intake[deviceType].prompt.ar` | `بأي مجال؟ 1. تكييف  2. سخان/مي سخنة  3. جهاز كهربائي  4. كهربا  5. سباكة  6. غير` | RTL formatting + `غير` (sounds unfinished -> `إشي تاني`) | `بأي مجال؟\n1. تكييف\n2. سخان / مي سخنة\n3. جهاز كهربائي\n4. كهربا\n5. سباكة\n6. إشي تاني` |
| `intake[city].prompt.he` | `באיזו עיר/יישוב?` | OK | *(Keep as is)* |
| `intake[city].prompt.ar` | `بأي بلد/مدينة؟` | OK | *(Keep as is)* |
| `intake[photo].prompt.he` | `אפשר לשלוח תמונה של התקלה? זה עוזר לטכנאי להגיע מוכן. (או כתבו ״דלג״)` | OK | *(Keep as is)* |
| `intake[photo].prompt.ar` | `فيك تبعت صورة للعطل؟ بتساعد الفني ييجي جاهز. (أو اكتب «تخطي»)` | Unnatural (`فيك`) | `بتقدر تبعت صورة للعطل؟ بتساعد الفني ييجي جاهز. (أو اكتب «تخطي»)` |
| `intake[urgency].prompt.he` | `כמה דחוף? 1. חירום, עכשיו  2. היום  3. השבוע  4. גמיש` | RTL formatting | `כמה דחוף?\n1. חירום, עכשיו\n2. היום\n3. השבוע\n4. גמיש` |
| `intake[urgency].prompt.ar` | `قديش مستعجل؟ 1. طوارئ، هلّق  2. اليوم  3. هالأسبوع  4. مرن` | Unnatural (`هلّق`) + RTL formatting | `قديش مستعجل؟\n1. طوارئ، هسّا\n2. اليوم\n3. هالأسبوع\n4. مرن` |
| `intake[name].prompt.he` | `על שם מי הקריאה?` | OK | *(Keep as is)* |
| `intake[name].prompt.ar` | `الطلب باسم مين؟` | OK | *(Keep as is)* |
| `faqs[visit_fee].answer.he` | `המחיר הסופי נקבע אחרי שהטכנאי רואה את התקלה. אם יש דמי ביקור, נגיד לך מראש לפני שקובעים. תמונה של התקלה עוזרת לנו לתת הערכה.` | OK | *(Keep as is)* |
| `faqs[visit_fee].answer.ar` | `السعر النهائي بيتحدد بعد ما يشوف الفني العطل. إذا في حق زيارة، منحكيلك من قبل ما نحدد الموعد. صورة للعطل بتساعدنا نعطيك تقدير.` | Minor (`من قبل ما` -> `قبل ما`) | `السعر النهائي بتحدد بعد ما يشوف الفني العطل. إذا في أجرة زيارة، منحكيلك قبل ما نحدد الموعد. صورة للعطل بتساعدنا نعطيك تقدير.` |
| `faqs[warranty].answer.he` | `על העבודה שלנו יש אחריות, ותקופת האחריות תירשם בחשבונית. אם המכשיר עדיין באחריות יצרן, כדאי לבדוק איתם קודם.` | OK | *(Keep as is)* |
| `faqs[warranty].answer.ar` | `شغلنا عليه كفالة، ومدة الكفالة بتنكتب عالفاتورة. إذا الجهاز لسا بكفالة الشركة، الأفضل تفحص معهم أول.` | OK | *(Keep as is)* |
| `faqs[arrival_window].answer.he` | `נשלח לך תזכורת יום לפני הביקור, והטכנאי יעדכן כשהוא בדרך. במקרה של עיכוב נעדכן כאן בוואטסאפ.` | OK | *(Keep as is)* |
| `faqs[arrival_window].answer.ar` | `رح نبعتلك تذكير قبل الزيارة بيوم، والفني بيبلّغك لما يكون بالطريق. إذا صار تأخير منبلّغك هون عالواتساب.` | OK | *(Keep as is)* |
| `faqs[payment].answer.he` | `אפשר לשלם באשראי, בביט או במזומן בסיום העבודה. חשבונית מס נשלחת אליך בוואטסאפ.` | OK | *(Keep as is)* |
| `faqs[payment].answer.ar` | `فيك تدفع بالفيزا، ببيت أو كاش بعد ما يخلص الشغل. الفاتورة الضريبية بتوصلك عالواتساب.` | Unnatural (`فيك`, `ببيت`) | `بتقدر تدفع ببطاقة ائتمان، بـ Bit أو كاش بعد ما يخلص الشغل. الفاتورة بتوصلك عالواتساب.` |
| `followUps[quote_nudge].template.he` | `היי {{customerName}}, רציתי לבדוק אם ראית את הצעת המחיר לתיקון. נשמח לקבוע מועד: {{link}}` | OK | *(Keep as is)* |
| `followUps[quote_nudge].template.ar` | `مرحبا {{customerName}}، حبيت أتأكد إذا شفت عرض السعر للتصليح. منحب نحدد موعد: {{link}}` | Minor (`منحب نحدد`) | `مرحبا {{customerName}}، حبيت أتأكد إذا شفت عرض السعر للتصليح. بتقدر تحجز موعد من هون: {{link}}` |
| `followUps[visit_reminder].template.he` | `תזכורת: מחר ({{date}}) בשעה {{time}} מגיע אליך {{staffName}} מ{{businessName}} ל{{serviceName}}. לשינוי או ביטול: {{link}}` | OK | *(Keep as is)* |
| `followUps[visit_reminder].template.ar` | `تذكير: بكرا ({{date}}) الساعة {{time}} جايلك {{staffName}} من {{businessName}} لـ {{serviceName}}. للتغيير أو الإلغاء: {{link}}` | OK | *(Keep as is)* |
| `followUps[annual_service].template.he` | `היי {{customerName}}, עברה שנה מהטיפול האחרון של {{businessName}}. טיפול תקופתי מאריך את חיי המכשיר וחוסך תקלות. לקביעת מועד: {{link}}` | OK | *(Keep as is)* |
| `followUps[annual_service].template.ar` | `مرحبا {{customerName}}، صارلها سنة من آخر صيانة عند {{businessName}}. الصيانة الدورية بتطوّل عمر الجهاز وبتوفّر أعطال. لتحديد موعد: {{link}}` | Minor (`بتوفّر أعطال` -> `بتمنع أعطال`) | `مرحبا {{customerName}}، صارلها سنة من آخر صيانة مع {{businessName}}. الصيانة الدورية بتطوّل عمر الجهاز وبتمنع أعطال. لتحديد موعد: {{link}}` |
| `sensitiveDataNotice.he` | `אל תשלחו כאן מספרי כרטיס אשראי או סיסמאות. תמונות נשמרות רק לצורך הטיפול בקריאה.` | Slightly stiff (`לצורך הטיפול בקריאה`) | `נא לא לשלוח כאן פרטי אשראי או סיסמאות. תמונות נשמרות רק לטיפול בתקלה.` |
| `sensitiveDataNotice.ar` | `لا تبعت هون أرقام بطاقات أو كلمات سر. الصور بتنحفظ بس عشان معالجة الطلب.` | OK | *(Keep as is)* |

---

## 4. Salons (`salons.json`)

| Key | Current Text | Problem | Suggested Text |
| :--- | :--- | :--- | :--- |
| `tagline.he` | `זימון תורים אונליין, תזכורת 24 שעות לפני, ומילוי אוטומטי של תורים שבוטלו מרשימת ההמתנה` | OK | *(Keep as is)* |
| `tagline.ar` | `حجز دور أونلاين، تذكير قبل 24 ساعة، وتعبئة تلقائية للدور الملغي من قائمة الانتظار` | OK | *(Keep as is)* |
| `scripts.greeting.he` | `היי! 💈 כאן {{businessName}}. רוצה לקבוע תור? אפשר לבחור טיפול ומועד כאן: {{link}}, או לכתוב לי ואעזור.` | OK | *(Keep as is)* |
| `scripts.greeting.ar` | `أهلا! 💈 معك {{businessName}}. بدك تحجز دور؟ فيك تختار الخدمة والموعد من هون: {{link}}، أو اكتبلي وبساعدك.` | Unnatural (`فيك`) | `أهلا! 💈 معك {{businessName}}. بدك تحجز دور؟ بتقدر تختار الخدمة والموعد من هون: {{link}}، أو اكتبلي وبساعدك.` |
| `scripts.intakeComplete.he` | `תודה {{customerName}}! הנה המועדים הפנויים ל{{serviceName}}: {{link}}. אם אין מועד שמתאים, אפשר להצטרף לרשימת ההמתנה באותו עמוד.` | OK | *(Keep as is)* |
| `scripts.intakeComplete.ar` | `شكراً {{customerName}}! هاي المواعيد الفاضية لـ {{serviceName}}: {{link}}. إذا ما في موعد بيناسبك، فيك تنضم لقائمة الانتظار بنفس الصفحة.` | Unnatural (`فيك`, `تنضم`) | `شكراً {{customerName}}! هاي المواعيد الفاضية لـ {{serviceName}}: {{link}}. إذا ما في موعد بناسبك، بتقدر تسجّل بقائمة الانتظار بنفس الصفحة.` |
| `scripts.handoff.he` | `אני מעביר/ה אותך לצוות הסלון, יחזרו אליך כאן בהקדם.` | Slash-heavy (`מעביר/ה`) | `מעבירים אותך לצוות הסלון, נחזור אליך כאן בהקדם.` |
| `scripts.handoff.ar` | `رح حوّلك لفريق الصالون، رح يرجعولك هون بأسرع وقت.` | OK | *(Keep as is)* |
| `scripts.offHours.he` | `תודה שפנית ל{{businessName}}! הסלון סגור כרגע, אבל אפשר לקבוע תור אונליין בכל שעה: {{link}}` | OK | *(Keep as is)* |
| `scripts.offHours.ar` | `شكراً إنك تواصلت مع {{businessName}}! الصالون مسكّر هلّق، بس فيك تحجز دور أونلاين بأي وقت: {{link}}` | Unnatural (`هلّق`, `فيك`) | `شكراً لتواصلك مع {{businessName}}! الصالون مسكّر هسّا، بس بتقدر تحجز دور أونلاين بأي وقت: {{link}}` |
| `scripts.shabbat.he` | `שבת שלום! 🕯️ {{businessName}} סגור בשבת. אפשר לבחור תור לשבוע הבא כאן: {{link}}, ונאשר במוצאי שבת.` | OK | *(Keep as is)* |
| `scripts.shabbat.ar` | `{{businessName}} مسكّر يوم السبت. فيك تختار دور للأسبوع الجاي من هون: {{link}}، ومنأكدلك مساء السبت.` | Unnatural (`فيك`) | `{{businessName}} مسكّر يوم السبت. بتقدر تختار دور للأسبوع الجاي من هون: {{link}}، ومنأكدلك مساء السبت.` |
| `scripts.optOutConfirm.he` | `הוסרת מרשימת ההודעות השיווקיות של {{businessName}}. תזכורות לתורים שקבעת ימשיכו להגיע.` | Slightly stiff (`הוסרת מרשימת`) | `הסרנו אותך מהודעות שיווקיות של {{businessName}}. תזכורות לתורים שקבעת ימשיכו להגיע.` |
| `scripts.optOutConfirm.ar` | `تم إلغاء اشتراكك من رسائل {{businessName}} التسويقية. تذكيرات الدور اللي حجزته رح تضل توصلك.` | Too formal (MSA `تم إلغاء اشتراكك`) | `لغينا اشتراكك من رسائل {{businessName}} التسويقية. تذكيرات الدور اللي حجزته رح تضل توصلك.` |
| `scripts.bookingConfirmed.he` | `✅ התור נקבע: {{serviceName}} עם {{staffName}} ב-{{date}} בשעה {{time}}. נתראה! לביטול או שינוי: {{link}}` | OK | *(Keep as is)* |
| `scripts.bookingConfirmed.ar` | `✅ انحجز الدور: {{serviceName}} مع {{staffName}} بـ {{date}} الساعة {{time}}. منشوفك! للإلغاء أو التغيير: {{link}}` | OK | *(Keep as is)* |
| `scripts.bookingCancelled.he` | `התור ל{{serviceName}} ב-{{date}} בשעה {{time}} בוטל. לקביעת תור חדש: {{link}}` | OK | *(Keep as is)* |
| `scripts.bookingCancelled.ar` | `انلغى دور {{serviceName}} بـ {{date}} الساعة {{time}}. لتحجز دور جديد: {{link}}` | OK | *(Keep as is)* |
| `scripts.waitlistOffer.he` | `התפנה תור! ✂️ {{serviceName}} ב-{{date}} בשעה {{time}}. רוצה אותו? לחצו לשריון לפני שהוא עובר לבא בתור: {{link}}` | Mixed singular/plural (`רוצה` + `לחצו`) | `התפנה תור! ✂️ {{serviceName}} ב-{{date}} בשעה {{time}}. רוצה לתפוס אותו? אפשר לשריין כאן לפני שהוא עובר לבא בתור: {{link}}` |
| `scripts.waitlistOffer.ar` | `فضي دور! ✂️ {{serviceName}} بـ {{date}} الساعة {{time}}. بدك ياه؟ اضغط لتحجزه قبل ما ينعطى للي بعدك: {{link}}` | Spelling (`ياه` -> `إياه`) | `فضي دور! ✂️ {{serviceName}} بـ {{date}} الساعة {{time}}. بدك إياه؟ اضغط لتحجزه قبل ما ينعطى للي بعدك: {{link}}` |
| `intake[service].prompt.he` | `איזה טיפול? 1. תספורת נשים  2. תספורת גברים  3. זקן  4. צבע  5. פן` | RTL formatting | `איזה טיפול?\n1. תספורת נשים\n2. תספורת גברים\n3. זקן\n4. צבע\n5. פן` |
| `intake[service].prompt.ar` | `أي خدمة؟ 1. قص شعر نسائي  2. قص شعر رجالي  3. لحية  4. صبغة  5. سشوار` | RTL formatting (`نسائي`/`رجالي` -> `ستاتي`/`رجالي` is more natural in Israel) | `أي خدمة؟\n1. قص شعر ستاتي\n2. قص شعر رجالي\n3. لحية\n4. صبغة\n5. سشوار` |
| `intake[stylist].prompt.he` | `יש ספר/ית מועדף/ת? (או כתבו ״דלג״)` | Slash-heavy (`ספר/ית מועדף/ת`) | `יש מישהו מהצוות שתרצו לקבוע איתו? (או כתבו ״דלג״)` |
| `intake[stylist].prompt.ar` | `في حلاق/ة بتفضّله؟ (أو اكتب «تخطي»)` | Slash + gender mismatch (`حلاق/ة بتفضّله` masculine pronoun only) | `في حدا معيّن بتفضّلوه بالصالون؟ (أو اكتب «تخطي»)` |
| `intake[preferredDate].prompt.he` | `לאיזה יום? (למשל ״מחר״ או 14/08, או ״דלג״)` | OK | *(Keep as is)* |
| `intake[preferredDate].prompt.ar` | `لأي يوم؟ (مثلاً «بكرا» أو 14/08، أو «تخطي»)` | OK | *(Keep as is)* |
| `intake[name].prompt.he` | `על שם מי התור?` | OK | *(Keep as is)* |
| `intake[name].prompt.ar` | `الدور باسم مين؟` | OK | *(Keep as is)* |
| `faqs[prices].answer.he` | `המחירון המלא מופיע בעמוד זימון התורים: {{link}}` | OK | *(Keep as is)* |
| `faqs[prices].answer.ar` | `قائمة الأسعار الكاملة موجودة بصفحة الحجز: {{link}}` | OK | *(Keep as is)* |
| `faqs[cancel_policy].answer.he` | `אפשר לבטל או לשנות דרך הלינק שקיבלת באישור התור. נבקש לעדכן לפחות 24 שעות מראש, כדי שנוכל להציע את התור למישהו מרשימת ההמתנה.` | OK | *(Keep as is)* |
| `faqs[cancel_policy].answer.ar` | `فيك تلغي أو تغيّر من الرابط اللي وصلك بتأكيد الدور. منطلب تبلّغنا قبل 24 ساعة على الأقل، عشان نقدر نعطي الدور لحدا من قائمة الانتظار.` | Unnatural (`فيك`) | `بتقدر تلغي أو تغيّر من الرابط اللي وصلك بتأكيد الدور. يا ريت تبلّغنا قبل 24 ساعة ع الأقل، عشان نعطي الدور لحدا من قائمة الانتظار.` |
| `faqs[late].answer.he` | `תודה שעדכנת! נעשה כמיטב יכולתנו לחכות. באיחור של יותר מ-15 דקות ייתכן שנצטרך לקצר את הטיפול או לקבוע מחדש.` | OK | *(Keep as is)* |
| `faqs[late].answer.ar` | `شكراً إنك بلّغتنا! رح نحاول نستناك. إذا التأخير أكتر من 15 دقيقة ممكن نضطر نقصّر الخدمة أو نحدد موعد جديد.` | OK | *(Keep as is)* |
| `faqs[location].answer.he` | `הכתובת והוראות ההגעה מופיעות בעמוד שלנו: {{link}}` | OK | *(Keep as is)* |
| `faqs[location].answer.ar` | `العنوان وطريقة الوصول موجودين بصفحتنا: {{link}}` | OK | *(Keep as is)* |
| `followUps[reminder_24h].template.he` | `תזכורת ✂️ מחר ({{date}}) בשעה {{time}} יש לך תור ל{{serviceName}} עם {{staffName}} ב{{businessName}}. לא מתאים? אפשר לבטל כאן ולפנות את התור למישהו אחר: {{link}}` | OK | *(Keep as is)* |
| `followUps[reminder_24h].template.ar` | `تذكير ✂️ بكرا ({{date}}) الساعة {{time}} عندك دور {{serviceName}} مع {{staffName}} بـ {{businessName}}. ما بيناسبك؟ فيك تلغي من هون وتعطي الدور لحدا تاني: {{link}}` | Unnatural (`فيك`) | `تذكير ✂️ بكرا ({{date}}) الساعة {{time}} عندك دور {{serviceName}} مع {{staffName}} بـ {{businessName}}. ما بناسبك؟ بتقدر تلغي من هون ونعطي الدور لحدا تاني: {{link}}` |
| `followUps[rebook_5w].template.he` | `היי {{customerName}}, עברו כמה שבועות מה{{serviceName}} האחרון. רוצה לקבוע את הבא? {{link}}` | Gender agreement (`{{serviceName}}` can be feminine e.g. `תספורת נשים` -> `האחרון`/`הבא` breaks) | `היי {{customerName}}, עברו כמה שבועות מהטיפול האחרון ({{serviceName}}). רוצה לקבוע תור חדש? {{link}}` |
| `followUps[rebook_5w].template.ar` | `مرحبا {{customerName}}، صارلها كم أسبوع من آخر {{serviceName}}. بدك تحجز الدور الجاي؟ {{link}}` | OK | *(Keep as is)* |
