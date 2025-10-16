"use client";


import * as React from "react";
import { ThemeProvider, type ThemeProviderProps as NextThemeProviderProps } from "next-themes";


type ThemeProviderProps = NextThemeProviderProps & { children: React.ReactNode };

export function AppThemeProvider(props: ThemeProviderProps) {
  const { children, ...rest } = props;
  return (
    <ThemeProvider
      attribute="class"
      enableSystem
      defaultTheme="system"
      {...rest}
    >
      {children}
    </ThemeProvider>
  );
}
