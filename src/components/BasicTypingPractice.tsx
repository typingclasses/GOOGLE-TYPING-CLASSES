import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  CheckCircle,
  BookOpen,
  Image as ImageIcon,
  Keyboard
} from 'lucide-react';
import {
  TYPING_ROW_LESSONS,
  KEYBOARD_ROWS,
  FINGER_INFO,
  KEY_TO_FINGER,
  RowLessonId,
  FingerId,
  getFingerGuideForChar
} from '../data/typingLessons';

type PracticeTab = 'drill' | 'words' | 'sentences' | 'poster';
type DemoSpeed = 'slow' | 'normal' | 'fast';

const DEMO_INTERVAL_MS: Record<DemoSpeed, number> = {
  slow: 1200,
  normal: 750,
  fast: 420
};

function playKeyTone(correct: boolean) {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = correct ? 'sine' : 'triangle';
    osc.frequency.value = correct ? 520 : 190;
    gain.gain.value = 0.04;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.055);
  } catch (e) {}
}

interface HandSvgProps {
  hand: 'Left' | 'Right';
  activeFinger: FingerId;
  shiftActive: boolean;
  fingerCaps: Partial<Record<FingerId, string>>;
  activeKeyLabel: string;
}

const HandDiagram: React.FC<HandSvgProps> = ({
  hand,
  activeFinger,
  shiftActive,
  fingerCaps,
  activeKeyLabel
}) => {
  const isLeft = hand === 'Left';
  const baseFill = isLeft ? '#eff6ff' : '#fff1f2';
  const baseStroke = isLeft ? '#bfdbfe' : '#fecdd3';
  const capDefaultBg = isLeft ? '#1d4ed8' : '#e11d48';
  const capActiveBg = '#f59e0b';
  const capShiftBg = '#0f172a';
  const skinFill = '#f8d5b8';
  const skinStroke = '#c8956e';

  // Left hand: pinky(x=32) ring(x=74) middle(x=118) index(x=162) thumb(x=208)
  // Right hand: mirrored: thumb(x=32) index(x=78) middle(x=122) ring(x=166) pinky(x=208)
  const fingers: Array<{
    id: FingerId;
    x: number;
    y: number;
    w: number;
    h: number;
    rotate: number;
    isThumb?: boolean;
  }> = isLeft
    ? [
        { id: 'left-pinky', x: 24, y: 66, w: 30, h: 86, rotate: -14 },
        { id: 'left-ring', x: 66, y: 40, w: 32, h: 108, rotate: -5 },
        { id: 'left-middle', x: 110, y: 28, w: 34, h: 118, rotate: 2 },
        { id: 'left-index', x: 154, y: 44, w: 33, h: 104, rotate: 10 },
        { id: 'left-thumb', x: 196, y: 120, w: 34, h: 74, rotate: 34, isThumb: true }
      ]
    : [
        { id: 'right-thumb', x: 10, y: 120, w: 34, h: 74, rotate: -34, isThumb: true },
        { id: 'right-index', x: 53, y: 44, w: 33, h: 104, rotate: -10 },
        { id: 'right-middle', x: 96, y: 28, w: 34, h: 118, rotate: -2 },
        { id: 'right-ring', x: 142, y: 40, w: 32, h: 108, rotate: 5 },
        { id: 'right-pinky', x: 186, y: 66, w: 30, h: 86, rotate: 14 }
      ];

  const pinkyId: FingerId = isLeft ? 'left-pinky' : 'right-pinky';

  return (
    <div
      className="rounded-2xl border p-3 sm:p-4 flex flex-col items-center transition-all"
      style={{ backgroundColor: baseFill, borderColor: baseStroke }}
    >
      <div className="flex items-center justify-between w-full mb-1 px-1">
        <span className={`text-xs font-extrabold uppercase tracking-wider ${isLeft ? 'text-blue-700' : 'text-rose-700'}`}>
          {hand} Hand
        </span>
        <span className="text-[11px] font-semibold text-slate-500">
          {isLeft ? 'Baya Haath' : 'Daya Haath'}
        </span>
      </div>

      <svg
        viewBox="0 0 242 225"
        className="w-full max-w-[235px] h-auto select-none overflow-visible"
        role="img"
        aria-label={`${hand} hand typing finger guide`}
      >
        {/* Palm */}
        <path
          d={
            isLeft
              ? 'M 42 146 Q 40 202 72 214 L 160 214 Q 198 202 198 154 L 188 122 Q 115 110 42 146 Z'
              : 'M 44 154 Q 44 202 82 214 L 170 214 Q 202 202 200 146 Q 127 110 54 122 Z'
          }
          fill={skinFill}
          stroke={skinStroke}
          strokeWidth="2"
        />
        {/* Wrist hint */}
        <rect
          x={isLeft ? 74 : 84}
          y="204"
          width="84"
          height="18"
          rx="6"
          fill="#ecc19c"
          stroke={skinStroke}
          strokeWidth="1.5"
        />

        {/* Fingers */}
        {fingers.map((f) => {
          const isActive = f.id === activeFinger;
          const isShiftPinky = shiftActive && f.id === pinkyId;
          const highlighted = isActive || isShiftPinky;
          const capLabel = f.isThumb
            ? 'SP'
            : isShiftPinky
              ? 'SHIFT'
              : fingerCaps[f.id] || '';
          const showKeyOverlay = isActive && !f.isThumb && activeKeyLabel && activeKeyLabel !== 'SPACE';

          return (
            <g
              key={f.id}
              transform={`rotate(${f.rotate} ${f.x + f.w / 2} ${f.y + f.h})`}
            >
              <g className={highlighted ? 'animate-finger-tap' : ''}>
                {/* Glow ring behind active fingertip */}
                {highlighted && (
                  <circle
                    cx={f.x + f.w / 2}
                    cy={f.y + 16}
                    r="23"
                    fill={isShiftPinky ? '#0f172a' : capActiveBg}
                    className="animate-finger-glow"
                  />
                )}

                {/* Finger body */}
                <rect
                  x={f.x}
                  y={f.y}
                  width={f.w}
                  height={f.h}
                  rx={f.w / 2}
                  fill={highlighted ? (isShiftPinky ? '#fde68a' : '#fef08a') : skinFill}
                  stroke={highlighted ? (isShiftPinky ? '#0f172a' : '#d97706') : skinStroke}
                  strokeWidth={highlighted ? 2.5 : 1.8}
                />

                {/* Knuckle lines */}
                <line
                  x1={f.x + 7}
                  y1={f.y + f.h * 0.45}
                  x2={f.x + f.w - 7}
                  y2={f.y + f.h * 0.45}
                  stroke={skinStroke}
                  strokeWidth="1.2"
                  opacity="0.55"
                />
                <line
                  x1={f.x + 8}
                  y1={f.y + f.h * 0.7}
                  x2={f.x + f.w - 8}
                  y2={f.y + f.h * 0.7}
                  stroke={skinStroke}
                  strokeWidth="1.2"
                  opacity="0.45"
                />

                {/* Keycap badge on fingertip */}
                {capLabel && (
                  <g>
                    <rect
                      x={f.x - 4}
                      y={f.y - 12}
                      width={f.w + 8}
                      height={26}
                      rx="7"
                      fill={
                        isShiftPinky
                          ? capShiftBg
                          : isActive
                            ? capActiveBg
                            : f.isThumb
                              ? '#059669'
                              : capDefaultBg
                      }
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    <text
                      x={f.x + f.w / 2}
                      y={f.y + 5}
                      textAnchor="middle"
                      fontSize={capLabel.length > 5 ? '8' : capLabel.length > 3 ? '9.5' : '11.5'}
                      fontWeight="800"
                      fill="#ffffff"
                      style={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
                    >
                      {showKeyOverlay ? activeKeyLabel : capLabel}
                    </text>
                  </g>
                )}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

interface BasicTypingPracticeProps {
  onCompleteItem?: (info: { lesson: string; mode: string; wpm: number; accuracy: number; errors: number }) => void;
}

export const BasicTypingPractice: React.FC<BasicTypingPracticeProps> = ({ onCompleteItem }) => {
  const [lessonId, setLessonId] = useState<RowLessonId>('home');
  const [tab, setTab] = useState<PracticeTab>('drill');
  const [itemIndex, setItemIndex] = useState<number>(0);
  const [userInput, setUserInput] = useState<string>('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [errors, setErrors] = useState<number>(0);
  const [wrongKeyFlash, setWrongKeyFlash] = useState<string>('');
  const [pressedKey, setPressedKey] = useState<string>('');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [completedMessage, setCompletedMessage] = useState<string>('');

  // Auto-play step-by-step finger animation demo
  const [isDemoPlaying, setIsDemoPlaying] = useState<boolean>(false);
  const [demoIndex, setDemoIndex] = useState<number>(0);
  const [demoSpeed, setDemoSpeed] = useState<DemoSpeed>('normal');

  const inputRef = useRef<HTMLInputElement>(null);

  const lesson = TYPING_ROW_LESSONS.find((l) => l.id === lessonId) || TYPING_ROW_LESSONS[0];
  const currentList =
    tab === 'drill'
      ? lesson.drillSequence
      : tab === 'words'
        ? lesson.words
        : lesson.sentences;
  const safeIndex = Math.min(itemIndex, Math.max(0, currentList.length - 1));
  const targetText = tab === 'poster' ? '' : currentList[safeIndex] || '';

  const resetCurrent = () => {
    setUserInput('');
    setStartTime(null);
    setErrors(0);
    setCompletedMessage('');
    setIsDemoPlaying(false);
    setDemoIndex(0);
    setWrongKeyFlash('');
  };

  const handleLessonChange = (id: RowLessonId) => {
    setLessonId(id);
    setItemIndex(0);
    resetCurrent();
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  const handleTabChange = (nextTab: PracticeTab) => {
    setTab(nextTab);
    setItemIndex(0);
    resetCurrent();
    if (nextTab !== 'poster') {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  };

  const handleJumpItem = (idx: number) => {
    setItemIndex(idx);
    resetCurrent();
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  // Demo playback loop
  useEffect(() => {
    if (!isDemoPlaying || !targetText) return;
    const timer = setInterval(() => {
      setDemoIndex((prev) => {
        if (prev + 1 >= targetText.length) {
          return 0;
        }
        return prev + 1;
      });
    }, DEMO_INTERVAL_MS[demoSpeed]);
    return () => clearInterval(timer);
  }, [isDemoPlaying, demoSpeed, targetText]);

  const activeCharIndex = isDemoPlaying
    ? Math.min(demoIndex, Math.max(0, targetText.length - 1))
    : Math.min(userInput.length, Math.max(0, targetText.length - 1));
  const activeChar = targetText[activeCharIndex] || '';
  const fingerGuide = getFingerGuideForChar(activeChar);
  const fingerMeta = FINGER_INFO[fingerGuide.fingerId];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (isDemoPlaying) setIsDemoPlaying(false);
    if (!startTime && val.length > 0) setStartTime(Date.now());

    // Detect last typed character for audio/flash feedback
    if (val.length > userInput.length) {
      const idx = val.length - 1;
      const typed = val[idx];
      const expected = targetText[idx];
      setPressedKey(typed.toLowerCase());
      setTimeout(() => setPressedKey(''), 160);

      if (expected !== undefined) {
        if (typed === expected) {
          if (soundEnabled) playKeyTone(true);
        } else {
          if (soundEnabled) playKeyTone(false);
          setErrors((prev) => prev + 1);
          setWrongKeyFlash(typed.toLowerCase());
          setTimeout(() => setWrongKeyFlash(''), 280);
        }
      }
    }

    setUserInput(val);

    // Check completion
    if (val.length >= targetText.length && targetText.length > 0) {
      const elapsedMin = startTime ? Math.max((Date.now() - startTime) / 60000, 1 / 60) : 1 / 60;
      const wordsCount = Math.max(1, targetText.trim().split(/\s+/).length);
      const wpm = Math.round(wordsCount / elapsedMin);
      let charErr = 0;
      for (let i = 0; i < targetText.length; i++) {
        if (val[i] !== targetText[i]) charErr++;
      }
      const accuracy = Math.max(0, Math.round(((targetText.length - charErr) / targetText.length) * 100));

      if (onCompleteItem) {
        onCompleteItem({
          lesson: lesson.title,
          mode: tab,
          wpm,
          accuracy,
          errors: charErr
        });
      }

      const displayNo = tab === 'sentences' ? safeIndex + 41 : safeIndex + 1;
      if (safeIndex + 1 < currentList.length) {
        setCompletedMessage(`Completed #${displayNo} (${accuracy}% accuracy). Moving to next...`);
        setTimeout(() => {
          setItemIndex(safeIndex + 1);
          setUserInput('');
          setStartTime(null);
          setErrors(0);
          setCompletedMessage('');
          inputRef.current?.focus();
        }, 700);
      } else {
        setCompletedMessage(`All items in ${lesson.title} completed (${accuracy}% accuracy)!`);
      }
    }
  };

  // Live metrics
  const elapsedMin = startTime ? Math.max((Date.now() - startTime) / 60000, 1 / 60) : 0;
  const typedWords = userInput.trim().split(/\s+/).filter(Boolean).length;
  const liveWpm = elapsedMin > 0 ? Math.round(typedWords / elapsedMin) : 0;
  let currentMistakes = 0;
  for (let i = 0; i < userInput.length; i++) {
    if (userInput[i] !== targetText[i]) currentMistakes++;
  }
  const liveAccuracy =
    userInput.length > 0
      ? Math.max(0, Math.round(((userInput.length - currentMistakes) / userInput.length) * 100))
      : 100;

  const lessonKeySet = new Set([...lesson.leftKeys, ...lesson.rightKeys]);

  return (
    <div className="space-y-6">
      {/* Row Lesson Selector */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Basic &amp; Learn English Typing Practice
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Step-by-step animated finger placement matching Home, Upper, and Bottom row charts.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-blue-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
              <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
            </button>
          </div>
        </div>

        {/* 3 Row Lessons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {TYPING_ROW_LESSONS.map((l) => {
            const active = l.id === lessonId;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => handleLessonChange(l.id)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  active
                    ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold">{l.shortTitle}</span>
                  <span className={`text-[11px] font-semibold ${active ? 'text-amber-300' : 'text-slate-500'}`}>
                    40 Words · 30 Sentences
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2 text-xs font-mono font-bold">
                  <span className={active ? 'text-blue-300' : 'text-blue-700'}>{l.leftHandLabel}</span>
                  <span className={active ? 'text-slate-500' : 'text-slate-300'}>|</span>
                  <span className={active ? 'text-rose-300' : 'text-rose-700'}>{l.rightHandLabel}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mode Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl overflow-x-auto">
          {[
            { id: 'drill', label: 'Key Drill (Finger Guide)', icon: Keyboard },
            { id: 'words', label: 'Words (1–40)', icon: BookOpen },
            { id: 'sentences', label: 'Sentences (41–70)', icon: CheckCircle },
            { id: 'poster', label: 'View Practice Poster', icon: ImageIcon }
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabChange(item.id as PracticeTab)}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all shrink-0 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Poster View */}
      {tab === 'poster' ? (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">{lesson.title} Worksheet</h3>
              <p className="text-xs text-slate-500">
                Left Hand: <strong className="text-blue-700 font-mono">{lesson.leftHandLabel}</strong> · Right Hand: <strong className="text-rose-700 font-mono">{lesson.rightHandLabel}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleTabChange('drill')}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
            >
              Start Guided Typing
            </button>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex justify-center">
            <img
              src={lesson.posterUrl}
              alt={`${lesson.title} chart`}
              className="w-full max-w-3xl h-auto object-contain"
            />
          </div>
        </div>
      ) : (
        <>
          {/* Step-by-step Finger Guide + Animated Hands */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5">
            {/* Step instruction bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-500">
                  {lesson.title} · Step {activeCharIndex + 1} of {targetText.length}
                  {isDemoPlaying ? ' · Demo Playing' : ''}
                </div>
                <div className="flex items-center flex-wrap gap-2">
                  <span className={`text-sm font-extrabold ${fingerMeta.colorClass}`}>
                    {fingerMeta.hand} Hand ({fingerMeta.handHindi})
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="text-sm font-bold text-slate-900">
                    {fingerMeta.label} <span className="text-slate-500 font-medium">({fingerMeta.hindiLabel})</span>
                  </span>
                  <span className="text-slate-300">→</span>
                  <span className="inline-flex items-center gap-1.5 bg-amber-500 text-white font-mono font-extrabold text-sm px-3 py-1 rounded-lg shadow-sm">
                    Press {fingerGuide.displayKey}
                  </span>
                  {fingerGuide.needsShift && fingerGuide.shiftHand && (
                    <span className="inline-flex items-center bg-slate-900 text-white font-mono font-bold text-xs px-2.5 py-1 rounded-lg">
                      + {fingerGuide.shiftHand} Shift
                    </span>
                  )}
                </div>
              </div>

              {/* Demo Controls */}
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center bg-slate-100 p-1 rounded-lg text-[11px] font-bold">
                  {(['slow', 'normal', 'fast'] as DemoSpeed[]).map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setDemoSpeed(spd)}
                      className={`px-2.5 py-1 rounded-md capitalize transition-colors ${
                        demoSpeed === spd ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {spd}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (isDemoPlaying) {
                      setIsDemoPlaying(false);
                    } else {
                      setDemoIndex(userInput.length >= targetText.length ? 0 : userInput.length);
                      setIsDemoPlaying(true);
                    }
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm ${
                    isDemoPlaying
                      ? 'bg-amber-600 hover:bg-amber-700 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {isDemoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isDemoPlaying ? 'Stop Demo' : 'Play Finger Demo'}</span>
                </button>
              </div>
            </div>

            {/* Typing Display & Input */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="text-xs font-bold text-slate-600">
                  {tab === 'drill'
                    ? `Drill ${safeIndex + 1} / ${currentList.length}`
                    : tab === 'words'
                      ? `Word #${safeIndex + 1} of 40`
                      : `Sentence #${safeIndex + 41} (of 41–70)`}
                </div>
                <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-slate-600">
                  <span>Speed: <strong className="text-blue-700">{liveWpm} WPM</strong></span>
                  <span>Accuracy: <strong className="text-emerald-700">{liveAccuracy}%</strong></span>
                  <span>Errors: <strong className="text-rose-600">{errors}</strong></span>
                </div>
              </div>

              {/* Character Target Strip */}
              <div
                onClick={() => inputRef.current?.focus()}
                className="bg-slate-50 border border-slate-200 rounded-2xl px-5 py-6 text-center font-mono text-2xl sm:text-4xl font-bold tracking-wider select-none cursor-text min-h-[88px] flex flex-wrap items-center justify-center gap-x-0.5 gap-y-2"
              >
                {targetText.split('').map((ch, idx) => {
                  let cls = 'text-slate-400';
                  if (idx < userInput.length) {
                    cls =
                      userInput[idx] === ch
                        ? 'text-emerald-700 bg-emerald-100/80 rounded'
                        : 'text-rose-700 bg-rose-200 rounded underline';
                  } else if (idx === activeCharIndex) {
                    cls = 'text-slate-950 bg-amber-300 rounded px-1 shadow-sm animate-pulse';
                  }
                  return (
                    <span key={idx} className={cls}>
                      {ch === ' ' ? '␣' : ch}
                    </span>
                  );
                })}
              </div>

              {completedMessage && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{completedMessage}</span>
                </div>
              )}

              {/* Input Row */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <input
                  ref={inputRef}
                  type="text"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  value={userInput}
                  onChange={handleInputChange}
                  placeholder={`Type "${targetText}" here...`}
                  className="flex-1 bg-white border-2 border-blue-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-500/10 rounded-xl px-4 py-3 text-base font-mono font-bold text-slate-900 focus:outline-none"
                />
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={safeIndex === 0}
                    onClick={() => handleJumpItem(Math.max(0, safeIndex - 1))}
                    className="px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 text-xs font-bold text-slate-700 flex items-center gap-1"
                    aria-label="Previous item"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetCurrent();
                      inputRef.current?.focus();
                    }}
                    className="px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center gap-1"
                    aria-label="Restart current item"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    disabled={safeIndex + 1 >= currentList.length}
                    onClick={() => handleJumpItem(Math.min(currentList.length - 1, safeIndex + 1))}
                    className="px-3.5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1"
                    aria-label="Next item"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Dual Animated Hands */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <HandDiagram
                hand="Left"
                activeFinger={fingerGuide.fingerId}
                shiftActive={fingerGuide.needsShift && fingerGuide.shiftHand === 'Left'}
                fingerCaps={lesson.fingerCaps}
                activeKeyLabel={fingerGuide.displayKey}
              />
              <HandDiagram
                hand="Right"
                activeFinger={fingerGuide.fingerId}
                shiftActive={fingerGuide.needsShift && fingerGuide.shiftHand === 'Right'}
                fingerCaps={lesson.fingerCaps}
                activeKeyLabel={fingerGuide.displayKey}
              />
            </div>

            {/* On-Screen Interactive QWERTY Keyboard */}
            <div className="bg-slate-100 rounded-2xl p-3 sm:p-4 border border-slate-200 overflow-x-auto">
              <div className="min-w-[540px] space-y-1.5">
                {KEYBOARD_ROWS.map((row, rowIdx) => (
                  <div
                    key={rowIdx}
                    className={`flex items-center justify-center gap-1.5 ${
                      rowIdx === 1 ? 'pl-4' : rowIdx === 2 ? 'pl-8' : ''
                    }`}
                  >
                    {row.map((key) => {
                      const assignedFinger = KEY_TO_FINGER[key];
                      const isLeftKey = assignedFinger?.startsWith('left-');
                      const isInLesson = lessonKeySet.has(key);
                      const isTarget = activeChar.toLowerCase() === key;
                      const isPressed = pressedKey === key;
                      const isWrong = wrongKeyFlash === key;
                      const isHomeBump = key === 'f' || key === 'j';

                      let keyStyle = 'bg-white text-slate-500 border-slate-300';
                      if (isWrong) {
                        keyStyle = 'bg-rose-600 text-white border-rose-700 scale-95';
                      } else if (isTarget) {
                        keyStyle = 'bg-amber-400 text-slate-950 border-amber-600 font-black animate-key-target ring-2 ring-amber-500/40';
                      } else if (isInLesson) {
                        keyStyle = isLeftKey
                          ? 'bg-blue-600 text-white border-blue-700'
                          : 'bg-rose-600 text-white border-rose-700';
                      } else {
                        keyStyle = isLeftKey
                          ? 'bg-blue-50/70 text-blue-700 border-blue-200'
                          : 'bg-rose-50/70 text-rose-700 border-rose-200';
                      }

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => inputRef.current?.focus()}
                          className={`relative h-10 sm:h-11 w-10 sm:w-12 rounded-lg border-b-4 text-xs sm:text-sm font-mono font-bold uppercase flex items-center justify-center transition-all ${keyStyle} ${
                            isPressed ? 'translate-y-0.5 border-b-2' : ''
                          }`}
                        >
                          {key}
                          {isHomeBump && (
                            <span
                              className={`absolute bottom-1 w-3 h-0.5 rounded-full ${
                                isTarget || isInLesson ? 'bg-white/90' : 'bg-slate-400'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}

                {/* Shift & Space Row */}
                <div className="flex items-center justify-center gap-2 pt-1">
                  <div
                    className={`h-10 px-4 rounded-lg border-b-4 text-[11px] font-bold flex items-center justify-center transition-all ${
                      fingerGuide.needsShift && fingerGuide.shiftHand === 'Left'
                        ? 'bg-slate-900 text-white border-slate-950 animate-key-target'
                        : 'bg-white text-slate-500 border-slate-300'
                    }`}
                  >
                    LEFT SHIFT
                  </div>
                  <div
                    className={`h-10 w-56 sm:w-72 rounded-lg border-b-4 text-[11px] font-mono font-bold flex items-center justify-center transition-all ${
                      activeChar === ' '
                        ? 'bg-emerald-500 text-white border-emerald-700 animate-key-target'
                        : 'bg-white text-slate-600 border-slate-300'
                    }`}
                  >
                    SPACE BAR (Thumbs)
                  </div>
                  <div
                    className={`h-10 px-4 rounded-lg border-b-4 text-[11px] font-bold flex items-center justify-center transition-all ${
                      fingerGuide.needsShift && fingerGuide.shiftHand === 'Right'
                        ? 'bg-slate-900 text-white border-slate-950 animate-key-target'
                        : 'bg-white text-slate-500 border-slate-300'
                    }`}
                  >
                    RIGHT SHIFT
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* All Items Quick Picker (Drills / Words 1-40 / Sentences 41-70) */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-slate-900">
                {tab === 'drill'
                  ? `${lesson.title} – Step-by-Step Drills`
                  : tab === 'words'
                    ? `Word Practice (1–40) – ${lesson.title}`
                    : `Sentence Practice (41–70) – ${lesson.title}`}
              </h3>
              <span className="text-xs text-slate-500">Click any item to practice</span>
            </div>

            <div
              className={
                tab === 'words'
                  ? 'grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2'
                  : 'grid grid-cols-1 sm:grid-cols-2 gap-2'
              }
            >
              {currentList.map((entry, idx) => {
                const displayNo = tab === 'sentences' ? idx + 41 : idx + 1;
                const isCurrent = idx === safeIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleJumpItem(idx)}
                    className={`px-3 py-2.5 rounded-xl border text-left text-xs transition-all flex items-center gap-2 ${
                      isCurrent
                        ? 'bg-blue-600 border-blue-700 text-white font-bold shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white hover:border-blue-300 font-medium'
                    }`}
                  >
                    <span className={`font-mono tabular-nums text-[11px] shrink-0 ${isCurrent ? 'text-blue-100' : 'text-slate-400'}`}>
                      {displayNo}.
                    </span>
                    <span className="truncate font-mono">{entry}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
