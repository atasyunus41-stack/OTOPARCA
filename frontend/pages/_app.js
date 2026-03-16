import '../styles/globals.css';
import { AuthProvider } from '../context/AuthContext';
import MainLayout from '../layouts/MainLayout';
import { Toaster } from 'react-hot-toast';

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <MainLayout>
        <Toaster position="top-right" />
        <Component {...pageProps} />
      </MainLayout>
    </AuthProvider>
  );
}
