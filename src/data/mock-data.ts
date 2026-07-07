import type { Skill, EvalCase, TraceStep, BenchmarkData, LiveFeedEvent } from '../types';

export const SKILLS_DATA: Skill[] = [
  { name: 'prism-research', type: 'capability', passRate: 0.85, evals: 6, lastRun: '2h ago', delta: +0.20, tokens: 84852 },
  { name: 'prism-spectrum', type: 'capability', passRate: 0.78, evals: 8, lastRun: '2h ago', delta: +0.13, tokens: 112340 },
  { name: 'prism-plan', type: 'capability', passRate: 0.90, evals: 4, lastRun: '5h ago', delta: +0.05, tokens: 45200 },
  { name: 'prism-debug', type: 'capability', passRate: 0.72, evals: 5, lastRun: '5h ago', delta: -0.03, tokens: 98400 },
  { name: 'prism-verify', type: 'capability', passRate: 0.67, evals: 3, lastRun: '1d ago', delta: +0.17, tokens: 67300 },
  { name: 'prism', type: 'preference', passRate: 0.95, evals: 4, lastRun: '2h ago', delta: 0, tokens: 32100 },
  { name: 'prism-implement', type: 'preference', passRate: 0.88, evals: 6, lastRun: '5h ago', delta: +0.08, tokens: 78900 },
  { name: 'prism-iterate', type: 'preference', passRate: 0.92, evals: 3, lastRun: '1d ago', delta: +0.02, tokens: 41200 },
  { name: 'prism-validate', type: 'preference', passRate: 0.85, evals: 5, lastRun: '1d ago', delta: +0.10, tokens: 56700 },
  { name: 'prism-release', type: 'preference', passRate: 0.80, evals: 4, lastRun: '2d ago', delta: +0.15, tokens: 39800 },
  { name: 'prism-prd', type: 'preference', passRate: 0.93, evals: 3, lastRun: '3d ago', delta: 0, tokens: 28400 },
  { name: 'prism-visual-docs', type: 'preference', passRate: 0.87, evals: 2, lastRun: '3d ago', delta: +0.07, tokens: 35600 },
  { name: 'prism-docs-update', type: 'preference', passRate: 0.90, evals: 2, lastRun: '4d ago', delta: +0.05, tokens: 22100 },
];

export const EVAL_CASES: EvalCase[] = [
  {
    id: 1, skill: 'prism-research', prompt: 'Research the authentication module and document how it works',
    expectations: [
      { text: 'Covers all auth-related files', passed: true, evidence: 'Found 12/12 auth files' },
      { text: 'Includes file:line references', passed: true, evidence: '43 file:line refs in output' },
      { text: 'No improvement suggestions (documentarian)', passed: false, evidence: "Line 47: 'Consider refactoring...'" },
      { text: 'Follows YYYY-MM-DD-topic.md naming', passed: true, evidence: '2026-03-06-auth-module.md' },
    ],
    withSkillScore: 4.2, oldSkillScore: 3.1, withoutSkillScore: 2.4,
    comparatorWinner: 'with_skill', tokens: { withSkill: 84852, oldSkill: 91200, withoutSkill: 62100 },
    time: { withSkill: 23.3, oldSkill: 28.7, withoutSkill: 18.2 },
  },
  {
    id: 2, skill: 'prism-research', prompt: 'Research the API layer using graph-first strategy',
    expectations: [
      { text: 'Calls search_graph before Grep/Glob', passed: true, evidence: 'search_graph at step 2, grep at step 7' },
      { text: 'Spawns graph-navigator agent', passed: true, evidence: 'graph-navigator spawned at t=1.2s' },
      { text: 'References structural relationships', passed: true, evidence: '12 call-path references' },
      { text: 'Reports token usage', passed: true, evidence: 'Token summary in footer' },
    ],
    withSkillScore: 4.8, oldSkillScore: 2.9, withoutSkillScore: 1.8,
    comparatorWinner: 'with_skill', tokens: { withSkill: 76200, oldSkill: 105400, withoutSkill: 48900 },
    time: { withSkill: 19.8, oldSkill: 34.2, withoutSkill: 14.1 },
  },
  {
    id: 3, skill: 'prism-spectrum', prompt: 'Execute story S-042 with epic context extraction',
    expectations: [
      { text: 'Extracts epic context before starting', passed: true, evidence: 'Epic E-12 context loaded' },
      { text: 'Fresh context per iteration', passed: true, evidence: '3 iterations, 0 cross-contamination' },
      { text: 'Graph verification on completion', passed: false, evidence: 'No graph verification step found' },
      { text: 'Debug integration on failure', passed: true, evidence: 'Debug agent spawned after iteration 2 failure' },
    ],
    withSkillScore: 3.8, oldSkillScore: 3.5, withoutSkillScore: 1.2,
    comparatorWinner: 'with_skill', tokens: { withSkill: 112340, oldSkill: 98700, withoutSkill: 72400 },
    time: { withSkill: 45.6, oldSkill: 41.2, withoutSkill: 28.9 },
  },
  {
    id: 4, skill: 'prism-plan', prompt: 'Create implementation plan for new MCP integration',
    expectations: [
      { text: 'Interactive iteration (asks before finalizing)', passed: true, evidence: '2 confirmation prompts' },
      { text: 'Vertical slice decomposition', passed: true, evidence: '6 focused slices identified' },
      { text: 'Estimates per slice', passed: true, evidence: 'Token + time estimates for each' },
      { text: 'Dependencies mapped', passed: true, evidence: 'Dependency DAG in plan' },
    ],
    withSkillScore: 4.6, oldSkillScore: 4.1, withoutSkillScore: 3.2,
    comparatorWinner: 'with_skill', tokens: { withSkill: 45200, oldSkill: 52100, withoutSkill: 38900 },
    time: { withSkill: 12.4, oldSkill: 15.8, withoutSkill: 9.7 },
  },
  {
    id: 5, skill: 'prism-debug', prompt: 'Debug failing test in middleware pipeline',
    expectations: [
      { text: 'Parallel investigator pattern used', passed: true, evidence: 'log/state/git agents spawned' },
      { text: 'Log agent finds error source', passed: true, evidence: 'Error traced to line 142' },
      { text: 'State agent captures reproduction', passed: false, evidence: 'State snapshot incomplete' },
      { text: 'Consolidated diagnosis', passed: true, evidence: 'Root cause + fix suggestion' },
    ],
    withSkillScore: 3.9, oldSkillScore: 3.4, withoutSkillScore: 2.1,
    comparatorWinner: 'with_skill', tokens: { withSkill: 98400, oldSkill: 87600, withoutSkill: 54200 },
    time: { withSkill: 31.2, oldSkill: 29.8, withoutSkill: 19.4 },
  },
];

export const AGENT_TRACE_STEPS: TraceStep[] = [
  { id: 1, agent: 'Orchestrator', action: 'Spawn eval subagents', status: 'complete', time: 0, duration: 0.5, tools: ['SubprocessManager.spawn'], color: '#4A9EFF' },
  { id: 2, agent: 'with_skill', action: 'Load v2.4.9 SKILL.md', status: 'complete', time: 0.5, duration: 1.2, tools: ['FileSystem.read', 'Context.inject'], color: '#2DD4BF' },
  { id: 3, agent: 'old_skill', action: 'Load v2.4.8 SKILL.md', status: 'complete', time: 0.5, duration: 1.0, tools: ['FileSystem.read', 'Context.inject'], color: '#FBB040' },
  { id: 4, agent: 'with_skill', action: 'Execute eval prompt', status: 'complete', time: 1.7, duration: 18.2, tools: ['search_graph', 'Grep', 'Glob', 'Read', 'Write'], color: '#2DD4BF' },
  { id: 5, agent: 'old_skill', action: 'Execute eval prompt', status: 'complete', time: 1.5, duration: 22.4, tools: ['Grep', 'Glob', 'Read', 'Write'], color: '#FBB040' },
  { id: 6, agent: 'with_skill', action: 'Output generated', status: 'complete', time: 19.9, duration: 0.3, tools: ['FileSystem.write'], color: '#2DD4BF' },
  { id: 7, agent: 'old_skill', action: 'Output generated', status: 'complete', time: 23.9, duration: 0.3, tools: ['FileSystem.write'], color: '#FBB040' },
  { id: 8, agent: 'Grader', action: 'Grade expectations', status: 'complete', time: 24.2, duration: 4.8, tools: ['OutputAnalyzer', 'ExpectationMatcher'], color: '#4ADE80' },
  { id: 9, agent: 'Comparator', action: 'Blind A/B comparison', status: 'complete', time: 29.0, duration: 3.2, tools: ['BlindSelector', 'RubricScorer'], color: '#4ADE80' },
  { id: 10, agent: 'Analyzer', action: 'Unblind + explain', status: 'complete', time: 32.2, duration: 2.5, tools: ['Unblinder', 'StrengthExtractor'], color: '#4A9EFF' },
  { id: 11, agent: 'Aggregator', action: 'Compute benchmark stats', status: 'complete', time: 34.7, duration: 0.8, tools: ['StatisticsEngine', 'DeltaCalculator'], color: '#4A9EFF' },
];

export const BENCHMARK_DATA: BenchmarkData = {
  current: { version: 'v2.4.9', passRate: 0.85, meanTokens: 72841, stdTokens: 18420, meanTime: 24.6, stdTime: 8.3 },
  baseline: { version: 'v2.4.8', passRate: 0.65, meanTokens: 83740, stdTokens: 21300, meanTime: 29.1, stdTime: 9.7 },
  withoutSkill: { version: 'No Skill', passRate: 0.38, meanTokens: 52100, stdTokens: 14200, meanTime: 16.8, stdTime: 5.2 },
  history: [
    { version: 'v2.4.5', passRate: 0.45 },
    { version: 'v2.4.6', passRate: 0.52 },
    { version: 'v2.4.7', passRate: 0.58 },
    { version: 'v2.4.8', passRate: 0.65 },
    { version: 'v2.4.9', passRate: 0.85 },
  ],
};

export const LIVE_FEED: LiveFeedEvent[] = [
  { time: '14:23:08', type: 'EVAL', action: 'prism-research eval #2 completed', status: 'pass', agent: 'Grader' },
  { time: '14:22:51', type: 'TOOL', action: "search_graph('auth module')", status: 'ok', agent: 'with_skill' },
  { time: '14:22:47', type: 'SPAWN', action: 'Subagent with_skill started', status: 'ok', agent: 'Orchestrator' },
  { time: '14:22:47', type: 'SPAWN', action: 'Subagent old_skill started', status: 'ok', agent: 'Orchestrator' },
  { time: '14:22:45', type: 'EVAL', action: 'Starting eval case #2 for prism-research', status: 'run', agent: 'Orchestrator' },
  { time: '14:20:12', type: 'BENCH', action: 'Benchmark aggregation complete — v2.4.9 wins', status: 'pass', agent: 'Aggregator' },
  { time: '14:19:58', type: 'COMPARE', action: 'Blind A/B: Output A selected (with_skill)', status: 'pass', agent: 'Comparator' },
  { time: '14:18:30', type: 'GRADE', action: 'Expectations 3/4 passed for eval #1', status: 'warn', agent: 'Grader' },
];
