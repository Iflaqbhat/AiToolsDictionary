import "./globals.css";
import { cn } from "@/lib/utils";
import { Inter } from "next/font/google";
import Footer from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          inter.className,
          "relative min-h-screen antialiased",
          "bg-black"
        )}
      >
        {" "}
        {/* Actual content */}
        <div className="relative z-10 w-full">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
