import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Vital } from '../types';
import { getVitalsSummary } from '../services/geminiService';
import { IconSparkles } from './shared/Icons';

interface VitalsHistoryProps {
  vitals: Vital[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-sm p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-bold text-gray-700">{`Day: ${label}`}</p>
        <p className="text-blue-600 font-semibold">{`BP: ${payload[0].value} / ${payload[1].value} mmHg`}</p>
        <p className="text-pink-600 font-semibold">{`Heart Rate: ${payload[2].value} BPM`}</p>
      </div>
    );
  }
  return null;
};


const VitalsHistory: React.FC<VitalsHistoryProps> = ({ vitals }) => {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const handleGetSummary = async () => {
    setIsLoading(true);
    setError('');
    setSummary('');
    try {
      const result = await getVitalsSummary(vitals);
      setSummary(result);
    } catch (err) {
      setError('Failed to get summary. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-24 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800">Vitals History (7 Days)</h2>
      
      <div className="w-full h-80 bg-white p-4 rounded-2xl shadow-lg border border-gray-200">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={vitals}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
            <YAxis yAxisId="left" stroke="#3b82f6" domain={[60, 160]} fontSize={12} />
            <YAxis yAxisId="right" orientation="right" stroke="#ec4899" domain={[50, 100]} fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{fontSize: "14px", paddingTop: "10px"}} />
            <Line yAxisId="left" type="monotone" dataKey="systolic" stroke="#3b82f6" strokeWidth={3} name="Systolic BP" dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
            <Line yAxisId="left" type="monotone" dataKey="diastolic" stroke="#60a5fa" strokeWidth={3} name="Diastolic BP" dot={{ r: 4, fill: '#60a5fa' }} activeDot={{ r: 6 }} />
            <Line yAxisId="right" type="monotone" dataKey="heartRate" stroke="#ec4899" strokeWidth={3} name="Heart Rate" dot={{ r: 4, fill: '#ec4899' }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">AI Health Insight</h3>
        <div className="bg-white p-5 rounded-2xl shadow-lg border border-gray-200 min-h-[140px] flex flex-col justify-center">
            <div className="flex-1">
                {isLoading && <p className="text-gray-500 animate-pulse">Generating your personal summary...</p>}
                {error && <p className="text-red-500 font-semibold">{error}</p>}
                {summary && <p className="text-gray-700 text-base whitespace-pre-wrap">{summary}</p>}
                {!isLoading && !summary && !error && (
                    <div className="text-center text-gray-500 py-4">
                        <div className="bg-gray-100 p-4 rounded-full inline-block mb-3">
                           <IconSparkles className="h-8 w-8 text-gray-400" />
                        </div>
                        <p className="font-medium">Get a simple summary of your weekly vitals.</p>
                    </div>
                )}
            </div>
        </div>
        <button
          onClick={handleGetSummary}
          disabled={isLoading}
          className="mt-5 w-full bg-gradient-to-br from-cyan-400 to-blue-500 text-white font-bold py-4 px-4 rounded-xl text-lg hover:opacity-90 disabled:opacity-50 transition-all duration-300 shadow-lg shadow-cyan-500/30 transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          {isLoading ? 'Thinking...' : 'Generate Insight'}
        </button>
      </div>

    </div>
  );
};

export default VitalsHistory;