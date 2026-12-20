# ClickStore — WhatsApp Utility Templates (Meta-Compliant)

Draft utility message templates in **Hebrew (`he`)**, **Levantine Arabic (`ar`)**, and **English (`en`)** for Israeli small businesses using ClickStore.

## Meta Utility Template Rules Applied

1. **Zero marketing or persuasive content:** Templates only reference an active quote, confirmed booking, scheduled trip, recurring maintenance record, or internal lead notification. No discounts, upsells, cross-sells, or promotional calls to action (otherwise Meta automatically re-categorizes the template as **Marketing**, increasing Israel per-message cost from ~$0.0053 to ~$0.0353).
2. **Sequential numbered placeholders (`{{1}}`, `{{2}}`, ...):** Variables are numbered sequentially from `{{1}}`, never placed at the very start or very end of the body, and paired with realistic sample values for Meta review.
3. **Clear opt-out / reply path without sales pressure:** Operational phrasing ("reply if you need changes / have questions") rather than sales nudges.
4. **No keys, tokens, or PII** in template definitions.

---

## 1. Quote Follow-Up (48h After Quote Sent)

**Trigger:** 48 hours after a customer requested and received a quote, if no reply or booking was recorded.  
**Category:** `UTILITY`  
**Variables:** `{{1}}` Customer name · `{{2}}` Business name · `{{3}}` Quote reference / service · `{{4}}` Quote validity date

### Hebrew (`he`)
```text
שלום {{1}}, פנייה קצרה מ{{2}} בנוגע להצעת המחיר שלך ({{3}}). ההצעה תקפה עד {{4}}. אם יש שאלות או שתרצה/י לעדכן פרטים לפני סגירה, אפשר להשיב ישירות להודעה זו.
```
- **Sample values:** `דני`, `מוסך הצפון`, `טיפול תקופתי #418`, `28.12.2026`

### Levantine Arabic (`ar`)
```text
مرحبا {{1}}، متابعة سريعة من {{2}} بخصوص عرض السعر اللي بعثنالك إياه ({{3}}). العرض ساري لحد تاريخ {{4}}. إذا عندك أي سؤال أو حابب تعدّل أي تفصيل، بتقدر ترد هون مباشرة.
```
- **Sample values:** `سامي`, `كراج الشمال`, `صيانة دورية #418`, `28.12.2026`

### English (`en`)
```text
Hi {{1}}, this is a quick follow-up from {{2}} regarding your quote ({{3}}). The quote remains valid until {{4}}. Please reply here if you have any questions or would like to adjust any details.
```
- **Sample values:** `Dani`, `North Garage`, `Periodic Service #418`, `28.12.2026`

---

## 2. Booking Reminder (24h Before Appointment)

**Trigger:** 24 hours before a scheduled appointment or service slot.  
**Category:** `UTILITY`  
**Variables:** `{{1}}` Customer name · `{{2}}` Business name · `{{3}}` Service / appointment type · `{{4}}` Date & time · `{{5}}` Location / address

### Hebrew (`he`)
```text
שלום {{1}}, תזכורת מ{{2}} לגבי התור שלך ל{{3}} מחר בתאריך {{4}} בכתובת {{5}}. אם יש צורך בשינוי מועד או ביטול, נא להשיב להודעה זו בהקדם.
```
- **Sample values:** `נועה`, `קליניקת אור`, `בדיקת ייעוץ`, `22.12.2026 בשעה 10:30`, `רחוב הרצל 14, חיפה`

### Levantine Arabic (`ar`)
```text
مرحبا {{1}}، تذكير من {{2}} بموعدك لـ {{3}} بكرا بتاريخ {{4}} في {{5}}. إذا بتحتاج تغيّر الموعد أو تلغيه، يا ريت ترد على هاي الرسالة بأقرب وقت.
```
- **Sample values:** `نور`, `عيادة النور`, `استشارة أولية`, `22.12.2026 الساعة 10:30`, `شارع هرتسل 14، حيفا`

### English (`en`)
```text
Hi {{1}}, this is a reminder from {{2}} for your {{3}} appointment tomorrow at {{4}}, located at {{5}}. Please reply to this message if you need to reschedule or cancel.
```
- **Sample values:** `Noa`, `Or Clinic`, `Consultation`, `22.12.2026 at 10:30`, `14 Herzl St, Haifa`

---

## 3. 7-Day Pre-Trip Checklist

**Trigger:** 7 days before a confirmed tour, trip, or travel booking departure date.  
**Category:** `UTILITY`  
**Variables:** `{{1}}` Customer name · `{{2}}` Business / operator name · `{{3}}` Trip / tour name · `{{4}}` Departure date · `{{5}}` Meeting point & time · `{{6}}` Required items / documents

### Hebrew (`he`)
```text
שלום {{1}}, בעוד 7 ימים יוצאים ל{{3}} עם {{2}} (תאריך {{4}}). נקודת ושעת מפגש: {{5}}. חשוב להביא: {{6}}. לכל שאלה לוגיסטית לפני היציאה אפשר להשיב כאן.
```
- **Sample values:** `איתי`, `טיולי הגליל`, `טיול מדבר יהודה`, `28.12.2026`, `חניון מצדה מערב ב-07:00`, `תעודה מזהה, 3 ליטר מים ונעלי הליכה`

### Levantine Arabic (`ar`)
```text
مرحبا {{1}}، ضايل 7 أيام لرحلة {{3}} مع {{2}} بتاريخ {{4}}. نقطة ووقت التجمع: {{5}}. ضروري تجيب معك: {{6}}. لأي استفسار عن الترتيبات قبل السفر بتقدر ترد هون.
```
- **Sample values:** `طارق`, `رحلات الجليل`, `رحلة البحر الميت`, `28.12.2026`, `موقف مسعدة الغربي الساعة 07:00`, `هوية، 3 لتر مي، وحذاء مشي`

### English (`en`)
```text
Hi {{1}}, your {{3}} trip with {{2}} is 7 days away on {{4}}. Meeting point and time: {{5}}. Please remember to bring: {{6}}. Reply here if you have any logistics questions before departure.
```
- **Sample values:** `Itay`, `Galilee Tours`, `Judean Desert Tour`, `28.12.2026`, `Masada West Lot at 07:00`, `Photo ID, 3L water, hiking shoes`

---

## 4. 1-Year Service Reminder

**Trigger:** 12 months after a completed maintenance, inspection, or annual service visit.  
**Category:** `UTILITY`  
**Note:** Phrased strictly as a scheduled maintenance/compliance record notice (no promotional offers or discounts) so Meta classifies it as `UTILITY`.  
**Variables:** `{{1}}` Customer name · `{{2}}` Business name · `{{3}}` Item / vehicle / equipment · `{{4}}` Last service date

### Hebrew (`he`)
```text
שלום {{1}}, חלפה שנה מאז הטיפול האחרון שלך ב{{2}} עבור {{3}} (בתאריך {{4}}). לפי רישומי השירות הגיע מועד הבדיקה השנתית. אם תרצה/י לתאם מועד לבדיקה, אפשר להשיב להודעה זו.
```
- **Sample values:** `רוני`, `מוסך איילון`, `רכב 12-345-67`, `21.12.2025`

### Levantine Arabic (`ar`)
```text
مرحبا {{1}}، مرّت سنة من آخر صيانة إلك في {{2}} لـ {{3}} (بتاريخ {{4}}). حسب سجل الخدمة، وصل موعد الفحص السنوي. إذا حابب تحجز موعد للفحص، بتقدر ترد على هاي الرسالة.
```
- **Sample values:** `رامي`, `كراج أيالون`, `سيارة 12-345-67`, `21.12.2025`

### English (`en`)
```text
Hi {{1}}, it has been one year since your last service at {{2}} for {{3}} on {{4}}. According to your service record, your annual checkup is now due. Reply to this message if you would like to schedule an inspection slot.
```
- **Sample values:** `Roni`, `Ayalon Garage`, `Vehicle 12-345-67`, `21.12.2025`

---

## 5. Owner New-Lead Alert

**Trigger:** Immediately when a new inbound WhatsApp lead is captured and logged in ClickStore. Sent to the business owner's WhatsApp number.  
**Category:** `UTILITY`  
**Variables:** `{{1}}` Lead name · `{{2}}` Lead phone / WhatsApp · `{{3}}` Requested service / summary · `{{4}}` Lead language · `{{5}}` Timestamp

### Hebrew (`he`)
```text
ליד חדש התקבל ב-ClickStore: {{1}} ({{2}}). נושא הפנייה: {{3}}. שפת הלקוח: {{4}}. התקבל בתאריך {{5}}. ניתן לפתוח את לוח הניהול לצפייה בפרטים המלאים.
```
- **Sample values:** `מיכל לוי`, `+972-50-000-0000`, `הצעת מחיר להחלפת בלמים`, `עברית`, `21.12.2026 14:22`

### Levantine Arabic (`ar`)
```text
وصلك عميل جديد على ClickStore: {{1}} ({{2}}). موضوع الطلب: {{3}}. لغة العميل: {{4}}. وقت الوصول: {{5}}. بتقدر تفتح لوحة التحكم لتشوف كل التفاصيل.
```
- **Sample values:** `محمود خطيب`, `+972-50-000-0000`, `طلب عرض سعر لصيانة المكيف`, `العربية`, `21.12.2026 14:22`

### English (`en`)
```text
New lead received in ClickStore: {{1}} ({{2}}). Inquiry: {{3}}. Customer language: {{4}}. Received at {{5}}. Open your dashboard to view the full conversation.
```
- **Sample values:** `Michal Levi`, `+972-50-000-0000`, `Quote request for brake service`, `Hebrew`, `21.12.2026 14:22`
