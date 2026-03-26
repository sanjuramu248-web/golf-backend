import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Digital Heroes Golf",
  description: "Golf. Charity. Monthly Draws.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body style={{ fontFamily: "var(--font-poppins), -apple-system, sans-serif" }} suppressHydrationWarning>
        {children}
        <Toaster position="top-right" toastOptions={{ style: { background: "#1a1a1a", color: "#fff", fontFamily: "var(--font-poppins)" } }} />
      </body>
    </html>
  );
}
