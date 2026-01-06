import "./globals.css";
import { Baloo_2, Nunito } from "next/font/google";

const display = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-display",
});

const body = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-body",
});

export const metadata = {
  title: "Alejandro De La Mora | AI Solutions Architect",
  description:
    "AI Solutions Architect with a proven track record of designing and deploying over 120 GenAI applications across AWS, GCP, and Vercel environments.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
