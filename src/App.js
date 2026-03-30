import React, { useState } from 'react';
import InputForm from './components/InputForm';
import ScoreChart from './components/ScoreChart';
import WicketsChart from './components/WicketsChart';
import StrikeRateChart from './components/StrikeRateChart';
import CaptionGenerator from './components/CaptionGenerator';

export default function App() {
  const [matchData, setMatchData] = useState({
    team1: 'RCB',
    team2: 'MI',
    team1Score: 180,
    team2Score: 165,
    wickets1: 3,
    wickets2: 7,
    overs: '20.0',
  });

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)', color: 'white', padding: '20px' }}>
      {/* Header */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '900', margin: '0 0 8px 0', background: 'linear-gradient(to right, #fb923c, #f87171)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          🏏 Cricket Graphics Generator
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>Create stunning match visuals & captions instantly</p>
      </div>

      {/* Main Container */}
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Top Row - Input + First Chart */}
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '16px', marginBottom: '16px' }}>
          <InputForm matchData={matchData} setMatchData={setMatchData} />
          <ScoreChart matchData={matchData} />
        </div>

        {/* Second Row - Two Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <WicketsChart matchData={matchData} />
          <StrikeRateChart />
        </div>

        {/* Third Row - Caption Generator (Full Width) */}
        <div>
          <CaptionGenerator matchData={matchData} />
        </div>
      </div>
    </div>
  );
}