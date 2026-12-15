'use client';

import React, { createContext, useContext } from 'react';

export type CursorLabel =
  | ''
  | 'VIEW SESSION'
  | 'SHOP LOOK'
  | 'VIEW LOOK'
  | 'SHOP'
  | 'EXPLORE';

interface CursorContextValue {
  setCursorLabel: (label: CursorLabel) => void;
}

const CursorContext = createContext<CursorContextValue>({
  setCursorLabel: () => {},
});

export function useEditorialCursor() {
  return useContext(CursorContext);
}

const noop = () => {};

export function EditorialCursorProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CursorContext.Provider value={{ setCursorLabel: noop }}>
      {children}
    </CursorContext.Provider>
  );
}
