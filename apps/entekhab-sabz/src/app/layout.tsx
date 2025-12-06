import { themeConfig } from "@/settings/setting";
import "./globals.css";
import { store } from "@/store";
import { AppProvider } from "@repo/ui";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body suppressHydrationWarning>
        <AppProvider themeConfig={themeConfig} store={store}>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
