"use client";

import React, { ReactNode } from "react";
import { Provider as ReduxProvider } from "react-redux";
import ThemeProviderMUI from "./ThemeProviderMUI";
import { ProjectThemeConfig } from "../type/theme-Type"; // مسیر ThemeConfig خودت
import RtlCacheProvider from "./RtlCacheProvider";
import { SnackbarProvider } from "./SnackbarProvider";
import ReactQueryProvider from "./ReactQueryProvider";
import { Store } from "@reduxjs/toolkit";

interface AppProviderProps {
  children: ReactNode;
  themeConfig: ProjectThemeConfig;
  store: Store;
}

export default function AppProvider({
  children,
  themeConfig,
  store,
}: AppProviderProps) {
  return (
    <ReduxProvider store={store}>
      <RtlCacheProvider>
        <ThemeProviderMUI config={themeConfig}>
          <ReactQueryProvider>
            <SnackbarProvider>{children}</SnackbarProvider>
          </ReactQueryProvider>
        </ThemeProviderMUI>
      </RtlCacheProvider>
    </ReduxProvider>
  );
}
