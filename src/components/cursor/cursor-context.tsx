"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export type CursorVariant =
  | "default"
  | "link"
  | "case"
  | "portrait"
  | "drag"
  | "text";

export interface CursorState {
  variant: CursorVariant;
  label: string;
  inverted: boolean;
}

interface CursorContextValue {
  state: CursorState;
  setCursor: (next: Partial<CursorState>) => void;
  resetCursor: () => void;
}

const DEFAULT_STATE: CursorState = {
  variant: "default",
  label: "",
  inverted: false,
};

const CursorContext = createContext<CursorContextValue>({
  state: DEFAULT_STATE,
  setCursor: () => {},
  resetCursor: () => {},
});

export function CursorProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CursorState>(DEFAULT_STATE);

  const setCursor = useCallback((next: Partial<CursorState>) => {
    setState((prev) => ({ ...prev, ...next }));
  }, []);

  const resetCursor = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return (
    <CursorContext.Provider value={{ state, setCursor, resetCursor }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
