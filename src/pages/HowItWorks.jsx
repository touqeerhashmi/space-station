import React from 'react';
import { Globe, Zap, Shield, Coins } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <Globe className="h-8 w-8 text-neon-blue" />,
      title: "1. Acquire SPACE Tokens",
      description: "Use the Swap module in Mission Control to exchange your ETH for SPACE tokens. The exchange rate is fixed at 1 SPACE = 0.001 ETH."
    },
    {
      icon: <Shield className="h-8 w-8 text-neon-purple" />,
      title: "2. Stake your SPACE",
      description: "Lock your SPACE tokens in the orbital staking contract. Your tokens remain secure and you can unstake them at any time."
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-400" />,
      title: "3. Generate Energy (Rewards)",
      description: "While staked, your tokens generate additional SPACE tokens over time based on the orbital reward rate."
    },
    {
      icon: <Coins className="h-8 w-8 text-green-400" />,
      title: "4. Claim & Expand",
      description: "Harvest your generated rewards to increase your total SPACE balance. Re-stake them to compound your orbital yield!"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple mb-4">
          Flight Manual
        </h1>
        <p className="text-gray-400 text-lg">Learn how to navigate the SpaceStation ecosystem.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="bg-space-800/50 border border-neon-blue/20 rounded-2xl p-6 hover:border-neon-blue/50 transition-all">
            <div className="bg-space-900 w-16 h-16 rounded-full flex items-center justify-center mb-4 border border-gray-700">
              {step.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
            <p className="text-gray-400 leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
