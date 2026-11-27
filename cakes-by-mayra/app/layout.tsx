import Footer from './components/Footer/footer';
import Nav from './components/Nav/nav';
import './globals.css';

export const metadata = {
  title: 'Cakes by Mayra',
  description: 'Custom cookies and cakes in Arlington, TX',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
