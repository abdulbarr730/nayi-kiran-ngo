import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { DM_Sans, Playfair_Display } from 'next/font/google';

// Font Configuration
const dmSans = DM_Sans({ 
  subsets: ['latin'], 
  variable: '--font-dm-sans',
  weight: ['400', '500', '700']
});

const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  variable: '--font-playfair',
  style: ['normal', 'italic']
});

export const metadata = {
  title: 'Nayi Kiran Foundation',
  description: 'Empowering Delhi, One Life at a Time.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans bg-[#FDFBF7] text-[#1C1917] antialiased flex flex-col min-h-screen">
        <Navbar />
        
        {/* Main content area expands to push the footer to the bottom */}
        <div className="flex-grow">
          {children}
        </div>
        
        <Footer />
      </body>
    </html>
  );
}