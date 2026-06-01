import React from 'react';
import { Rocket } from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';

export default function Navbar({ setCurrentPage }) {
  const { address, isConnecting, connectWallet, disconnectWallet } = useWeb3();

  const formatAddress = (addr) => {
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-neon-blue/20 bg-space-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Rocket className="h-8 w-8 text-neon-blue" />
            <span className="ml-2 text-xl font-bold text-white tracking-wider">SpaceStation</span>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-8">
              <button onClick={() => setCurrentPage('home')} className="text-gray-300 hover:text-neon-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">Mission Control</button>
              <button onClick={() => setCurrentPage('howItWorks')} className="text-gray-300 hover:text-neon-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">Flight Manual</button>
            </div>
          </div>

          <div>
            {address ? (
              <button 
                onClick={disconnectWallet}
                className="bg-space-800 border border-neon-blue/50 text-neon-blue px-4 py-2 rounded-full text-sm font-medium hover:bg-space-700 transition-all shadow-[0_0_10px_rgba(0,240,255,0.2)]"
              >
                {formatAddress(address)}
              </button>
            ) : (
              <button 
                onClick={connectWallet}
                disabled={isConnecting}
                className="bg-neon-blue text-space-900 px-4 py-2 rounded-full text-sm font-bold hover:bg-cyan-300 transition-all shadow-[0_0_15px_rgba(0,240,255,0.4)] disabled:opacity-50"
              >
                {isConnecting ? 'Docking...' : 'Connect Wallet'}
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
