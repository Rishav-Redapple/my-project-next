"use client";

export function useUser() {
  if (typeof window === "undefined") {
    return { user: null, setUser: () => {} };
  }

  const userStr = window.localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

  const setUser = (userData: any) => {
    window.localStorage.setItem("user", JSON.stringify(userData));
  };

  return { user, setUser };
}
