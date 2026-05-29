import React from 'react'

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className='relative w-full min-h-screen bg-[#0a0a0a] text-white px-6 py-16 lg:px-32'>
      <div className='max-w-3xl mx-auto'>
        <h1 className='font-[ZenDots] text-3xl lg:text-5xl mb-4'>
          Privacy Policy
        </h1>
        <p className='font-[Outfit] text-sm opacity-50 mb-12'>
          Last updated: May 24, 2026
        </p>

        <div className='space-y-10 font-[Outfit] text-base lg:text-lg leading-relaxed opacity-80'>
          <section>
            <h2 className='text-xl lg:text-2xl font-semibold text-white opacity-100 mb-3'>
              Overview
            </h2>
            <p>
              Messages ("the App") is a smart SMS and transaction client for
              Android. Your privacy is important to us. This policy explains
              what data the App accesses, how it is used, and your rights
              regarding that data.
            </p>
          </section>

          <section>
            <h2 className='text-xl lg:text-2xl font-semibold text-white opacity-100 mb-3'>
              Data Collection & Processing
            </h2>
            <p>
              The App does <strong>not</strong> collect, transmit, or store any
              personal data on external servers. All message processing,
              categorization, OTP detection, and transaction parsing happens{' '}
              <strong>entirely on your device</strong>.
            </p>
            <p className='mt-3'>
              No data is sent to the internet. The App does not use any network
              connection for its core functionality.
            </p>
          </section>

          <section>
            <h2 className='text-xl lg:text-2xl font-semibold text-white opacity-100 mb-3'>
              Permissions
            </h2>
            <ul className='list-disc list-inside space-y-2 mt-2'>
              <li>
                <strong>SMS Permission:</strong> Required to read your local SMS
                inbox and receive incoming messages for classification and
                display.
              </li>
              <li>
                <strong>Contacts Permission:</strong> Used to resolve contact
                names from phone numbers in your message threads.
              </li>
              <li>
                <strong>Default SMS Handler:</strong> Optionally requested so
                the App can handle incoming SMS events directly.
              </li>
            </ul>
          </section>

          <section>
            <h2 className='text-xl lg:text-2xl font-semibold text-white opacity-100 mb-3'>
              Local Storage
            </h2>
            <p>
              The App uses an on-device database (Isar) to cache and index your
              messages locally for fast search and categorization. This data
              never leaves your device and is only accessible by the App itself.
            </p>
          </section>

          <section>
            <h2 className='text-xl lg:text-2xl font-semibold text-white opacity-100 mb-3'>
              Third-Party Services
            </h2>
            <p>
              The App does not integrate with any third-party analytics,
              advertising, or tracking services. There are no external SDKs that
              collect user data.
            </p>
          </section>

          <section>
            <h2 className='text-xl lg:text-2xl font-semibold text-white opacity-100 mb-3'>
              Security
            </h2>
            <p>
              Since all data remains on your device and no network communication
              is involved, your messages and financial information are protected
              by your device's own security mechanisms (encryption, lock screen,
              etc.).
            </p>
          </section>

          <section>
            <h2 className='text-xl lg:text-2xl font-semibold text-white opacity-100 mb-3'>
              Children's Privacy
            </h2>
            <p>
              The App does not knowingly collect any information from children
              under 13. Since no data is collected from any user, this policy
              applies equally to all age groups.
            </p>
          </section>

          <section>
            <h2 className='text-xl lg:text-2xl font-semibold text-white opacity-100 mb-3'>
              Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be reflected on this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className='text-xl lg:text-2xl font-semibold text-white opacity-100 mb-3'>
              Contact
            </h2>
            <p>
              If you have any questions about this Privacy Policy, feel free to
              reach out via the contact section on this website.
            </p>
          </section>
        </div>

        <div className='mt-16 pt-8 border-t border-white/10 font-[Outfit] text-sm opacity-40'>
          © {new Date().getFullYear()} Messages. All rights
          reserved.
        </div>
      </div>
    </div>
  )
}
