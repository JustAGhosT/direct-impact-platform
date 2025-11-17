# DirectImpact Platform PRD

## Module/Feature Name
DirectImpact Platform

## Marketing Name
DirectImpact (customer-facing, transparent, trust-first)

## Platform/Mesh Layer(s)
- PaaS (storefronts, orchestration)
- Integration (print, shipping, identity/KYC, analytics)
- Payment (crypto and fiat rails, split engine)
- Fulfillment (print-on-demand, shipping orchestration, tracking)
- Transparency (audit trail, real-time payout and shipping visibility)
- Compliance (KYC/AML, export controls, sanctions screening, copyright/asset registry)

## Primary Personas
- Progerdes (YouTubers / creators)
- Ukraine-focused nonprofits and charities
- Platform administrators and compliance staff
- Buyers/Supporters
- Operations/Support (logistics and payouts)

## Core Value Proposition
Enables creators and causes to launch merch stores where 100% of proceeds go directly to the organization/people in need, with end-to-end transparency across payments, fulfillment, shipping, and audit—building trust from checkout to delivery.

---

## Metadata
- **Priority:** P0 - Critical; core platform function
- **License Tier:** Pro, Enterprise (expandable to Free tier in future)
- **Readiness:** Draft

---

## Business Outcome/Success Metrics
- Number of approved organizations launched
- Total funds and transfers delivered
- Percentage of orders with direct payout
- On-time shipment rate and average time to ship/deliver
- Shipping exception rate (lost/damaged/undeliverable) and time-to-resolution
- User trust (creator/org)/NPS and buyer CSAT

## Integration Points
- Payment processors: crypto and fiat
- Print-on-demand suppliers
- Shipping carriers/aggregators (e.g., EasyPost/Shippo; UPS/USPS/FedEx/DHL/Ukraine Post)
- Identity/KYC vendors and sanctions/export control screening
- Custodial/non-custodial wallets (org-specific)
- Webhooks, reporting, and analytics
- Copyright/asset registry (digital rights and license management)

---

## TL;DR
Build a PaaS enabling influencers and charities to easily launch branded merch stores, with every order’s proceeds paid directly and transparently to the cause—zero middleman, maximum trust. The platform automates print costs, shipping label purchase, tracking, exceptions, compliance, and audit so creators can focus on impact, not admin.

---

## Problem Statement
Most charity merch platforms take a cut, make disbursements infrequently, and lack transparency about where funds go and what happens after purchase. Shipping delays and exceptions further erode trust due to opaque status and poor communications. This undermines credibility and slows support for urgent causes. DirectImpact fixes this by providing instant, per-order payouts, end-to-end shipping visibility, strong auditability, and automated exceptions handling.

## Core Challenge
Organizations want to fundraise without worrying about trust guarantees, manual payouts, logistics, or complex compliance. Buyers want to see instant, visible impact and reliable delivery. The platform must remove operational friction while delivering audit-grade transparency across payment, print, shipping, and compliance domains—with exception and payout logic tightly coupled to fulfillment and shipping events.

## Current State
Organizations use generic merch stores with platform fees and delayed payouts, and rely on supplier-managed shipping with limited visibility and poor exception handling. True direct, per-order, auditable proceeds delivered instantly to recipients with shipping transparency is rare or unavailable.

## Why Now?
- Donors and creators increasingly demand transparency and proof of impact and delivery.
- Crypto and Web3 rails make instant, cross-border payouts feasible.
- Modern shipping APIs and aggregator platforms standardize label purchase and tracking events.
- Ongoing crises (e.g., Ukraine) require rapid, credible fundraising with minimal overhead and dependable delivery.

---

## Goals & Objectives
- Deliver MVP focused on Ukraine and YouTube creator-led causes.
- Enable rapid onboarding, minimal friction, and no-code store setup.
- Integrate both crypto and fiat rails; automate print, shipping label purchase, and tracking.
- Implement an asset registry to ensure copyright and licensing of designs.
- Establish clear KPIs for trust, volume, payout efficiency, reliability, and shipping SLAs.

### Business Goals
- **Primary objective:** Launch 10+ verified organizations in first 6 months.
- **Supporting objectives:**
    - Process >$100K in direct payouts within 6 months.
    - Achieve 90%+ NPS from recipient organizations.
    - Maintain >95% of orders with real-time payout confirmation.
    - Achieve ≥95% on-time shipment rate and ≤2% shipping exception rate.
- **Expected revenue impact:** Brand equity and growth via Pro/Enterprise tiers, with potential future monetization on premium features (not per-order fees).

### User Goals
- **Creators:** One-stop, 10-minute setup to launch transparent campaigns with clear shipping options and reliable delivery.
- **Organizations:** Receive all proceeds instantly with full auditability; view fulfillment and shipping status to manage supporter communications.
- **Buyers:** Clear, trustworthy proof of impact per order; mobile-first checkout; shipping options with ETA and tracking; proactive notifications.
- **Operations:** Continuous visibility into payment, print, shipping, and exceptions; tools to resolve issues efficiently and fairly.

### Non-Goals (Out of Scope)
- Event ticketing, in-person fundraising, or non-merch donations in MVP.
- Custom integrations beyond prioritized print, shipping, and payment partners.
- Complex tax advisory beyond automated collection and standard remittances.
- Manual payout overrides in MVP (exceptions via controlled escrow only).
- Building in-house carrier relationships (use aggregator/print-partner shipping where viable in MVP).

---

## Measurable Objectives
- p95 payout initiation latency ≤15 seconds from successful charge
- p50 time-to-label ≤2 hours post-print-ready
- ≥99% tracking webhook ingestion success
- Exception time-to-first-response ≤2 hours; time-to-resolution ≤72 hours
- Copyright takedown SLA: first response ≤24 hours; resolution ≤5 business days

---

## Stakeholders
- Product, Engineering, Design
- Operations (Fulfillment/Shipping), Support
- Compliance, Legal
- Finance
- Creator Partnerships and NGO Success
- External Vendors (PSPs, print, shipping, KYC)

---

## User Personas & Stories

### Primary Personas
- **Creator (Progerdes/YouTubers)**
    - **Motivations:** Empower audience to support causes with proof of impact; minimal admin burden; brand-safe alignment; reliable shipping to protect reputation.
    - **Pain points:** Complex setup; opaque fees; delays in payouts; poor shipping communications; compliance uncertainty.
    - **Context:** Tech-savvy, mobile-first; frequent campaign iterations; global audience; social promotion cadence.
- **Organization Admin (Ukraine/urgent relief)**
    - **Motivations:** Fast access to funds; verifiable transparency to stakeholders; low overhead; reliable global shipping to donors.
    - **Pain points:** KYC burdens; cash flow delays; reconciliation complexity; customs and cross-border challenges; refund exposure.
    - **Context:** Limited ops bandwidth; multi-currency needs; compliance scrutiny; cross-border logistics.
- **Platform Admin/Compliance**
    - **Motivations:** Zero critical audit incidents; reliable KYC/AML; export/sanctions compliance; copyright diligence.
    - **Pain points:** Fragmented vendor tools; manual checks; evolving regulatory landscape; DMCA risk.
    - **Context:** Works across time zones; needs automation and strong logging.
- **Buyer/Supporter**
    - **Motivations:** Support cause, receive item reliably, clear delivery ETA and updates; privacy respect.
    - **Pain points:** Unclear shipping costs/ETAs; lack of tracking; difficult returns.
    - **Context:** Mobile-first; international address variations; mixed payment preferences.
- **Operations (Fulfillment/Shipping)**
    - **Motivations:** Predictable SLAs; low exception rates; clear reroute/refund tooling; carrier performance oversight.
    - **Pain points:** Address issues; customs holds; lost/damaged shipments; multi-supplier complexity.

### User Stories
- **As a Creator,** I can connect my wallet and start a store in 10 minutes so I can launch a campaign quickly.
    - **Acceptance:** Store published, products listed, payout wallet linked, test order confirms split and ledger record; default shipping profiles configured and validated.
- **As a Buyer,** I can select shipping options (standard/expedited/international) with ETA and cost transparency and receive proactive tracking notifications.
    - **Acceptance:** Checkout displays rates, ETAs, and costs by carrier; order confirmation and tracking links provided; notifications sent at label purchase, in-transit, out-for-delivery, delivered, and on exceptions.
- **As an Organization Admin,** I receive proceeds instantly per order and can audit every transaction end-to-end, including shipping milestones.
    - **Acceptance:** Per-order payout record shows timestamp, amount, tx hash/reference, supplier cost, shipping charges/fees, and buyer ID (pseudonymous); linked audit of print and shipping events.
- **As Operations,** I can view and resolve shipping exceptions (address invalid, customs hold, lost/damaged) with documented runbooks and automated actions (reship/refund/partial refund).
    - **Acceptance:** Exception cases are created automatically with context and suggested resolution workflows; all actions logged; notifications dispatched to buyer/org.
- **As a Compliance Admin,** I can enforce export controls and sanctions screening based on shipping address and block shipments/payouts when flags exist.
    - **Acceptance:** Screening outcomes visible; holds applied to shipments/payouts; audit log contains decisions/reasons.
- **As a Rights Admin,** I can register designs and licenses, enforce usage constraints, and process takedowns with end-to-end auditability.
    - **Acceptance:** Asset registry entry required for product publication; DMCA intake flow; audit and notification chain present.

---

## Use Cases & Core Flows

### Primary Use Cases
- Set up organization store (verification, wallet connection, storefront publish)
- Creator campaign setup (co-branded products, goals, campaign metadata)
- Product listing with rights verification (asset registry check, license validation)
- Fan purchase and checkout (trust markers, shipping rates, payment, receipt)
- Automated print order, shipping label purchase and tracking, and instant org payout (split engine, reconciliation)
- Exception management (payment failures, print issues, shipping exceptions)
- Payout reporting and audit (org dashboards, downloadable logs)
- Returns/RMA and refunds (policy-guarded, proportional reversals, reshipments)
- Compliance (KYC/AML, export/sanctions screening, copyright enforcement)

### User Flow Diagram
- **Creator/Org Onboarding**
    1. Invitation or application link
    2. Org details and documents upload
    3. KYC/AML verification (org and authorized rep)
    4. Connect payout wallet (crypto) and/or bank account (fiat)
    5. Configure tax and shipping profiles (zones, carriers, rates; defaults provided)
    6. Asset registry: upload brand/design assets; assert rights/licenses
    7. Storefront theme select and publish
- **Product Listing to Checkout**
    1. Select products/SKUs from print catalog
    2. Attach design assets (auto-validate against asset registry)
    3. Set pricing and display impact breakdown
    4. Publish product (passes rights checks)
    5. Buyer adds to cart and checks out
    6. Address capture and validation; export/sanctions screening
    7. Real-time shipping rates and ETAs shown; buyer selects option
    8. Payment gateway charge initiated
    9. Split engine: supplier base cost ➜ print partner; shipping charge ➜ carrier/aggregator or supplier; taxes ➜ tax remittance account; net proceeds ➜ org wallet; optional refunds reserve
    10. Confirmation screen with payout proof and shipping summary
- **Fulfillment, Shipping, and Payout Visibility**
    1. Print order auto-created via API
    2. Shipping label purchased (either by print partner or platform via aggregator) aligned with chosen service level
    3. Tracking initiated; shipping events ingested via webhooks
    4. Payout finalized per policy trigger (e.g., at charge with reserve, or at label-created/pickup)
    5. Org dashboard shows per-order payout, print status, shipping status, and exceptions if any
    6. Buyer receives tracking notifications and impact summary
    7. Exceptions (e.g., address issue, customs hold, lost) open cases with automated actions and communication

---

## Edge Cases
- **Failed KYC:** Hold payouts in escrow; block shipments to restricted entities; notify admin and org; retry or deny with reason.
- **Payment errors or chargebacks:** Auto-cancel print/shipping if feasible; maintain refunds reserve; reconcile and reverse proportional proceeds and shipping costs.
- **Print failure/out-of-stock:** Auto-reroute to secondary supplier or offer refund/reship; update audit log.
- **High-risk countries/sanctions/export control:** Block shipment and payout; collect enhanced due diligence; notify stakeholders.
- **Wallet misconfiguration:** Fail-safe validation at checkout; fallback to escrow until corrected.
- **Fraud signals (velocity, mismatched identity/address):** Step-up verification; hold label purchase; manual review.
- **Address validation failure:** Prompt buyer to correct; offer standardized format; if unresolved, hold and notify.
- **Multi-supplier orders/partial shipments:** Create multiple shipments per order; proportional allocations for shipping fees and audit linkage.
- **Customs/duties unpaid (DDU):** Notify buyer; option to convert to DDP (pay duties at checkout if enabled); hold shipment if required.
- **Lost/damaged shipment:** File carrier claim; auto-offer reship/refund; adjust payout via reserve; document in audit.
- **Return to sender/undeliverable:** Verify address; reship or refund minus shipping; update audit.
- **Pre-orders/backorders:** Defer label purchase; communicate expected ship window; align payout gating with policy.

---

## Functional Requirements

### Storefront Builder (no-code)
- Templates, branding, product catalog sync, pricing, impact breakdown display
- Shipping profiles per store: zones, service levels, free shipping thresholds
- Tax and duty settings (DDP/DDU), international availability toggles

### Verification and Compliance
- Org and authorized rep KYC/AML with status tracking and flag management
- Export control and sanctions screening on shipping destination and parties
- Copyright/asset registry: design uploads with provenance, license, allowed SKUs/regions; DMCA/takedown workflow

### Payments and Split Engine
- Crypto and fiat payments
- Split engine allocations:
    - Supplier base cost
    - Shipping fee and surcharges (fuel, remote area) routed to carrier/aggregator or supplier
    - Taxes and duties (if DDP) routed to tax/duty accounts
    - Net proceeds to org wallet/bank
- Refund reserve and configurable payout gating
- Proportional reversals for refunds/chargebacks; shipping refund rules based on status (pre- vs post-ship)

### Fulfillment Integration (Print)
- Print API: order create, cancel, status; fallback routing; SLA-aware; asset compliance confirmation
- Synchronize print-ready state to trigger label purchase

### Shipping Orchestration
- Address validation and normalization
- Real-time rate shopping and ETA presentation
- Label purchase, void, and reprint
- Tracking ingestion and state machine (label_created, picked_up, in_transit, out_for_delivery, delivered, exception, returned)
- Carrier claims workflow (lost/damaged); documentation management
- Returns/RMA portal with policy enforcement and disposition

### Payout Engine
- Instant disbursement to org wallet/bank with configurable gating (e.g., on charge success or label_created)
- Escrow logic for exceptions; reserve for refunds and shipping claims
- Split-level transparency per line item and shipment

### Audit and Transparency
- Immutable per-order audit records including:
    - Payment and split events
    - Asset registry validations
    - Print events
    - Shipping events (label, tracking, exceptions, delivery)
    - Compliance decisions
    - Payouts and reversals
- Public/private views; exportable logs and receipts; hash chaining and external timestamping

### Notifications
- Email/SMS/push/webhooks for:
    - Order confirmation with impact breakdown and payout proof link
    - Print and shipping events (label, in-transit, out-for-delivery, delivered, exception)
    - Compliance holds and resolutions
    - Refunds/reships and claim status
- Admin alerts for SLA breaches and high-severity exceptions

### Admin Console
- Approvals, policy controls, real-time dashboards (payment, print, shipping, payouts)
- Case management for exceptions (shipping, payment, compliance)
- Runbooks for resolution pathways; role-based access control

### Analytics and Reporting
- KPI dashboards (latency, volumes, conversion, shipping SLAs, carrier performance)
- Cost-to-serve analytics (shipping cost variance vs quoted, claim recovery)
- Scheduled reports; cohort and geography analysis

---

## Phasing/Priority
- **Phase 1 (MVP, P0):** Onboarding, KYC, asset registry v1, core payments (crypto+fiat), print integration, shipping via aggregator (rates, labels, tracking), payout engine, audit UI, core notifications
- **Phase 2 (P1):** Secondary print suppliers, advanced refunds/claims, multi-currency settlement, DDP duties collection, enhanced analytics and SLA monitors, returns portal
- **Phase 3 (P2):** Multi-campaign A/B tests, loyalty, localization at scale, external storefront API, carrier optimization and cost prediction

---

## Non-Functional Requirements
- **Performance:** <200ms TTFB for key pages; p95 API latency <400ms; shipping rate lookup p95 <800ms
- **Reliability:** 99.9% payout success; 99.95% platform uptime; idempotent payment/print/shipping calls; at-least-once event handling with deduplication
- **Security:** PCI alignment for card data via PSP; encryption at rest and in transit; OWASP mitigations; signed webhooks; HSTS; KMS-managed keys
- **Privacy/Compliance:** GDPR/PII compliance; data minimization; address redaction in public views; data retention by region; consent management
- **Export/Sanctions:** Automated screening; deny/hold lists; audit of overrides; configurable country blocks
- **Observability:** Centralized logs, metrics, traces; event correlation across order→payment→print→shipping→payout; alerting on SLAs; audit immutability with hash chaining
- **Scalability:** Burst to 20x traffic during creator drops; queue-based processing; backpressure on rate shopping and label purchase
- **Accessibility:** WCAG 2.1 AA compliance; keyboard navigation; screen reader labels
- **Localization:** Currency formatting; multi-language capable (EN-first MVP); localized shipping terms and ETAs
- **Compliance Programs:** SOC 2 Type II roadmap; incident response and vendor risk management

---

## Mesh Layer Mapping
- **PaaS:** Storefront, dashboard, returns portal
- **Integration:** Payments, KYC, print, shipping aggregator, analytics, asset registry
- **Payment:** PSP abstraction, split engine, payouts, reserves
- **Fulfillment:** Print orchestration, shipping orchestration, exception workflows
- **Transparency:** Audit ledger, public proof links, payout and shipping status
- **Compliance:** KYC/AML, export/sanctions, copyright and licenses, data privacy

---

## APIs & Integrations

### Required APIs
- **Payments**
    - `POST /payments/charge`: initiate buyer payment (fiat/crypto)
    - `POST /payments/split`: allocate supplier cost, shipping charges, duties, and proceeds
    - `POST /payouts/disburse`: send proceeds to org wallet/bank (with gating policy)
    - `POST /refunds/create`: partial/full refunds with proportional reversals (items, shipping, duties)
    - `GET /transactions/{id}`: status and references (tx hash/PSP ID)
- **Print**
    - `POST /print/orders`: create production order
    - `POST /print/orders/{id}/cancel`
    - `GET /print/orders/{id}/status`
- **Shipping**
    - `POST /shipping/addresses/validate`: normalize and validate addresses
    - `POST /shipping/rates`: fetch rates/ETAs for a cart and address
    - `POST /shipping/shipments`: create shipment and purchase label(s)
    - `POST /shipping/shipments/{id}/void`: void labels pre-pickup
    - `GET /shipping/shipments/{id}`: shipment and tracking summary
    - `GET /shipping/track/{trackingNumber}`: latest tracking events
    - `POST /shipping/claims`: file lost/damaged claims
    - `POST /shipping/returns`: create return label and RMA
    - `GET /shipping/carriers`: list supported carriers/services by zone
- **Identity/KYC and Compliance**
    - `POST /kyc/submit`: documents and metadata
    - `GET /kyc/{orgId}/status`
    - `POST /kyc/{orgId}/flag`: risk flags and reasons
    - `POST /compliance/screen`: sanctions/export screening for address/order
    - `GET /compliance/case/{id}`: decision and rationale
- **Asset Registry**
    - `POST /assets/register`: upload design and metadata (owner, license, restrictions)
    - `GET /assets/{id}`: asset details and usage constraints
    - `POST /assets/{id}/takedown`: initiate takedown request
    - `GET /assets/audit/{id}`: history and proofs
- **Audit**
    - `GET /audit/orders/{id}`
    - `GET /audit/payouts/{id}`
    - `GET /audit/shipments/{id}`
    - `GET /audit/export?orgId=...&dateRange=...`
- **Admin/Reporting**
    - `GET /metrics/kpis`
    - `POST /admin/decisions/{caseId}`: approve/reject with rationale
- **Webhooks:** payments.updated, print.updated, shipping.updated, tracking.updated, kyc.updated, compliance.updated, payouts.updated, refunds.updated, assets.updated

### External Dependencies
- **Payments:** Stripe/Adyen (fiat), CoinGate or similar (crypto)
- **Print-on-Demand:** Printful/Printify (primary/secondary)
- **Shipping:** EasyPost/Shippo (aggregator), carrier APIs (UPS/USPS/FedEx/DHL/Ukraine Post)
- **KYC/AML/Export:** Veriff or comparable vendor; sanctions lists (OFAC, EU, UK)
- **Wallets:** Org-specific non-custodial wallets; optional custodial integration where required
- **Analytics/BI:** Segment/GA + internal BI
- **Asset Registry:** Internal registry; integration with external DMCA intake tools as needed

---

## Data Models

### Organization
- id, name, country, docs, kycStatus, payoutMethods[], complianceFlags[], shippingProfiles[], dutySettings, assetPolicy

### Creator
- id, handle, wallet, linkedOrgs[], campaigns[]

### Product
- id, sku, supplierId, baseCost, price, assets[], availability, shippingProfileId

### Asset (Registry)
- id, ownerId, type (image/vector), checksum, licenseType, licenseTerms, allowedRegions[], allowedSKUs[], takedownStatus, createdAt, updatedAt

### Order
- id, buyerId (pseudonymous), items[], totals (items, shipping, taxes, duties, fees), paymentRef, status, shipments[], complianceScreeningRef, createdAt

### Shipment
- id, orderId, items[], fromAddressId, toAddressId, carrier, serviceLevel, rateQuoted, ratePurchased, labelUrl, trackingNumber, status, events[], insurance, dutiesPaidBy (DDP/DDU), returnLabelUrl, createdAt, updatedAt

### TrackingEvent
- id, shipmentId, eventType, carrierCode, description, location, eventTime, rawPayload, auditHash, previousHash

### Address
- id, name, line1, line2, city, state, postalCode, country, phone, email, validationStatus, normalized, geocode

### PayoutRecord
- id, orderId, amount, currency, destination, txHash/ref, gatingTrigger (charge/label_created/pickup), status, timestamps, reserveImpact

### AuditLog
- id, entityType, entityId, action, before/after, timestamp, actor, hash, previousHash, publicVisibility

### KYCFlag
- id, orgId, severity, reason, createdBy, state

### Wallet/BankAccount
- id, type, details (tokenized), verificationStatus

### ExceptionCase
- id, orderId, shipmentId, type (payment/print/shipping/compliance), severity, state, assignedTo, openedAt, closedAt, resolution, communications[]

### Relationships:
- Org 1..* Stores; Store 1..* Products
- Product 1..* Assets (required)
- Order .. Products (line items)
- Order 1..* Shipments; Shipment 1..* TrackingEvents
- Order 1..* PayoutRecords
- Org 1..* PayoutMethods
- ExceptionCase linked to Order and optionally Shipment

---

## User Experience & Entry Points

### Onboarding Flow
- **Entry:** Invite link from partner/creator or org application form
- **Steps:**
    1. Create account, verify email
    2. Submit org details and required KYC documents
    3. Connect payout wallet (crypto) and/or bank (fiat)
    4. Configure shipping profiles (zones, carriers, rates, DDP/DDU), tax settings
    5. Asset registry: upload brand/design assets; assert rights/licenses; pass checks
    6. Choose storefront template, brand assets
    7. Select products from curated catalog
    8. Configure pricing and impact breakdown (items vs shipping/taxes)
    9. Publish store and run test transaction, including shipping rate and label sandbox
- **Time to value:** ≤10 minutes after KYC approval; instant sandbox testing

### Primary UX Flows
- **Store Setup:** Guided wizard with shipping defaults and validation; live preview
- **Checkout:** Address validation inline; rate selection with ETA and carbon/impact notes; clear “where your money goes” module separating item, shipping, taxes/duties, proceeds
- **Post-Purchase:** Receipt with payout proof link, shipment tracking, impact summary; buttons for address correction window and support
- **Tracking:** Unified timeline for print and shipping events; estimated delivery window; exception banners with next steps
- **Returns Portal:** Self-serve returns/reship/refund requests with policy validation; automatic label issuance if approved
- **Org Dashboard:** Real-time payouts, latency metrics, shipment statuses, exception inbox; carrier performance insights
- **Admin Tools:** Compliance and export flags; copyright/DMCA case management; override workflows with audit
- **Error Handling:** Inline errors with suggested fixes; retry mechanisms; escalation options
- **Mobile Considerations:** Responsive UI, wallet deep links, biometric pay; one-tap tracking link opens native carrier apps when available
- **Accessibility:** Clear labels and focus order; verbose descriptions for tracking events and progress indicators

---

## Success Metrics

### Leading Indicators
- Orders processed per day
- Payout latency (p50/p95)
- Time-to-label (p50/p95) and time-to-first-tracking
- % shipments with proactive notifications delivered
- KYC approvals per week and time-to-approve
- Platform uptime and API error rates
- % orders with audit links viewed by buyers

### Lagging Indicators
- Total funds transferred to causes
- On-time shipment and delivery rates
- Shipping exception rate and time-to-resolution
- NPS (creators and recipient orgs) and buyer CSAT
- Carrier performance scorecard and cost variance vs quoted
- Number of audit incidents and time-to-resolve
- Rate of copyright takedowns and resolution time

### Measurement Plan
- Live KPI dashboard in admin console (Grafana/BI)
- Daily/weekly automated reports to stakeholders
- Monthly reviews for strategy and compliance updates
- Event logging with trace IDs linking order→payment→print→shipping→payout
- A/B testing for trust and shipping component placement and conversion impact

---

## Timeline & Milestones
- **Month 0–0.5:** Architecture, vendor selection (PSP, print, shipping aggregator, KYC), design sprint, legal/export review kickoff
- **Month 1–1.5:** KYC integration; payments baseline; asset registry v1; compliance screening; shipping rate/label sandbox
- **Month 2:** Print integration stable; split engine E2E; shipping label purchase and tracking webhooks; audit UI v1
- **Month 2.5:** Pilot onboarding (2–3 orgs); load testing; exception runbooks; returns policy finalization
- **Month 3:** MVP release; begin onboarding to 5 orgs; carrier performance monitoring
- **Month 4–6:** Scale to 10+ orgs; add secondary supplier; DDP duties; enhanced analytics and returns portal
- **Dependencies:**
    - Timely APIs from payment, print, and shipping partners
    - Legal sign-off for Ukraine payout pathways and export controls
    - Creator partnerships for pilot traffic

---

## Known Constraints & Dependencies

### Technical Constraints
- Dual-rail support (crypto and fiat) at launch
- High-granularity audit and immutable logging across payment/print/shipping
- No manual payout overrides in MVP; exceptions via controlled escrow only
- Idempotent operations for payment, print, and shipping flows
- Rate limiting from carriers/aggregators; batching where needed

### Business Constraints
- MVP budget cap; lean engineering and compliance resources
- Legal review required for cross-border payouts and export/sanctions adherence
- Support hours coverage limited; prioritize automation and self-serve
- Print partners may control shipping in some SKUs; hybrid model support needed

### Dependencies
- KYC/AML/export vendors for timely verifications
- Print and shipping API SLAs for order creation/label/track
- Robust payment rails with split/disbursement support
- NGO onboarding partners for high-trust org intake

---

## Risks & Mitigations
- **Cross-border customs delays and holds**
    - **Mitigation:** Offer DDP when feasible; pre-calculate duties; proactive notifications; documentation automation
- **Lost/damaged/undeliverable shipments impact donor trust**
    - **Mitigation:** Insurance; claims automation; reship/refund policies; reserve-based payout adjustments
- **Sanctions/export control violations**
    - **Mitigation:** Automated screening; up-to-date lists; hard blocks; audit of overrides
- **Chargebacks and refund exposure**
    - **Mitigation:** Refund reserve; payout gating tied to shipping milestones; strong SCA and fraud screening
- **Copyright infringement claims**
    - **Mitigation:** Asset registry with license enforcement; DMCA process; pre-publish checks and audit trail
- **Vendor reliability (PSP/print/shipping)**
    - **Mitigation:** Abstraction layers; secondary vendors; SLO monitoring; failover runbooks
- **Data privacy and PII exposure (addresses)**
    - **Mitigation:** Data minimization; encryption; redaction in public artifacts; strict RBAC and DLP controls

---

## Open Questions
- Payout gating default: at payment success vs at label_created vs pickup—what policy per geography and product risk class?
- DDP coverage: which markets supported at MVP; who acts as IOR (importer of record)?
- Returns policy defaults and cost allocation: who pays return shipping; when do we refund shipping costs?
- Insurance default levels and carrier selection heuristics per region
- SLA commitments per tier (Pro vs Enterprise) for shipping responsiveness
- Extent of print-partner-managed shipping vs platform-managed for each SKU/vendor
- Carbon offsets/impact disclosure for shipping—include in MVP or Phase 2?

---

## Appendix

### Research & Data
- **Market gap:** Existing charity merch platforms typically batch disbursements and deduct fees; low per-order transparency and opaque shipping reduce trust and conversion.
- **Creator interviews:** Desire for rapid setup, auditable impact proof, reliable shipping, and brand-safe compliance. Higher promotion when transparency and delivery reliability are visible.
- **Ukraine relief needs:** Speed of funds, cross-border accessibility, documented use for donors and regulators, and dependable delivery despite regional constraints.

### Design Mockups
- Storefront templates; impact breakdown component separating items vs shipping/taxes/duties; payout proof modal; org dashboard; tracking timeline; returns portal (links to be provided by design team).

### Technical Feasibility
- **Print API:** High feasibility; SDKs and standard endpoints available (Printful/Printify).
- **Shipping:** High feasibility via aggregators (EasyPost/Shippo) for rates, labels, and tracking; direct carrier APIs as fallback.
- **Payments:** Split logic supported via PSPs and orchestration; abstraction layer to switch PSPs.
- **KYC/Compliance:** Vendor shortlist ready; webhook-driven status updates; screening integrated into checkout; policy rules configurable.
- **Asset Registry:** Internal service with checksumming and license enforcement; feasible integration into product publish pipeline.
- **Architecture choice:** Event-driven with queues for resiliency; immutable audit log with hash chaining; correlation IDs across domains.

### Competitive Analysis
- **Bonfire/Represent:** Strong merch experience but platform fees, batching, limited per-order payout transparency, and variable shipping communications.
- **Direct-to-foundation initiatives:** Variable transparency; manual reconciliation common; limited creator tooling; ad-hoc shipping visibility.
- **Differentiation:** Instant, direct proceeds with per-order proof; zero middleman on proceeds; no-code creator onboarding; transparent trust markers throughout the buyer journey; enterprise-grade shipping orchestration with end-to-end audit and exception handling.
