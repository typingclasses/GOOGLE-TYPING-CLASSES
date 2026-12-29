import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Award,
  Users,
  Keyboard,
  Target,
  CheckCircle,
  BookOpen,
  ShieldCheck,
  Clock,
  ArrowRight
} from 'lucide-react';
import { InstituteSettings } from '../types';

interface AboutUsProps {
  onNavigate: (path: string) => void;
  settings?: InstituteSettings;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onNavigate, settings }) => {
  const address = settings?.address || 'Tripolia Kathak, Patna, Bihar – 800007';
  const phone = settings?.phone || '+91 9471085404';
  const email = settings?.email || 'maasitaniwas@gmail.com';

  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header Card */}
        <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
          <span className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-blue-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>About Google Typing Classes Patna</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Building Speed, Accuracy &amp; Practical Computer Skills in Patna
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            Google Typing Classes (gtclasses.in) is an independent computer education and competitive exam typing training center located in Tripolia Kathak, Patna, Bihar. Our goal is to help students, job aspirants, and working professionals gain practical keyboard mastery, Hindi and English typing proficiency, shorthand skills, and everyday computer fluency through structured guidance and daily practice.
          </p>
        </div>

        {/* Mission & Story */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-200 space-y-6 text-slate-700 leading-relaxed">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Who We Are &amp; Our Mission</h2>
          <p className="text-sm sm:text-base">
            Every year, thousands of dedicated candidates in Bihar and across India clear written competitive examinations for SSC CHSL, SSC CGL, Bihar Civil Court, Patna High Court, Railway NTPC, and state secretariat vacancies, yet struggle during the final typing or stenography skill test. Often the challenge is not hard work — it is the absence of proper finger placement training, realistic exam-style passages, and honest accuracy evaluation.
          </p>
          <p className="text-sm sm:text-base">
            At Google Typing Classes Patna, we created a disciplined learning environment paired with free online educational tools on <strong>gtclasses.in</strong>. Whether a beginner is learning the home row keys for the very first time or an advanced aspirant is polishing 45+ WPM bilingual accuracy under timed conditions, our curriculum breaks every skill into clear, repeatable daily milestones.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Keyboard className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-base">Touch Typing First</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Students learn true touch typing without looking at the keyboard using structured Home, Upper, and Bottom row drills.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-base">Accuracy Over Guesswork</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                We focus on net speed, full-mistake vs. half-mistake awareness, and maintaining 95%+ accuracy before pushing speed higher.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-base">Real Exam Readiness</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Timed practice passages modeled on government skill test formats prepare students to stay calm on exam day.
              </p>
            </div>
          </div>
        </div>

        {/* Programs & Teaching Methodology */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-200 space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">What We Teach</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700">
            {[
              {
                title: 'English Typing Mastery',
                desc: 'Step-by-step finger placement lessons, numeric keypad fluency, and timed passages targeting 35–60+ WPM net speed.'
              },
              {
                title: 'Hindi Typing (Kruti Dev & Remington Gail)',
                desc: 'Dedicated practice in both Kruti Dev 010 and Mangal Remington Gail layouts required by state and central exam boards.'
              },
              {
                title: 'Shorthand & Stenography',
                desc: 'Regular dictation batches for court, secretariat, and SSC Stenographer aspirants with transcription accuracy checks.'
              },
              {
                title: 'DCA, ADCA & Computer Basics',
                desc: 'Hands-on training in MS Word, Excel, PowerPoint, internet operations, official letter formatting, and file management.'
              },
              {
                title: 'Tally Prime with GST',
                desc: 'Practical accounting fundamentals covering vouchers, ledgers, inventory, GST billing, and business reporting.'
              },
              {
                title: 'Free Online Practice & Guides',
                desc: 'Open-access typing tests, interactive animated finger placement guides, and practical exam strategy articles on gtclasses.in.'
              }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                <CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Institute Transparency & Independence Note */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-200 space-y-5 text-slate-700 leading-relaxed">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Transparency &amp; Commitment to Students</h2>
          <p className="text-sm sm:text-base">
            Google Typing Classes Patna operates as an independent educational training center (Govt. Reg. No.: P.T/TBSE/014060). We are committed to providing honest guidance, clear fee structures, original educational guides, and reliable online practice tools. We are <strong>not</strong> owned, operated, or affiliated with Google LLC.
          </p>
          <p className="text-sm sm:text-base">
            Our online typing practice portal is maintained to help learners across India practice for free. Advertising displayed on parts of the site helps cover hosting, maintenance, and continuous development of new lessons and practice passages.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-sm">
            <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
              <span className="text-xs sm:text-sm font-medium">{address}</span>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <Phone className="w-5 h-5 text-orange-500 shrink-0" />
              <a href={`tel:${phone}`} className="text-xs sm:text-sm font-bold text-slate-900 hover:text-blue-600">{phone}</a>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <Mail className="w-5 h-5 text-blue-600 shrink-0" />
              <a href={`mailto:${email}`} className="text-xs sm:text-sm font-medium text-slate-900 hover:text-blue-600 break-all">{email}</a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('/typing-test')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Keyboard className="w-4 h-4" />
              <span>Start Free Typing Test Practice</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/guides')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read Typing Guides</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Contact Institute</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Timings & Campus Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-blue-950">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <strong className="block font-extrabold">Visit Our Patna Center for a Demo Session</strong>
              <span className="text-blue-800">Morning, afternoon, and evening batches available Monday to Saturday. Call before visiting to check available lab seats.</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-700 shrink-0">
            <Users className="w-4 h-4" />
            <span>English • Hindi • Steno • DCA/ADCA</span>
          </div>
        </div>
      </div>
    </div>
  );
};
