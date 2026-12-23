"use client";

import { FaMoon, FaSun } from "react-icons/fa6";

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const isDark = !root.classList.contains("dark");

    root.classList.toggle("dark", isDark);
    root.style.colorScheme = isDark ? "dark" : "light";

    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Armazenamento indisponível (modo privado), o tema segue apenas na sessão.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Alternar tema claro e escuro"
      title="Alternar tema"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-surface-2"
    >
      <FaSun className="h-3.5 w-3.5 dark:hidden" aria-hidden="true" />
      <FaMoon className="hidden h-3.5 w-3.5 dark:block" aria-hidden="true" />
    </button>
  );
}
