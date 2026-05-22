import "./globals.css";

export const metadata = {
  title: "SpendSight",
  description: "SaaS Spend & License Optimization Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-zinc-50 text-zinc-900">{children}</body>
    </html>
  );
}
