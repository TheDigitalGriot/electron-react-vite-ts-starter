import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react';
import { useData } from './DataContext';
import type { EvalCase } from '../types';

interface EvalState {
  evals: EvalCase[];
  selectedEvalId: number | null;
  activeSkillFilter: string | null;
  detailOpen: boolean;
}

type EvalAction =
  | { type: 'SELECT_EVAL'; evalId: number }
  | { type: 'SET_SKILL_FILTER'; skill: string | null }
  | { type: 'CLOSE_DETAIL' };

const initialState: EvalState = {
  evals: [],
  selectedEvalId: null,
  activeSkillFilter: null,
  detailOpen: false,
};

function evalReducer(state: EvalState, action: EvalAction): EvalState {
  switch (action.type) {
    case 'SELECT_EVAL':
      return { ...state, selectedEvalId: action.evalId, detailOpen: true };
    case 'SET_SKILL_FILTER':
      return { ...state, activeSkillFilter: action.skill, selectedEvalId: null, detailOpen: false };
    case 'CLOSE_DETAIL':
      return { ...state, selectedEvalId: null, detailOpen: false };
    default:
      return state;
  }
}

const EvalContext = createContext<EvalState>(initialState);
const EvalDispatchContext = createContext<Dispatch<EvalAction>>(() => {});

export function EvalProvider({ children, initialSkillFilter }: { children: ReactNode; initialSkillFilter?: string }) {
  const { evals } = useData();
  const [state, dispatch] = useReducer(evalReducer, {
    ...initialState,
    evals,
    activeSkillFilter: initialSkillFilter || null,
  });
  return (
    <EvalContext.Provider value={state}>
      <EvalDispatchContext.Provider value={dispatch}>
        {children}
      </EvalDispatchContext.Provider>
    </EvalContext.Provider>
  );
}

export function useEval() {
  return useContext(EvalContext);
}

export function useEvalDispatch() {
  return useContext(EvalDispatchContext);
}

export function useFilteredEvals() {
  const { evals, activeSkillFilter } = useEval();
  if (!activeSkillFilter) return evals;
  return evals.filter(e => e.skill === activeSkillFilter);
}
