
import React, { useState } from 'react';
import PortfolioAdvisor from './components/PortfolioAdvisor';
import RiskAssessment from './components/RiskAssessment';
import MarketInsights from './components/MarketInsights';
import { TABS } from './constants';
import { RiskProfile } from './types';
import Icon from './components/common/Icon';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(TABS[0]);
  const [riskProfile, setRiskProfile] = useState<RiskProfile>(RiskProfile.UNDEFINED);

  const renderContent = () => {
    switch (activeTab) {
      case TABS[0]:
        return <RiskAssessment setRiskProfile={setRiskProfile} setActiveTab={setActiveTab} />;
      case TABS[1]:
        return <PortfolioAdvisor riskProfile={riskProfile} />;
      case TABS[2]:
        return <MarketInsights />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <header className="bg-gray-800 shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
               <Icon name="logo" className="h-8 w-8 text-blue-400" />
              <h1 className="ml-3 text-2xl font-bold text-white tracking-tight">
                Gemini Financial Advisor
              </h1>
            </div>
            <nav className="hidden md:flex space-x-2">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {renderContent()}
      </main>

       <footer className="bg-gray-800 mt-12 py-4">
          <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
              <p>Disclaimer: This is an AI-generated financial analysis and should not be considered professional financial advice. Always consult with a qualified financial advisor before making investment decisions.</p>
          </div>
      </footer>
    </div>
  );
};

export default App;
