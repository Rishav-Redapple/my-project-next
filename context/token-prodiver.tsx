"use client";

import { createContext, useEffect } from "react";

export const TokenContext = createContext("");

export function TokenProvider({ children }: { children: React.ReactNode }) {
  let token = "";
  useEffect(() => {
    if (typeof window == "undefined") return;
    token = window.localStorage.getItem("token") ?? "";
  }, []);
  return <TokenContext value={token}>{children}</TokenContext>;
}
