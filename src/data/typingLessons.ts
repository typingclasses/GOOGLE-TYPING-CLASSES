export type RowLessonId = 'home' | 'upper' | 'bottom';

export type FingerId =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'left-thumb'
  | 'right-thumb'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky';

export interface FingerInfo {
  id: FingerId;
  hand: 'Left' | 'Right';
  handHindi: string;
  label: string;
  hindiLabel: string;
  colorClass: string;
  fill: string;
  stroke: string;
  badgeBg: string;
}

export const FINGER_INFO: Record<FingerId, FingerInfo> = {
  'left-pinky': {
    id: 'left-pinky',
    hand: 'Left',
    handHindi: 'Baya Haath',
    label: 'Left Little (Pinky)',
    hindiLabel: 'Chhoti Ungli',
    colorClass: 'text-blue-700',
    fill: '#1d4ed8',
    stroke: '#1e3a8a',
    badgeBg: 'bg-blue-600'
  },
  'left-ring': {
    id: 'left-ring',
    hand: 'Left',
    handHindi: 'Baya Haath',
    label: 'Left Ring Finger',
    hindiLabel: 'Anamika Ungli',
    colorClass: 'text-blue-700',
    fill: '#2563eb',
    stroke: '#1e40af',
    badgeBg: 'bg-blue-600'
  },
  'left-middle': {
    id: 'left-middle',
    hand: 'Left',
    handHindi: 'Baya Haath',
    label: 'Left Middle Finger',
    hindiLabel: 'Madhyama Ungli',
    colorClass: 'text-blue-700',
    fill: '#3b82f6',
    stroke: '#1d4ed8',
    badgeBg: 'bg-blue-600'
  },
  'left-index': {
    id: 'left-index',
    hand: 'Left',
    handHindi: 'Baya Haath',
    label: 'Left Index Finger',
    hindiLabel: 'Tarjani Ungli',
    colorClass: 'text-blue-700',
    fill: '#0284c7',
    stroke: '#075985',
    badgeBg: 'bg-blue-600'
  },
  'left-thumb': {
    id: 'left-thumb',
    hand: 'Left',
    handHindi: 'Baya Haath',
    label: 'Left Thumb (Space)',
    hindiLabel: 'Angootha (Space)',
    colorClass: 'text-emerald-700',
    fill: '#059669',
    stroke: '#065f46',
    badgeBg: 'bg-emerald-600'
  },
  'right-thumb': {
    id: 'right-thumb',
    hand: 'Right',
    handHindi: 'Daya Haath',
    label: 'Right Thumb (Space)',
    hindiLabel: 'Angootha (Space)',
    colorClass: 'text-emerald-700',
    fill: '#059669',
    stroke: '#065f46',
    badgeBg: 'bg-emerald-600'
  },
  'right-index': {
    id: 'right-index',
    hand: 'Right',
    handHindi: 'Daya Haath',
    label: 'Right Index Finger',
    hindiLabel: 'Tarjani Ungli',
    colorClass: 'text-rose-700',
    fill: '#e11d48',
    stroke: '#9f1239',
    badgeBg: 'bg-rose-600'
  },
  'right-middle': {
    id: 'right-middle',
    hand: 'Right',
    handHindi: 'Daya Haath',
    label: 'Right Middle Finger',
    hindiLabel: 'Madhyama Ungli',
    colorClass: 'text-rose-700',
    fill: '#f43f5e',
    stroke: '#be123c',
    badgeBg: 'bg-rose-600'
  },
  'right-ring': {
    id: 'right-ring',
    hand: 'Right',
    handHindi: 'Daya Haath',
    label: 'Right Ring Finger',
    hindiLabel: 'Anamika Ungli',
    colorClass: 'text-rose-700',
    fill: '#db2777',
    stroke: '#9d174d',
    badgeBg: 'bg-rose-600'
  },
  'right-pinky': {
    id: 'right-pinky',
    hand: 'Right',
    handHindi: 'Daya Haath',
    label: 'Right Little (Pinky)',
    hindiLabel: 'Chhoti Ungli',
    colorClass: 'text-rose-700',
    fill: '#be185d',
    stroke: '#831843',
    badgeBg: 'bg-rose-600'
  }
};

// Exact mapping matching the institute's 3 typing practice posters
export const KEY_TO_FINGER: Record<string, FingerId> = {
  // Home Row: Left (a s d f g) | Right (h j k l ;)
  a: 'left-pinky',
  s: 'left-ring',
  d: 'left-middle',
  f: 'left-index',
  g: 'left-index',
  h: 'right-index',
  j: 'right-index',
  k: 'right-middle',
  l: 'right-ring',
  ';': 'right-pinky',
  "'": 'right-pinky',

  // Upper Row: Left (Q W E R T) | Right (Y U I O P)
  q: 'left-pinky',
  w: 'left-ring',
  e: 'left-middle',
  r: 'left-index',
  t: 'left-index',
  y: 'right-index',
  u: 'right-index',
  i: 'right-middle',
  o: 'right-ring',
  p: 'right-pinky',

  // Bottom Row: Left (Z X C V) | Right (B N M , .)
  z: 'left-pinky',
  x: 'left-ring',
  c: 'left-middle',
  v: 'left-index',
  b: 'right-index',
  n: 'right-index',
  m: 'right-index',
  ',': 'right-middle',
  '.': 'right-ring',
  '/': 'right-pinky',

  // Spacebar
  ' ': 'right-thumb'
};

export interface RowLesson {
  id: RowLessonId;
  title: string;
  shortTitle: string;
  subtitle: string;
  leftHandLabel: string;
  rightHandLabel: string;
  leftKeys: string[];
  rightKeys: string[];
  posterUrl: string;
  fingerCaps: Partial<Record<FingerId, string>>;
  drillSequence: string[];
  words: string[];
  sentences: string[];
}

export const TYPING_ROW_LESSONS: RowLesson[] = [
  {
    id: 'home',
    title: 'Home Row Practice',
    shortTitle: '1. Home Row',
    subtitle: 'Use only: a s d f g  |  ; l k j h',
    leftHandLabel: 'a s d f g',
    rightHandLabel: '; l k j h',
    leftKeys: ['a', 's', 'd', 'f', 'g'],
    rightKeys: [';', 'l', 'k', 'j', 'h'],
    posterUrl: '/assets/aistudio/English_Typing_Practice_Worksheet_92f6f21b.png',
    fingerCaps: {
      'left-pinky': 'A',
      'left-ring': 'S',
      'left-middle': 'D',
      'left-index': 'F / G',
      'right-index': 'H / J',
      'right-middle': 'K',
      'right-ring': 'L',
      'right-pinky': ';'
    },
    drillSequence: [
      'asdfg ;lkjh asdfg ;lkjh',
      'asdf ;lkj gfds hjkl',
      'aa ss dd ff gg hh jj kk ll ;;',
      'ask dad had sad gas fad',
      'fghj dfjk salk aglh'
    ],
    words: [
      'ask', 'dad', 'had', 'sad', 'gas', 'fad', 'hag', 'sag', 'all', 'ask',
      'lad', 'lag', 'sal', 'salad', 'flag', 'glass', 'flash', 'shall', 'dash', 'half',
      'hall', 'fall', 'hash', 'lash', 'gala', 'alas', 'adds', 'asks', 'dads', 'hags',
      'lags', 'sags', 'falls', 'flask', 'flags', 'gals', 'glad', 'shall', 'dash', 'hall'
    ],
    sentences: [
      'A sad lad has a flag.',
      'A glad dad has a glass.',
      'Dad has a salad.',
      'A lad shall fall.',
      'A gal has a flag.',
      'A sad gal has a salad.',
      'Dad asks a lad.',
      'A glad gal has a glass.',
      'A lad has a dash.',
      'A dad has a flash.',
      'A glass has a flag.',
      'A lad asks a dad.',
      'A sad dad has a hall.',
      'A gal has a flash.',
      'A glad lad has a glass.',
      'A lad shall have a salad.',
      'Dad asks a gal.',
      'A sad gal has a flag.',
      'A glad dad has a hall.',
      'A lad has a glass.',
      'A dad has a dash.',
      'A gal asks a lad.',
      'A sad lad has a glass.',
      'A glad gal has a flag.',
      'A lad fall in a hall.',
      'Dad has a bad dash.',
      'A gal has a glass.',
      'A lad asks a dad again.',
      'A glad dad has a flash.',
      'A sad gal has a salad.'
    ]
  },
  {
    id: 'upper',
    title: 'Upper Row Practice',
    shortTitle: '2. Upper Row',
    subtitle: 'Use only: Q W E R T  |  P O I U Y',
    leftHandLabel: 'Q W E R T',
    rightHandLabel: 'P O I U Y',
    leftKeys: ['q', 'w', 'e', 'r', 't'],
    rightKeys: ['p', 'o', 'i', 'u', 'y'],
    posterUrl: '/assets/aistudio/English_Typing_Practice_Poster_4fe0cb63.png',
    fingerCaps: {
      'left-pinky': 'Q',
      'left-ring': 'W',
      'left-middle': 'E',
      'left-index': 'R / T',
      'right-index': 'Y / U',
      'right-middle': 'I',
      'right-ring': 'O',
      'right-pinky': 'P'
    },
    drillSequence: [
      'qwert poiuy qwert poiuy',
      'qwer poiu trew yuiop',
      'qq ww ee rr tt yy uu ii oo pp',
      'we wet wit it to too top pot',
      'try toy you our out owe eye'
    ],
    words: [
      'we', 'wet', 'wit', 'it', 'to', 'too', 'top', 'pot', 'pet', 'put',
      'pit', 'tip', 'tie', 'pie', 'rip', 'row', 'tow', 'try', 'toy', 'you',
      'our', 'out', 'owe', 'eye', 'yep', 'yep', 'pew', 'poet', 'pour', 'pure',
      'wire', 'tire', 'tier', 'ripe', 'riot', 'trip', 'type', 'wipe', 'power', 'write'
    ],
    sentences: [
      'We try.',
      'You try.',
      'We write.',
      'You write.',
      'We type.',
      'You type.',
      'We pour water.',
      'You pour water.',
      'We wipe it.',
      'You wipe it.',
      'We tie it.',
      'You tie it.',
      'We owe you.',
      'You owe it.',
      'We put it.',
      'You put it.',
      'We tip it.',
      'You tip it.',
      'We row.',
      'You row.',
      'We try to write.',
      'You try to type.',
      'We write it.',
      'You write it.',
      'We put it up.',
      'You put it up.',
      'We wipe your eye.',
      'You wipe your eye.',
      'We power it.',
      'You power it.'
    ]
  },
  {
    id: 'bottom',
    title: 'Bottom Row Practice',
    shortTitle: '3. Bottom Row',
    subtitle: 'Use only: Z X C V  |  . , M N B',
    leftHandLabel: 'Z X C V',
    rightHandLabel: '. , M N B',
    leftKeys: ['z', 'x', 'c', 'v'],
    rightKeys: ['.', ',', 'm', 'n', 'b'],
    posterUrl: '/assets/aistudio/English_Typing_Practice_Poster__1__2368110f.png',
    fingerCaps: {
      'left-pinky': 'Z',
      'left-ring': 'X',
      'left-middle': 'C',
      'left-index': 'V',
      'right-index': 'B / N / M',
      'right-middle': ',',
      'right-ring': '.',
      'right-pinky': '/'
    },
    drillSequence: [
      'zxcv .,mnb zxcv .,mnb',
      'zz xx cc vv bb nn mm ,, ..',
      'zxcv bnm,. vcxz .,mnb',
      'van cab can man ban nab cam',
      'max mix box mob mom zoom'
    ],
    words: [
      'z', 'x', 'c', 'v', 'b', 'n', 'm', 'van', 'cab', 'can',
      'man', 'ban', 'nab', 'cam', 'max', 'mix', 'box', 'mob', 'mom', 'bom',
      'viz', 'nix', 'vim', 'bin', 'min', 'nib', 'vim', 'zinc', 'zen', 'vex',
      'vox', 'con', 'cov', 'nov', 'comma', 'bacon', 'cabin', 'comic', 'venom', 'zoom'
    ],
    sentences: [
      'van cab',
      'man can',
      'mom can',
      'max mix',
      'box van',
      'cab man',
      'mom box',
      'mix box',
      'can mix',
      'van max',
      'man mix',
      'cab max',
      'box cab',
      'mom mix',
      'van mom',
      'max can',
      'mix man',
      'cab mom',
      'box man',
      'van mix',
      'man can mix',
      'mom can mix',
      'max can mix',
      'van cab max',
      'man box mix',
      'mom cab max',
      'van man cab',
      'box van mix',
      'max mom can',
      'cab man mix'
    ]
  }
];

export const KEYBOARD_ROWS: string[][] = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
];

export function getFingerGuideForChar(char: string): {
  fingerId: FingerId;
  needsShift: boolean;
  shiftHand: 'Left' | 'Right' | null;
  displayKey: string;
} {
  if (!char || char === ' ') {
    return {
      fingerId: 'right-thumb',
      needsShift: false,
      shiftHand: null,
      displayKey: 'SPACE'
    };
  }
  const lower = char.toLowerCase();
  const isUpper = char !== lower && /[A-Z]/.test(char);
  const fingerId = KEY_TO_FINGER[lower] || 'right-index';
  const shiftHand = isUpper ? (fingerId.startsWith('left-') ? 'Right' : 'Left') : null;
  return {
    fingerId,
    needsShift: isUpper,
    shiftHand,
    displayKey: char === ' ' ? 'SPACE' : char.toUpperCase()
  };
}
