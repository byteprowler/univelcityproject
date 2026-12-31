import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "./comps/Navbar";
import Footer from "./comps/Footer";
import Provider from "./comps/Provider";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: "TechGamer Nexus — Gaming & Technology Publication",
  description:
    "Independent editorial coverage of gaming, mobile hardware, consumer devices, cybersecurity, and digital culture.",
  keywords: "gaming, technology, mobile tech, esports, hardware, cybersecurity, TGN",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Provider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Provider>
      </body>
    </html>
  );
}
