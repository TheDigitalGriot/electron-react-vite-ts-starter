import { createContext, useContext, useReducer, useCallback, type ReactNode, type Dispatch } from 'react';
import type { EvalCase, BenchmarkData, HistoryData, TraceStep, Skill } from '../types';
import {
  SKILLS_DATA,
  EVAL_CASES,
  BENCHMARK_DATA,
  AGENT_TRACE_STEPS,
  LIVE_FEED,
} from '../data/mock-data';
import type { LiveFeedEvent } from '../types';

interface DataState {
  loaded: boolean;
  loading: boolean;
  workspacePath: string | null;
  evals: EvalCase[];
  skills: Skill[];
  benchmark: BenchmarkData;
  history: { version: string; passRate: number }[];
  traces: TraceStep[];
  liveFeed: LiveFeedEvent[];
  error: string | null;
}

type DataAction =
  | { type: 'SET_WORKSPACE'; path: string }
  | {
      type: 'LOAD_SUCCESS';
      evals: EvalCase[];
      benchmark: BenchmarkData | null;
      history: { version: string; passRate: number }[];
      traces: TraceStep[];
    }
  | { type: 'LOAD_ERROR'; error: string }
  | { type: 'LOADING' };

const initialState: DataState = {
  loaded: false,
  loading: false,
  workspacePath: null,
  evals: EVAL_CASES,
  skills: SKILLS_DATA,
  benchmark: BENCHMARK_DATA,
  history: BENCHMARK_DATA.history,
  traces: AGENT_TRACE_STEPS,
  liveFeed: LIVE_FEED,
  error: null,
};

function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'SET_WORKSPACE':
      return { ...state, workspacePath: action.path, error: null };
    case 'LOADING':
      return { ...state, loading: true };
    case 'LOAD_SUCCESS':
      return {
        ...state,
        loaded: true,
        loading: false,
        evals: action.evals.length > 0 ? action.evals : state.evals,
        benchmark: action.benchmark ?? state.benchmark,
        history: action.history.length > 0 ? action.history : state.history,
        traces: action.traces.length > 0 ? action.traces : state.traces,
        error: null,
      };
    case 'LOAD_ERROR':
      return { ...state, loading: false, error: action.error };
    default:
      return state;
  }
}

const DataContext = createContext<DataState>(initialState);
const DataDispatchContext = createContext<Dispatch<DataAction>>(() => {});

export function DataProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  const loadWorkspace = useCallback(async (dirPath: string) => {
    dispatch({ type: 'SET_WORKSPACE', path: dirPath });
    dispatch({ type: 'LOADING' });
    try {
      const result = await window.evalAPI.invoke('eval:loadWorkspace', dirPath) as {
        evals: EvalCase[];
        benchmark: BenchmarkData | null;
        history: { version: string; passRate: number }[];
        traces: TraceStep[];
      };
      dispatch({
        type: 'LOAD_SUCCESS',
        evals: result.evals ?? [],
        benchmark: result.benchmark,
        history: result.history ?? [],
        traces: result.traces ?? [],
      });
    } catch (err) {
      dispatch({ type: 'LOAD_ERROR', error: String(err) });
    }
  }, []);

  return (
    <DataContext.Provider value={state}>
      <DataDispatchContext.Provider value={dispatch}>
        <DataLoadContext.Provider value={loadWorkspace}>
          {children}
        </DataLoadContext.Provider>
      </DataDispatchContext.Provider>
    </DataContext.Provider>
  );
}

const DataLoadContext = createContext<(dirPath: string) => Promise<void>>(async () => {});

export function useData() {
  return useContext(DataContext);
}

export function useDataDispatch() {
  return useContext(DataDispatchContext);
}

export function useLoadWorkspace() {
  return useContext(DataLoadContext);
}
