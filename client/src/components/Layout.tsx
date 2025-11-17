import Navbar from "./Navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 px-4 py-6">
      <Navbar />
      <div className="mt-6">
        {children}
      </div>
    </div>
  );
}
