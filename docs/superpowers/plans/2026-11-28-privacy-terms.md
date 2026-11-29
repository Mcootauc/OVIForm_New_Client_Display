# Privacy Policy, Terms and Hospital Agreement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rewrite OVIForm's privacy policy and terms pages, and draft the hospital agreement.

**Architecture:** The two pages stay static server components with the current markup and classes. Only their sections change. The agreement is a Markdown file in the repo that the website doesn't serve.

**Tech Stack:** Next.js 16, Tailwind CSS, Markdown.

**Spec:** `docs/superpowers/specs/2026-11-28-privacy-terms-design.md`. Its three "contents" sections are the checklist for each document. Read it first.

## Global Constraints

- The company is "OVIForm, LLC". "We" means OVIForm, LLC.
- Plain English, short sentences. Define any legal term that's needed.
- State only what the product does. Don't claim encryption levels, certifications, legal compliance, backup periods, or that only active staff can access records.
- Contact: `mcootauc@gmail.com`.
- Governing law: California. It must not read as removing rights that other laws give and that can't be waived. Don't state where the company's office is.
- The company sells the service, never data. Don't write payment terms.
- Both pages show `Effective date: to be set at publication`. The user sets the real date when publishing.
- Both pages keep the current styles, `metadata` and "Back to login" link, and add a link to each other.
- No internal notes, lawyer questions or mention of known security gaps on the public pages.
- Don't include the hospital's fee or after-hours consent text.
- No app, database or account changes.
- Don't commit or push unless the user asks. A push may publish the pages.

## Review Focus

- **Published too early:** the policy says waitlist removal deletes the entry. It must not go live until that is true and old hidden entries are gone. Task 3 checks this and reports it.
- **Documents disagree:** the 30 days, liability limit, roles and statistics must match in all three. Task 3 compares them.
- **Pet owner with a request:** they should find, without reading legal sections, that they contact their hospital, and what happens if they email OVIForm. Put this near the top of the policy.
- **Records request on day 30 or an unfulfilled one:** a timely request must be delivered before deletion, even after day 30. The policy and agreement both say so.
- **Signed-out reader on a phone:** both pages load without signing in (`proxy.ts` already lists them as public) and long text and links don't overflow at 360px wide.

---

### Task 1: Privacy policy page

**Files:**
- Modify: `app/privacy-policy/page.tsx`

**Interfaces:**
- Produces: the public wording of the roles, statistics and 30-day promises that Tasks 2 and 3 must match.

- [ ] **Step 1: Rewrite the sections in this order**

Summary; Who this policy covers; Who controls your information; Information we collect; How we use information; Statistics and marketing; Who can receive information; Our access to records; Cookies and tracking; How long we keep information; Security; Your choices and requests; Children; Changes to this policy; Contact.

Cover every bullet under "Privacy policy contents" in the spec. Use these sentences exactly:

- Summary: "We do not sell your information." and "Questions about your records? Contact your veterinary hospital first."
- Roles: "Your veterinary hospital controls your information. OVIForm, LLC handles it for the hospital."
- Advertising: "We do not use pet-owner records for advertising, and we do not share them for anyone else to market to you."
- Statistics: "We may advertise how many new clients have registered through OVIForm and which hospitals we work with. We name a hospital only with its written permission. These numbers do not identify any person."
- Requests: "If you contact us, we will pass your request to your hospital and help carry it out."
- Waitlist: "When hospital staff remove a waitlist entry, it is deleted."
- After service ends: "A hospital has 30 days after its service ends to request a copy of its records. If it asks in time, we deliver the copy and then delete the records, even if delivery takes us past day 30. If it does not ask, we delete the records after day 30." Follow it with the exceptions for legal holds and for backup copies that last until they expire.

Keep the landing page's promise about Google data: it is used to sign staff in and check their access.

- [ ] **Step 2: Lint**

Run: `npx eslint app/privacy-policy/page.tsx`
Expected: exit 0. (`npm run lint` calls `next lint`, which Next 16 removed.)

### Task 2: Terms of Service page

**Files:**
- Modify: `app/terms/page.tsx`

**Interfaces:**
- Consumes: the roles wording from Task 1.
- Produces: the liability limit wording that Task 3 copies.

- [ ] **Step 1: Rewrite the sections in this order**

About these terms; Accounts and access; Acceptable use; Hospital records and ownership; Veterinary care, fees and consent; Availability; Disclaimer; Limitation of liability; Suspension and ending use; Changes to these terms; Governing law; Contact.

Cover every bullet under "Terms contents" in the spec. Use these sentences exactly:

- Fees: "Any fees for the service are set out in a hospital's written agreement with OVIForm, LLC."

- "If a signed agreement between OVIForm, LLC and a hospital conflicts with these terms, the signed agreement controls."
- "Veterinary care, fees and consent to treatment are between you and your veterinary hospital. OVIForm does not give veterinary advice."
- Liability: "To the extent the law allows, the total liability of OVIForm, LLC for all claims about the service is limited to the greater of US$100 or the fees paid to us for the service in the 12 months before the claim arose."

Keep the current "as is" disclaimer and the exclusion of indirect, incidental, special and consequential damages, both "to the extent the law allows". Liability that the law doesn't allow to be limited stays unlimited.

- [ ] **Step 2: Lint**

Run: `npx eslint app/terms/page.tsx`
Expected: exit 0.

### Task 3: Hospital agreement and cross-check

**Files:**
- Create: `docs/legal/hospital-agreement.md`

**Interfaces:**
- Consumes: the Task 1 roles, statistics and 30-day sentences, and the Task 2 liability sentence. Same terms, rewritten for "the Hospital" where needed.

- [ ] **Step 1: Write the agreement**

Start with "Draft for legal review. Not yet signed or in effect." Numbered sections: Parties and effective date; Service and cost; Records and roles; How OVIForm may use records; Security and service providers; Hospital responsibilities; Security incidents; Counts and marketing; Use of the Hospital name; Ending the agreement; Return and deletion of records; Disclaimer and liability; General terms (California law, entire agreement, written changes); Signatures.

Cover every bullet under "Hospital agreement contents" in the spec, with its values: incident notice "immediately after discovery, and never later than 72 hours after", CSV, 14 days, 30 days, 10 business days. The name permission covers statements such as "[number] new client registrations through OVIForm at Valley Veterinary Hospital". Don't fill in a number.

Leave blank lines only for the effective date, the Hospital's legal name and address, and each signer's name, title, signature and date. Don't mention the family relationship. Each signer states they have authority to sign.

- [ ] **Step 2: Build the site**

Run: `npm run build`
Expected: exit 0, with `/privacy-policy` and `/terms` listed as static routes.

- [ ] **Step 3: Check the rendered pages for the fixed sentences**

Run in Bash:

```bash
node -e '
const fs=require("fs");
const text=n=>fs.readFileSync(`.next/server/app/${n}.html`,"utf8").replace(/<!--.*?-->/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ");
const need={
 "privacy-policy":["OVIForm, LLC","We do not sell your information.","we will pass your request to your hospital","We name a hospital only with its written permission.","it is deleted.","even if delivery takes us past day 30","to be set at publication"],
 terms:["OVIForm, LLC","the signed agreement controls","OVIForm does not give veterinary advice.","greater of US$100","to be set at publication"]};
let bad=0;
for(const [n,list] of Object.entries(need)) for(const s of list) if(!text(n).includes(s)){console.log("MISSING",n,s);bad=1}
console.log(bad?"FAIL":"PASS");process.exit(bad)'
```

Expected: `PASS`

- [ ] **Step 4: Compare the three documents**

Read all three against each other and the spec. Roles, statistics, 30-day process and liability limit must agree. Check every claim about the product against the code.

- [ ] **Step 5: Check both pages at 360px wide**

If a browser is available and the user has asked for browser work, check there. Otherwise read the markup for fixed widths and unbreakable text, and report that no visual check was done.

- [ ] **Step 6: Report whether the waitlist promise is true yet**

Read the remove handler in `components/waitlist.tsx`. If it still sets `resolved_at`, tell the user the policy must not be published yet. Also give them the spec's "Before publishing" list.
