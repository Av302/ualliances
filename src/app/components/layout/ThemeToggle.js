"use client";

export default function ThemeToggle() {
  const toggleTheme = () => {
    const html = document.documentElement;
    const newTheme = html.dataset.theme === "alt" ? "" : "alt";

    html.dataset.theme = newTheme;

    // Persist for SSR + future visits
    document.cookie = `theme=${newTheme}; path=/; max-age=31536000`;
    localStorage.setItem("theme", newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-2 border rounded transition hover:opacity-80"
      aria-label="Toggle theme"
    >
      Toggle Theme
    </button>
  );
}
