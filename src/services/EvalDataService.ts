import fs from 'node:fs';
import path from 'node:path';
import type {
  EvalCase,
  GradingResult,
  ComparisonResult,
  AnalysisResult,
  BenchmarkData,
  HistoryData,
  TimingData,
  TraceStep,
} from '../types';

export interface WorkspaceData {
  evals: EvalCase[];
  grading: GradingResult | null;
  comparison: ComparisonResult | null;
  analysis: AnalysisResult | null;
  benchmark: BenchmarkData | null;
  history: HistoryData | null;
  timing: TimingData | null;
  traces: TraceStep[];
}

function readJsonSafe<T>(filePath: string): T | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch (err) {
    console.error(`[EvalDataService] Failed to read ${filePath}:`, err);
    return null;
  }
}

export function loadWorkspace(dirPath: string): WorkspaceData {
  const evalsDir = path.join(dirPath, 'evals');
  const evalsPath = fs.existsSync(path.join(evalsDir, 'evals.json'))
    ? path.join(evalsDir, 'evals.json')
    : path.join(dirPath, 'evals.json');

  return {
    evals: readJsonSafe<EvalCase[]>(evalsPath) ?? [],
    grading: readJsonSafe<GradingResult>(path.join(dirPath, 'grading.json')),
    comparison: readJsonSafe<ComparisonResult>(path.join(dirPath, 'comparison.json')),
    analysis: readJsonSafe<AnalysisResult>(path.join(dirPath, 'analysis.json')),
    benchmark: readJsonSafe<BenchmarkData>(path.join(dirPath, 'benchmark.json')),
    history: readJsonSafe<HistoryData>(path.join(dirPath, 'history.json')),
    timing: readJsonSafe<TimingData>(path.join(dirPath, 'timing.json')),
    traces: readJsonSafe<TraceStep[]>(path.join(dirPath, 'traces.json')) ?? [],
  };
}
