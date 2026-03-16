import Navbar from '../components/Navbar';

export default function MainLayout({ children }) {
  return (
    <div>
      <Navbar />
      <main className="max-w-7xl mx-auto p-4">{children}</main>
    </div>
  );
}
