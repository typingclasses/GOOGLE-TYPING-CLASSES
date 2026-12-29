import React from 'react';

interface TermsProps {
  onNavigate: (path: string) => void;
}

export const Terms: React.FC<TermsProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-sm border border-slate-200 space-y-6 text-slate-700 leading-relaxed">
        <div className="border-b border-slate-100 pb-4 space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Terms &amp; Conditions</h1>
          <p className="text-xs text-slate-400">Last updated: December 2026 • Applies to gtclasses.in</p>
        </div>

        <div className="space-y-5 text-sm sm:text-base">
          <p>
            Welcome to <strong>Google Typing Classes Patna</strong> (gtclasses.in). By accessing this website, using our free online typing test tools, reading our guides, or enrolling in classroom courses, you agree to be bound by the following Terms &amp; Conditions.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">1. Website Use &amp; Educational Content</h2>
          <p>
            The typing practice passages, animated finger placement lessons, exam guides, and reference tables provided on gtclasses.in are intended solely for personal learning and skill development. Users may not scrape, republish, resell, or redistribute our website content or practice software as their own product without written permission.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">2. Admission, Attendance &amp; Lab Discipline</h2>
          <p>
            Students enrolled at our Patna center (Tripolia Kathak, Patna – 800007) must follow institute timings, attendance expectations, and computer lab rules. Hardware or keyboard damage caused by intentional misuse may be chargeable.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">3. Course Completion Certificates</h2>
          <p>
            Certificates are issued only upon successful completion of the prescribed course duration, required attendance, and internal assessment or typing speed evaluations. Certificates can be verified online through our verification page using the assigned certificate number.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">4. Fees, Payments &amp; Refunds</h2>
          <p>
            Course fees are communicated clearly at the time of admission. Fee refunds, batch transfers, or instalment schedules are governed by the institute policy explained at our office. Please contact us prior to payment if you need clarification on any course fee structure.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">5. Third-Party Advertisements &amp; External Links</h2>
          <p>
            gtclasses.in may display advertisements (including Google AdSense) and links to external resources such as official exam boards or social media channels. We do not endorse or assume responsibility for the content, privacy practices, or transactions of third-party websites.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">6. Student Accounts &amp; Conduct</h2>
          <p>
            Students registering on the portal agree to provide accurate details and keep their login credentials confidential. We reserve the right to suspend accounts that submit spam, abuse portal features, or violate these terms.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">7. Limitation of Liability &amp; Governing Law</h2>
          <p>
            While we strive to keep typing exam rules, articles, and tools accurate and up to date, recruitment boards may revise official notifications at any time. Users should always verify final exam criteria against official government notices. These Terms &amp; Conditions are governed by the laws of India, with jurisdiction in Patna, Bihar.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/privacy-policy')}
              className="text-blue-600 font-bold text-sm hover:underline cursor-pointer"
            >
              Read our Privacy Policy →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
