import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function Layout({ children }) {
  return (
    <div className="bg-neutral-950 text-white min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Header */}
        <Header />

        {/* Content Area */}
        <main className="flex-1 overflow-auto pt-20 md:pt-20 p-4 md:p-6 pb-8 min-h-screen bg-neutral-950 mt-5">
          <div className="w-full max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
