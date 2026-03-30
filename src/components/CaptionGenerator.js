import React, { useState } from 'react';

export default function CaptionGenerator({ matchData }) {
  const [captionStyle, setCaptionStyle] = useState('professional');
  const [regenerateCount, setRegenerateCount] = useState(0);

  const generateCaption = () => {
    const { team1, team2, team1Score, team2Score, wickets1, wickets2, overs } = matchData;
    const scoresDiff = Math.abs(team1Score - team2Score);
    const winner = team1Score > team2Score ? team1 : team2;
    const loser = team1Score > team2Score ? team2 : team1;
    const winnerScore = Math.max(team1Score, team2Score);
    const loserScore = Math.min(team1Score, team2Score);

    const hypeVariations = [
      `🔥 WHAT A MATCH! 🏏\n\n${winner} DOMINATES with ${winnerScore} runs! 🎯\n${loser} fights back with ${loserScore}.\n\nThe margin? ${scoresDiff} runs of pure CRICKET! 💪\n\n#Cricket #Match #Victory #IPL #CricketLife`,
      `ABSOLUTE THRILLER! 🏏⚡\n\n${winner} takes the crown with ${winnerScore}! 🏆\n\n${loser} gave it everything but ${winner} was TOO GOOD! 🔥\n\nMargin: ${scoresDiff} runs\n\n#CricketMagic #IPL #Epic`,
    ];

    const casualVariations = [
      `yo 🏏 just watched the craziest match ever!\n\n${team1} vs ${team2} - INSANE 🤯\n\n${winner} took it with ${winnerScore} runs 🎉\n${loser} came close but fell short by ${scoresDiff} 😅\n\nwho else was on the edge of their seat?? 👀\n\n#cricket #match #live`,
      `bro that match was WILD 🏏🔥\n\n${winner} absolutely crushed it!! ${winnerScore} runs!! 💪\n${loser} tried hard but ${winner} was just better 😤\n\nwin margin: ${scoresDiff} runs\n\n#cricket #ipl #insane`,
    ];

    const analyticalVariations = [
      `Cricket Analysis 📊\n\nFinal Score:\n${team1} - ${team1Score}/${wickets1}\n${team2} - ${team2Score}/${wickets2}\n\nDifference: ${scoresDiff} runs\n\nKey: ${winner} showed exceptional batting. The bowling couldn't sustain pressure.\n\n#CricketStats #Analysis`,
    ];

    const professionalVariations = [
      `Match Summary - ${team1} vs ${team2}\n\n📈 Final Scores:\n${team1}: ${team1Score}/${wickets1} (${overs})\n${team2}: ${team2Score}/${wickets2}\n\n🏆 Winner: ${winner}\n📊 Margin: ${scoresDiff} runs\n\nA well-contested match. Both teams showed competitive cricket.\n\n#CricketMatch #Sports`,
    ];

    const variations = {
      hype: hypeVariations,
      casual: casualVariations,
      analytical: analyticalVariations,
      professional: professionalVariations,
    };

    const styleVariations = variations[captionStyle];
    const index = regenerateCount % styleVariations.length;
    return styleVariations[index];
  };

  const caption = generateCaption();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(caption);
    alert('✅ Copied!');
  };

  const handleRegenerate = () => {
    setRegenerateCount(regenerateCount + 1);
  };

  return (
    <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(4px)', border: '1px solid #334155', borderRadius: '10px', padding: '16px' }}>
      <h3 style={{ fontSize: '13px', fontWeight: '800', margin: '0 0 12px 0', color: '#10b981', textTransform: 'uppercase' }}>Caption Generator</h3>

      {/* Style Buttons */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
        {['hype', 'casual', 'analytical', 'professional'].map((style) => (
          <button
            key={style}
            onClick={() => {
              setCaptionStyle(style);
              setRegenerateCount(0);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: captionStyle === style ? '2px solid #10b981' : '1px solid #334155',
              backgroundColor: captionStyle === style ? 'rgba(16, 185, 129, 0.15)' : 'rgba(51, 65, 85, 0.5)',
              color: captionStyle === style ? '#10b981' : '#94a3b8',
              cursor: 'pointer',
              fontWeight: '700',
              fontSize: '11px',
              textTransform: 'uppercase',
            }}
          >
            {style}
          </button>
        ))}
      </div>

      {/* Caption Box */}
      <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.7)', border: '1px solid #334155', borderRadius: '8px', padding: '12px', marginBottom: '12px', minHeight: '120px', maxHeight: '180px', overflowY: 'auto' }}>
        <p style={{ color: '#cbd5e1', fontSize: '12px', lineHeight: '1.5', whiteSpace: 'pre-wrap', fontFamily: 'monospace', margin: 0 }}>
          {caption}
        </p>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={copyToClipboard} style={{ flex: 1, backgroundColor: '#10b981', color: '#000', padding: '8px', borderRadius: '6px', fontWeight: '700', border: 'none', cursor: 'pointer', fontSize: '12px' }}>
          📋 Copy
        </button>
        <button onClick={handleRegenerate} style={{ flex: 1, backgroundColor: '#6366f1', color: '#fff', padding: '8px', borderRadius: '6px', fontWeight: '700', border: 'none', cursor: 'pointer', fontSize: '12px' }}>
          🔄 New
        </button>
      </div>
    </div>
  );
}