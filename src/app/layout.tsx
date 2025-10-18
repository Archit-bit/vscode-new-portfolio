import "./globals.css";
import { ThemeProvider } from "./ThemeContext";
import ClientLayout from "./ClientLayout";

export const metadata = {
  title: "Archit Portfolio",
  description: "VS Code style portfolio site",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-mono">
        <ThemeProvider>
          <ClientLayout>{children}</ClientLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
