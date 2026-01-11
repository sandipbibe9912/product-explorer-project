import { ReduxProvider } from "@/providers/ReduxProvider";
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: 'Product Explorer Dashboard',
  description: 'Browse products and mark favorites',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}