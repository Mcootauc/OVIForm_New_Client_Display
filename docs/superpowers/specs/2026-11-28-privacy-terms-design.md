# OVIForm privacy policy, terms and hospital agreement: short design

Status: approved on 2026-11-28, with one change: the user will make waitlist removal delete the entry (planned for 2026-11-29). "(new)" marks proposals first raised in this document; they are now approved. The user then said OVIForm is based in Delaware, using Stripe Atlas. The user then said they are in California and plan to sell OVIForm (the service, not data) to customers there. Governing law is therefore California, as first approved, for the lawyer to confirm. Breach notice to the hospital is now immediate.

## Intent
Pet owners should feel safe entering their information, and OVIForm, LLC should lower its legal risk. Every statement must match what the product does. These are drafts for a lawyer to review, not legal advice.

## Scope
- Rewrite `app/privacy-policy/page.tsx` and `app/terms/page.tsx` in the existing page style, in plain English.
- Draft `docs/legal/hospital-agreement.md`. It is for signature and is not a page on the website.
- No app, database or account changes. No marketing material.
- Non-goals: an in-app "I agree" screen, translations.
- Must not happen: a promise the product doesn't keep, or the hospital's fee and after-hours consent mixed into OVIForm's Terms.

## Approaches
- A: public Terms only. Least work, weak proof of agreement and of permission to use the hospital's name.
- **B (chosen): public pages plus a short signed hospital agreement.** Clearer proof. Needs a signature and legal review.
- C: B plus in-app acceptance records. Needs app and database changes that one hospital doesn't justify.

## Decided
- "We" is OVIForm, LLC.
- Each hospital controls pet owners' information. OVIForm handles it for the hospital.
- No selling. No advertising use of pet-owner records and no sharing for others' marketing.
- OVIForm accesses records only for support, security, maintenance, a hospital's request or a legal requirement.
- Pet owners ask their hospital to see, correct or delete information. OVIForm forwards requests and helps.
- Statistics are new-client counts entered through OVIForm and partner hospitals. They are also used in marketing, with hospital names. Published numbers identify no person.
- Permission to use counts and names is in the signed agreement and can be withdrawn.
- A hospital has 30 days after service ends to request its records.
- The service is currently free to Valley Veterinary Hospital.

## Privacy policy contents
- Who it covers: pet owners and secondary contacts, hospital staff, website visitors.
- What is collected:
  - Owners: name, street address, city, state, ZIP, phone, email.
  - Secondary contact: name and phone.
  - Pets: name, species, breed, birth date, sex, spay or neuter status, color, microchip.
  - Visits: waitlist name, pet, phone, reason, update flag, times. Initials entered on forms.
  - Staff: email, role, hospital, account status, and Google name and picture. Server logs. (new)
- Use, roles, requests, access and statistics, as decided above.
- Service providers: Supabase (database, sign-in, server functions), Vercel (hosting), Google (sign-in). (new)
- Hospitals may copy records into their own systems, such as IDEXX Neo. The hospital's own practices then apply.
- Disclosure when the law requires it, or to a successor business that must keep these promises. A successor transfer is not permission to sell records on their own. (new)
- Cookies: sign-in cookies only. No analytics or advertising trackers. State how Do Not Track signals are handled (nothing changes, because there is no tracking) and that no third party tracks users across sites through OVIForm. (new, recheck Vercel settings before publishing)
- Retention: kept while the hospital uses OVIForm unless deleted earlier. Removing a waitlist entry deletes it. This is true only once the user's change is live, so the policy must not be published before then. After service ends, the 30-day process applies. (new)
- Backups: copies may last until they expire. No period is stated until it is checked.
- Security: reasonable safeguards, no guarantee. Do not claim that only active staff can access records until the waitlist rule is fixed. (new)
- Not directed to children under 13. (new)
- Changes: update the date and tell hospitals about important changes in advance. (new)
- Keep the Google sign-in data statements consistent with the landing page.

## Terms contents
- Who they apply to: people using OVIForm. A signed hospital agreement wins if the two conflict. (new)
- Authorized accounts, protecting logins, acceptable use, prompt report of misuse.
- Hospitals control their records. OVIForm owns the software.
- Pet owners' relationship for veterinary care, fees and consent is with the hospital.
- No veterinary advice. Availability is not guaranteed. "As is" disclaimer.
- Liability limit: the greater of fees paid in the past 12 months or $100, to the extent the law allows. (new, lawyer)
- Any fees are set in a hospital's written agreement. No payment terms are written yet. (new)
- Suspension, ending use, changes, California law, contact.

## Hospital agreement contents
- Parties, authority of each signer, free service.
- Roles, permitted uses, confidentiality, security, service providers.
- Hospital's duties: tell pet owners how information is handled, get any consent the law requires, manage staff accounts. (new)
- Security incidents: tell the hospital immediately after discovery, and never later than 72 hours after. The 72 hours doesn't permit waiting. See [Civil Code 1798.82](https://codes.findlaw.com/ca/civil-code/civ-sect-1798-82/). (new)
- Either side may end it with written notice. (new)
- Records: request within 30 days of the end. Deliver as CSV files within 14 days of the request, then delete. With no request, delete after day 30. Delivery comes before deletion even after day 30. Backups expire separately. Legal holds are excepted. (CSV, 14 days and legal holds are new)
- Counts: unique new clients submitted through OVIForm, without tests, duplicates or imports, saved with an "as of" date. Totals that identify no person may be kept.
- Name: permission covers counts with the hospital's name. Logos, quotes and endorsements need separate written permission. After withdrawal or the end of service, stop new use at once and remove it from material OVIForm controls within 10 business days, unless agreed otherwise in writing. (10 days is new)
- Liability limit matching the Terms, California law, signature lines. (new)

## For the lawyer
- [Cal. Bus. & Prof. Code 4857](https://california.public.law/codes/business_and_professions_code_section_4857) limits what veterinarians may disclose about clients and patients. Confirm whether sharing with OVIForm, or advertising counts, needs client consent. Only secondary summaries have been checked.
- [CalOPPA, section 22575](https://california.public.law/codes/business_and_professions_code_section_22575): confirm the policy meets it. Confirm whether any other state privacy or breach-notice law applies.
- Liability limit, family-connection disclosure in ads, agreement wording.
- Confirm California as governing law for a Delaware LLC.
- Register the LLC in California and pay its taxes as required. See the [Franchise Tax Board](https://www.ftb.ca.gov/file/business/types/limited-liability-company).
- Before charging hospitals, add payment, renewal and cancellation terms.

## Before publishing
- Confirm the state, the exact LLC name and the contact email (default: the address on the current pages).
- Check whether the older Firebase waitlist app or the older Supabase project still holds real data. If so, the policy and deletion process must cover it.
- Check the backup period and the Vercel analytics settings.
- Confirm the waitlist change is live, and that entries hidden before the change have been deleted too.
- Set the effective date to the publishing date.

## Recommended follow-ups (each needs its own approval)
1. Make the waitlist rule require an active account.
2. Add a short privacy notice and policy link on the intake app, in each language it offers.
3. Confirm and deactivate the Vet Villa account if unused. Remove test data.
4. Keep the New Pet client search disabled until it no longer shows other clients' details.
5. Have a way to export a hospital's records and delete them, including waitlist entries.
6. Remove the intake app's location permission if unused. Apply the Supabase security settings and update.

7. Stop an Admin at one hospital from seeing other hospitals' staff or moving accounts, including their own, to another hospital (`admin-manage-user`). Do this before a second hospital adds records.

## Changes after the final review
These override the sections above where they differ.
- The policy doesn't claim that hospital records are kept separate (see follow-up 7).
- Access to records also covers preparing the counts.
- The policy summary says that only counts identifying no person are advertised from pet-owner records.
- Provider technical logs are an added exception to deletion.
- The hospital can withdraw permission for its name, its counts, or both. Afterwards, only combined totals from more than one hospital that identify neither a person nor that hospital may still be advertised.

## Left to the builder
Wording, section order and layout within the existing page style.
