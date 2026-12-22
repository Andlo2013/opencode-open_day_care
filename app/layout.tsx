import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/app/components/layout/sidebar";
import { feedMockService } from "@/lib/services/feed/feed.mock.service";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OpenDayCare",
  description: "OpenDayCare - seguimiento diario para guarderías y salas.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const feedData = await feedMockService.getFeedData();

  return (
    <html
      lang="es"
      className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <div className="flex min-h-screen bg-background">
          <Sidebar roomName={feedData.room.name} currentUser={feedData.currentUser} />
          <main className="h-screen min-w-0 flex-1 overflow-y-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
