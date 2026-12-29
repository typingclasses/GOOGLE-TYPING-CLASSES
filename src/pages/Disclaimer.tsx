import React from 'react';

interface DisclaimerProps {
  onNavigate: (path: string) => void;
}

export const Disclaimer: React.FC<DisclaimerProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-sm border border-slate-200 space-y-6 text-slate-700 leading-relaxed">
        <div className="border-b border-slate-100 pb-4 space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Disclaimer</h1>
          <p className="text-xs text-slate-400">Last updated: December 2026 • Applies to gtclasses.in</p>
        </div>

        <div className="space-y-5 text-sm sm:text-base">
          <p>
            All information published on <strong>Google Typing Classes Patna (gtclasses.in)</strong> is provided in good faith for general educational and skill-building purposes. Please read the following disclosures carefully.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">1. Brand &amp; Trademark Independence Notice</h2>
          <p>
            Google Typing Classes is an independent computer education and typing training institute located at Tripolia Kathak, Patna, Bihar – 800007. This institute and website are <strong>not</strong> owned, operated, endorsed, sponsored, or officially affiliated with Google LLC or any government recruitment board (SSC, Railway, High Court, or Civil Court). All third-party trademarks belong to their respective owners.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">2. Educational &amp; Exam Preparation Disclaimer</h2>
          <p>
            We provide classroom instruction, typing guides, and online practice passages to help candidates prepare for competitive examinations. However, we do not guarantee government job selection, exam qualification, or official placement. Actual exam rules, error formulas, and passing speeds can change per official recruitment notifications — always confirm details on the concerned department&apos;s official website.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">3. Advertising Disclosure</h2>
          <p>
            To keep our typing practice tools and educational guides accessible free of charge, gtclasses.in may display third-party advertisements including Google AdSense ads. Advertisement placement does not constitute a personal endorsement of any advertised product or service.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">4. Referral &amp; Affiliate Program Disclaimer</h2>
          <p>
            Any student referral gift rewards or Work From Home affiliate marketing opportunities mentioned on this site are subject to institute terms and individual effort. Income or rewards are never guaranteed and depend on verified enrollments, skills, and applicable guidelines.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">5. External Links &amp; Accuracy</h2>
          <p>
            We strive to keep all guides, syllabus summaries, and contact information accurate. External links are provided only for user convenience; we have no control over the content or availability of external sites.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">6. Contact for Corrections</h2>
          <p>
            If you notice any outdated information or have questions regarding this Disclaimer, please reach out to us at <strong>maasitaniwas@gmail.com</strong> or call <strong>+91 9471085404</strong>.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="text-blue-600 font-bold text-sm hover:underline cursor-pointer"
            >
              Learn more About Us →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
