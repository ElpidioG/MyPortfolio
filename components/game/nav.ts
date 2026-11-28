'use client';
/* Lets any nested component open a case study without prop drilling. */
import { createContext, useContext } from 'react';
export const NavCtx = createContext<{ openCase: (id: string) => void }>({ openCase: () => {} });
export const useNav = () => useContext(NavCtx);
