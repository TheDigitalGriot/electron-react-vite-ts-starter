import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react';
import type { ScreenId } from '../types';

interface NavigationParams {
  skillFilter?: string;
  evalId?: number;
  traceRunId?: number;
  selectedVersion?: string;
}

interface NavigationState {
  activeScreen: ScreenId;
  breadcrumbs: ScreenId[];
  params: NavigationParams;
}

type NavigationAction =
  | { type: 'NAVIGATE'; screen: ScreenId; params?: NavigationParams }
  | { type: 'SET_FILTER'; skillFilter: string | undefined }
  | { type: 'SELECT_EVAL'; evalId: number }
  | { type: 'SELECT_TRACE'; traceRunId: number }
  | { type: 'SELECT_VERSION'; version: string };

const initialState: NavigationState = {
  activeScreen: 'mission-control',
  breadcrumbs: ['mission-control'],
  params: {},
};

function navigationReducer(state: NavigationState, action: NavigationAction): NavigationState {
  switch (action.type) {
    case 'NAVIGATE': {
      const newBreadcrumbs = state.activeScreen === action.screen
        ? state.breadcrumbs
        : [...state.breadcrumbs.filter(s => s !== action.screen), action.screen];
      return {
        activeScreen: action.screen,
        breadcrumbs: newBreadcrumbs,
        params: action.params ?? {},
      };
    }
    case 'SET_FILTER':
      return { ...state, params: { ...state.params, skillFilter: action.skillFilter } };
    case 'SELECT_EVAL':
      return { ...state, params: { ...state.params, evalId: action.evalId } };
    case 'SELECT_TRACE':
      return { ...state, params: { ...state.params, traceRunId: action.traceRunId } };
    case 'SELECT_VERSION':
      return { ...state, params: { ...state.params, selectedVersion: action.version } };
    default:
      return state;
  }
}

const NavigationContext = createContext<NavigationState>(initialState);
const NavigationDispatchContext = createContext<Dispatch<NavigationAction>>(() => {});

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(navigationReducer, initialState);
  return (
    <NavigationContext.Provider value={state}>
      <NavigationDispatchContext.Provider value={dispatch}>
        {children}
      </NavigationDispatchContext.Provider>
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}

export function useNavigationDispatch() {
  return useContext(NavigationDispatchContext);
}
