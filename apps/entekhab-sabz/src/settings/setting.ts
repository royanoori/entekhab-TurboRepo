import { ProjectThemeConfig } from "../../../../packages/ui/src/type/theme-Type";

export const themeConfig: ProjectThemeConfig = {
  currentTheme: "light", // ← اینجا مشخص می‌کنیم تم فعلی
  themes: {
    light: {
      fontFamily: "Vazirmatn, Arial, sans-serif",
      colors: {
        primary: "#1446AA",
        secondary: "#FAAE2E",
        backgroundDefault: "#ffffff",
        backgroundPaper: "#fff",
      },
    },
    dark: {
      fontFamily: "Vazirmatn, Arial, sans-serif",
      colors: {
        primary: "#08234F",
        secondary: "#FAAE2E",
        backgroundDefault: "#121212",
        backgroundPaper: "#1e1e1e",
      },
    },
  },
};
