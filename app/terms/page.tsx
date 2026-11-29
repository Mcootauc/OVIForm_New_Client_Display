import Link from 'next/link';

export const metadata = {
    title: 'Terms of Service | OVIForm',
    description: 'Terms of Service for OVIForm.',
};

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-[#FEFEFE] px-4 py-12 text-[#03045E]">
            <div className="mx-auto max-w-3xl rounded-lg border border-[#56A0AE]/30 bg-white p-8 shadow-sm">
                <div className="mb-8 border-b border-[#737373]/20 pb-6">
                    <p className="text-sm font-medium uppercase tracking-wide text-[#56A0AE]">
                        OVIForm
                    </p>
                    <h1 className="mt-2 text-3xl font-bold">Terms of Service</h1>
                    <p className="mt-3 text-sm text-[#737373]">
                        Effective date: to be set at publication
                    </p>
                </div>

                <div className="space-y-6 break-words text-sm leading-7 text-[#1f2937]">
                    <Section title="About these terms">
                        <p>
                            OVIForm is a service that veterinary hospitals use to
                            collect and manage client and pet records. It is
                            provided by OVIForm, LLC. In these terms,
                            &quot;we&quot; and &quot;us&quot; mean OVIForm, LLC.
                            These terms apply to people who use the OVIForm
                            website, staff dashboard or intake app. By using
                            OVIForm, you agree to them. If you do not agree,
                            please do not use OVIForm.
                        </p>
                        <p>
                            If a signed agreement between OVIForm, LLC and a
                            hospital conflicts with these terms, the signed
                            agreement controls. Any fees for the service are set
                            out in a hospital&apos;s written agreement with
                            OVIForm, LLC. Our{' '}
                            <Link
                                href="/privacy-policy"
                                className="text-[#56A0AE] underline underline-offset-4"
                            >
                                Privacy Policy
                            </Link>{' '}
                            explains how information is handled.
                        </p>
                    </Section>

                    <Section title="Accounts and access">
                        <p>
                            Only accounts approved for a hospital may use the
                            staff dashboard or set up the intake app. If you have
                            an account, keep your login details private, use only
                            your own account and any hospital device account you
                            are authorized to use, and tell your hospital or us
                            promptly about any misuse or suspected unauthorized
                            access. You are responsible for what you do with your
                            account and for activity you allow through it. A
                            hospital is responsible for deciding who has access
                            and telling us when that access should end.
                        </p>
                    </Section>

                    <Section title="Acceptable use">
                        <p>
                            Use OVIForm only lawfully and for its intended
                            purpose. Pet owners may use the intake app to give
                            their hospital information. Do not:
                        </p>
                        <ul className="list-disc space-y-1 pl-5">
                            <li>
                                view, copy, change or share records you are not
                                authorized to use;
                            </li>
                            <li>
                                enter information you know is false, or submit
                                another person&apos;s information without
                                permission;
                            </li>
                            <li>
                                get around security or access limits, or test
                                them without our written permission;
                            </li>
                            <li>
                                upload harmful code, or interfere with the
                                service or other users; or
                            </li>
                            <li>
                                copy, resell or reverse engineer the service,
                                except where the law allows it.
                            </li>
                        </ul>
                    </Section>

                    <Section title="Hospital records and ownership">
                        <p>
                            Each hospital controls its pet owners&apos;
                            information. OVIForm, LLC handles it for the
                            hospital, and using the service does not make us its
                            owner. A hospital is responsible for how it collects
                            and uses its records. We own the OVIForm software,
                            design and name, apart from parts that belong to
                            others. These terms give you a limited permission to
                            use the service, not ownership of it.
                        </p>
                    </Section>

                    <Section title="Veterinary care, fees and consent">
                        <p>
                            Veterinary care, fees and consent to treatment are
                            between you and your veterinary hospital. OVIForm
                            does not give veterinary advice. A hospital may show
                            its own terms in the intake app. Those are the
                            hospital&apos;s terms, not ours. In an emergency,
                            contact a veterinarian directly. Do not rely on
                            OVIForm or its waitlist to get urgent help.
                        </p>
                    </Section>

                    <Section title="Availability">
                        <p>
                            We may update, suspend or discontinue parts of the
                            service. We do not guarantee that it will always be
                            available or free of errors, or that records will
                            never be lost. Hospitals should check important
                            information and have a way to work if OVIForm is
                            unavailable. A signed hospital agreement may set
                            other commitments, including notice and the return of
                            records.
                        </p>
                    </Section>

                    <Section title="Disclaimer">
                        <p>
                            To the extent the law allows, OVIForm is provided
                            &quot;as is&quot; and &quot;as available,&quot;
                            without warranties of any kind, whether express or
                            implied. This includes implied warranties of
                            merchantability, fitness for a particular purpose and
                            non-infringement.
                        </p>
                    </Section>

                    <Section title="Limitation of liability">
                        <p>
                            To the extent the law allows, OVIForm, LLC is not
                            liable for indirect, incidental, special or
                            consequential damages arising from the service.
                        </p>
                        <p>
                            To the extent the law allows, the total liability of
                            OVIForm, LLC for all claims about the service is
                            limited to the greater of US$100 or the fees paid to
                            us for the service in the 12 months before the claim
                            arose.
                        </p>
                        <p>
                            Nothing in these terms limits liability or removes
                            rights where the law does not allow that.
                        </p>
                    </Section>

                    <Section title="Suspension and ending use">
                        <p>
                            You may stop using OVIForm at any time. We may
                            suspend or end access if someone breaks these terms,
                            creates a security risk or is no longer authorized,
                            or if the law requires it or the service ends. A
                            hospital&apos;s signed agreement controls how its
                            service ends. The Privacy Policy explains what
                            happens to records. Terms that by their nature should
                            continue, such as ownership and liability limits,
                            continue after use ends.
                        </p>
                    </Section>

                    <Section title="Changes to these terms">
                        <p>
                            We may revise these terms. We will post the new
                            version here, update the effective date and tell
                            hospitals about important changes before they take
                            effect. Using OVIForm after the new terms take effect
                            means you accept them. Changes to these terms do not
                            change a signed hospital agreement.
                        </p>
                    </Section>

                    <Section title="Governing law">
                        <p>
                            California law governs these terms, without regard to
                            rules that would apply another place&apos;s law. This
                            does not remove any protection you have under other
                            laws that cannot be waived.
                        </p>
                    </Section>

                    <Section title="Contact">
                        <p>
                            For questions about these terms, contact OVIForm, LLC
                            at{' '}
                            <a
                                className="text-[#56A0AE] underline underline-offset-4"
                                href="mailto:mcootauc@gmail.com"
                            >
                                mcootauc@gmail.com
                            </a>
                        </p>
                    </Section>
                </div>

                <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#737373]/20 pt-6 text-sm">
                    <Link
                        href="/login"
                        className="text-[#56A0AE] underline underline-offset-4"
                    >
                        Back to login
                    </Link>
                    <Link
                        href="/privacy-policy"
                        className="text-[#56A0AE] underline underline-offset-4"
                    >
                        Privacy Policy
                    </Link>
                </div>
            </div>
        </main>
    );
}

function Section({
    title,
    children,
}: Readonly<{ title: string; children: React.ReactNode }>) {
    return (
        <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#03045E]">{title}</h2>
            {children}
        </section>
    );
}
