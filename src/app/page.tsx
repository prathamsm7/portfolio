import { Inter, Space_Grotesk } from "next/font/google";
import HomePage from "@/components/home/home-page";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space"
});

export default function Home() {
  return (
    <div className={`${inter.className} ${spaceGrotesk.variable}`}>
      <HomePage />
    </div>
  );
}
