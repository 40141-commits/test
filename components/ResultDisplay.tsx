import React from 'react';
import { GradingResult } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface ResultDisplayProps {
  result: GradingResult | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  if (!result) return null;

  const percentage = Math.round((result.score / result.maxScore) * 100);
  
  // Color determination based on score
  let scoreColor = '#EF4444'; // Red
  if (percentage >= 80) scoreColor = '#10B981'; // Green
  else if (percentage >= 50) scoreColor = '#F59E0B'; // Amber

  const data = [
    { name: 'Score', value: result.score },
    { name: 'Remaining', value: result.maxScore - result.score },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-6 animate-fade-in-up">
      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 border-b pb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        ผลการประเมิน (Result)
      </h2>

      <div className="flex flex-col md:flex-row gap-6 items-center">
        {/* Score Chart */}
        <div className="w-full md:w-1/3 flex flex-col items-center justify-center relative">
          <div className="h-40 w-40 relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                  stroke="none"
                >
                  <Cell key="score" fill={scoreColor} />
                  <Cell key="remaining" fill="#E5E7EB" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-gray-800">{result.score}/{result.maxScore}</span>
              <span className="text-sm text-gray-500">คะแนน</span>
            </div>
          </div>
          <div className="mt-2 text-center">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              percentage >= 80 ? 'bg-green-100 text-green-800' :
              percentage >= 50 ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {percentage >= 80 ? 'ดีมาก (Excellent)' :
               percentage >= 50 ? 'พอใช้ (Fair)' :
               'ต้องปรับปรุง (Poor)'}
            </span>
          </div>
        </div>

        {/* Feedback Summary */}
        <div className="w-full md:w-2/3 space-y-3">
            <h3 className="font-semibold text-gray-700">ข้อเสนอแนะรวม (Overall Feedback):</h3>
            <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border-l-4 border-primary text-sm leading-relaxed">
                {result.feedback}
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Strengths */}
        <div className="bg-green-50 rounded-lg p-4">
            <h3 className="font-bold text-green-800 flex items-center gap-2 mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" /></svg>
                จุดแข็ง (Strengths)
            </h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-green-700">
                {result.strengths.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>

        {/* Weaknesses */}
        <div className="bg-red-50 rounded-lg p-4">
            <h3 className="font-bold text-red-800 flex items-center gap-2 mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                จุดที่ควรปรับปรุง (Improvement Areas)
            </h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-red-700">
                {result.weaknesses.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
      </div>

      {/* Improved Answer */}
      <div className="mt-6">
        <h3 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            ตัวอย่างคำตอบที่สมบูรณ์ (Example Perfect Answer)
        </h3>
        <div className="bg-indigo-50 p-4 rounded-lg text-gray-700 text-sm whitespace-pre-wrap border border-indigo-100 leading-relaxed">
            {result.improvedAnswer}
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;