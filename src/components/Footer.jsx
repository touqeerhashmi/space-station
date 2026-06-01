import React from 'react';
import { CONTRACT_ADDRESS } from '../constants/contract';
import { Copy } from 'lucide-react';

export default function Footer() {
  const copyAddress = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    alert('Contract address copied to clipboard!');
  };

  return (
    <footer className="border-t border-neon-blue/20 bg-space-900/80 mt-20 py-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center space-y-4">
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <span>Contract: {CONTRACT_ADDRESS.substring(0, 8)}...{CONTRACT_ADDRESS.substring(CONTRACT_ADDRESS.length - 6)}</span>
          <button onClick={copyAddress} className="hover:text-neon-blue transition-colors">
            <Copy className="h-4 w-4" />
          </button>
        </div>
        <p className="text-gray-500 text-sm">
          Built by <a href="http://www.codexero.xyz/" target="_blank" rel="noreferrer" className="text-neon-blue hover:underline">CodeXero</a> - Powered by <a href="https://www.clusterprotocol.ai/" target="_blank" rel="noreferrer" className="text-neon-purple hover:underline">Cluster Protocol</a>
        </p>
      </div>
    </footer>
  );
}
