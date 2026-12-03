import Footer from './components/Footer/footer';
import Nav from './components/Nav/nav';
import { Cormorant_Garamond } from "next/font/google";
import './globals.css';

export const metadata = {
  title: 'Cakes by Mayra',
  description: 'Custom cookies and cakes in Arlington, TX',
};


const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
});


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cormorant.variable}>
      <body>
        <Nav />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
