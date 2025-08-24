import React, { useState } from 'react';

const suspects = [
  { id: 'john', name: 'John' },
  { id: 'mary', name: 'Mary' },
  { id: 'alice', name: 'Alice' },
  { id: 'bruno', name: 'Bruno' },
  { id: 'sophie', name: 'Sophie' },
];

const crimes = [
  { id: 'vol', name: 'Vol' },
  { id: 'assassinat', name: 'Assassinat' },
  { id: 'escroquerie', name: 'Escroquerie' },
];

export default function App() {
  const [selectedSuspect, setSelectedSuspect] = useState('');
  const [selectedCrime, setSelectedCrime] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInvestigate = async () => {
    if (!selectedSuspect || !selectedCrime) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('http://localhost:5000/enquete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ suspect: selectedSuspect, crime: selectedCrime }),
      });
      if (!res.ok) throw new Error(`Erreur serveur ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  const container = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#0a0a0a',
    fontFamily: 'Courier New, monospace',
    color: '#fff',
    padding: '20px',
  };

  const dashboardCard = {
    background: '#111111',
    padding: '40px',
    borderRadius: '15px',
    width: '90%',
    maxWidth: '720px',
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
    boxShadow: '0 0 30px #00ffea',
    alignItems: 'center',
  };

  const title = { fontSize: '2.8rem', color: '#00ffea', marginBottom: '5px', letterSpacing: '2px' };
  const subtitle = { color: '#aaa', fontSize: '1.1rem', marginBottom: '20px' };

  const section = { width: '100%', textAlign: 'center' };
  const options = { display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' };

  const neonButton = (active, color) => ({
    padding: '12px 28px',
    borderRadius: '12px',
    background: active ? color : '#222222',
    color: active ? '#000' : '#fff',
    fontWeight: 'bold',
    cursor: 'pointer',
    minWidth: '90px',
    textAlign: 'center',
    border: `2px solid ${color}`,
    boxShadow: active ? `0 0 20px ${color}` : 'none',
    transition: 'all 0.3s',
  });

  const mainButton = {
    padding: '16px 45px',
    borderRadius: '25px',
    border: 'none',
    background: 'linear-gradient(90deg, #00ffea, #ff00ff)',
    color: '#0a0a0a',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 0 25px #00ffea',
    transition: 'all 0.3s',
    marginTop: '15px',
  };

  const resultStyle = (guilty) => ({
    padding: '25px 50px',
    borderRadius: '20px',
    fontSize: '1.8rem',
    fontWeight: 'bold',
    marginTop: '20px',
    color: '#0a0a0a',
    background: guilty ? '#ff00ff' : '#00ffea',
    boxShadow: `0 0 25px ${guilty ? '#ff00ff' : '#00ffea'}`,
  });

  return (
    <div style={container}>
      <div style={dashboardCard}>
        <h1 style={title}>ENQUÊTE MATRIX</h1>
        <p style={subtitle}>Sélectionnez le suspect et le crime pour analyser</p>

        <div style={section}>
          <h3 style={{ marginBottom: '12px', color: '#00ffea' }}>Suspects</h3>
          <div style={options}>
            {suspects.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSuspect(s.id)}
                style={neonButton(selectedSuspect === s.id, '#00ffea')}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>

        <div style={section}>
          <h3 style={{ marginBottom: '12px', color: '#ff00ff' }}>Crimes</h3>
          <div style={options}>
            {crimes.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCrime(c.id)}
                style={neonButton(selectedCrime === c.id, '#ff00ff')}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <button
          style={{ ...mainButton, opacity: !selectedSuspect || !selectedCrime || loading ? 0.5 : 1 }}
          disabled={!selectedSuspect || !selectedCrime || loading}
          onClick={handleInvestigate}
        >
          {loading ? 'ANALYSE...' : 'LANCER L’ANALYSE'}
        </button>

        {result && (
          <div style={resultStyle(result.isguilty === 'guilty')}>
            {result.isguilty === 'guilty' ? '💀 COUPABLE' : '✅ INNOCENT'}
          </div>
        )}
      </div>
    </div>
  );
}
