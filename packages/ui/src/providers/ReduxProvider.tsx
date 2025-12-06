"use client";

import React from "react";
import { Provider } from "react-redux";
import type { Store } from "@reduxjs/toolkit";

interface Props {
  children: React.ReactNode;
  store: Store;
}

export default function ReduxProvider({ children, store }: Props) {
  return <Provider store={store}>{children}</Provider>;
}
