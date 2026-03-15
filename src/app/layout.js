"use client";
import './globals.css';
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="description" content="Commerce Platforms — Your premium B2B marketplace" />
        <title>Commerce Platforms</title>
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
