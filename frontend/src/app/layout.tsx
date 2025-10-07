import './globals.css';
import Navbar from '@/components/Navbar';
import Providers from './Providers';

export const metadata = {
  title: 'MovieApp',
  description: 'Search and favorite movies',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Providers>
          <Navbar />
          <main className="p-4 max-w-6xl mx-auto">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
