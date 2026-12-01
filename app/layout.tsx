import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bazaarly | Online Shopping Pakistan",
  description: "Your everyday shopping destination in Pakistan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
