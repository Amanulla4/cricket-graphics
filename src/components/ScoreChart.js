import React, { useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import html2canvas from 'html2canvas';

export default function ScoreChart({ matchData }) {
  const graphRef = useRef(null);

  const downloadGraph = async () => {
    if (graphRef.current) {
      try {
        const canvas = await html2canvas(graphRef.current, { backgroundColor: '#0f172a', scale: 2 });
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = 'score-comparison.png';
        link.click();
      } catch (error) {
        console.error('Error downloading graph:', error);
      }
    }
  };

  const scoreComparison = [
    { name: matchData.team1, score: matchData.team1Score },
    { name: matchData.team2, score: matchData.team2Score },
  ];

  return (
    <div ref={graphRef} style={{ backgroundColor: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(4px)', border: '1px solid #334155', borderRadius: '10px', padding: '16px' }}>
      <h3 style={{ fontSize: '13px', fontWeight: '800', margin: '0 0 12px 0', color: '#fb923c', textTransform: 'uppercase' }}>Score Comparison</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={scoreComparison}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
          <YAxis stroke="#94a3b8" fontSize={11} />
          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }} />
          <Bar dataKey="score" fill="#fb923c" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <button onClick={downloadGraph} style={{ marginTop: '10px', width: '100%', backgroundColor: '#fb923c', color: '#000', padding: '8px', borderRadius: '6px', fontWeight: '700', border: 'none', cursor: 'pointer', fontSize: '12px' }}>
        ⬇️ Download
      </button>
    </div>
  );
}