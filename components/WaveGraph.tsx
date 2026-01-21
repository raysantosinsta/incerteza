import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { DataPoint } from '../types';

interface WaveGraphProps {
  data: DataPoint[];
  title: string;
  xLabel: string;
  yLabel: string;
  color: string;
  domainX: [number, number];
  uncertaintyValue: number;
  uncertaintyLabel: string;
}

const WaveGraph: React.FC<WaveGraphProps> = ({
  data,
  title,
  xLabel,
  yLabel,
  color,
  domainX,
  uncertaintyValue,
  uncertaintyLabel
}) => {
  return (
    <div className="bg-slate-800 rounded-lg p-4 shadow-lg border border-slate-700 flex flex-col h-full">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
        <div className="bg-slate-900 px-3 py-1 rounded text-sm font-mono border border-slate-600">
          {uncertaintyLabel} = {uncertaintyValue.toFixed(3)}
        </div>
      </div>
      <div className="flex-grow w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey="x" 
              type="number" 
              domain={domainX} 
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              label={{ value: xLabel, position: 'insideBottomRight', offset: -5, fill: '#cbd5e1' }}
            />
            <YAxis 
              hide={true} 
              domain={[0, 'auto']}
              label={{ value: yLabel, angle: -90, position: 'insideLeft', fill: '#cbd5e1' }}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', color: '#f1f5f9' }}
              itemStyle={{ color: color }}
              labelFormatter={(val) => `${xLabel}: ${Number(val).toFixed(2)}`}
              formatter={(val: number) => [val.toFixed(4), yLabel]}
            />
            <Area 
              type="monotone" 
              dataKey="y" 
              stroke={color} 
              fillOpacity={1} 
              fill={`url(#gradient-${color})`} 
              isAnimationActive={false} // Disable internal recharts animation for performance
            />
            {/* Visual indicators for Uncertainty Width */}
            <ReferenceLine x={uncertaintyValue} stroke="#ffffff" strokeDasharray="3 3" opacity={0.5} />
            <ReferenceLine x={-uncertaintyValue} stroke="#ffffff" strokeDasharray="3 3" opacity={0.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-slate-400 mt-2 text-center italic">
        A largura da curva representa a incerteza {uncertaintyLabel}.
      </p>
    </div>
  );
};

export default WaveGraph;