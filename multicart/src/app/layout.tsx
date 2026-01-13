import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
import Provider from "@/Provider";



export const metadata: Metadata = {
  title: "Multicart",
  description: "multivendor ecommerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Provider>
        {children}
        </Provider>
      </body>
    </html>
  );
}
