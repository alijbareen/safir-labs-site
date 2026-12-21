# ClickStore — Israeli Competitors & Local Tools Comparison

Research on Israeli software tools and WhatsApp bots that local small businesses may already use, evaluated as of **December 21, 2026**.

---

## 1. Competitor Profiles

### 1.1 Ocar (אוקר / Ocar CRM)
- **Who it's for:** Garages and auto service centers in Israel (`ocaril.com`).
- **Price / month:** ~**₪120/month per active user** (no setup fee, 30-day free trial; optional garage website add-on ~₪35/mo).
- **WhatsApp features:** Outbound reminders via WhatsApp & email (annual test/MOT reminders, periodic service, "car is ready" alerts). Not a conversational AI intake or bilingual lead-qualification bot.
- **Arabic support:** **Yes** — supports Hebrew, Arabic, English, and Russian interface languages.
- **Bookings:** Online appointment/work-bay scheduling and technician assignment per job line.
- **Common complaints:** Niche-locked to garages (Ministry of Transport plate lookup, parts inventory); not built for salons, travel, or general home-service technicians, and lacks automated 2-way WhatsApp lead intake.

### 1.2 Base CRM (בייס CRM)
- **Who it's for:** Israeli freelancers and small service businesses needing a lightweight all-in-one CRM + invoicing (`basecrm.co.il`).
- **Price / month:** ~**₪29/month** flat rate for the business (1-month free trial).
- **WhatsApp features:** Click-to-send invoices, quotes, payment links, and appointment reminders to WhatsApp from a client card. No autonomous 2-way AI/intake bot or Coexistence echo hold.
- **Arabic support:** **Yes (UI)** — offers interface switching between Hebrew, Arabic, English, Russian, and French; tax documents remain Hebrew/English.
- **Bookings:** Basic appointment calendar synced with Google Calendar.
- **Common complaints:** Basic automation; no automated WhatsApp lead capture, no waitlist auto-fill, and no Shabbat/holiday outbox deferral.

### 1.3 Calmark (קלמרק)
- **Who it's for:** Israeli salons, barbers, beauticians, and wellness studios (`calmark.co.il`).
- **Price / month (before VAT):** **₪99/mo** (Basic — 300 system msgs, no WhatsApp), **₪139/mo** (Premium — up to 1,200 msgs incl. WhatsApp + waitlist), **₪169/mo** (Business — 2,000 msgs + clearing/Bit/invoices).
- **WhatsApp features:** Automated booking confirmations and arrival reminders on Premium (₪139+) and above, capped by monthly message quota. Not an open-ended 2-way Hebrew/Arabic chat assistant.
- **Arabic support:** **Limited / Hebrew-first** — focused on the Hebrew market and marketplace discovery app.
- **Bookings:** Strong core feature — 24/7 self-serve booking, staff calendars, waitlist, cancellation fees/deposits (on Business).
- **Common complaints:** WhatsApp requires upgrading to ₪139+/mo; clearing/Bit/invoicing require ₪169/mo; strict monthly message caps; no conversational intake for non-salon verticals.

### 1.4 Kabblan (קבלן / كبلان)
- **Who it's for:** Independent contractors, builders, and subcontractors in Israel — especially popular in the Arab Israeli construction sector (`kabblan.com`).
- **Price / month:** Tiered monthly/annual plans by number of users/sites (quote/in-app pricing).
- **WhatsApp features:** Field communication workflows around WhatsApp (turning site messages into structured records), not an automated customer-facing booking/intake bot.
- **Arabic support:** **Yes** — built specifically with strong Arabic + Hebrew support for Israeli contractors.
- **Bookings:** No consumer booking/waitlist engine; focused on worker attendance, wages, materials, and project expenses.
- **Common complaints:** Built for construction back-office (worker hours, Tax Authority/Bituach Leumi calculations) rather than customer acquisition, instant WhatsApp replies, or appointment scheduling.

### 1.5 Morning (מורנינג — formerly Green Invoice / חשבונית ירוקה)
- **Who it's for:** Israeli freelancers and SMBs for digital invoicing, expenses, and payment links (`greeninvoice.co.il`).
- **Price / month (before VAT):** Starts around **₪29–₪30/mo** (document-limited starter) and scales up with document volume, clearing, and multi-user tiers.
- **WhatsApp features:** One-click sharing of invoices, quotes, and payment links to WhatsApp. No WhatsApp bot, intake flow, or lead pipeline.
- **Arabic support:** **Limited** — Hebrew and English documents; support via chat/WhatsApp/email in Hebrew.
- **Bookings:** None (invoicing & bookkeeping focus).
- **Common complaints:** Slow chat support response times and difficulty reaching phone support on lower tiers; users still need a separate tool for WhatsApp leads and bookings.

### 1.6 iCount (אייקאונט)
- **Who it's for:** Israeli SMBs needing robust invoicing, inventory, clearing, or full accounting (`icount.co.il`).
- **Price / month (before VAT):** Starts around **₪29–₪35/mo**; **Master** tier with full bookkeeping/tax representation starts around **₪104–₪119/mo**.
- **WhatsApp features:** Automated payment reminders ("HaNudnik"), invoices, and clearing links via SMS, email, or WhatsApp. No 2-way WhatsApp sales/booking bot.
- **Arabic support:** **Limited** — Hebrew/English primary UI and support.
- **Bookings:** None.
- **Common complaints:** Older/denser UI with a steeper learning curve for non-technical owners; not designed for WhatsApp lead conversion or bookings.

### 1.7 WhatsApp Bots Sold in Israel (Enterprise & SMB)
- **Enterprise / Contact Center:**
  - **Glassix (`glassix.com`):** AI-native omnichannel contact center (~$49–$65/user/mo+). Great AI & CRM integrations, but priced and built for multi-agent support teams.
  - **Commbox (`commbox.io`):** Enterprise omnichannel + AI bots for large Israeli orgs (Clalit, UPS, HFD). Custom quotes (thousands of ₪/month) — far too expensive/heavy for a solo technician or local salon.
  - **Responza:** Veteran Israeli ticketing & knowledge-base platform; custom enterprise pricing; less focused on modern SMB WhatsApp AI.
- **SMB WhatsApp Bot Platforms (e.g., Gambot `gambot.co.il`, CoiBot, WhatsAppAI, Nextchat):**
  - **Price / month:** Typically **₪200–₪1,200/mo** (or $30–$300+/mo) plus **hundreds to thousands of ₪ in one-time setup fees**, plus Meta per-message fees.
  - **Features & complaints:** Strong bot builders and CRM pipelines, but require setup/maintenance, often lack built-in Israeli Shabbat sunset-to-havdalah outbox deferral, and rarely ship pre-tuned Levantine Arabic + Hebrew industry packs out of the box.

---

## 2. Where ClickStore Wins vs. Where It Loses

| Dimension | Where ClickStore Wins | Where ClickStore Loses (Today) |
| :--- | :--- | :--- |
| **Bilingual Hebrew + Levantine Arabic** | Built-in `he` / `ar` / `en` language detection & natural packs for Israeli SMBs | Most Israeli tools (Calmark, Morning, iCount) are Hebrew/English-first |
| **WhatsApp Coexistence** | Official Cloud API Embedded Signup + Coexistence (in progress; requires verified Meta Tech Provider / BSP) with owner takeover pause when replying from phone | Invoicing tools (Morning, iCount) have no 2-way bot; Calmark only sends outbound reminders |
| **Shabbat Mode** | Automatic NOAA solar sunset-to-havdalah gate & outbox deferral per store coordinates | Jewish holiday calendar blocking is still **coming soon** in the gate |
| **Bookings + Waitlist** | DB-level overlap protection (`EXCLUDE`) + automatic 30-min waitlist offer on cancellation | Calmark has a mature consumer discovery marketplace & deposits/Apple Pay built in |
| **Invoicing & Accounting** | Hooks exist for Meshulam & Green Invoice (Morning) | Morning, iCount, Base CRM, and Kabblan have mature Tax Authority reporting & expense scanning; ClickStore still needs merchant credentials |
| **Self-Serve Billing & Polish** | 14-day trial ready (currently via test mode / demo number until Meta is live) | ClickStore subscription checkout is not live yet; CSV export UI & password OTP reset are on the P2 list |

---

## 3. Demo Lines: What to Say When an Owner Names Each Tool

1. **Ocar:**
   - *"Ocar is great for managing garage bays and Ministry of Transport plates — keep it for your workshop floor."*
   - *"What Ocar doesn't do is answer new WhatsApp inquiries in Hebrew and Arabic at 9 PM while you're home."*
   - *"ClickStore catches those incoming leads, books the diagnostic slot, and hands them cleanly into your day."*
2. **Base CRM:**
   - *"Base CRM is super affordable for keeping client cards and invoices in one place."*
   - *"It lets you click to send a PDF to WhatsApp, but it won't reply for you when you're on a ladder or under a sink."*
   - *"ClickStore sits in front on your WhatsApp number, qualifies the lead in Hebrew or Arabic, and pauses automatically when you reply from your phone (4 hours by default)."*
3. **Calmark:**
   - *"Calmark is solid for salon calendars, and on their higher tiers it sends reminders."*
   - *"With ClickStore, you don't pay extra just to unlock WhatsApp or get stuck on a 300-message cap — your number stays in your WhatsApp Business app and answers in both Hebrew and Arabic."*
   - *"When someone cancels, our waitlist automatically offers the slot to the next client with a 30-minute claim window."*
4. **Kabblan:**
   - *"Kabblan is built for site expenses and worker attendance — it's awesome for managing your crew."*
   - *"ClickStore handles the other side: new customers messaging you on WhatsApp for a quote while you're on site."*
   - *"It collects the issue, city, and photo automatically and drops a clean lead into your board."*
5. **Morning / iCount:**
   - *"Keep Morning / iCount for your accountant and tax invoices — nobody beats them for Israeli bookkeeping."*
   - *"They don't answer WhatsApp inquiries, qualify leads, or fill cancelled appointments."*
   - *"ClickStore fills your calendar and lead board from WhatsApp, and can integrate alongside your invoicing."*
6. **Glassix / Commbox / Gambot / Local Bots:**
   - *"Tools like Commbox or Glassix are built for 20-seat call centers, and agency bots often charge thousands of shekels just to set up."*
   - *"ClickStore gives you a ready-made Hebrew and Arabic assistant for your trade, set up with you in one short call, with Shabbat mode built in."*
   - *"You can try it for 14 days in test mode or on our demo number before paying a shekel."*

---

## 4. Sources (Checked December 21, 2026)

- **Ocar CRM:** `https://www.ocaril.com` (pricing ~₪120/user/mo, 30-day trial, Hebrew/Arabic/English/Russian UI, WhatsApp reminders), accessed 2026-12-21.
- **Base CRM:** `https://www.basecrm.co.il` (₪29/mo flat rate, Hebrew/Arabic/English UI, WhatsApp document links), accessed 2026-12-21.
- **Calmark:** `https://www.calmark.co.il` (Basic ₪99 / Premium ₪139 / Business ₪169 before VAT, WhatsApp reminders from Premium+), accessed 2026-12-21.
- **Kabblan:** `https://www.kabblan.com` (construction worker/expense/tax management for Israeli contractors in Arabic & Hebrew), accessed 2026-12-21.
- **Morning (Green Invoice):** `https://www.greeninvoice.co.il` & Wix/Google reviews (plans from ~₪29–30/mo before VAT, WhatsApp document sharing, chat support complaints), accessed 2026-12-21.
- **iCount:** `https://www.icount.co.il` (plans from ~₪29–35/mo, Master ~₪104–119/mo before VAT, HaNudnik WhatsApp payment reminders), accessed 2026-12-21.
- **Glassix, Commbox, Gambot & Israeli WhatsApp Bots:** `https://www.glassix.com` (~$49–65/user/mo), `https://www.commbox.io` (custom enterprise quotes), `https://www.gambot.co.il` (tiered monthly + Meta API fees), and local bot agency pricing benchmarks (₪200–1,200/mo + setup), accessed 2026-12-21.
