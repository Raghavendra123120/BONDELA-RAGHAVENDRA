

import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { RiskProfile, UserProfile, PortfolioAllocation } from '../types';
import { getPortfolioAllocation } from '../services/geminiService';
import Card from './common/Card';
import Spinner from './common/Spinner';
import Icon from './common/Icon';

interface PortfolioAdvisorProps {
  riskProfile: RiskProfile;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

const PortfolioAdvisor: React.FC<PortfolioAdvisorProps> = ({ riskProfile }) => {
  const [formState, setFormState] = useState<Omit<UserProfile, 'riskProfile'>>({
    age: 30,
    annualIncome: 75000,
    investmentAmount: 10000,
    investmentHorizon: 15,
  });
  const [allocation, setAllocation] = useState<PortfolioAllocation | null>(null);
  const [rationale, setRationale] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    // Reset results if the risk profile changes
    setAllocation(null);
    setRationale('');
  }, [riskProfile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState(prevState => ({
      ...prevState,
      [name]: Number(value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (riskProfile === RiskProfile.UNDEFINED) {
        setError("Please complete the Risk Assessment first to determine your risk profile.");
        return;
    }
    setError('');
    setLoading(true);
    setAllocation(null);
    setRationale('');

    try {
      const userProfile: UserProfile = { ...formState, riskProfile };
      const result = await getPortfolioAllocation(userProfile);
      setAllocation(result.allocation);
      setRationale(result.rationale);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const chartData = allocation ? Object.entries(allocation)
    // Fix: Ensure value is treated as a number before comparison to avoid type errors.
    .filter(([, value]) => Number(value) > 0) // Filter out zero-percentage assets
    .map(([name, value]) => ({ name, value })) : [];

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6">Personalized Portfolio Advisor</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <h3 className="text-xl font-semibold text-white">Your Financial Profile</h3>
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-400">Age</label>
                <input type="number" name="age" id="age" value={formState.age} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-blue-500 focus:border-blue-500" required />
              </div>
              <div>
                <label htmlFor="annualIncome" className="block text-sm font-medium text-gray-400">Annual Income ($)</label>
                <input type="number" name="annualIncome" id="annualIncome" value={formState.annualIncome} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-blue-500 focus:border-blue-500" step="1000" required />
              </div>
              <div>
                <label htmlFor="investmentAmount" className="block text-sm font-medium text-gray-400">Investment Amount ($)</label>
                <input type="number" name="investmentAmount" id="investmentAmount" value={formState.investmentAmount} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-blue-500 focus:border-blue-500" step="500" required />
              </div>
              <div>
                <label htmlFor="investmentHorizon" className="block text-sm font-medium text-gray-400">Investment Horizon (Years)</label>
                <input type="number" name="investmentHorizon" id="investmentHorizon" value={formState.investmentHorizon} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-blue-500 focus:border-blue-500" required />
              </div>
              <div className="pt-2">
                <p className="text-sm font-medium text-gray-400">Risk Profile</p>
                <p className={`text-lg font-bold mt-1 ${riskProfile === RiskProfile.UNDEFINED ? 'text-yellow-400' : 'text-blue-400'}`}>{riskProfile}</p>
              </div>
              <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-500 flex items-center justify-center">
                {loading ? <Spinner /> : 'Generate My Portfolio'}
              </button>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-2">
           <Card>
            <div className="p-6 min-h-[400px] flex flex-col justify-center items-center">
                {loading && <Spinner size="lg" />}
                {error && <p className="text-red-400 text-center"><Icon name="error" className="inline-block mr-2 h-5 w-5"/>{error}</p>}
                {!loading && !error && !allocation && (
                    <div className="text-center text-gray-400">
                        <Icon name="chartPie" className="h-16 w-16 mx-auto mb-4"/>
                        <p className="text-xl">Your personalized portfolio will appear here.</p>
                        <p>Fill out your profile and click "Generate" to get started.</p>
                    </div>
                )}
                {allocation && (
                  <div className="w-full">
                    <h3 className="text-2xl font-bold text-white mb-4 text-center">Suggested Portfolio Allocation</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div className="h-64 md:h-80">
                         <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                              </Pie>
                              <Tooltip formatter={(value: number) => `${value}%`} />
                              <Legend />
                            </PieChart>
                          </ResponsiveContainer>
                      </div>
                      <div>
                          <h4 className="font-semibold text-lg text-gray-200 mb-2">Rationale</h4>
                          <p className="text-gray-300 bg-gray-900/50 p-4 rounded-lg">{rationale}</p>
                      </div>
                    </div>
                  </div>
                )}
            </div>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default PortfolioAdvisor;
