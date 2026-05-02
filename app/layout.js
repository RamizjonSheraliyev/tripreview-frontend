import './globals.css';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '../context/AuthContext';
import { CurrencyProvider } from '../context/CurrencyContext';
import LayoutShell from '../components/layout/LayoutShell';

export const metadata = {
  title: 'TripReview.ae — Travel Reviews & Service Comparisons',
  description: 'Discover, read, and write reliable reviews in Dubai'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CurrencyProvider>
            <LayoutShell>{children}</LayoutShell>
            <Toaster position="top-right" />
          </CurrencyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
