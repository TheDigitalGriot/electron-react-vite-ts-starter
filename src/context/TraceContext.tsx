import { createContext, useContext, useReducer, useEffect, useRef, useCallback, type ReactNode, type Dispatch } from 'react';
import { useData } from './DataContext';
import type { TraceStep } from '../types';

interface TraceState {
  steps: TraceStep[];
  playhead: number;
  playing: boolean;
  speed: number;
  maxTime: number;
  selectedStep: TraceStep | null;
}

type TraceAction =
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'RESET' }
  | { type: 'SKIP_TO_END' }
  | { type: 'SET_SPEED'; speed: number }
  | { type: 'SET_PLAYHEAD'; time: number }
  | { type: 'SELECT_STEP'; step: TraceStep }
  | { type: 'TICK' };

function computeMaxTime(steps: TraceStep[]): number {
  return Math.max(...steps.map(s => s.time + s.duration));
}

const defaultInitialState: TraceState = {
  steps: [],
  playhead: 0,
  playing: false,
  speed: 1,
  maxTime: 0,
  selectedStep: null,
};

function traceReducer(state: TraceState, action: TraceAction): TraceState {
  switch (action.type) {
    case 'PLAY':
      return { ...state, playing: true };
    case 'PAUSE':
      return { ...state, playing: false };
    case 'RESET':
      return { ...state, playhead: 0, playing: false };
    case 'SKIP_TO_END':
      return { ...state, playhead: state.maxTime, playing: false };
    case 'SET_SPEED':
      return { ...state, speed: action.speed };
    case 'SET_PLAYHEAD':
      return { ...state, playhead: action.time, playing: false };
    case 'SELECT_STEP':
      return { ...state, selectedStep: action.step };
    case 'TICK': {
      const next = state.playhead + 0.1 * state.speed;
      if (next >= state.maxTime) {
        return { ...state, playhead: state.maxTime, playing: false };
      }
      return { ...state, playhead: next };
    }
    default:
      return state;
  }
}

const TraceContext = createContext<TraceState>(defaultInitialState);
const TraceDispatchContext = createContext<Dispatch<TraceAction>>(() => {});

export function TraceProvider({ children }: { children: ReactNode }) {
  const { traces } = useData();
  const mt = traces.length > 0 ? computeMaxTime(traces) : 0;
  const [state, dispatch] = useReducer(traceReducer, {
    ...defaultInitialState,
    steps: traces,
    maxTime: mt,
  });
  const intervalRef = useRef<number | null>(null);

  const tick = useCallback(() => dispatch({ type: 'TICK' }), []);

  useEffect(() => {
    if (state.playing) {
      intervalRef.current = window.setInterval(tick, 100);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [state.playing, tick]);

  return (
    <TraceContext.Provider value={state}>
      <TraceDispatchContext.Provider value={dispatch}>
        {children}
      </TraceDispatchContext.Provider>
    </TraceContext.Provider>
  );
}

export function useTrace() {
  return useContext(TraceContext);
}

export function useTraceDispatch() {
  return useContext(TraceDispatchContext);
}

export function useActiveSteps() {
  const { steps, playhead } = useTrace();
  return steps.filter(s => s.time <= playhead);
}

export function useRunningSteps() {
  const { steps, playhead } = useTrace();
  return steps.filter(s => s.time <= playhead && s.time + s.duration > playhead);
}
