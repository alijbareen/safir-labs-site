# ClickStore — WhatsApp Business API Providers Comparison (Israel)

Comparison of **360dialog**, **Twilio**, and **Gupshup** for an Israeli SMB seller (`+972`) using ClickStore, evaluated as of **December 21, 2026**.

---

## 1. Quick Comparison

| Criterion | 360dialog | Twilio | Gupshup |
| :--- | :--- | :--- | :--- |
| **Monthly fee (per number)** | **€49 / $59** (Regular), **€99 / $119** (Premium), **€500 / $600** (Scale); Partner platform starts at **€250 / $300** | **$0** WhatsApp platform subscription (optional **$1.15–$3.00+/mo** if leasing a Twilio number) | **$0** self-serve platform fee (prepaid wallet); custom contracts for Enterprise |
| **Provider markup per message** | **$0** (Meta list rates pass-through) | **$0.005 / message** (inbound & outbound, on top of Meta fees) | **~$0.001 / message** on self-serve (on top of Meta fees) |
| **Total per-message cost in Israel (`+972`)** *(Meta list + markup)* | **Utility / Auth:** `$0.0053`<br>**Marketing:** `$0.0353`<br>**Service (inside 24h):** `$0.00` (free inside 24h CSW; 1,000 free/mo tier rules apply) | **Utility / Auth:** `$0.0103` (`$0.0053 + $0.005`)<br>**Marketing:** `$0.0403` (`$0.0353 + $0.005`)<br>**Service / Inbound:** `$0.005` Twilio fee even when Meta fee is `$0` | **Utility / Auth:** `~$0.0063` (`$0.0053 + $0.001`)<br>**Marketing:** `~$0.0363` (`$0.0353 + $0.001`)<br>**Service / Inbound:** `~$0.001` provider fee |
| **Connecting business's own `+972` number** | Meta **Embedded Signup** (OAuth popup in Meta Business Portfolio) | Meta **Embedded Signup** (Twilio Console / ISV Tech Provider) | Meta **Embedded Signup** (Self-Serve / Partner Portal) |
| **Coexistence (App + API on same number)** | **Supported** (via Embedded Signup; manual app replies remain free) | **Supported** (via Embedded Signup v4 / Tech Provider flow) | **Supported** (via Embedded Signup with QR scan; requires Business App v2.24.17+ & open app at least once every 13 days) |
| **Israel (`+972`) blocks or restrictions** | **None** at platform level | **None** at platform level | **None** at platform level |

> **Note on Meta's Israel (`+972`) base rates:** Since Meta transitioned to per-message pricing (effective July 2025), Israel base list rates are **$0.0353** (Marketing) and **$0.0053** (Utility, Authentication, and out-of-allowance Service), with automatic volume discounts on Utility (from 100k+ msgs/mo) and Authentication (from 300k+ msgs/mo). Click-to-WhatsApp ads open a 72-hour free messaging window.

---

## 2. Detailed Provider Breakdown

### 360dialog
- **Pricing model:** Flat monthly license per WhatsApp number (**€49 / $59** Regular, **€99 / $119** Premium, **€500 / $600** Scale) with **0% markup** on Meta's per-message rates. Partner/SaaS plans start at **€250 / $300** per month.
- **How a business connects its own number:** Uses Meta's **Embedded Signup** flow. The business logs into Facebook/Meta Business Portfolio, verifies its existing `+972` number via SMS/voice OTP, and links it directly to the Cloud API.
- **Coexistence support:** Fully supported. When Embedded Signup detects an active WhatsApp Business App on the number, it enables Coexistence so the owner can keep replying manually from their phone (at no API message cost) while ClickStore handles automated replies and templates via API (capped at ~20 messages/sec on coexistence numbers).
- **Best fit for ClickStore:** Predictable unit economics for **high-volume** sellers, or if ClickStore operates as a **Partner** bundling numbers for multiple Israeli SMBs without paying a per-message markup. Less attractive for a tiny single-shop seller sending <2,000 messages/month because of the $59/mo fixed floor.

### Twilio
- **Pricing model:** **$0 monthly platform fee** for WhatsApp, plus a flat **$0.005 per-message fee** on every inbound and outbound message on top of Meta's rate card. (Using a Twilio-leased number adds ~$1.15–$3.00/mo, though bringing an existing `+972` number via Embedded Signup avoids number rental.)
- **How a business connects its own number:** Supports Meta **Embedded Signup** (including v4) in the Twilio Console and for ISVs via Meta's Tech Provider program.
- **Coexistence support:** Supported via Embedded Signup / Tech Provider onboarding, syncing 1:1 chat history between the WhatsApp Business mobile app and Twilio's API.
- **Best fit for ClickStore:** Very easy developer ergonomics and **$0 fixed monthly cost** per tenant when onboarding small Israeli businesses with low message volume (<1,000–2,000 msgs/mo). However, at higher volumes, the **$0.005/message** markup (including on inbound user messages!) nearly doubles the cost of Utility messages in Israel (`$0.0053` → `$0.0103`).

### Gupshup
- **Pricing model:** **$0 monthly subscription** on self-serve (prepaid wallet), with a small **~$0.001 per-message** platform markup on top of Meta's official rates. Enterprise plans use custom volume contracts.
- **How a business connects its own number:** Uses Meta's **Embedded Signup** from the Gupshup Self-Serve or Partner Portal.
- **Coexistence support:** Supported with explicit prerequisites: WhatsApp Business App **v2.24.17+**, account ideally **3+ months old**, no payment card attached inside the WhatsApp Business App wallet, and scanning a QR code during Embedded Signup. The mobile app must not be uninstalled and must be opened **at least once every 13 days** to keep the `smb_message_echoes` sync active.
- **Best fit for ClickStore:** Strong middle ground on unit cost (**$0/mo fixed + ~$0.001/msg markup**), making it the cheapest per-message option for low-to-medium volume Israeli SMBs, though onboarding and support require careful attention to Gupshup's Coexistence prerequisites.

---

## 3. Anything That Blocks Israel (`+972`)?

1. **No Meta or Provider Block on Israel:** Israel (`+972`) is **not** on Meta's or Twilio/360dialog/Gupshup's sanctioned/blocked country lists (which cover Cuba `+53`, Iran `+98`, North Korea `+850`, Syria `+963`, and Crimea/Donetsk/Luhansk). Israeli businesses can register `+972` numbers, use Embedded Signup, and use WhatsApp Business App Coexistence.
2. **Cross-Border & Tier Scaling Limits (Error `130497`):** New WABAs on low messaging tiers can temporarily hit Meta's cross-country restriction error (`130497`) if they message many different foreign country codes before scaling their messaging tier. Messaging local `+972` customers is unaffected.
3. **Israeli Anti-Spam Law (Amendment 40 to the Communications Law):** Not a technical block, but a critical legal requirement for Israeli sellers. Automated marketing or promotional WhatsApp messages require explicit, documented opt-in consent; violations carry statutory damages without proof of harm. Utility templates (order/booking/service updates) must remain strictly non-promotional.

---

## 4. Sources (Checked December 21, 2026)

- **Meta WhatsApp Business Platform Pricing (Per-Message Model & Israel `+972` Rate Card):** Meta for Developers — *WhatsApp Business Platform Pricing* (`https://developers.facebook.com/docs/whatsapp/pricing`), effective July 2025; Israel `+972` rate summaries via Calypso (`https://calypso.so`) and Reactionz (`https://reactionz.io`), accessed 2026-12-21.
- **Meta Utility Template Rules & Automated Re-categorization:** Meta for Developers — *Template Categorization Guidelines* (`https://developers.facebook.com/docs/whatsapp/updates-to-pricing/new-template-guidelines`), accessed 2026-12-21.
- **Meta Coexistence in Israel (`+972`):** 360dialog Coexistence Docs (`https://docs.360dialog.com`) & Manychat/WaiaConnect regional availability notes, accessed 2026-12-21.
- **360dialog Pricing, Embedded Signup & Error `130497`:** 360dialog Pricing (`https://www.360dialog.com/pricing`) and 360dialog Documentation (`https://docs.360dialog.com`), accessed 2026-12-21.
- **Twilio Pricing, Embedded Signup & Sanctioned Countries:** Twilio WhatsApp Pricing (`https://www.twilio.com/en-us/whatsapp/pricing`), Twilio Docs — *WhatsApp Embedded Signup* & *Geographic/Compliance Restrictions* (`https://www.twilio.com/docs/whatsapp`), accessed 2026-12-21.
- **Gupshup Pricing & Coexistence Onboarding:** Gupshup WhatsApp API (`https://www.gupshup.io/whatsapp-business-api`) and Gupshup Coexistence Setup Guide (`https://docs.gupshup.io`), accessed 2026-12-21.
- **Israeli Anti-Spam Law (Amendment 40):** VoiceSpin compliance overview (`https://www.voicespin.com`), accessed 2026-12-21.
