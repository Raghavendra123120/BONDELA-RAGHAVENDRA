
import React, { useState } from 'react';
import { RISK_QUESTIONS, RISK_PROFILE_DESCRIPTIONS, TABS } from '../constants';
import { RiskProfile } from '../types';
import Card from './common/Card';
import Icon from './common/Icon';

interface RiskAssessmentProps {
  setRiskProfile: (profile: RiskProfile) => void;
  setActiveTab: (tab: string) => void;
}

const RiskAssessment: React.FC<RiskAssessmentProps> = ({ setRiskProfile, setActiveTab }) => {
  const [answers, setAnswers] = useState<number[]>(Array(RISK_QUESTIONS.length).fill(-1));
  const [score, setScore] = useState<number | null>(null);
  const [calculatedProfile, setCalculatedProfile] = useState<RiskProfile | null>(null);

  const handleAnswer = (questionIndex: number, optionScore: number) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = optionScore;
    setAnswers(newAnswers);
  };

  const calculateProfile = () => {
    if (answers.includes(-1)) {
      alert("Please answer all questions.");
      return;
    }
    const totalScore = answers.reduce((acc, curr) => acc + curr, 0);
    setScore(totalScore);

    let profile: RiskProfile;
    if (totalScore <= 6) {
      profile = RiskProfile.CONSERVATIVE;
    } else if (totalScore <= 12) {
      profile = RiskProfile.MODERATE;
    } else {
      profile = RiskProfile.AGGRESSIVE;
    }
    setCalculatedProfile(profile);
    setRiskProfile(profile);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6">Financial Risk Assessment</h2>
      {!calculatedProfile ? (
        <Card>
          <div className="p-6">
            <p className="text-gray-400 mb-8">Answer these questions to help us understand your investment style and risk tolerance.</p>
            <div className="space-y-8">
              {RISK_QUESTIONS.map((q, qIndex) => (
                <div key={qIndex}>
                  <p className="font-semibold text-lg text-gray-200 mb-4">{q.question}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {q.options.map((opt, oIndex) => (
                      <button
                        key={oIndex}
                        onClick={() => handleAnswer(qIndex, opt.score)}
                        className={`p-4 rounded-lg text-left transition-all duration-200 border-2 ${
                          answers[qIndex] === opt.score
                            ? 'bg-blue-500 border-blue-400 text-white shadow-lg'
                            : 'bg-gray-700 border-gray-600 hover:bg-gray-600 hover:border-gray-500'
                        }`}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <button
                onClick={calculateProfile}
                disabled={answers.includes(-1)}
                className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
              >
                Calculate My Profile
              </button>
            </div>
          </div>
        </Card>
      ) : (
        <Card>
            <div className="p-8 text-center">
                <Icon name="shieldCheck" className="h-16 w-16 text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white">Your Result</h3>
                <p className="text-4xl font-extrabold text-blue-400 my-4">{RISK_PROFILE_DESCRIPTIONS[calculatedProfile].title}</p>
                <p className="text-gray-300 max-w-2xl mx-auto">{RISK_PROFILE_DESCRIPTIONS[calculatedProfile].description}</p>
                <p className="text-gray-500 mt-4">(Your total score: {score})</p>
                <div className="mt-8">
                    <button
                        onClick={() => setActiveTab(TABS[1])}
                        className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Get My Portfolio Advice &rarr;
                    </button>
                </div>
            </div>
        </Card>
      )}
    </div>
  );
};

export default RiskAssessment;
