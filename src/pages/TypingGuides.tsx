import React, { useState } from 'react';
import {
  BookOpen,
  Keyboard,
  Clock,
  CheckCircle,
  Award,
  ArrowRight,
  Target,
  FileText,
  Laptop
} from 'lucide-react';

interface TypingGuidesProps {
  onNavigate: (path: string) => void;
}

interface GuideArticle {
  id: string;
  category: string;
  title: string;
  readTime: string;
  summary: string;
  updated: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  keyTakeaway: string;
}

const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'english-touch-typing',
    category: 'Beginner Guide',
    title: 'Complete English Touch Typing Guide: Home, Upper & Bottom Row',
    readTime: '6 min read',
    updated: 'Updated December 2026',
    summary:
      'Learn proper finger placement, wrist posture, and row-by-row drills to stop looking at the keyboard and build reliable typing speed.',
    sections: [
      {
        heading: '1. Why Finger Placement Matters More Than Early Speed',
        paragraphs: [
          'Most beginners try to type fast right away using two or four fingers while looking down at the keyboard. That habit hits a permanent ceiling around 20–25 words per minute (WPM) and creates high error rates in competitive exams. Touch typing trains muscle memory so each finger always knows its assigned keys.',
          'Start slowly with the goal of zero errors. Once your fingers return automatically to the home row after every keystroke, speed rises naturally week after week without extra strain.'
        ]
      },
      {
        heading: '2. Understanding the Home Row (ASDF | JKL;)',
        paragraphs: [
          'Feel the small raised bumps on the F and J keys — these are tactile guides designed so you can position your hands without looking down. Rest your left-hand fingers on A, S, D, and F, and your right-hand fingers on J, K, L, and ; (semicolon). Both thumbs hover lightly over the Spacebar.'
        ],
        bullets: [
          'Left Pinky: A, Q, Z, Left Shift, Caps Lock',
          'Left Ring Finger: S, W, X',
          'Left Middle Finger: D, E, C',
          'Left Index Finger: F, G, R, T, V, B',
          'Right Index Finger: J, H, U, Y, N, M',
          'Right Middle Finger: K, I, , (comma)',
          'Right Ring Finger: L, O, . (period)',
          'Right Pinky: ; (semicolon), P, /, Enter, Backspace, Right Shift'
        ]
      },
      {
        heading: '3. Moving to Upper Row (QWERTY) & Bottom Row (ZXCV)',
        paragraphs: [
          'Practice the home row until you can type common words like ask, dad, glad, salad, flash, and hall smoothly without glancing at the keys. Next, reach upward with each finger to the upper row (Q, W, E, R, T and Y, U, I, O, P) and immediately pull the finger back home. Do the exact same reach-and-return exercise for the bottom row (Z, X, C, V, B, N, M, comma, period).',
          'Avoid tilting your wrists or pressing keys too hard. Keep your elbows near a 90-degree angle, sit upright, and focus your eyes on the screen text rather than your hands.'
        ]
      },
      {
        heading: '4. When to Use the Opposite-Hand Shift Key',
        paragraphs: [
          'To type a capital letter on the left side of the keyboard (such as A, S, D, Q, or W), hold the Right Shift key with your right pinky. To type a capital letter on the right side (such as J, K, L, P, or M), hold the Left Shift key with your left pinky. Using opposite hands keeps rhythm smooth and cuts hesitation in half.'
        ]
      }
    ],
    keyTakeaway:
      'Practice 20 minutes of row drills every day with 96%+ accuracy before taking timed speed tests. Consistency beats marathon sessions.'
  },
  {
    id: 'hindi-typing-layouts',
    category: 'Hindi Typing',
    title: 'Hindi Typing Guide: Kruti Dev 010 vs. Mangal Remington Gail',
    readTime: '6 min read',
    updated: 'Updated December 2026',
    summary:
      'A practical comparison of the two most widely used Hindi exam keyboard layouts in Bihar and Central Government recruitment tests.',
    sections: [
      {
        heading: '1. Understanding Non-Unicode vs. Unicode Fonts',
        paragraphs: [
          'Hindi typing exams generally use either Kruti Dev 010 (a legacy non-Unicode font) or Mangal (a Unicode font commonly paired with either the Inscript or Remington Gail keyboard layout). Checking the official notification carefully before you start preparing saves months of wasted practice.',
          'The good news is that Kruti Dev 010 and Mangal Remington Gail share almost the exact same physical key mapping for Hindi characters, making it much easier to switch between them once your foundation is solid.'
        ]
      },
      {
        heading: '2. Key Differences You Must Remember',
        paragraphs: [
          'While basic consonants and matras feel familiar across both layouts, there are critical typing order differences between Kruti Dev and Remington Gail:'
        ],
        bullets: [
          'Chhoti i matra (ि): In Kruti Dev 010, you type the matra before the consonant (like in handwriting). In Remington Gail (Unicode), you type the consonant first and the matra after it.',
          'Half-letters & conjuncts: Kruti Dev uses specific Alt-codes for rare characters, whereas Unicode Remington Gail relies on the Halant key to combine consonants cleanly.',
          'Compatibility: Mangal Unicode text works seamlessly across modern browsers, government portals, and official documents without needing special font files.'
        ]
      },
      {
        heading: '3. Common Exam Preparation Tips for Hindi Typists',
        paragraphs: [
          'Always practice on a standard full-size desktop keyboard rather than a slim laptop keyboard. Learn the frequently used special symbols, punctuation marks (poorna viram, comma, hyphen, brackets), and commonly repeated government vocabulary (prashasan, karyalaya, adhisuchna, vishay, mahodaya).',
          'Do not over-rely on Alt codes during timed tests — practice them separately in small flash drills so you can recall essential codes in under two seconds.'
        ]
      }
    ],
    keyTakeaway:
      'Verify whether your target exam uses Kruti Dev, Remington Gail, or Inscript before enrolling, and practice reading full Hindi sentences without backtracking.'
  },
  {
    id: 'ssc-typing-rules',
    category: 'Exam Strategy',
    title: 'SSC CHSL, CGL & MTS Typing Test Rules: Speed & Error Calculation',
    readTime: '7 min read',
    updated: 'Updated December 2026',
    summary:
      'Understand net WPM, keystroke targets, full mistakes vs. half mistakes, and backspace strategy for SSC skill tests.',
    sections: [
      {
        heading: '1. Standard Speed & Keystroke Requirements',
        paragraphs: [
          'For SSC CHSL (LDC/JSA/DEO) and SSC CGL DEST examinations, candidates are evaluated on keystrokes completed within the official test window (typically 15 minutes for typing tests). A standard "word" in typing calculations equals 5 keystrokes including spaces.'
        ],
        bullets: [
          'English Typing Target (LDC/JSA): 35 WPM (approx. 1,750 keystrokes in 10 minutes or 10,500 KDPH).',
          'Hindi Typing Target (LDC/JSA): 30 WPM (approx. 1,500 keystrokes in 10 minutes or 9,000 KDPH).',
          'Data Entry Operator (DEST): Usually 8,000 KDPH (~27 WPM) or higher depending on the specific post notification.'
        ]
      },
      {
        heading: '2. Full Mistakes vs. Half Mistakes',
        paragraphs: [
          'Official recruitment boards classify typing errors into full mistakes and half mistakes. Knowing these distinctions helps you stay well inside the permissible error margin (which varies by category):'
        ],
        bullets: [
          'Full Mistakes: Omitting a word or figure, substituting an incorrect word, or adding an extra word not present in the source passage.',
          'Half Mistakes: Spacing errors (missing or extra spaces between words), wrong capitalization, punctuation slips, or transposition of adjacent letters.',
          'Skipped Lines: Accidentally skipping an entire line during exam stress can push errors past the cutoff immediately — track your position line by line.'
        ]
      },
      {
        heading: '3. Smart Backspace & Calm Pacing Strategy',
        paragraphs: [
          'If you notice a typo right as you finish a word, fix it immediately using Backspace. However, never pause in the last two minutes to scroll upward hunting for old mistakes — keep moving forward to complete the full passage first, leaving 30–60 seconds at the end only for obvious spelling checks.'
        ]
      }
    ],
    keyTakeaway:
      'Aim for 5–10 WPM above the official cutoff during home practice (42–45 WPM in English, 36–38 WPM in Hindi) so exam-day nerves never lower you below qualifying speed.'
  },
  {
    id: 'bihar-court-typing',
    category: 'State Exams',
    title: 'Bihar Civil Court & Patna High Court Typist / Steno Prep Guide',
    readTime: '5 min read',
    updated: 'Updated December 2026',
    summary:
      'Key preparation tips for court clerk, typist, and stenographer skill tests including bilingual stamina and transcription accuracy.',
    sections: [
      {
        heading: '1. Why Court Typing Passages Feel Different',
        paragraphs: [
          'Court and judicial typing passages frequently contain formal legal phrasing, capitalized terms, dates, section numbers, and longer multi-clause sentences. Unlike casual online quotes, practicing on formal administrative and judicial paragraphs builds genuine readiness.'
        ]
      },
      {
        heading: '2. Building Bilingual Stamina (English + Hindi)',
        paragraphs: [
          'Many Bihar state and court recruitment notifications test both English and Hindi typing on the same day or in consecutive slots. Switching mentally between QWERTY English and Kruti Dev / Remington Gail Hindi takes practice.'
        ],
        bullets: [
          'Schedule separate daily blocks: English in the morning, Hindi in the evening (or with a 15-minute break between sessions).',
          'Practice punctuation heavily: commas, periods, slashes, parentheses, and numbers appear frequently in official orders.',
          'Simulate real exam conditions twice a week with zero interruptions, no music, and full 10- or 15-minute timed passages.'
        ]
      },
      {
        heading: '3. For Stenographer Aspirants',
        paragraphs: [
          'Shorthand speed alone does not guarantee selection — accurate transcription on the computer within the allotted time is what gets graded. Focus daily on reviewing your outline mistakes, building a personal dictionary of tricky legal words, and proofreading every transcribed paragraph for spelling and tense consistency.'
        ]
      }
    ],
    keyTakeaway:
      'Consistent mock tests using formal office and legal paragraphs matter more than practicing easy one-line sentences.'
  },
  {
    id: '30-day-speed-plan',
    category: 'Practice Plan',
    title: '30-Day Daily Typing Practice Plan: From 15 WPM to 50+ WPM',
    readTime: '5 min read',
    updated: 'Updated December 2026',
    summary:
      'A realistic, structured 4-week practice schedule requiring just 45 minutes a day to transform both typing speed and accuracy.',
    sections: [
      {
        heading: 'Week 1 (Days 1–7): Foundation & Zero-Look Habit',
        paragraphs: [
          'Spend 20 minutes on Home, Upper, and Bottom row finger drills using our Basic & Learn Typing guide, followed by 15 minutes of slow word practice. Keep your eyes strictly on the monitor and stop worrying about speed. Your sole target is 97% accuracy.'
        ]
      },
      {
        heading: 'Week 2 (Days 8–14): Smooth Sentences & Weak-Finger Drills',
        paragraphs: [
          'Notice which keys repeatedly cause mistakes (often Q, Z, P, B, comma, or Shift capitals). Spend 10 minutes drilling those weak letters, 20 minutes typing complete sentences, and 10 minutes on a single 5-minute passage test to track baseline WPM.'
        ]
      },
      {
        heading: 'Week 3 (Days 15–21): Timed Passages & Rhythm',
        paragraphs: [
          'Shift toward 10-minute exam-length passages. Read two or three words ahead of what your fingers are currently typing so your hands maintain a steady, rhythmic flow instead of stopping after every word.'
        ]
      },
      {
        heading: 'Week 4 (Days 22–30): Full Exam Simulation',
        paragraphs: [
          'Take two full 10- or 15-minute mock tests per day using unseen passages (not the same paragraph memorized twice). Log your net WPM and accuracy percentage after every test in a notebook so you can see steady progress.'
        ]
      }
    ],
    keyTakeaway:
      'Use unseen passages every week. Retyping the exact same paragraph boosts memory, not real exam-day typing speed.'
  },
  {
    id: 'computer-course-career',
    category: 'Career Guide',
    title: 'Choosing the Right Computer Course: DCA, ADCA or Tally Prime?',
    readTime: '5 min read',
    updated: 'Updated December 2026',
    summary:
      'A simple guide to understanding what each course covers and which program fits your career goal or government job preparation.',
    sections: [
      {
        heading: '1. DCA (Diploma in Computer Applications — 6 Months)',
        paragraphs: [
          'DCA is ideal for students and beginners who want solid practical office skills in a short timeframe. It covers computer fundamentals, Windows/file management, MS Word (official letters & tables), MS Excel (basic formulas & data sheets), MS PowerPoint, and internet/email workflows.'
        ]
      },
      {
        heading: '2. ADCA (Advanced Diploma in Computer Applications — 12 Months)',
        paragraphs: [
          'ADCA builds on everything inside DCA and adds deeper practical modules such as advanced Excel, accounting with Tally, database basics, and introductory graphic/DTP design tools. It is a strong all-round qualification for office administration and computer operator positions.'
        ]
      },
      {
        heading: '3. Tally Prime with GST',
        paragraphs: [
          'If your goal is private-sector accounts, retail billing, office bookkeeping, or assisting a chartered accountant, Tally Prime with GST gives you focused job-ready experience with ledgers, vouchers, inventory tracking, tax calculations, and financial reports.'
        ]
      }
    ],
    keyTakeaway:
      'Pair practical computer knowledge (DCA/ADCA/Tally) with strong bilingual typing speed (English + Hindi) to maximize both private and government job opportunities.'
  }
];

export const TypingGuides: React.FC<TypingGuidesProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState<string>(GUIDE_ARTICLES[0].id);
  const activeArticle = GUIDE_ARTICLES.find((a) => a.id === selectedId) || GUIDE_ARTICLES[0];

  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Page Header */}
        <div className="bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/30 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-orange-200">
            <BookOpen className="w-4 h-4 text-orange-400" />
            <span>Free Learning Resources • gtclasses.in</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Typing Guides, Exam Rules &amp; Study Articles
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            In-depth, practical guides written for typing learners and competitive exam aspirants. Master touch typing finger placement, understand Kruti Dev vs. Remington Gail Hindi layouts, learn SSC &amp; Court error rules, and follow a proven 30-day speed improvement plan.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/typing-test')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Keyboard className="w-4 h-4" />
              <span>Practice Free Typing Test</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/courses')}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Laptop className="w-4 h-4" />
              <span>Explore Classroom Courses</span>
            </button>
          </div>
        </div>

        {/* Layout: Article Selector + Full Article Reader */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Article List */}
          <aside className="lg:col-span-4 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1">
              All Study Guides ({GUIDE_ARTICLES.length})
            </h2>
            {GUIDE_ARTICLES.map((article) => {
              const isActive = article.id === activeArticle.id;
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(article.id);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all space-y-2 cursor-pointer ${
                    isActive
                      ? 'bg-white border-blue-600 shadow-md ring-2 ring-blue-500/15'
                      : 'bg-white border-slate-200 hover:border-blue-300 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                        isActive ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700'
                      }`}
                    >
                      {article.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-900 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Active Full Article Reader */}
          <article className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200 space-y-7">
            <div className="space-y-3 border-b border-slate-100 pb-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-md uppercase tracking-wider text-[10px]">
                  {activeArticle.category}
                </span>
                <span className="text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {activeArticle.readTime}
                </span>
                <span className="text-slate-400">• {activeArticle.updated}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {activeArticle.title}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {activeArticle.summary}
              </p>
            </div>

            <div className="space-y-7 text-slate-700 leading-relaxed">
              {activeArticle.sections.map((section, idx) => (
                <section key={idx} className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    {section.heading}
                  </h3>
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {para}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2 pt-1 pl-1">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-1.5">
              <div className="flex items-center gap-2 text-amber-800 font-extrabold text-xs uppercase tracking-wider">
                <Target className="w-4 h-4" />
                <span>Key Takeaway</span>
              </div>
              <p className="text-sm font-semibold text-amber-950 leading-relaxed">
                {activeArticle.keyTakeaway}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Published by Google Typing Classes Patna Editorial Team</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/typing-test')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>Apply This in a Live Test</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>

        {/* All Guides Quick Overview Cards (ensures every article summary is visibly readable on the page) */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200 space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-900">Complete Typing &amp; Exam Preparation Index</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GUIDE_ARTICLES.map((article) => (
              <div
                key={article.id}
                className="bg-slate-50 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-700 bg-blue-100/70 px-2.5 py-0.5 rounded-md">
                    {article.category}
                  </span>
                  <h3 className="font-extrabold text-slate-900 text-sm leading-snug">{article.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{article.keyTakeaway}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(article.id);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 cursor-pointer self-start"
                >
                  <span>Read full guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
