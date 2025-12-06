"use client";

import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import type { ProjectThemeConfig, ThemeMode } from "../type/theme-Type";

interface Props {
  children: React.ReactNode;
  config: ProjectThemeConfig;
}

export default function ThemeProviderMUI({ children, config }: Props) {
  const mode: ThemeMode = config.currentTheme;
  const themeCfg = config.themes[mode];

  const muiTheme = React.useMemo(
    () =>
      createTheme({
        direction: "rtl",
        typography: {
          fontFamily: themeCfg.fontFamily,
        },
        palette: {
          mode,
          primary: { main: themeCfg.colors.primary },
          secondary: { main: themeCfg.colors.secondary },
          background: {
            default: themeCfg.colors.backgroundDefault,
            paper: themeCfg.colors.backgroundPaper,
          },
        },
      }),
    [mode, themeCfg]
  );

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
