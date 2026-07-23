# PassEduAI Knowledge Base (RAG-Ready)
*Structured for chunked vector embedding and AI customer support retrieval. Compiled July 2026.*

**Format notes:** Every article has YAML frontmatter with a unique `id`, `slug`, `version`, `updated`, `last_reviewed`, `confidence`, `search_boost`, `audience`, `source`, `tags`, `aliases`, `canonical_questions`, and `related`. Content is pre-chunked into retrievable sections, each with its own `chunk_id`, so citations can reference the exact section (e.g. `KB-0014-002 — Explanation`) instead of the whole article.

**Confidence levels:** `VERIFIED` = fully sourced from PassEduAI documentation. `PARTIAL` = sourced but with a named gap or ambiguity. `DRAFT` = no source material yet; placeholder only, do not answer from these without flagging uncertainty.

**Versioning:** `version` marks which compilation a chunk belongs to; `updated` is when the underlying fact last changed; `last_reviewed` is when it was last checked for accuracy, independent of whether it changed. Bump `last_reviewed` on periodic audits even if content is untouched.

**search_boost:** integer ranking weight (10 = high-traffic support topics like billing, credits, login, refunds; 5 = default). Apply as a multiplier or tiebreaker during retrieval ranking, not as a hard filter.

**Citation rule:** display citations as article title + id (e.g. *According to "AI Credits" (KB-0014-003)*). The `source` field is internal provenance for the content team — never surface it directly to end users.

**Ingestion guidance:** store `metadata` (id, slug, category, tags, aliases, audience, confidence, source, search_boost, chunk_id) separately from embedded content. Embed only the semantic text — title, definition, explanation, examples, exceptions, FAQ — per chunk, and keep metadata alongside the vector for filtering and citation, not inside the embedding itself.

---

## 1. Platform Overview

---
id: KB-0001
slug: what-is-passeduai
title: What is PassEduAI?
category: Platform Overview
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
  - School Admin
  - CBT Centre
source: Founder Application  # internal provenance only — cite as article title + id, not this field
tags:
  - platform
  - overview
  - ai learning
  - exam prep
aliases:
  - PassEduAI platform
  - what does PassEduAI do
canonical_questions:
  - What is PassEduAI?
  - What does PassEduAI do?
  - What kind of platform is PassEduAI?
related:
  - KB-0002
  - KB-0003
  - KB-0004
estimated_read_time: 1 minute
---

# What is PassEduAI?

### Definition
`chunk_id: KB-0001-001`

PassEduAI is an AI-powered learning and assessment platform that helps students prepare for computer-based examinations.

### Explanation
`chunk_id: KB-0001-002`

PassEduAI combines AI-generated practice, interactive AI guidance, and realistic exam simulation, rather than functioning as a simple past-questions tool. It supports:
- AI-generated practice questions tailored to a student's exam goals and subjects
- Interactive AI guidance ("AI Tutor" / "Learn with AI") so students can ask follow-up questions and build understanding, not just memorize answers
- Personalized performance insights highlighting strengths and weak areas
- Realistic computer-based exam simulations mirroring the official JAMB/WAEC interface

The platform serves students preparing for JAMB, WAEC, NECO, GCE, and institution-specific Post-UTME examinations, as well as schools, tutorial centres, and CBT centres.

### Important Notes
`chunk_id: KB-0001-003`

PassEduAI does not guarantee admission or exam outcomes; results depend on the student and the examination body.

### Related
`chunk_id: KB-0001-004`

- KB-0002
- KB-0003
- KB-0004

---

---
id: KB-0002
slug: who-is-passeduai-for
title: Who is PassEduAI for?
category: Platform Overview
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
  - School Admin
  - CBT Centre
source: Founder Application  # internal provenance only — cite as article title + id, not this field
tags:
  - audience
  - target users
  - students
  - schools
aliases:
  - target audience
  - who uses PassEduAI
canonical_questions:
  - Who is PassEduAI for?
  - Is PassEduAI for schools too?
  - Can tutorial centres use PassEduAI?
related:
  - KB-0001
  - KB-0036
  - KB-0005
estimated_read_time: 1 minute
---

# Who is PassEduAI for?

### Definition
`chunk_id: KB-0002-001`

PassEduAI is built primarily for secondary school students preparing for computer-based examinations, and also serves schools, tutorial centres, and CBT centres.

### Explanation
`chunk_id: KB-0002-002`

Primary users include:
- Secondary school students preparing for JAMB, WAEC, NECO, GCE, or Post-UTME
- Schools and tutorial centres supporting exam preparation
- CBT centres offering computer-based testing practice
- Educational institutions running institution-specific Post-UTME preparation (e.g. via partnerships)

### Important Notes
`chunk_id: KB-0002-003`

Accounts for students under a school, tutorial centre, or CBT centre may be created and managed by an administrator on the student's behalf.

### Related
`chunk_id: KB-0002-004`

- KB-0001
- KB-0036
- KB-0005

---

---
id: KB-0003
slug: supported-examinations
title: Supported Examinations
category: Platform Overview
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Privacy Policy  # internal provenance only — cite as article title + id, not this field
tags:
  - JAMB
  - WAEC
  - NECO
  - GCE
  - Post-UTME
  - supported exams
aliases:
  - exams supported
  - which exams does PassEduAI cover
canonical_questions:
  - What examinations does PassEduAI support?
  - Does PassEduAI cover WAEC?
  - Does PassEduAI cover Post-UTME?
related:
  - KB-0028
  - KB-0024
  - KB-0029
estimated_read_time: 1 minute
---

# Supported Examinations

### Definition
`chunk_id: KB-0003-001`

PassEduAI supports preparation for JAMB, WAEC, NECO, GCE, and institution-specific Post-UTME examinations.

### Explanation
`chunk_id: KB-0003-002`

- **JAMB** — standardized, subject-based national examination
- **WAEC / NECO / GCE** — West African and national secondary school examinations
- **Post-UTME** — institution-specific admission examinations, with preparation adapted to each university's own format

### Related
`chunk_id: KB-0003-003`

- KB-0028
- KB-0024
- KB-0029

---

---
id: KB-0004
slug: core-features
title: Core Features
category: Platform Overview
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Founder Application; Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - features
  - AI tutor
  - mock exams
  - analytics
  - admission intelligence
aliases:
  - platform features
  - what can PassEduAI do
canonical_questions:
  - What are PassEduAI's core features?
  - What can I do on PassEduAI?
related:
  - KB-0019
  - KB-0026
  - KB-0034
estimated_read_time: 1 minute
---

# Core Features

### Definition
`chunk_id: KB-0004-001`

PassEduAI's core features combine AI-driven question generation, interactive AI tutoring, realistic exam simulation, and personalized analytics.

### Explanation
`chunk_id: KB-0004-002`

- **Question Bank** — free, always-available practice questions
- **AI-Generated Questions** — fresh, syllabus-aligned questions generated on demand
- **AI Tutor / Learn with AI** — interactive explanations and follow-up Q&A
- **Mock Exams** — CBT-style simulations from the Question Bank or via AI generation
- **Performance Analytics** — tracks progress, strengths, and weak areas
- **Institution-Specific Post-UTME Preparation** — adapts practice to a selected university's exact format
- **Admission Intelligence** — projects an aggregate score and competitiveness rating against a student's target course

### Related
`chunk_id: KB-0004-003`

- KB-0019
- KB-0026
- KB-0034

---

## 2. Accounts & Authentication

---
id: KB-0005
slug: creating-an-account
title: Creating an Account
category: Accounts & Authentication
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 10
audience:
  - Student
source: Authentication & Onboarding Flow Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - signup
  - create account
  - registration
  - onboarding
  - JAMB track
  - Post-UTME track
aliases:
  - sign up
  - register
  - new account
canonical_questions:
  - How do I create an account?
  - How do I sign up for PassEduAI?
  - What information do I need to register?
related:
  - KB-0007
  - KB-0006
  - KB-0009
  - KB-0028
estimated_read_time: 1 minute
---

# Creating an Account

### Definition
`chunk_id: KB-0005-001`

Signup happens on a single unified page and asks students to choose a track (JAMB or Post-UTME) before collecting basic details and track-specific fields.

### Explanation
`chunk_id: KB-0005-002`

Signup route: `/auth/signup`

**Step 1 — Choose track:**
- JAMB Prep
- Post-UTME Candidate

**Step 2 — Basic details:**
- Full name
- Email address (used for account reference)
- Phone number (11 digits; auto-formatted to start with 0)

**Step 3 — Track-specific field:**
- JAMB track: select Department — Science, Commerce, or Art
- Post-UTME track: select Target University — UNILAG, UI, OAU, UNILORIN, or ILR

After signup, a CBT ID is generated automatically, and the student enters the onboarding wizard.

**Onboarding wizard after signup:**
- No track selected yet → routed to `/dashboard/student/prep-selection`
- **JAMB track** → `/dashboard/student/department-selection`: select department, then select courses from that department's list
- **Post-UTME track** → `/dashboard/student/post-utme-selection`, a 3-step wizard:
  1. Target university and course of study (popular list, or custom entry via "Others")
  2. JAMB subjects & scores — 4 subjects, English pre-selected, each score 0–100, total calculated live (max 400)
  3. O'Level grades — best 5 subjects, Mathematics and English prefilled, grades from A1–F9

Once onboarding is complete, the student is routed to their dashboard.

### Examples
`chunk_id: KB-0005-003`

Example CBT ID generated at signup for phone `08012345678` on the JAMB track: `CBTNG12345678`.

### Important Notes
`chunk_id: KB-0005-004`

Standard password fields are hidden during signup; see Password Management for how default credentials work. Accounts managed by a school, tutorial centre, or CBT centre may be created by an administrator.

### Related
`chunk_id: KB-0005-005`

- KB-0007
- KB-0006
- KB-0009
- KB-0028

---

---
id: KB-0006
slug: logging-in
title: Logging In
category: Accounts & Authentication
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 10
audience:
  - Student
source: Authentication & Onboarding Flow Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - login
  - sign in
  - CBT ID login
  - phone login
  - email login
  - access token
aliases:
  - sign in
  - log in
canonical_questions:
  - How do I log in?
  - Can I log in with my phone number?
  - What are the login options?
related:
  - KB-0005
  - KB-0007
  - KB-0009
estimated_read_time: 1 minute
---

# Logging In

### Definition
`chunk_id: KB-0006-001`

Students can log in using their CBT ID, phone number, or email and password, depending on preference.

### Explanation
`chunk_id: KB-0006-002`

Login route: `/auth/login`

Supported login methods:
- **CBT ID** — the unique ID generated at signup (e.g. `CBTNG12345678`)
- **Phone Number** — 11-digit phone number; uses the same password-bypass as signup
- **Email + Password** — requires a custom password to have been set up for email login

On successful login, the system returns an access token (containing role, permissions, prep type, and school details) and a refresh token, keeping the student signed in across sessions.

### FAQ
`chunk_id: KB-0006-003`

**Q: Can I log in with just my phone number?**
A: Yes — your phone number doubles as your password automatically, so entering it alone is sufficient for phone-based login.

### Related
`chunk_id: KB-0006-004`

- KB-0005
- KB-0007
- KB-0009

---

---
id: KB-0007
slug: cbt-id
title: CBT ID
category: Accounts & Authentication
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Authentication & Onboarding Flow Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - CBT ID
  - display ID
  - unique identifier
  - JAMB ID
  - Post-UTME ID
aliases:
  - display ID
  - student ID
canonical_questions:
  - What is a CBT ID?
  - How is my CBT ID generated?
  - Where do I find my CBT ID?
related:
  - KB-0005
  - KB-0006
estimated_read_time: 1 minute
---

# CBT ID

### Definition
`chunk_id: KB-0007-001`

Every student receives a unique CBT ID at signup, generated automatically based on their chosen track and phone number.

### Explanation
`chunk_id: KB-0007-002`

- **JAMB track:** `CBTNG` + phone number without its first three digits.
- **Post-UTME track:** `{TargetUniversity}/2026/{last 5 digits of phone}`.

If two students would generate the same ID, the system automatically appends 3 random digits to keep it unique. The CBT ID can be used to log in and is shown on the signup success screen.

### Examples
`chunk_id: KB-0007-003`

- JAMB: phone `08012345678` → `CBTNG12345678`
- Post-UTME (UNILAG): phone `08012345678` → `UNILAG/2026/45678`

### Related
`chunk_id: KB-0007-004`

- KB-0005
- KB-0006

---

---
id: KB-0008
slug: email-verification
title: Email Verification
category: Accounts & Authentication
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: DRAFT
search_boost: 5
audience:
  - Student
source: Not sourced  # internal provenance only — cite as article title + id, not this field
tags:
  - email verification
  - account confirmation
  - OTP
aliases:[]
canonical_questions:
  - Do I need to verify my email?
  - How do I verify my email address?
related:
  - KB-0005
estimated_read_time: 1 minute
---

# Email Verification

### Definition
`chunk_id: KB-0008-001`

No confirmed source material describes an email verification step for PassEduAI accounts.

### Explanation
`chunk_id: KB-0008-002`

Current documentation states email is collected "for account reference" during signup, with no confirmation link, OTP, or verification flow described.

### Important Notes
`chunk_id: KB-0008-003`

Confirm with the product team whether email verification exists as a feature before publishing a full article. If it doesn't exist, this article may need to be removed rather than filled in.

### Related
`chunk_id: KB-0008-004`

- KB-0005

---

---
id: KB-0009
slug: password-management
title: Password Management
category: Accounts & Authentication
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: PARTIAL
search_boost: 5
audience:
  - Student
source: Authentication & Onboarding Flow Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - password
  - default password
  - phone number password
  - reset password
  - forgot password
aliases:
  - forgot password
  - change password
canonical_questions:
  - What is my PassEduAI password?
  - How do I reset my password?
  - Can I set my own password?
related:
  - KB-0005
  - KB-0006
estimated_read_time: 1 minute
---

# Password Management

### Definition
`chunk_id: KB-0009-001`

PassEduAI uses a student's phone number as their default password for both signup and login. A separate custom password only applies to email-based login, and no password reset flow is currently documented.

### Explanation
`chunk_id: KB-0009-002`

- The standard password field is hidden during signup.
- Phone number automatically becomes the account password for phone-based and CBT ID login.
- Email login requires a separately configured custom password (setup flow not documented).

### Exceptions
`chunk_id: KB-0009-003`

For phone/CBT ID login, there is no separate password to reset since the phone number always serves as the password. A reset flow would only be relevant for the custom password used with email login.

### Important Notes
`chunk_id: KB-0009-004`

No password reset flow (forgot-password link, reset email, code entry) is documented. Confirm with the product team whether an email-based password reset exists before publishing a reset-password article.

### Related
`chunk_id: KB-0009-005`

- KB-0005
- KB-0006

---

---
id: KB-0010
slug: account-settings
title: Account Settings
category: Accounts & Authentication
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: DRAFT
search_boost: 5
audience:
  - Student
source: Privacy Policy (partial)  # internal provenance only — cite as article title + id, not this field
tags:
  - account settings
  - profile settings
  - update profile
aliases:[]
canonical_questions:
  - How do I update my account information?
  - Can I change my profile details?
related:
  - KB-0005
  - KB-0045
estimated_read_time: 1 minute
---

# Account Settings

### Definition
`chunk_id: KB-0010-001`

No source material currently describes account settings management in detail.

### Explanation
`chunk_id: KB-0010-002`

The Privacy Policy confirms users can update parts of their account information through profile settings, but does not detail what can be edited or how.

### Important Notes
`chunk_id: KB-0010-003`

Needs input: which fields are editable (name, email, phone, profile photo, exam/track selection), and whether changing track or university requires re-running onboarding.

### Related
`chunk_id: KB-0010-004`

- KB-0005
- KB-0045

---

## 3. Subscription & Billing

---
id: KB-0011
slug: free-plan
title: Free Plan
category: Subscription & Billing
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - Free Plan
  - Question Bank
  - basic analytics
  - no payment
aliases:
  - free tier
  - free account
canonical_questions:
  - What does the Free Plan include?
  - Is PassEduAI free to use?
  - What do I get without paying?
related:
  - KB-0012
  - KB-0015
  - KB-0024
estimated_read_time: 1 minute
---

# Free Plan

### Definition
`chunk_id: KB-0011-001`

The Free Plan lets any student use PassEduAI without payment, with access to the Question Bank, basic analytics, and limited AI interactions.

### Explanation
`chunk_id: KB-0011-002`

Free Plan includes:
- Access to the Question Bank
- Mock exams generated from the Question Bank
- Performance tracking and basic analytics
- Basic dashboard
- Limited AI interactions (if configured)
- Access to supported exam categories

### Exceptions
`chunk_id: KB-0011-003`

Free users do not receive unlimited AI. When AI Credits are unavailable, the system automatically switches to Question Bank Mode instead of blocking the student.

### Related
`chunk_id: KB-0011-004`

- KB-0012
- KB-0015
- KB-0024

---

---
id: KB-0012
slug: starter-plan
title: Starter Plan
category: Subscription & Billing
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - Starter Plan
  - subscription
  - AI Credits
  - Learn with AI
  - Ask AI
aliases:
  - starter subscription
  - starter tier
canonical_questions:
  - What's included in the Starter Plan?
  - What do I get with Starter?
related:
  - KB-0015
  - KB-0011
  - KB-0013
estimated_read_time: 1 minute
---

# Starter Plan

### Definition
`chunk_id: KB-0012-001`

The Starter Plan gives students monthly AI Credits and access to personalized AI features for exam preparation.

### Explanation
`chunk_id: KB-0012-002`

Starter Plan includes:
- Monthly AI Credit allocation
- AI-generated exam generation
- Learn with AI
- Ask AI
- AI-powered explanations
- Advanced performance analytics
- Priority access to new AI features

### Important Notes
`chunk_id: KB-0012-003`

AI Credits refresh each billing cycle. Unused credits expire at the end of the billing period unless stated otherwise.

### Related
`chunk_id: KB-0012-004`

- KB-0015
- KB-0011
- KB-0013

---

---
id: KB-0013
slug: standard-plan
title: Standard Plan
category: Subscription & Billing
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - Standard Plan
  - higher AI usage
  - extended AI tutoring
  - intensive preparation
aliases:
  - standard subscription
  - standard tier
canonical_questions:
  - What's included in the Standard Plan?
  - How is Standard different from Starter?
related:
  - KB-0012
  - KB-0015
estimated_read_time: 1 minute
---

# Standard Plan

### Definition
`chunk_id: KB-0013-001`

The Standard Plan is designed for students needing heavier AI usage, offering everything in Starter plus larger credit allocations and extended features.

### Explanation
`chunk_id: KB-0013-002`

Standard Plan includes everything in Starter, plus:
- Larger monthly AI Credit allocation
- Higher AI usage limits
- More AI-generated exam sessions
- Extended AI tutoring
- Enhanced analytics
- Future premium AI features

### Related
`chunk_id: KB-0013-003`

- KB-0012
- KB-0015

---

---
id: KB-0014
slug: ai-credits
title: AI Credits
category: Subscription & Billing
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 10
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - ai credits
  - credit system
  - credit balance
  - credit.service.js
  - audit trail
aliases:
  - AI Tokens
  - Credits
  - Token Balance
canonical_questions:
  - What are AI Credits?
  - How do AI Credits work?
  - How many credits does AI Tutor use?
  - Can I buy more AI Credits?
related:
  - KB-0015
  - KB-0012
  - KB-0017
estimated_read_time: 1 minute
---

# AI Credits

### Definition
`chunk_id: KB-0014-001`

AI Credits are PassEduAI's usage currency. Subscriptions determine entitlement; AI Credits determine actual consumption of AI-powered features.

### Explanation
`chunk_id: KB-0014-002`

- Every AI-powered action consumes a predefined number of credits.
- Only `credit.service.js` validates balances, deducts, allocates, and records credit history — controllers never modify balances directly.
- Every credit movement (subscription allocation, top-up, exam generation, Learn with AI, AI Tutor, refund, administrative adjustment) is recorded in AICreditHistory for a full audit trail.

### Examples
`chunk_id: KB-0014-003`

- "Start AI Exam" → 10 Credits
- "Learn with AI" → 1 Credit

### Related
`chunk_id: KB-0014-004`

- KB-0015
- KB-0012
- KB-0017

---

---
id: KB-0015
slug: credit-usage
title: Credit Usage
category: Subscription & Billing
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 10
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - credit cost
  - credit deduction
  - insufficient credits
  - http 402
  - question bank fallback
aliases:
  - credit costs
  - credit deduction rules
canonical_questions:
  - What happens if I run out of AI Credits?
  - How much does an AI exam cost in credits?
  - What happens when I don't have enough credits?
related:
  - KB-0014
  - KB-0017
  - KB-0047
estimated_read_time: 1 minute
---

# Credit Usage

### Definition
`chunk_id: KB-0015-001`

Different AI actions cost different amounts of AI Credits, and the system behaves differently depending on whether enough credits are available.

### Explanation
`chunk_id: KB-0015-002`

**Exam generation flow:**
- Sufficient credits → AI generation attempted; if it fails, Question Bank Engine is used instead; credits deducted for a premium AI session.
- Insufficient credits → automatic fallback to Question Bank Engine, no credits deducted, response includes fallback metadata.

**AI Tutor flow:**
- Sufficient credits → AI response generated, credits deducted.
- Insufficient credits → returns HTTP 402; frontend opens the Subscription/Top-Up modal. There is no offline replacement for AI Tutor conversations.

### Examples
`chunk_id: KB-0015-003`

| Action | Credit Cost |
|---|---|
| Start AI Exam | 10 |
| Learn with AI | 1 |
| AI Follow-up | Configurable |
| Future AI Features | Configurable |

### FAQ
`chunk_id: KB-0015-004`

**Q: What happens if I run out of AI Credits?**
A: For exams, you're automatically switched to Question Bank Mode at no cost. For AI Tutor, you'll be prompted to top up or subscribe since there's no offline substitute.

### Related
`chunk_id: KB-0015-005`

- KB-0014
- KB-0017
- KB-0047

---

---
id: KB-0016
slug: payment-methods
title: Payment Methods
category: Subscription & Billing
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - paystack
  - payment
  - subscription payment
  - card details
aliases:
  - how to pay
  - payment options
canonical_questions:
  - How do I pay for a subscription?
  - Is my card information stored?
  - What payment methods are accepted?
related:
  - KB-0038
  - KB-0039
  - KB-0017
estimated_read_time: 1 minute
---

# Payment Methods

### Definition
`chunk_id: KB-0016-001`

PassEduAI processes all payments through Paystack and does not store card or bank details directly.

### Explanation
`chunk_id: KB-0016-002`

Supported purchases via Paystack:
- Starter subscription
- Standard subscription
- Custom AI Credit Top-Up

PassEduAI does not collect or store debit/credit card numbers, bank account details, or card security codes. Only limited payment metadata is retained (transaction reference, status, plan, amount, date).

### Related
`chunk_id: KB-0016-003`

- KB-0038
- KB-0039
- KB-0017

---

---
id: KB-0017
slug: top-up-credits
title: Top-Up Credits
category: Subscription & Billing
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 10
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - top up
  - buy credits
  - credit pricing
  - minimum purchase
aliases:
  - buy more credits
  - purchase credits
canonical_questions:
  - How do I buy more AI Credits?
  - What is the minimum credit purchase?
  - How much does 1 AI Credit cost?
related:
  - KB-0014
  - KB-0016
  - KB-0015
estimated_read_time: 1 minute
---

# Top-Up Credits

### Definition
`chunk_id: KB-0017-001`

Students who have previously purchased a Starter or Standard subscription can buy additional AI Credits at any time.

### Explanation
`chunk_id: KB-0017-002`

- 1 AI Credit = ₦20
- Minimum purchase: 25 Credits
- No maximum purchase
- All pricing is calculated server-side; the frontend never determines the payable amount
- Successful payments immediately increase the AI Credit balance

### Examples
`chunk_id: KB-0017-003`

Minimum top-up: 25 Credits × ₦20 = ₦500.

### Related
`chunk_id: KB-0017-004`

- KB-0014
- KB-0016
- KB-0015

---

---
id: KB-0018
slug: refund-policy
title: Refund Policy
category: Subscription & Billing
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 10
audience:
  - Student
source: Refund Policy  # internal provenance only — cite as article title + id, not this field
tags:
  - refund
  - refund eligibility
  - non-refundable
  - chargeback
  - refund request
aliases:
  - cancellation refund
  - money back
canonical_questions:
  - Can I get a refund?
  - How do I request a refund?
  - What is PassEduAI's refund policy?
related:
  - KB-0041
  - KB-0016
  - KB-0040
estimated_read_time: 1 minute
---

# Refund Policy

### Definition
`chunk_id: KB-0018-001`

Payments generally become non-refundable once a subscription is activated or a service is accessed, though refunds may be approved in specific verified-error circumstances.

### Explanation
`chunk_id: KB-0018-002`

Refunds may be approved for:
- Duplicate payments due to a verified billing/processing error
- Incorrect amount charged due to a PassEduAI billing error
- Payment completed but subscription not activated due to a verified technical issue
- A paid service that could not be delivered due to a system failure
- Other exceptional circumstances PassEduAI reasonably considers appropriate

**To request a refund, provide:**
- Full name
- Account email
- Payment reference / transaction ID
- Payment date
- Brief description of the issue

Refund requests are acknowledged within 2 business days. Approved refunds are processed through the original payment method; processing time depends on the payment provider.

### Exceptions
`chunk_id: KB-0018-003`

Refunds are generally **not** available for: changing your mind after payment, purchasing the wrong plan, no longer wishing to use the platform, not using an active subscription, exam date changes/cancellations by an exam body, accounts suspended for Terms violations, services already substantially accessed, or promotional/discounted purchases (unless required by law or a verified billing error occurred).

### Important Notes
`chunk_id: KB-0018-004`

Cancelling a subscription prevents future renewals but does not automatically entitle a refund for past payments; access continues until the end of the current billing period. PassEduAI may decline refunds where there is evidence of fraud, policy abuse, unauthorized chargebacks, or false claims.

### FAQ
`chunk_id: KB-0018-005`

**Q: Can I get a refund after subscribing?**
A: Only in specific cases, such as duplicate charges, billing errors, or a subscription that failed to activate due to a technical fault. General "changed my mind" requests are not eligible.

### Related
`chunk_id: KB-0018-006`

- KB-0041
- KB-0016
- KB-0040

---

## 4. AI Features

---
id: KB-0019
slug: ai-tutor
title: AI Tutor
category: AI Features
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Founder Application; Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - ai tutor
  - follow-up questions
  - concept explanation
  - credit cost
aliases:
  - Ask AI Tutor
  - AI teacher
canonical_questions:
  - What is AI Tutor?
  - How does AI Tutor work?
  - How many credits does AI Tutor use?
related:
  - KB-0020
  - KB-0014
  - KB-0015
estimated_read_time: 1 minute
---

# AI Tutor

### Definition
`chunk_id: KB-0019-001`

AI Tutor lets students ask follow-up questions and receive explanations beyond a fixed answer key, helping build understanding rather than memorization.

### Explanation
`chunk_id: KB-0019-002`

Students can ask why an answer is correct or incorrect and continue probing a concept. No offline or Question Bank equivalent exists, since it depends on live AI conversation. If credits are insufficient, the system returns HTTP 402 and prompts the student to top up or subscribe.

### Examples
`chunk_id: KB-0019-003`

Consumes AI Credits: 1 credit for "Learn with AI," configurable cost for follow-up questions.

### Related
`chunk_id: KB-0019-004`

- KB-0020
- KB-0014
- KB-0015

---

---
id: KB-0020
slug: learn-with-ai
title: Learn with AI
category: AI Features
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - learn with ai
  - interactive learning
  - 1 credit
aliases:[]
canonical_questions:
  - What is Learn with AI?
  - How much does Learn with AI cost?
related:
  - KB-0019
  - KB-0021
  - KB-0014
estimated_read_time: 1 minute
---

# Learn with AI

### Definition
`chunk_id: KB-0020-001`

"Learn with AI" is a Starter/Standard plan feature that provides interactive, credit-based AI guidance during study sessions.

### Explanation
`chunk_id: KB-0020-002`

Included in Starter and Standard plans. Functions alongside AI Tutor and Ask AI as part of the platform's interactive AI learning support.

### Examples
`chunk_id: KB-0020-003`

Costs 1 AI Credit per use.

### Related
`chunk_id: KB-0020-004`

- KB-0019
- KB-0021
- KB-0014

---

---
id: KB-0021
slug: ask-ai
title: Ask AI
category: AI Features
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: PARTIAL
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - ask ai
  - starter plan feature
  - ai question answering
aliases:[]
canonical_questions:
  - What is Ask AI?
  - How is Ask AI different from AI Tutor?
related:
  - KB-0019
  - KB-0020
estimated_read_time: 1 minute
---

# Ask AI

### Definition
`chunk_id: KB-0021-001`

Ask AI is a Starter/Standard plan feature allowing students to pose questions directly to the AI as part of their exam preparation.

### Explanation
`chunk_id: KB-0021-002`

Included in Starter and Standard subscription plans. Works alongside Learn with AI and AI Tutor as part of PassEduAI's interactive AI feature set.

### Important Notes
`chunk_id: KB-0021-003`

Source material lists "Ask AI" as a distinct plan feature from "Learn with AI" and "AI Tutor," but does not describe functional differences between them. Confirm with the product team whether these are separate features or different names for the same interaction.

### Related
`chunk_id: KB-0021-004`

- KB-0019
- KB-0020

---

---
id: KB-0022
slug: ai-generated-exams
title: AI Generated Exams
category: AI Features
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - ai generated exam
  - start ai exam
  - 10 credits
  - exam generation
aliases:
  - AI mock exam
  - AI-powered exam
canonical_questions:
  - How do I generate an AI exam?
  - How many credits does an AI exam cost?
related:
  - KB-0026
  - KB-0024
  - KB-0015
estimated_read_time: 1 minute
---

# AI Generated Exams

### Definition
`chunk_id: KB-0022-001`

Students can generate mock exams using AI, which produces fresh questions tailored to their subjects and exam goals.

### Explanation
`chunk_id: KB-0022-002`

If sufficient credits exist, AI generation is attempted; if generation fails, the Question Bank Engine is used as a fallback. If credits are insufficient, the system automatically falls back to the Question Bank Engine with no credits deducted, and the response includes metadata explaining the fallback.

### Examples
`chunk_id: KB-0022-003`

Starting an AI Exam costs 10 AI Credits.

### Related
`chunk_id: KB-0022-004`

- KB-0026
- KB-0024
- KB-0015

---

---
id: KB-0023
slug: ai-explanations
title: AI Explanations
category: AI Features
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - ai explanations
  - answer explanation
  - starter plan
aliases:[]
canonical_questions:
  - What are AI explanations?
  - Does PassEduAI explain wrong answers?
related:
  - KB-0019
  - KB-0012
estimated_read_time: 1 minute
---

# AI Explanations

### Definition
`chunk_id: KB-0023-001`

AI-powered explanations are included in the Starter and Standard plans, helping students understand why an answer is correct or incorrect.

### Explanation
`chunk_id: KB-0023-002`

Included as a feature of Starter and Standard subscription plans. Works in conjunction with AI Tutor for deeper follow-up understanding.

### Related
`chunk_id: KB-0023-003`

- KB-0019
- KB-0012

---

## 5. JAMB Preparation

---
id: KB-0024
slug: question-bank
title: Question Bank
category: JAMB Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - question bank
  - free practice
  - past questions
aliases:[]
canonical_questions:
  - What is the Question Bank?
  - Is the Question Bank free?
related:
  - KB-0026
  - KB-0022
  - KB-0011
estimated_read_time: 1 minute
---

# Question Bank

### Definition
`chunk_id: KB-0024-001`

The Question Bank provides free, always-available practice questions for exam preparation, independent of AI Credits.

### Explanation
`chunk_id: KB-0024-002`

Available on the Free Plan. Used to generate mock exams without consuming AI Credits. Serves as the automatic fallback whenever AI Credits are insufficient for AI-generated exams.

### Related
`chunk_id: KB-0024-003`

- KB-0026
- KB-0022
- KB-0011

---

---
id: KB-0025
slug: ai-questions
title: AI Questions
category: JAMB Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - ai generated questions
  - syllabus-aligned
  - personalized practice
aliases:[]
canonical_questions:
  - How are AI questions generated?
  - What makes AI questions different from the Question Bank?
related:
  - KB-0024
  - KB-0022
  - KB-0015
estimated_read_time: 1 minute
---

# AI Questions

### Definition
`chunk_id: KB-0025-001`

AI-generated questions are created on demand, tailored to a student's exam goals and subjects, as an alternative to the static Question Bank.

### Explanation
`chunk_id: KB-0025-002`

Generated based on a student's selected exam, subjects, and learning needs. Consumes AI Credits. Falls back to Question Bank content if AI generation is unavailable or credits are insufficient.

### Related
`chunk_id: KB-0025-003`

- KB-0024
- KB-0022
- KB-0015

---

---
id: KB-0026
slug: mock-exams
title: Mock Exams
category: JAMB Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Founder Application; Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - mock exam
  - cbt simulation
  - exam practice
aliases:[]
canonical_questions:
  - How do mock exams work?
  - How realistic are PassEduAI's mock exams?
related:
  - KB-0024
  - KB-0022
  - KB-0027
estimated_read_time: 1 minute
---

# Mock Exams

### Definition
`chunk_id: KB-0026-001`

Mock exams can be generated from the Question Bank (free) or via AI generation (credit-based), within a CBT environment designed to simulate the official JAMB interface.

### Explanation
`chunk_id: KB-0026-002`

Question Bank mock exams are free with unlimited fallback. AI-generated mock exams cost 10 credits to start. The exam environment is designed to closely simulate the official JAMB CBT interface to build familiarity before test day.

### Related
`chunk_id: KB-0026-003`

- KB-0024
- KB-0022
- KB-0027

---

---
id: KB-0027
slug: performance-analytics
title: Performance Analytics
category: JAMB Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation; Privacy Policy  # internal provenance only — cite as article title + id, not this field
tags:
  - performance tracking
  - analytics
  - weak areas
  - progress tracking
aliases:[]
canonical_questions:
  - What analytics does PassEduAI provide?
  - Does the Free Plan include analytics?
related:
  - KB-0011
  - KB-0012
  - KB-0013
estimated_read_time: 1 minute
---

# Performance Analytics

### Definition
`chunk_id: KB-0027-001`

PassEduAI tracks student performance and provides analytics that vary in depth depending on subscription plan.

### Explanation
`chunk_id: KB-0027-002`

- **Free Plan:** basic performance tracking and analytics.
- **Starter Plan:** advanced performance analytics.
- **Standard Plan:** enhanced analytics.

Tracked data includes selected subjects, practice sessions, assessment results, learning progress, performance history, time spent, and areas of strength/improvement.

### Related
`chunk_id: KB-0027-003`

- KB-0011
- KB-0012
- KB-0013

---

## 6. Post-UTME Preparation

---
id: KB-0028
slug: post-utme-overview
title: Post-UTME Overview
category: Post-UTME Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Post-UTME Institutional Behavior Notes; Authentication & Onboarding Flow Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - post-utme
  - institution-specific preparation
  - admission intelligence
  - onboarding wizard
aliases:
  - Post UTME prep
  - Post-UTME journey
canonical_questions:
  - How does Post-UTME preparation work?
  - What is the Post-UTME onboarding process?
related:
  - KB-0029
  - KB-0034
  - KB-0005
estimated_read_time: 1 minute
---

# Post-UTME Overview

### Definition
`chunk_id: KB-0028-001`

Post-UTME preparation on PassEduAI is institution-specific: rather than a generic CBT format, each supported university gets a preparation environment configured around how that institution actually tests candidates.

### Explanation
`chunk_id: KB-0028-002`

**Post-UTME onboarding journey:**
1. Student selects the Post-UTME track (vs. JAMB) after registration.
2. Student selects their target institution.
3. Student selects their course of study, since competitiveness and preparation needs vary by course.
4. Student enters JAMB score and O'Level results.
5. The admission engine estimates competitiveness (Highly Competitive, Moderately Competitive, or Below Range) using rule-based logic grounded in historical admission patterns.
6. The platform automatically configures the preparation environment — students do not manually select subjects for Post-UTME, since institution structure determines this.

The dashboard tracks target institution, course, competitiveness level, and preparation status, along with metrics like speed, repeated mistakes, interpretation failures, calculation accuracy, and weak topics — tailored to the target institution's testing style.

### Important Notes
`chunk_id: KB-0028-003`

This institutional modeling is currently rule-based; AI-driven question generation, personalization, and adaptive learning are planned to build on top of it.

### Related
`chunk_id: KB-0028-004`

- KB-0029
- KB-0034
- KB-0005

---

---
id: KB-0029
slug: supported-universities
title: Supported Universities
category: Post-UTME Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Post-UTME Institutional Behavior Notes  # internal provenance only — cite as article title + id, not this field
tags:
  - supported universities
  - unilag
  - ui
  - oau
  - unilorin
  - fuoye
aliases:
  - Post-UTME schools list
canonical_questions:
  - Which universities does PassEduAI support for Post-UTME?
  - Is my university supported?
related:
  - KB-0030
  - KB-0031
  - KB-0032
  - KB-0033
estimated_read_time: 1 minute
---

# Supported Universities

### Definition
`chunk_id: KB-0029-001`

PassEduAI currently supports institution-specific Post-UTME preparation for the University of Lagos, University of Ibadan, University of Ilorin, and Obafemi Awolowo University, with expansion underway.

### Explanation
`chunk_id: KB-0029-002`

Currently supported institutions:
- University of Lagos (UNILAG)
- University of Ibadan (UI)
- University of Ilorin (UNILORIN)
- Obafemi Awolowo University (OAU)

Expansion plans start with **Federal University Oye-Ekiti (FUOYE)**, leveraging an existing relationship through Lugacity Optimal Solutions, before expanding to other institutions.

### Related
`chunk_id: KB-0029-003`

- KB-0030
- KB-0031
- KB-0032
- KB-0033

---

---
id: KB-0030
slug: unilag-mode
title: UNILAG Mode
category: Post-UTME Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Post-UTME Institutional Behavior Notes  # internal provenance only — cite as article title + id, not this field
tags:
  - unilag
  - university of lagos
  - speed test
  - pressure simulation
aliases:[]
canonical_questions:
  - What is UNILAG Post-UTME like?
  - How does UNILAG mode work on PassEduAI?
related:
  - KB-0029
  - KB-0031
  - KB-0034
estimated_read_time: 1 minute
---

# UNILAG Mode

### Definition
`chunk_id: KB-0030-001`

University of Lagos Post-UTME behaves like a compressed, pressure-oriented version of JAMB, testing speed and composure over raw difficulty.

### Explanation
`chunk_id: KB-0030-002`

Combines the student's original JAMB subject combination with mathematics and current affairs. Primarily tests how fast and composed students remain while switching between subjects under time pressure. In PassEduAI, UNILAG mode automatically builds this subject structure and emphasizes speed, mental switching, and pressure simulation through aggressive timing.

### Examples
`chunk_id: KB-0030-003`

Approximately 40 questions within 30 minutes, at a difficulty level close to normal JAMB standard.

### Related
`chunk_id: KB-0030-004`

- KB-0029
- KB-0031
- KB-0034

---

---
id: KB-0031
slug: ui-mode
title: UI Mode
category: Post-UTME Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Post-UTME Institutional Behavior Notes  # internal provenance only — cite as article title + id, not this field
tags:
  - ui
  - university of ibadan
  - roman numeral questions
  - interpretation reasoning
aliases:[]
canonical_questions:
  - What is UI Post-UTME like?
  - Why does UI use Roman numeral questions?
related:
  - KB-0029
  - KB-0030
  - KB-0034
estimated_read_time: 1 minute
---

# UI Mode

### Definition
`chunk_id: KB-0031-001`

University of Ibadan Post-UTME uses the student's JAMB subject combination but tests interpretation and elimination reasoning through Roman-numeral statement-based questions.

### Explanation
`chunk_id: KB-0031-002`

Questions are often presented in Roman numeral format: multiple statements listed, with answer options combining different statement combinations. This tests interpretation, elimination reasoning, structured analysis, and careful reading rather than simple recall. In PassEduAI, UI mode builds the Roman-numeral statement structure into the simulation, with more interpretation-based questions and elimination-focused reasoning.

### Related
`chunk_id: KB-0031-003`

- KB-0029
- KB-0030
- KB-0034

---

---
id: KB-0032
slug: oau-mode
title: OAU Mode
category: Post-UTME Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Post-UTME Institutional Behavior Notes  # internal provenance only — cite as article title + id, not this field
tags:
  - oau
  - obafemi awolowo university
  - analytical reasoning
  - science candidates
aliases:[]
canonical_questions:
  - What is OAU Post-UTME like?
related:
  - KB-0029
  - KB-0034
estimated_read_time: 1 minute
---

# OAU Mode

### Definition
`chunk_id: KB-0032-001`

Obafemi Awolowo University Post-UTME leans toward analytical reasoning and structured, multi-step problem-solving, especially for science candidates.

### Explanation
`chunk_id: KB-0032-002`

Questions often require working through multiple steps rather than relying on direct recall. In PassEduAI, OAU mode weights practice toward multi-step analytical problems over recall-based questions.

### Related
`chunk_id: KB-0032-003`

- KB-0029
- KB-0034

---

---
id: KB-0033
slug: unilorin-mode
title: UNILORIN Mode
category: Post-UTME Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Post-UTME Institutional Behavior Notes  # internal provenance only — cite as article title + id, not this field
tags:
  - unilorin
  - university of ilorin
  - general aptitude
  - awareness
aliases:[]
canonical_questions:
  - What is UNILORIN Post-UTME like?
related:
  - KB-0029
  - KB-0034
estimated_read_time: 1 minute
---

# UNILORIN Mode

### Definition
`chunk_id: KB-0033-001`

University of Ilorin Post-UTME behaves like a general aptitude test rather than a subject-combination exam, covering English, mathematics, current affairs, and broad awareness.

### Explanation
`chunk_id: KB-0033-002`

Not heavily subject-centered; instead tests broad general knowledge and aptitude. In PassEduAI, UNILORIN mode is generalist and awareness-driven.

### Related
`chunk_id: KB-0033-003`

- KB-0029
- KB-0034

---

---
id: KB-0034
slug: competitiveness-calculation
title: Competitiveness Calculation
category: Post-UTME Preparation
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Post-UTME Institutional Behavior Notes  # internal provenance only — cite as article title + id, not this field
tags:
  - aggregate score
  - competitiveness rating
  - cutoff
  - o'level points
  - admission engine
aliases:
  - admission chances
  - aggregate calculator
canonical_questions:
  - How is my competitiveness calculated?
  - What is a projected aggregate?
  - Why is my competitiveness score low?
related:
  - KB-0029
  - KB-0028
estimated_read_time: 1 minute
---

# Competitiveness Calculation

### Definition
`chunk_id: KB-0034-001`

PassEduAI's admission engine converts a student's O'Level grades, JAMB score, and Post-UTME practice score into a projected aggregate out of 100, then compares it to the target course's cutoff to rate competitiveness.

### Explanation
`chunk_id: KB-0034-002`

**Step 1 — O'Level grades to points** (best 5 subjects, max 20.0 points): A1=4.0, B2=3.6, B3=3.2, C4=2.8, C5=2.4, C6=2.0, D7/E8/F9=0.0.

**Step 2 — Aggregate formula by institution:**

| Institution | O'Level Counted? | Post-UTME Weight | Formula |
|---|---|---|---|
| UNILAG | Yes (max 20) | 30% | JAMB ÷ 8 + O'Level points + (Post-UTME × 0.3) |
| UI | No | 50% | JAMB ÷ 8 + (Post-UTME × 0.5) |
| OAU | Yes (max 20) | 30% | JAMB ÷ 8 + (Post-UTME × 0.3) + O'Level points |
| UNILORIN | Yes (max 20) | 30% | JAMB ÷ 8 + (Post-UTME × 0.3) + O'Level points |

**Step 3 — Competitiveness ratings:**
- **Highly Competitive** — projected aggregate ≥ course cutoff
- **Moderately Competitive** — projected aggregate ≥ (cutoff − 5)
- **Below Range** — projected aggregate < (cutoff − 5)

### Examples
`chunk_id: KB-0034-003`

Sample cutoffs: UNILAG Medicine 80.0, Computer Science 78.0, Law 77.5, Nursing 72.5, Other courses 60.0. UI Medicine 78.0, Law 74.0, Computer Science 70.0, Other courses 55.0. OAU Medicine 76.5, Law 73.0, Computer Science 69.5, Other courses 58.0. UNILORIN Medicine 75.0, Law 72.0, Computer Science 68.0, Other courses 55.0.

### Important Notes
`chunk_id: KB-0034-004`

Post-UTME score defaults to 0 immediately after onboarding, so the first projected aggregate is out of a max of 70 (UNILAG/OAU/UNILORIN) or 50 (UI). It updates automatically as mock exams are completed.

### FAQ
`chunk_id: KB-0034-005`

**Q: Why is my first competitiveness score so low?**
A: Your Post-UTME practice score starts at 0 until you complete mock exams, so your initial aggregate is calculated on a reduced maximum. It updates automatically as you practice.

### Related
`chunk_id: KB-0034-006`

- KB-0029
- KB-0028

---

## 7. Dashboard

---
id: KB-0035
slug: student-dashboard
title: Student Dashboard
category: Dashboard
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: PARTIAL
search_boost: 5
audience:
  - Student
source: Post-UTME Institutional Behavior Notes  # internal provenance only — cite as article title + id, not this field
tags:
  - student dashboard
  - dashboard
  - progress tracking
aliases:[]
canonical_questions:
  - What's on my student dashboard?
  - What does the Post-UTME dashboard show?
related:
  - KB-0028
  - KB-0027
  - KB-0034
estimated_read_time: 1 minute
---

# Student Dashboard

### Definition
`chunk_id: KB-0035-001`

The student dashboard becomes contextual for Post-UTME students, displaying target institution, course, competitiveness level, and preparation status rather than generic subject lists.

### Explanation
`chunk_id: KB-0035-002`

For Post-UTME students, the dashboard tracks:
- Target institution and course
- Competitiveness level
- Preparation status
- Speed, repeated mistakes, interpretation failures, calculation accuracy, and weak topics, tailored to the target institution's testing style

### Important Notes
`chunk_id: KB-0035-003`

Full feature list for JAMB-track students and general dashboard elements (free vs. paid plan differences on the dashboard itself) is not yet documented. Confirm with the product team.

### Related
`chunk_id: KB-0035-004`

- KB-0028
- KB-0027
- KB-0034

---

---
id: KB-0036
slug: school-dashboard
title: School Dashboard
category: Dashboard
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: DRAFT
search_boost: 5
audience:
  - School Admin
source: Terms & Conditions (partial)  # internal provenance only — cite as article title + id, not this field
tags:
  - school dashboard
  - institution admin
  - administrator access
aliases:[]
canonical_questions:
  - What can school administrators see?
  - How do schools manage students on PassEduAI?
related:
  - KB-0002
  - KB-0035
estimated_read_time: 1 minute
---

# School Dashboard

### Definition
`chunk_id: KB-0036-001`

Authorized school administrators can access student assessment records, learning progress, and academic reports, but the full dashboard feature set is not yet documented.

### Explanation
`chunk_id: KB-0036-002`

Per the Terms of Use, authorized administrators from schools, tutorial centres, or CBT centres may access information necessary to support learning, assessments, and academic progress for students under their institution.

### Important Notes
`chunk_id: KB-0036-003`

Needs input: full feature list, setup steps, and specific admin permissions for the School Dashboard.

### Related
`chunk_id: KB-0036-004`

- KB-0002
- KB-0035

---

---
id: KB-0037
slug: cbt-centre-dashboard
title: CBT Centre Dashboard
category: Dashboard
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: DRAFT
search_boost: 5
audience:
  - CBT Centre
source: Not sourced  # internal provenance only — cite as article title + id, not this field
tags:
  - cbt centre dashboard
  - cbt centre admin
aliases:[]
canonical_questions:
  - What features does the CBT Centre Dashboard have?
related:
  - KB-0002
  - KB-0036
estimated_read_time: 1 minute
---

# CBT Centre Dashboard

### Definition
`chunk_id: KB-0037-001`

No source material currently describes a dedicated CBT Centre Dashboard.

### Explanation
`chunk_id: KB-0037-002`

CBT centres are referenced as a supported user type in PassEduAI's policies, but no dashboard-specific documentation has been provided.

### Important Notes
`chunk_id: KB-0037-003`

Needs input: whether this dashboard is distinct from the School Dashboard, and its feature set if so.

### Related
`chunk_id: KB-0037-004`

- KB-0002
- KB-0036

---

## 8. Payments

---
id: KB-0038
slug: paystack
title: Paystack
category: Payments
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - paystack
  - payment provider
  - secure payment
aliases:[]
canonical_questions:
  - What payment provider does PassEduAI use?
  - Is Paystack secure?
related:
  - KB-0016
  - KB-0039
estimated_read_time: 1 minute
---

# Paystack

### Definition
`chunk_id: KB-0038-001`

PassEduAI uses Paystack as its payment processor for all subscription and credit purchases.

### Explanation
`chunk_id: KB-0038-002`

Paystack handles Starter subscriptions, Standard subscriptions, and Custom AI Credit Top-Ups. PassEduAI does not collect or store card numbers, bank account details, or card security codes directly.

### Related
`chunk_id: KB-0038-003`

- KB-0016
- KB-0039

---

---
id: KB-0039
slug: payment-verification
title: Payment Verification
category: Payments
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - payment flow
  - transaction verification
  - pending transaction
aliases:[]
canonical_questions:
  - How does PassEduAI verify a payment?
  - What happens after I pay?
related:
  - KB-0038
  - KB-0040
  - KB-0014
estimated_read_time: 1 minute
---

# Payment Verification

### Definition
`chunk_id: KB-0039-001`

Every payment follows a defined server-side flow: initialize, create pending transaction, redirect to Paystack, verify, then allocate benefits.

### Explanation
`chunk_id: KB-0039-002`

1. Initialize payment
2. Create a pending Transaction record
3. Redirect user to Paystack
4. Verify payment
5. Allocate subscription or AI Credits
6. Record credit history
7. Mark Transaction as SUCCESS

The backend is the single source of truth for pricing, eligibility, and credit allocation — the frontend never determines the payable amount or benefits.

### Related
`chunk_id: KB-0039-003`

- KB-0038
- KB-0040
- KB-0014

---

---
id: KB-0040
slug: failed-payments
title: Failed Payments
category: Payments
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 10
audience:
  - Student
source: Subscription & Credits Documentation; Refund Policy  # internal provenance only — cite as article title + id, not this field
tags:
  - failed payment
  - abandoned transaction
  - payment not reflecting
aliases:[]
canonical_questions:
  - What happens if my payment fails?
  - My payment was deducted but I didn't get credits, what do I do?
related:
  - KB-0039
  - KB-0018
  - KB-0048
estimated_read_time: 1 minute
---

# Failed Payments

### Definition
`chunk_id: KB-0040-001`

If a payment fails, is interrupted, or is cancelled, no credits or subscription benefits are allocated, and the student should contact support with their transaction reference.

### Explanation
`chunk_id: KB-0040-002`

If payment is cancelled, the Transaction becomes ABANDONED and no credits are allocated. If a payment fails or cannot be verified, the subscription is not activated until payment is confirmed. If a payment was deducted but the subscription/credits were not activated, the student should contact support with their transaction reference for investigation.

### Related
`chunk_id: KB-0040-003`

- KB-0039
- KB-0018
- KB-0048

---

---
id: KB-0041
slug: refunds
title: Refunds
category: Payments
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Refund Policy  # internal provenance only — cite as article title + id, not this field
tags:
  - refund process
  - approved refund
  - refund processing time
aliases:[]
canonical_questions:
  - How long does a refund take?
  - How are approved refunds processed?
related:
  - KB-0018
  - KB-0039
estimated_read_time: 1 minute
---

# Refunds

### Definition
`chunk_id: KB-0041-001`

Approved refunds are processed through the original payment method, with processing time depending on the payment provider.

### Explanation
`chunk_id: KB-0041-002`

Refunds are reviewed individually against the Refund Policy criteria. Where approved, refunds are processed through the original payment method used for the transaction, where possible. PassEduAI is not responsible for delays occurring after an approved refund has been submitted to the payment provider.

### Related
`chunk_id: KB-0041-003`

- KB-0018
- KB-0039

---

## 9. Privacy & Security

---
id: KB-0042
slug: privacy-policy
title: Privacy Policy
category: Privacy & Security
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
  - School Admin
  - CBT Centre
source: Privacy Policy  # internal provenance only — cite as article title + id, not this field
tags:
  - privacy policy
  - data protection
  - user information
aliases:[]
canonical_questions:
  - What is PassEduAI's privacy policy?
  - How does PassEduAI handle my data?
related:
  - KB-0043
  - KB-0044
  - KB-0045
estimated_read_time: 1 minute
---

# Privacy Policy

### Definition
`chunk_id: KB-0042-001`

PassEduAI's Privacy Policy explains what personal information is collected, why, and how it is used, shared, and protected.

### Explanation
`chunk_id: KB-0042-002`

The policy covers students, teachers, schools, tutorial centres, CBT centres, and educational institutions. By creating an account or using PassEduAI, users agree to the practices described in the Privacy Policy.

### Related
`chunk_id: KB-0042-003`

- KB-0043
- KB-0044
- KB-0045

---

---
id: KB-0043
slug: terms-and-conditions
title: Terms & Conditions
category: Privacy & Security
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
  - School Admin
  - CBT Centre
source: Terms & Conditions  # internal provenance only — cite as article title + id, not this field
tags:
  - terms of use
  - academic integrity
  - acceptable use
  - intellectual property
aliases:
  - terms of service
  - ToS
canonical_questions:
  - What are PassEduAI's Terms of Use?
  - What counts as academic dishonesty on PassEduAI?
related:
  - KB-0042
  - KB-0018
estimated_read_time: 1 minute
---

# Terms & Conditions

### Definition
`chunk_id: KB-0043-001`

PassEduAI's Terms of Use govern access to and use of the platform, including account responsibilities, academic integrity, acceptable use, and liability.

### Explanation
`chunk_id: KB-0043-002`

Key terms include:
- Users must provide accurate registration information and keep credentials confidential.
- Academic integrity rules prohibit cheating, manipulating results, or unauthorized use of AI features to violate exam or institutional rules.
- Acceptable use prohibits unauthorized access attempts, malicious code, scraping, account sharing, impersonation, or platform misuse.
- AI-generated content may occasionally contain inaccuracies; it should support, not replace, official learning materials or guidance.
- All platform content (questions, explanations, branding, design) is PassEduAI's intellectual property.
- Liability is limited to the amount paid for the applicable subscription in the preceding 12 months.
- Governed by the laws of the Federal Republic of Nigeria.

### Related
`chunk_id: KB-0043-003`

- KB-0042
- KB-0018

---

---
id: KB-0044
slug: data-collection
title: Data Collection
category: Privacy & Security
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
  - School Admin
  - CBT Centre
source: Privacy Policy  # internal provenance only — cite as article title + id, not this field
tags:
  - data collected
  - personal information
  - device information
  - cookies
  - ai interaction data
aliases:[]
canonical_questions:
  - What data does PassEduAI collect?
  - Does PassEduAI collect my AI Tutor conversations?
related:
  - KB-0042
  - KB-0045
estimated_read_time: 1 minute
---

# Data Collection

### Definition
`chunk_id: KB-0044-001`

PassEduAI collects account information, learning/assessment data, AI interaction logs, limited payment metadata, and device/technical information.

### Explanation
`chunk_id: KB-0044-002`

- **Account information:** full name, email, phone number, encrypted password, exam preferences, preferred institution/course, optional profile photo
- **Learning and assessment data:** selected subjects, practice sessions, results, progress, time spent, strengths/weaknesses, AI feature interactions
- **Institution-specific Post-UTME data:** preferred institution, intended course, institution-specific sessions and performance
- **AI learning interactions:** questions asked and responses generated during AI Tutor/AI Explanation use (not used for automated decisions with legal or similarly significant effects)
- **Payment information:** transaction reference, status, plan, amount, date (no card/bank details stored)
- **Device and technical information:** browser type, device type, OS, IP address, device identifiers, logs, error reports
- **Cookies:** used to keep users signed in, remember preferences, improve performance, and detect fraud

### Important Notes
`chunk_id: KB-0044-003`

PassEduAI does not sell, rent, or trade personal information to advertisers or data brokers.

### FAQ
`chunk_id: KB-0044-004`

**Q: Is my data shared with advertisers?**
A: No. PassEduAI does not sell, rent, or trade personal information to advertisers or data brokers.

### Related
`chunk_id: KB-0044-005`

- KB-0042
- KB-0045

---

---
id: KB-0045
slug: user-rights
title: User Rights
category: Privacy & Security
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
  - School Admin
  - CBT Centre
source: Privacy Policy  # internal provenance only — cite as article title + id, not this field
tags:
  - user rights
  - data access
  - data deletion
  - consent withdrawal
aliases:[]
canonical_questions:
  - Can I delete my PassEduAI account and data?
  - Can I request a copy of my data?
related:
  - KB-0042
  - KB-0010
  - KB-0052
estimated_read_time: 1 minute
---

# User Rights

### Definition
`chunk_id: KB-0045-001`

Depending on applicable law, users may access, correct, delete, or request a copy of their personal information, and withdraw consent where applicable.

### Explanation
`chunk_id: KB-0045-002`

User rights include:
- Access personal information
- Correct or update inaccurate information
- Request deletion of account and personal information
- Withdraw consent where applicable
- Request a copy of personal information where required by law

Users can update parts of their account through profile settings, or contact PassEduAI for further assistance.

### Related
`chunk_id: KB-0045-003`

- KB-0042
- KB-0010
- KB-0052

---

## 10. Troubleshooting

---
id: KB-0046
slug: login-issues
title: Login Issues
category: Troubleshooting
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: DRAFT
search_boost: 10
audience:
  - Student
source: Not sourced  # internal provenance only — cite as article title + id, not this field
tags:
  - login problems
  - can't log in
  - login errors
aliases:[]
canonical_questions:
  - Why can't I log in?
  - I forgot my CBT ID, what do I do?
related:
  - KB-0006
  - KB-0009
estimated_read_time: 1 minute
---

# Login Issues

### Definition
`chunk_id: KB-0046-001`

No dedicated source material currently documents common login errors or their resolutions.

### Explanation
`chunk_id: KB-0046-002`

Known context: login supports CBT ID, phone number, and email+password methods.

### Important Notes
`chunk_id: KB-0046-003`

Needs input: common login failure causes (wrong CBT ID format, incorrect phone number, forgotten email password) and resolution steps.

### Related
`chunk_id: KB-0046-004`

- KB-0006
- KB-0009

---

---
id: KB-0047
slug: payment-issues
title: Payment Issues
category: Troubleshooting
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: PARTIAL
search_boost: 10
audience:
  - Student
source: Refund Policy; Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - payment not reflecting
  - payment stuck
  - transaction issue
aliases:[]
canonical_questions:
  - My payment isn't reflecting, what should I do?
  - My subscription didn't activate after payment
related:
  - KB-0040
  - KB-0039
  - KB-0052
estimated_read_time: 1 minute
---

# Payment Issues

### Definition
`chunk_id: KB-0047-001`

If a payment was deducted but the subscription or credits were not activated, students should contact support with their transaction reference.

### Explanation
`chunk_id: KB-0047-002`

If payment fails or cannot be verified, the subscription/credits will not activate until payment is confirmed. For payments deducted without activation, contact support with the transaction reference for investigation. For suspected payment errors, contact PassEduAI before initiating a bank chargeback, since many issues resolve faster once the transaction is verified directly.

### Related
`chunk_id: KB-0047-003`

- KB-0040
- KB-0039
- KB-0052

---

---
id: KB-0048
slug: ai-credit-issues
title: AI Credit Issues
category: Troubleshooting
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: PARTIAL
search_boost: 10
audience:
  - Student
source: Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - insufficient credits
  - http 402
  - credits not deducted
  - credit balance issue
aliases:[]
canonical_questions:
  - Why did I get an error using AI Tutor?
  - My credits didn't deduct correctly
related:
  - KB-0014
  - KB-0015
  - KB-0017
estimated_read_time: 1 minute
---

# AI Credit Issues

### Definition
`chunk_id: KB-0048-001`

When AI Credits run out, PassEduAI automatically falls back to free alternatives for exams, but AI Tutor requires a top-up since there is no offline substitute.

### Explanation
`chunk_id: KB-0048-002`

**Exam generation:** insufficient credits automatically triggers Question Bank Mode; no credits deducted; no error shown to the student.
**AI Tutor:** insufficient credits returns HTTP 402 and opens the Subscription/Top-Up modal. All credit movements are recorded in AICreditHistory for troubleshooting/audit purposes.

### Related
`chunk_id: KB-0048-003`

- KB-0014
- KB-0015
- KB-0017

---

---
id: KB-0049
slug: exam-issues
title: Exam Issues
category: Troubleshooting
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: DRAFT
search_boost: 5
audience:
  - Student
source: Not sourced  # internal provenance only — cite as article title + id, not this field
tags:
  - exam submission error
  - exam not loading
  - mock exam issue
aliases:[]
canonical_questions:
  - My exam won't submit, what do I do?
  - The mock exam timer isn't working
related:
  - KB-0026
  - KB-0022
estimated_read_time: 1 minute
---

# Exam Issues

### Definition
`chunk_id: KB-0049-001`

No source material currently documents common exam-related technical issues or their resolutions.

### Explanation
`chunk_id: KB-0049-002`

Needs input: common exam issues (submission failures, timer issues, question loading errors) and resolution steps.

### Related
`chunk_id: KB-0049-003`

- KB-0026
- KB-0022

---

---
id: KB-0050
slug: technical-errors
title: Technical Errors
category: Troubleshooting
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: DRAFT
search_boost: 5
audience:
  - Student
source: Privacy Policy (partial)  # internal provenance only — cite as article title + id, not this field
tags:
  - technical error
  - bug report
  - error report
aliases:[]
canonical_questions:
  - I'm getting a technical error, what should I do?
related:
  - KB-0044
  - KB-0052
estimated_read_time: 1 minute
---

# Technical Errors

### Definition
`chunk_id: KB-0050-001`

No dedicated troubleshooting source material exists yet for general technical errors, though PassEduAI does collect diagnostic data automatically.

### Explanation
`chunk_id: KB-0050-002`

PassEduAI automatically collects browser type, device type, OS, IP address, device identifiers, logs, and error reports to help diagnose technical issues. Support may request these details when investigating a reported error.

### Important Notes
`chunk_id: KB-0050-003`

Needs input: common technical error types and their fixes.

### Related
`chunk_id: KB-0050-004`

- KB-0044
- KB-0052

---

## 11. FAQ

---
id: KB-0051
slug: frequently-asked-questions
title: Frequently Asked Questions
category: FAQ
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
source: Compiled from Privacy Policy, Terms, Refund Policy, Subscription & Credits Documentation  # internal provenance only — cite as article title + id, not this field
tags:
  - faq
  - common questions
aliases:[]
canonical_questions:
  - Is PassEduAI free to use?
  - What happens if I run out of AI Credits mid-exam?
  - How do I pay, and is my card information stored?
  - Can I get a refund after subscribing?
  - Does PassEduAI guarantee I'll pass my exam?
  - Is my data shared with advertisers?
related:
  - KB-0011
  - KB-0014
  - KB-0018
  - KB-0044
estimated_read_time: 1 minute
---

# Frequently Asked Questions

### Definition
`chunk_id: KB-0051-001`

Common questions about PassEduAI's pricing, credits, payments, and platform guarantees.

### Explanation
`chunk_id: KB-0051-002`

This article compiles the platform's most frequently asked questions across billing, credits, payments, and data privacy.

### FAQ
`chunk_id: KB-0051-003`

**Q: Is PassEduAI free to use?**
A: Yes. The Free Plan gives access to the Question Bank, mock exams, and basic analytics at no cost. AI-powered features (AI Tutor, AI-generated exams) require a subscription or AI Credits.

**Q: What happens if I run out of AI Credits mid-exam?**
A: You are never blocked from studying — the system automatically switches to Question Bank Mode.

**Q: How do I pay, and is my card information stored?**
A: Payments are processed through Paystack. PassEduAI never stores card, bank, or card security details — only transaction reference, status, plan, amount, and date.

**Q: Can I get a refund after subscribing?**
A: Only in specific cases, such as duplicate charges, billing errors, or a subscription that failed to activate due to a technical fault.

**Q: Does PassEduAI guarantee I'll pass my exam?**
A: No. PassEduAI provides learning and assessment support; admission decisions and exam outcomes are determined by the relevant examination bodies and institutions.

**Q: Is my data shared with advertisers?**
A: No. PassEduAI does not sell, rent, or trade personal information to advertisers or data brokers.

### Related
`chunk_id: KB-0051-004`

- KB-0011
- KB-0014
- KB-0018
- KB-0044

---

## 12. Contact & Support

---
id: KB-0052
slug: contact-and-support
title: Contact & Support
category: Contact & Support
version: 2026.07.22
updated: 2026-07-22
last_reviewed: 2026-07-23
confidence: VERIFIED
search_boost: 5
audience:
  - Student
  - School Admin
  - CBT Centre
source: Terms & Conditions  # internal provenance only — cite as article title + id, not this field
tags:
  - contact
  - support email
  - customer support
aliases:[]
canonical_questions:
  - How do I contact PassEduAI support?
  - What is PassEduAI's support email?
related:
  - KB-0043
  - KB-0042
  - KB-0018
estimated_read_time: 1 minute
---

# Contact & Support

### Definition
`chunk_id: KB-0052-001`

Questions about PassEduAI's Terms, policies, or account issues can be directed to PassEduAI's support email.

### Explanation
`chunk_id: KB-0052-002`

- **Email:** support@passeduai.com
- **Website:** https://passeduai.com

### Related
`chunk_id: KB-0052-003`

- KB-0043
- KB-0042
- KB-0018

---

*End of knowledge base. `confidence: draft` articles require additional source material before being used to answer user questions unqualified.*
