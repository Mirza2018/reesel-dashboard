export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-black rounded-2xl border border-gray-800 p-8 shadow-2xl">
          {children}
        </div>
      </div>
    </div>
  );
}
