import "./globals.css";

export const metadata = {
  title: "Studio Vertex | Creative Digital Agency",
  description:
    "Award-winning creative digital agency specializing in web design, branding, and immersive digital experiences. Our Road tells our story from 2010 to 2026.",
  keywords: [
    "digital agency",
    "web design",
    "branding",
    "creative",
    "UI/UX",
    "development",
  ],
  openGraph: {
    title: "Studio Vertex | Creative Digital Agency",
    description:
      "Award-winning creative digital agency specializing in immersive digital experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="bg-neutral-950 text-white antialiased">{children}</body>
    </html>
  );
}
