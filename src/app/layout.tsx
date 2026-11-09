import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/platform";
export const metadata: Metadata = {
  title: "FLUKEBOOK — A new chapter awaits",
  description: "พื้นที่ของคนรักการอ่าน ค้นพบอีบุ๊กและนิยายเรื่องโปรดของคุณ",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
