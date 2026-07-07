import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Amanuel Getachew | Full Stack Developer',
  description: 'Portfolio of Amanuel Getachew — Full Stack Developer specializing in React, Next.js, FastAPI and ASP.NET Core.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
