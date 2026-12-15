export type RankTier =
  | 'enlisted'
  | 'sergeant'
  | 'junior_officer'
  | 'senior_officer'
  | 'general';

export type BloomLevel =
  | 'Remember'
  | 'Understand'
  | 'Apply'
  | 'Analyze'
  | 'Evaluate'
  | 'Create';

export interface PoliceRank {
  id: string;
  order: number;
  englishTitle: string;
  uzbekTitle: string;
  tier: RankTier;
  tierLabel: string;
  starsCount: number;
  starSize: 'none' | 'small' | 'medium' | 'large';
  stripesCount: number; // Longitudinal stripes: 0 = NCO/Enlisted, 1 = Junior Officer, 2 = Senior Officer
  chevronBars: number; // Transverse NCO bars: 0, 2, 3, or 4 (broad bar)
  boardBaseColor: 'navy' | 'ceremonial' | 'white';
  pipingColor: 'crimson' | 'gold';
  phonetic: string;
  commandScope: string;
  b1Sentence: string;
  uniformNote: string;
}

export interface UniformItem {
  id: string;
  name: string;
  uzbekTerm: string;
  category: 'Headgear' | 'Torso & Coat' | 'Insignia' | 'Equipment';
  description: string;
  inspectionRule: string;
  b1Collocation: string;
  hotspotX: number; // Percentage 0-100 on uniform SVG
  hotspotY: number; // Percentage 0-100 on uniform SVG
}

export interface PracticeQuestion {
  id: string;
  type: 'multiple_choice' | 'visual_rank' | 'sentence_build';
  prompt: string;
  rankIdForVisual?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PairDiscussionPrompt {
  id: string;
  mode: 'Pair Roleplay' | 'Small Group Debate' | '30-Second Briefing';
  bloomLevel: BloomLevel;
  title: string;
  scenario: string;
  guidingQuestions: string[];
  targetVocabulary: string[];
}

export interface CaseStudy {
  title: string;
  context: string;
  dilemma: string;
  bloomTasks: {
    level: BloomLevel;
    question: string;
    modelKeyPoints: string[];
  }[];
}

export interface TopicStep {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  bloomLevel: BloomLevel;
  estimatedMinutes: number;
  maxXp: number;
  objectives: string[];
  focusRankIds: string[];
  vocabulary: {
    term: string;
    uzbek: string;
    partOfSpeech: string;
    definition: string;
    example: string;
  }[];
  practiceItems: PracticeQuestion[];
  testQuestions: PracticeQuestion[];
  pairPrompts: PairDiscussionPrompt[];
  caseStudy: CaseStudy;
}

export interface AcademicSource {
  id: string;
  citation: string;
  publisher: string;
  year: string;
  category: 'Legislation' | 'Methodology' | 'Terminology';
}

export interface StepCompletionRecord {
  completed: boolean;
  stars: number; // 0..3
  bestScorePercent: number;
  xpEarned: number;
  completedTabs: ('lesson' | 'practice' | 'game' | 'test')[];
  lastVisitedAt: string;
}

export interface ArenaMatchRecord {
  id: string;
  date: string;
  gameTitle: string;
  mode: 'Split-Screen Duel' | 'Turn-Based Teams';
  winnerName: string;
  teamAScore: number;
  teamBScore: number;
}

export interface UserProgressState {
  cadetGroupName: string;
  theme: 'light' | 'dark';
  projectorMode: boolean;
  steps: Record<string, StepCompletionRecord>;
  completedDiscussionIds: string[];
  arenaHistory: ArenaMatchRecord[];
}
