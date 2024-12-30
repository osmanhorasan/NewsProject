import "@/styles/tailwind.css";
import { Providers } from "./providers";
import { cx } from "@/utils/all";
import { Encode_Sans, Inter, Lora, Roboto } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});
const roboto = Inter({
  subsets: ["latin"],
  variable: "--font-roboto"
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora"
});
const encode_sans = Encode_Sans({
  subsets: ["latin-ext"],
  variable: "--font-encode-sans"
});

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cx(
        inter.variable,
        lora.variable,
        roboto.variable,
        encode_sans.variable
      )}>
      <body className="text-gray-800 antialiased dark:bg-black dark:text-gray-400 ">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
