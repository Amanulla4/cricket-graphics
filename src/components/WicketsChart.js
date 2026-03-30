import React, { useRef } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import html2canvas from 'html2canvas';

export default function WicketsChart({ matchData }) {
  const graphRef = useRef(null);

  const downloadGraph = async () => {
    if (graphRef.current) {
      try {
        const canvas = await html2canvas(graphRef.current, { backgroundColor: '#0f172a', scale: 2 });
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = 'wickets-status.png';
        link.click();
      } catch (error) {
        console.error('Error downloading graph:', error);
      }
    }
  };

  const wicketsData = [
    { name: 'Lost', value: matchData.wickets1 },
    { name: 'Remaining', value: 10 - matchData.wickets1 },
  ];

  const COLORS = ['#ff6b6b', '#4ecdc4'];

  return (
    <div ref={graphRef} style={{ backgroundColor: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(4px)', border: '1px solid #334155', borderRadius: '10px', padding: '16px' }}>
      <h3 style={{ fontSize: '13px', fontWeight: '800', margin: '0 0 12px 0', color: '#a78bfa', textTransform: 'uppercase' }}>{matchData.team1} - Wickets</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={wicketsData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
            {COLORS.map((color, index) => (
              <Cell key={`cell-${index}`} fill={color} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }} />
        </PieChart>
      </ResponsiveContainer>
      <button onClick={downloadGraph} style={{ marginTop: '10px', width: '100%', backgroundColor: '#a78bfa', color: '#000', padding: '8px', borderRadius: '6px', fontWeight: '700', border: 'none', cursor: 'pointer', fontSize: '12px' }}>
        ⬇️ Download
      </button>
    </div>
  );
}