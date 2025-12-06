export type ThemeMode = "light" | "dark";

export interface ThemeColors {
  primary: string;
  secondary: string;
  tertiary?: string;
  backgroundDefault: string;
  backgroundPaper: string;
}

export interface ThemeConfig {
  fontFamily: string;
  colors: ThemeColors;
}

export interface ProjectThemeConfig {
  currentTheme: ThemeMode; // ← تم فعلی پروژه
  themes: Record<ThemeMode, ThemeConfig>; // ← تعریف تم‌ها
}
