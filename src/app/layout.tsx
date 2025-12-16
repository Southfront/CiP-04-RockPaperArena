import type { Metadata } from "next";
import ThemeRegistry from "@/components/ThemeRegistry/ThemeRegistry";
import { TournamentProvider } from "@/context";

export const metadata: Metadata = {
  title: "Rock Paper Arena",
  description: "A Rock Paper Scissors Tournament Arena",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <TournamentProvider>{children}</TournamentProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
