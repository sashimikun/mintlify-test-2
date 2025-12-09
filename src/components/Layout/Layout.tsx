import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex h-screen w-screen bg-journal-bg text-gray-800 overflow-hidden font-serif">
      {/* Sidebar Navigation */}
      <aside className="w-64 flex flex-col p-6 border-r border-gray-700 bg-[#252525] text-white hidden md:flex">
        <h1 className="text-2xl font-bold mb-8 tracking-widest uppercase text-gray-400">Journal</h1>

        <nav className="flex-1 overflow-y-auto">
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="cursor-pointer hover:text-white transition-colors">January</li>
            <li className="cursor-pointer hover:text-white transition-colors">February</li>
            <li className="cursor-pointer hover:text-white transition-colors">March</li>
            <li className="cursor-pointer hover:text-white transition-colors">April</li>
            <li className="cursor-pointer hover:text-white transition-colors">May</li>
            <li className="cursor-pointer hover:text-white transition-colors text-white font-semibold border-l-2 border-white pl-4 -ml-4">June</li>
            <li className="cursor-pointer hover:text-white transition-colors">July</li>
            <li className="cursor-pointer hover:text-white transition-colors">August</li>
            <li className="cursor-pointer hover:text-white transition-colors">September</li>
            <li className="cursor-pointer hover:text-white transition-colors">October</li>
            <li className="cursor-pointer hover:text-white transition-colors">November</li>
            <li className="cursor-pointer hover:text-white transition-colors">December</li>
          </ul>
        </nav>

        <div className="mt-8 pt-6 border-t border-gray-700 text-xs text-gray-500">
          <p>© 2024 Daily Journal</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-10 relative">
         {children}
      </main>
    </div>
  );
};

export default Layout;
