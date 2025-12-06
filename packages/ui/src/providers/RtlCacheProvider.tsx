"use client";

import React, { ReactNode } from "react";
import { CacheProvider, EmotionCache } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";

interface Props {
  children: ReactNode;
}

export default function RtlCacheProvider({ children }: Props) {
  const cacheRtl: EmotionCache = React.useMemo(
    () =>
      createCache({
        key: "mui-rtl",
        stylisPlugins: [prefixer, rtlPlugin],
      }),
    []
  );

  return <CacheProvider value={cacheRtl}>{children}</CacheProvider>;
}
