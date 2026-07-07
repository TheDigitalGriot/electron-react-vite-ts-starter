export type SkillType = 'capability' | 'preference';

export interface Skill {
  name: string;
  type: SkillType;
  passRate: number;
  evals: number;
  lastRun: string;
  delta: number;
  tokens: number;
}

export interface Expectation {
  text: string;
  passed: boolean;
  evidence: string;
}

export interface EvalCase {
  id: number;
  skill: string;
  prompt: string;
  expectations: Expectation[];
  withSkillScore: number;
  oldSkillScore: number;
  withoutSkillScore: number;
  comparatorWinner: string;
  tokens: { withSkill: number; oldSkill: number; withoutSkill: number };
  time: { withSkill: number; oldSkill: number; withoutSkill: number };
}

export interface GradingResult {
  expectations: Expectation[];
  summary: string;
  executionMetrics: { tokens: number; duration: number };
}

export interface ComparisonResult {
  winner: string;
  reasoning: string;
  rubric: {
    A: { content: number; structure: number; scores: number };
    B: { content: number; structure: number; scores: number };
  };
}

export interface AnalysisResult {
  comparisonSummary: string;
  winnerStrengths: string[];
  loserWeaknesses: string[];
  improvementSuggestions: string[];
}

export interface BenchmarkVersion {
  version: string;
  passRate: number;
  meanTokens: number;
  stdTokens: number;
  meanTime: number;
  stdTime: number;
}

export interface BenchmarkData {
  current: BenchmarkVersion;
  baseline: BenchmarkVersion;
  withoutSkill: BenchmarkVersion;
  history: { version: string; passRate: number }[];
}

export interface HistoryData {
  startedAt: string;
  skillName: string;
  currentBest: string;
  iterations: { version: string; passRate: number }[];
}

export interface TimingData {
  totalTokens: number;
  durationMs: number;
  totalDurationSeconds: number;
}

export interface TraceStep {
  id: number;
  agent: string;
  action: string;
  status: 'complete' | 'running' | 'pending';
  time: number;
  duration: number;
  tools: string[];
  color: string;
}

export interface LiveFeedEvent {
  time: string;
  type: 'EVAL' | 'TOOL' | 'SPAWN' | 'BENCH' | 'COMPARE' | 'GRADE';
  action: string;
  status: 'pass' | 'ok' | 'run' | 'warn' | 'fail';
  agent: string;
}

export type ScreenId = 'mission-control' | 'eval-explorer' | 'agent-traces' | 'benchmarks' | 'skill-graph';
