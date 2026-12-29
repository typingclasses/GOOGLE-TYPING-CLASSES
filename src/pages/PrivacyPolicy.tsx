import React from 'react';

interface PolicyProps {
  onNavigate: (path: string) => void;
}

export const PrivacyPolicy: React.FC<PolicyProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-sm border border-slate-200 space-y-6 text-slate-700 leading-relaxed">
        <div className="border-b border-slate-100 pb-4 space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Privacy Policy</h1>
          <p className="text-xs text-slate-400">Last updated: December 2026 • Applies to gtclasses.in</p>
        </div>

        <div className="space-y-5 text-sm sm:text-base">
          <p>
            At <strong>Google Typing Classes Patna</strong> (accessible from <strong>https://gtclasses.in</strong>), protecting the privacy of our students and website visitors is one of our main priorities. This Privacy Policy explains what information we collect, how we use it, how third-party advertising services such as Google AdSense use cookies, and what choices you have.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">1. Information We Collect</h2>
          <p>
            When you register as a student, submit an admission enquiry, or contact our institute, we may collect personal information including your name, phone number, email address, selected course, and batch preferences. When you use our free online typing practice tool, test scores may be saved locally in your browser or linked to your student account if you choose to sign in.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">2. Log Files &amp; Technical Information</h2>
          <p>
            Like most educational websites, gtclasses.in follows standard hosting log practices. Information recorded automatically by web servers may include Internet Protocol (IP) address, browser type, Internet Service Provider (ISP), date and time stamp, referring or exit pages, and click counts. These records are not linked to personally identifiable student details and are used for website administration, security, and performance improvement.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">3. Cookies &amp; Web Beacons</h2>
          <p>
            We use cookies and browser local storage to remember your preferences (such as selected typing language, font mode, and login session) so the website loads quickly and remembers your practice settings. You can disable cookies anytime through your individual browser settings.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">4. Google AdSense &amp; Third-Party Advertising Cookies</h2>
          <p>
            We may display advertisements served by <strong>Google AdSense</strong> and other third-party advertising partners to support the free typing tests and educational guides on gtclasses.in.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to serve ads based on a user&apos;s prior visits to this website or other websites on the internet.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables Google and its partners to serve relevant ads to visitors based on their browsing activity across gtclasses.in and other sites.
            </li>
            <li>
              You may opt out of personalized advertising by visiting{' '}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-semibold hover:underline"
              >
                Google Ads Settings
              </a>
              . Alternatively, you can opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-semibold hover:underline"
              >
                www.aboutads.info/choices
              </a>
              .
            </li>
            <li>
              Third-party ad servers or ad networks use technologies like cookies, JavaScript, or Web Beacons in their respective advertisements and links that appear on gtclasses.in, which are sent directly to your browser and automatically receive your IP address. Google Typing Classes has no access to or control over cookies used by third-party advertisers.
            </li>
          </ul>

          <h2 className="text-xl font-bold text-slate-900 pt-2">5. How We Use Collected Information</h2>
          <p>We use personal information provided by students solely to:</p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Manage student portal accounts, admissions, and batch schedules.</li>
            <li>Track typing test speed progress and issue course completion certificates.</li>
            <li>Respond to enquiries, demo class requests, and support messages.</li>
            <li>Maintain website security, prevent abuse, and improve our educational resources.</li>
          </ul>

          <h2 className="text-xl font-bold text-slate-900 pt-2">6. Data Security &amp; Third-Party Links</h2>
          <p>
            We apply reasonable technical and organizational safeguards to protect student records against unauthorized access or disclosure. Our website may contain links to external sites (such as YouTube, Telegram, Facebook, Instagram, or official exam boards). We encourage you to review the separate privacy policies of any external websites you visit.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">7. Children&apos;s Information</h2>
          <p>
            We do not knowingly collect personally identifiable information from children under 13 years of age online without parental or guardian consent. If you believe a child has submitted personal data through our site, please contact us so we can promptly review and remove it.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">8. Consent &amp; Policy Updates</h2>
          <p>
            By using gtclasses.in, you consent to this Privacy Policy and agree to its terms. Any future updates to this policy will be posted clearly on this page with an updated revision date.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">9. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or wish to update/remove your student record, please contact us at:
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm space-y-1">
            <p><strong>Google Typing Classes Patna</strong></p>
            <p>Tripolia Kathak, Patna, Bihar – 800007</p>
            <p>Phone: +91 9471085404</p>
            <p>Email: maasitaniwas@gmail.com</p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="text-blue-600 font-bold text-sm hover:underline cursor-pointer"
            >
              Visit Contact Page →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
