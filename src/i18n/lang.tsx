"use client";

import { createContext, useContext } from "react";
import { dict, type Locale } from "./dict";

const LangContext = createContext<Locale>("ko");

export function LangProvider({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
export const useT = () => dict[useContext(LangContext)];
