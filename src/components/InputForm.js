import React from 'react';

export default function InputForm({ matchData, setMatchData }) {
  const inputStyle = {
    width: '100%',
    backgroundColor: 'rgba(51, 65, 85, 0.6)',
    border: '1px solid #334155',
    borderRadius: '6px',
    padding: '6px 10px',
    color: 'white',
    outline: 'none',
    fontSize: '12px',
    fontWeight: '500',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '11px',
    fontWeight: '700',
    marginBottom: '4px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  return (
    <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(4px)', border: '1px solid #334155', borderRadius: '10px', padding: '16px' }}>
      <h3 style={{ fontSize: '13px', fontWeight: '800', marginTop: 0, marginBottom: '12px', color: '#fb923c', textTransform: 'uppercase' }}>Match Data</h3>

      {/* Team 1 */}
      <div style={{ marginBottom: '10px' }}>
        <label style={{ ...labelStyle, color: '#fb923c' }}>Team 1</label>
        <input type="text" value={matchData.team1} onChange={(e) => setMatchData({ ...matchData, team1: e.target.value })} style={inputStyle} />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ ...labelStyle, color: '#fb923c' }}>Score</label>
        <input type="number" value={matchData.team1Score} onChange={(e) => setMatchData({ ...matchData, team1Score: parseInt(e.target.value) })} style={inputStyle} />
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ ...labelStyle, color: '#fb923c' }}>Wickets</label>
        <input type="number" min="0" max="10" value={matchData.wickets1} onChange={(e) => setMatchData({ ...matchData, wickets1: parseInt(e.target.value) })} style={inputStyle} />
      </div>

      <hr style={{ borderColor: '#334155', margin: '10px 0' }} />

      {/* Team 2 */}
      <div style={{ marginBottom: '10px' }}>
        <label style={{ ...labelStyle, color: '#0ea5e9' }}>Team 2</label>
        <input type="text" value={matchData.team2} onChange={(e) => setMatchData({ ...matchData, team2: e.target.value })} style={inputStyle} />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ ...labelStyle, color: '#0ea5e9' }}>Score</label>
        <input type="number" value={matchData.team2Score} onChange={(e) => setMatchData({ ...matchData, team2Score: parseInt(e.target.value) })} style={inputStyle} />
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label style={{ ...labelStyle, color: '#0ea5e9' }}>Wickets</label>
        <input type="number" min="0" max="10" value={matchData.wickets2} onChange={(e) => setMatchData({ ...matchData, wickets2: parseInt(e.target.value) })} style={inputStyle} />
      </div>

      <div>
        <label style={{ ...labelStyle, color: '#cbd5e1' }}>Overs</label>
        <input type="text" value={matchData.overs} onChange={(e) => setMatchData({ ...matchData, overs: e.target.value })} placeholder="20.0" style={inputStyle} />
      </div>
    </div>
  );
}