export interface EvalAPI {
  invoke: (channel: string, data?: unknown) => Promise<unknown>;
  on: (channel: string, callback: (...args: unknown[]) => void) => () => void;
  selectDirectory: () => Promise<string | null>;
}

declare global {
  interface Window {
    evalAPI: EvalAPI;
  }
}
