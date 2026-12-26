"use client";

import { useCallback, useSyncExternalStore } from "react";

export type ColorScheme = "light" | "dark";

const STORAGE_KEY = "nevara-color-scheme";
const SCHEME_CHANGE_EVENT = "nevara-color-scheme-change";

function getSchemeSnapshot(): ColorScheme {
  const storedScheme = window.localStorage.getItem(STORAGE_KEY);

  if (storedScheme === "light" || storedScheme === "dark") {
    return storedScheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyScheme(scheme: ColorScheme) {
  document.documentElement.classList.toggle("dark", scheme === "dark");
  document.documentElement.style.colorScheme = scheme;
}

function subscribeToScheme(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handleSystemChange = () => {
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      applyScheme(getSchemeSnapshot());
      onStoreChange();
    }
  };

  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      applyScheme(getSchemeSnapshot());
      onStoreChange();
    }
  };

  const handleSchemeChange = () => {
    applyScheme(getSchemeSnapshot());
    onStoreChange();
  };

  mediaQuery.addEventListener("change", handleSystemChange);
  window.addEventListener("storage", handleStorageChange);
  window.addEventListener(SCHEME_CHANGE_EVENT, handleSchemeChange);

  return () => {
    mediaQuery.removeEventListener("change", handleSystemChange);
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener(SCHEME_CHANGE_EVENT, handleSchemeChange);
  };
}

export function useColorScheme() {
  const scheme = useSyncExternalStore(
    subscribeToScheme,
    getSchemeSnapshot,
    () => "light",
  );

  const toggleScheme = useCallback(() => {
    const nextScheme = getSchemeSnapshot() === "light" ? "dark" : "light";
    window.localStorage.setItem(STORAGE_KEY, nextScheme);
    applyScheme(nextScheme);
    window.dispatchEvent(new Event(SCHEME_CHANGE_EVENT));
  }, []);

  return {
    scheme,
    isDark: scheme === "dark",
    toggleScheme,
  };
}
