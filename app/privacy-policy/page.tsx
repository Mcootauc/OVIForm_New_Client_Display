import Link from 'next/link';

export const metadata = {
    title: 'Privacy Policy | OVIForm',
    description: 'Privacy Policy for OVIForm.',
};

export default function PrivacyPolicyPage() {
    return (
        <main className="min-h-screen bg-[#FEFEFE] px-4 py-12 text-[#03045E]">
            <div className="mx-auto max-w-3xl rounded-lg border border-[#56A0AE]/30 bg-white p-8 shadow-sm">
                <div className="mb-8 border-b border-[#737373]/20 pb-6">
                    <p className="text-sm font-medium uppercase tracking-wide text-[#56A0AE]">
                        OVIForm
                    </p>
                    <h1 className="mt-2 text-3xl font-bold">Privacy Policy</h1>
                    <p className="mt-3 text-sm text-[#737373]">
                        Effective date: to be set at publication
                    </p>
                </div>

                <div className="space-y-6 break-words text-sm leading-7 text-[#1f2937]">
                    <Section title="Summary">
                        <p>
                            OVIForm is a service that veterinary hospitals use to
                            collect and manage client and pet records. It is
                            provided by OVIForm, LLC. In this policy,
                            &quot;we&quot; and &quot;us&quot; mean OVIForm, LLC.
                        </p>
                        <List>
                            <li>We do not sell your information.</li>
                            <li>
                                We do not use pet-owner records for advertising,
                                and we do not share them for anyone else to
                                market to you. From those records, we may
                                advertise only counts that identify no person,
                                as explained below.
                            </li>
                            <li>
                                <strong>
                                    Questions about your records? Contact your
                                    veterinary hospital first.
                                </strong>{' '}
                                If you contact us, we will pass your request to
                                your hospital and help carry it out.
                            </li>
                        </List>
                    </Section>

                    <Section title="Who this policy covers">
                        <p>
                            This policy covers the OVIForm website, staff
                            dashboard and intake app. It applies to pet owners
                            and the secondary contacts they list, hospital staff
                            who use OVIForm, and people who visit our website.
                        </p>
                    </Section>

                    <Section title="Who controls your information">
                        <p>
                            Your veterinary hospital controls your information.
                            OVIForm, LLC handles it for the hospital. This means
                            the hospital decides how your records are used in its
                            practice, and we store and process them to provide
                            the service. The hospital&apos;s own privacy
                            practices also apply. Any fee or treatment consent
                            you give the hospital is between you and the
                            hospital.
                        </p>
                    </Section>

                    <Section title="Information we collect">
                        <p>
                            Pet owners type information into the intake app at
                            the hospital. This can include:
                        </p>
                        <List>
                            <li>
                                <strong>About you:</strong> name, street address,
                                city, state, ZIP code, phone number and email
                                address.
                            </li>
                            <li>
                                <strong>About a secondary contact:</strong> name
                                and phone number. Please make sure that person is
                                comfortable with you sharing them.
                            </li>
                            <li>
                                <strong>About your pet:</strong> name, species,
                                breed, birth date, sex, spay or neuter status,
                                color and microchip information.
                            </li>
                            <li>
                                <strong>For the waitlist:</strong> your name,
                                your pet&apos;s name, your phone number, the
                                reason for your visit, whether your pet&apos;s
                                information needs an update, and the time of the
                                entry.
                            </li>
                            <li>
                                <strong>Form records:</strong> the initials you
                                enter on a form and the time a record is created.
                            </li>
                        </List>
                        <p>
                            The reason for your visit is saved as you type it, so
                            include only what the hospital needs. The intake app
                            does not ask for payment card, Social Security or
                            driver&apos;s license numbers.
                        </p>
                        <p>
                            <strong>Hospital staff:</strong> we collect your
                            email address, role, hospital and account status. If
                            you sign in with Google, we also receive your name
                            and profile picture. If you sign in with a password,
                            our sign-in provider processes it.
                        </p>
                        <p>
                            <strong>Technical information:</strong> the providers
                            that run our service keep server logs. These may
                            include IP address, browser or device details, the
                            time of a request and error details.
                        </p>
                    </Section>

                    <Section title="How we use information">
                        <p>We use information to:</p>
                        <List>
                            <li>
                                provide the service to your hospital, including
                                saving records, showing them to hospital staff
                                and managing the waitlist;
                            </li>
                            <li>sign staff in and check their access;</li>
                            <li>
                                provide support, fix problems and keep the
                                service secure;
                            </li>
                            <li>
                                follow the law and protect legal rights; and
                            </li>
                            <li>count the statistics described below.</li>
                        </List>
                        <p>
                            We use the Google name, email address and profile
                            picture of staff only to sign them in, check their
                            access and show which account is signed in. We do not
                            sell this information or use it for advertising.
                        </p>
                    </Section>

                    <Section title="Statistics and marketing">
                        <p>
                            We may advertise how many new clients have
                            registered through OVIForm and which hospitals we
                            work with. We name a hospital only with its written
                            permission. These numbers do not identify any person.
                            We may keep and use totals that identify no person
                            after the underlying records are deleted, subject to
                            our agreements with hospitals.
                        </p>
                    </Section>

                    <Section title="Who can receive information">
                        <List>
                            <li>
                                <strong>Your hospital</strong> and the accounts
                                it uses to run OVIForm.
                            </li>
                            <li>
                                <strong>Companies that help us run OVIForm:</strong>{' '}
                                Supabase (database, sign-in and server
                                functions), Vercel (website hosting) and Google
                                (staff sign-in). They handle information to
                                provide those services.
                            </li>
                            <li>
                                <strong>Others, when the law requires it,</strong>{' '}
                                such as in response to a valid court order.
                            </li>
                            <li>
                                <strong>A new operator of OVIForm,</strong> if
                                our business is merged, acquired or transferred.
                                The new operator must keep the promises in this
                                policy. This does not allow records to be sold on
                                their own.
                            </li>
                        </List>
                        <p>
                            Hospital staff may copy records into the
                            hospital&apos;s other systems, such as IDEXX Neo,
                            its practice management software. The
                            hospital&apos;s own practices, and the terms of that
                            system, apply to those copies.
                        </p>
                    </Section>

                    <Section title="Our access to records">
                        <p>
                            Because we run the system, we are able to access
                            records stored in it. We access them only to provide
                            support, keep the service secure, maintain it, carry
                            out a hospital&apos;s request, meet a legal
                            requirement or prepare the counts described above.
                        </p>
                    </Section>

                    <Section title="Cookies and tracking">
                        <p>
                            The OVIForm website uses cookies to keep hospital
                            staff signed in. The intake app saves the
                            hospital&apos;s sign-in on the device it runs on. We
                            do not use analytics or advertising cookies or
                            trackers.
                        </p>
                        <p>
                            Some browsers send a &quot;Do Not Track&quot;
                            signal. We do not track you across other websites, so
                            OVIForm works the same way with or without that
                            signal. We do not let other companies use OVIForm to
                            track you over time across other websites.
                        </p>
                    </Section>

                    <Section title="How long we keep information">
                        <p>
                            We keep a hospital&apos;s records while it uses
                            OVIForm, unless they are deleted earlier. When
                            hospital staff remove a waitlist entry, it is
                            deleted. We keep staff account information and
                            technical logs only as long as needed to run and
                            secure the service or to meet legal requirements.
                        </p>
                        <p>
                            A hospital has 30 days after its service ends to
                            request a copy of its records. If it asks in time, we
                            deliver the copy and then delete the records, even if
                            delivery takes us past day 30. If it does not ask, we
                            delete the records after day 30.
                        </p>
                        <p>
                            There are limited exceptions. We may keep
                            information longer when the law or a legal dispute
                            requires us to preserve it. Deleted information may
                            also remain in backup copies, and some details may
                            remain in our providers&apos; technical logs, until
                            those copies and logs expire. Copies a hospital keeps
                            in its own systems are the hospital&apos;s
                            responsibility.
                        </p>
                    </Section>

                    <Section title="Security">
                        <p>
                            We use reasonable safeguards, such as requiring a
                            sign-in to access stored records. No method of
                            sending or storing information is completely secure.
                            If a security incident affects a hospital&apos;s
                            records, we will notify the hospital and give any
                            other notice the law requires.
                        </p>
                    </Section>

                    <Section title="Your choices and requests">
                        <p>
                            To see, correct or delete your information, contact
                            your veterinary hospital. The hospital may need to
                            keep some records, for example because the law
                            requires it. If you contact us, we will pass your
                            request to your hospital and help carry it out.
                        </p>
                        <p>
                            If you would rather not enter your information in the
                            intake app, ask the hospital&apos;s front desk about
                            your options. Depending on where you live, you may
                            have other privacy rights under the law.
                        </p>
                    </Section>

                    <Section title="Children">
                        <p>
                            OVIForm is not directed to children under 13, and
                            intake forms are meant to be completed by adults. We
                            do not knowingly collect information from children
                            under 13. If you think a child has given us
                            information, contact the hospital or us.
                        </p>
                    </Section>

                    <Section title="Changes to this policy">
                        <p>
                            When we change this policy, we will post the new
                            version here and update the effective date. We will
                            tell hospitals about important changes before they
                            take effect.
                        </p>
                    </Section>

                    <Section title="Contact">
                        <p>
                            For privacy questions, contact OVIForm, LLC at{' '}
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
                        href="/terms"
                        className="text-[#56A0AE] underline underline-offset-4"
                    >
                        Terms of Service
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

function List({ children }: Readonly<{ children: React.ReactNode }>) {
    return <ul className="list-disc space-y-1 pl-5">{children}</ul>;
}
