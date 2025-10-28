import "./globals.css";
import SessionProviderWrapper from "@/providers/SessionProviderWrapper";

export const metadata = {
  title: "NextAuth Google Login",
  description: "Google Authentication with cookies",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProviderWrapper>{children}</SessionProviderWrapper>
      </body>
    </html>
  );
}
