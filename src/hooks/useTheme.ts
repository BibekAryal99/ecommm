import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

export const useTheme = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "light",
      
      toggleTheme: () => {
        const newTheme = get().theme === "light" ? "dark" : "light";
        set({ theme: newTheme });
        
        // Update document class for Tailwind
        if (newTheme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      },
      
      setTheme: (theme) => {
        set({ theme });
        
        // Update document class for Tailwind
        if (theme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      },
    }),
    {
      name: "theme-storage",
    }
  )
);

// Initialize theme on app load
if (typeof window !== "undefined") {
  const storedTheme = localStorage.getItem("theme-storage");
  if (storedTheme) {
    const theme = JSON.parse(storedTheme).state?.theme;
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    }
  }
}
