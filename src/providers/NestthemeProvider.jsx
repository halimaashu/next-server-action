"use client";
import { ThemeProvider } from "next-themes";

const NestthemeProvider = ({ children }) => {
  return (
    <div>
      <ThemeProvider attribute="class" defaultTheme="light">
        {children}
      </ThemeProvider>
    </div>
  );
};

export default NestthemeProvider;
