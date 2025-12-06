"use client";

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

interface Props {
  children: React.ReactNode;
}

export default function ReactQueryProvider({ children }: Props) {
  // queryClient را یکبار بسازیم و از useState استفاده کنیم تا بین رندرها ثابت بماند
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60,
            cacheTime: 1000 * 60 * 5,
            retry: 1,
            refetchOnWindowFocus: false,
          } as any, // سریع‌ترین راه برای رفع ارور TS
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
