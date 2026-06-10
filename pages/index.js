import { useState, useEffect, useMemo } from 'react';
import { database } from '../lib/firebase';
import { ref, set, get, update } from 'firebase/database';
import styles from '../styles/Home.module.css';

// ============= FASE DE GRUPOS =============
const GROUP_MATCHES = [
  // GRUPO A
  { id: 1, group: 'A', team1: 'México', team2: 'Sudáfrica', date: '2026-06-12' },
  { id: 2, group: 'A', team1: 'Corea del Sur', team2: 'Czechia', date: '2026-06-12' },
  { id: 3, group: 'A', team1: 'México', team2: 'Corea del Sur', date: '2026-06-17' },
  { id: 4, group: 'A', team1: 'Sudáfrica', team2: 'Czechia', date: '2026-06-17' },
  { id: 5, group: 'A', team1: 'Czechia', team2: 'México', date: '2026-06-22' },
  { id: 6, group: 'A', team1: 'Sudáfrica', team2: 'Corea del Sur', date: '2026-06-22' },
  // GRUPO B
  { id: 7, group: 'B', team1: 'Canadá', team2: 'Suiza', date: '2026-06-12' },
  { id: 8, group: 'B', team1: 'Qatar', team2: 'Bosnia y Herzegovina', date: '2026-06-12' },
  { id: 9, group: 'B', team1: 'Canadá', team2: 'Qatar', date: '2026-06-17' },
  { id: 10, group: 'B', team1: 'Suiza', team2: 'Bosnia y Herzegovina', date: '2026-06-17' },
  { id: 11, group: 'B', team1: 'Bosnia y Herzegovina', team2: 'Canadá', date: '2026-06-22' },
  { id: 12, group: 'B', team1: 'Suiza', team2: 'Qatar', date: '2026-06-22' },
  // GRUPO C
  { id: 13, group: 'C', team1: 'Brasil', team2: 'Marruecos', date: '2026-06-13' },
  { id: 14, group: 'C', team1: 'Haití', team2: 'Escocia', date: '2026-06-13' },
  { id: 15, group: 'C', team1: 'Brasil', team2: 'Haití', date: '2026-06-18' },
  { id: 16, group: 'C', team1: 'Marruecos', team2: 'Escocia', date: '2026-06-18' },
  { id: 17, group: 'C', team1: 'Escocia', team2: 'Brasil', date: '2026-06-23' },
  { id: 18, group: 'C', team1: 'Marruecos', team2: 'Haití', date: '2026-06-23' },
  // GRUPO D
  { id: 19, group: 'D', team1: 'USA', team2: 'Paraguay', date: '2026-06-13' },
  { id: 20, group: 'D', team1: 'Australia', team2: 'Turquía', date: '2026-06-13' },
  { id: 21, group: 'D', team1: 'USA', team2: 'Australia', date: '2026-06-18' },
  { id: 22, group: 'D', team1: 'Paraguay', team2: 'Turquía', date: '2026-06-18' },
  { id: 23, group: 'D', team1: 'Turquía', team2: 'USA', date: '2026-06-23' },
  { id: 24, group: 'D', team1: 'Paraguay', team2: 'Australia', date: '2026-06-23' },
  // GRUPO E
  { id: 25, group: 'E', team1: 'Alemania', team2: 'Curazao', date: '2026-06-14' },
  { id: 26, group: 'E', team1: 'Costa de Marfil', team2: 'Ecuador', date: '2026-06-14' },
  { id: 27, group: 'E', team1: 'Alemania', team2: 'Costa de Marfil', date: '2026-06-19' },
  { id: 28, group: 'E', team1: 'Curazao', team2: 'Ecuador', date: '2026-06-19' },
  { id: 29, group: 'E', team1: 'Ecuador', team2: 'Alemania', date: '2026-06-24' },
  { id: 30, group: 'E', team1: 'Curazao', team2: 'Costa de Marfil', date: '2026-06-24' },
  // GRUPO F
  { id: 31, group: 'F', team1: 'Países Bajos', team2: 'Japón', date: '2026-06-14' },
  { id: 32, group: 'F', team1: 'Túnez', team2: 'Suecia', date: '2026-06-14' },
  { id: 33, group: 'F', team1: 'Países Bajos', team2: 'Túnez', date: '2026-06-19' },
  { id: 34, group: 'F', team1: 'Japón', team2: 'Suecia', date: '2026-06-19' },
  { id: 35, group: 'F', team1: 'Suecia', team2: 'Países Bajos', date: '2026-06-24' },
  { id: 36, group: 'F', team1: 'Japón', team2: 'Túnez', date: '2026-06-24' },
  // GRUPO G
  { id: 37, group: 'G', team1: 'Bélgica', team2: 'Egipto', date: '2026-06-15' },
  { id: 38, group: 'G', team1: 'Irán', team2: 'Nueva Zelanda', date: '2026-06-15' },
  { id: 39, group: 'G', team1: 'Bélgica', team2: 'Irán', date: '2026-06-20' },
  { id: 40, group: 'G', team1: 'Egipto', team2: 'Nueva Zelanda', date: '2026-06-20' },
  { id: 41, group: 'G', team1: 'Nueva Zelanda', team2: 'Bélgica', date: '2026-06-25' },
  { id: 42, group: 'G', team1: 'Egipto', team2: 'Irán', date: '2026-06-25' },
  // GRUPO H
  { id: 43, group: 'H', team1: 'España', team2: 'Cabo Verde', date: '2026-06-15' },
  { id: 44, group: 'H', team1: 'Arabia Saudita', team2: 'Uruguay', date: '2026-06-15' },
  { id: 45, group: 'H', team1: 'España', team2: 'Arabia Saudita', date: '2026-06-20' },
  { id: 46, group: 'H', team1: 'Cabo Verde', team2: 'Uruguay', date: '2026-06-20' },
  { id: 47, group: 'H', team1: 'Uruguay', team2: 'España', date: '2026-06-25' },
  { id: 48, group: 'H', team1: 'Cabo Verde', team2: 'Arabia Saudita', date: '2026-06-25' },
  // GRUPO I
  { id: 49, group: 'I', team1: 'Francia', team2: 'Senegal', date: '2026-06-16' },
  { id: 50, group: 'I', team1: 'Noruega', team2: 'Irak', date: '2026-06-16' },
  { id: 51, group: 'I', team1: 'Francia', team2: 'Noruega', date: '2026-06-21' },
  { id: 52, group: 'I', team1: 'Senegal', team2: 'Irak', date: '2026-06-21' },
  { id: 53, group: 'I', team1: 'Irak', team2: 'Francia', date: '2026-06-26' },
  { id: 54, group: 'I', team1: 'Senegal', team2: 'Noruega', date: '2026-06-26' },
  // GRUPO J
  { id: 55, group: 'J', team1: 'Argentina', team2: 'Argelia', date: '2026-06-16' },
  { id: 56, group: 'J', team1: 'Austria', team2: 'Jordania', date: '2026-06-16' },
  { id: 57, group: 'J', team1: 'Argentina', team2: 'Austria', date: '2026-06-21' },
  { id: 58, group: 'J', team1: 'Argelia', team2: 'Jordania', date: '2026-06-21' },
  { id: 59, group: 'J', team1: 'Jordania', team2: 'Argentina', date: '2026-06-26' },
  { id: 60, group: 'J', team1: 'Argelia', team2: 'Austria', date: '2026-06-26' },
  // GRUPO K
  { id: 61, group: 'K', team1: 'Portugal', team2: 'Uzbekistán', date: '2026-06-17' },
  { id: 62, group: 'K', team1: 'Colombia', team2: 'DR Congo', date: '2026-06-17' },
  { id: 63, group: 'K', team1: 'Portugal', team2: 'Colombia', date: '2026-06-22' },
  { id: 64, group: 'K', team1: 'Uzbekistán', team2: 'DR Congo', date: '2026-06-22' },
  { id: 65, group: 'K', team1: 'DR Congo', team2: 'Portugal', date: '2026-06-27' },
  { id: 66, group: 'K', team1: 'Uzbekistán', team2: 'Colombia', date: '2026-06-27' },
  // GRUPO L
  { id: 67, group: 'L', team1: 'Inglaterra', team2: 'Croacia', date: '2026-06-18' },
  { id: 68, group: 'L', team1: 'Ghana', team2: 'Panamá', date: '2026-06-18' },
  { id: 69, group: 'L', team1: 'Inglaterra', team2: 'Ghana', date: '2026-06-23' },
  { id: 70, group: 'L', team1: 'Croacia', team2: 'Panamá', date: '2026-06-23' },
  { id: 71, group: 'L', team1: 'Panamá', team2: 'Inglaterra', date: '2026-06-28' },
  { id: 72, group: 'L', team1: 'Croacia', team2: 'Ghana', date: '2026-06-28' },
];

// ============= FUNCIONES =============
const calculateGroupStandings = (results) => {
  const groups = {};
  
  GROUP_MATCHES.forEach(match => {
    if (!groups[match.group]) {
      groups[match.group] = {};
      [match.team1, match.team2].forEach(team => {
        groups[match.group][team] = { points: 0, gf: 0, ga: 0 };
      });
    }
    
    const result = results[match.id];
    if (result) {
      const { score1, score2 } = result;
      groups[match.group][match.team1].gf += score1;
      groups[match.group][match.team1].ga += score2;
      groups[match.group][match.team2].gf += score2;
      groups[match.group][match.team2].ga += score1;
      
      if (score1 > score2) {
        groups[match.group][match.team1].points += 3;
      } else if (score2 > score1) {
        groups[match.group][match.team2].points += 3;
      } else {
        groups[match.group][match.team1].points += 1;
        groups[match.group][match.team2].points += 1;
      }
    }
  });
  
  const standings = {};
  Object.keys(groups).forEach(group => {
    standings[group] = Object.entries(groups[group])
      .map(([team, stats]) => ({ team, ...stats, diff: stats.gf - stats.ga }))
      .sort((a, b) => b.points - a.points || b.diff - a.diff || b.gf - a.gf);
  });
  
  return standings;
};

export default function Home() {
  const [results, setResults] = useState({});
  const [userId, setUserId] = useState('');
  const [userNameInput, setUserNameInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('groups');
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [score1, setScore1] = useState('');
  const [score2, setScore2] = useState('');

  useEffect(() => {
    const id = localStorage.getItem('userId');
    if (id) {
      setUserId(id);
      loadUserData(id);
    } else {
      setLoading(false);
    }
  }, []);

  const initializeUser = async () => {
    if (!userNameInput.trim()) {
      alert('Por favor ingresa tu nombre');
      return;
    }
    const id = Math.random().toString(36).substring(7);
    localStorage.setItem('userId', id);
    localStorage.setItem('userName', userNameInput);
    setUserId(id);
    await set(ref(database, `users/${id}`), {
      name: userNameInput,
      results: {},
    });
    setLoading(false);
  };

  const loadUserData = async (id) => {
    try {
      const snapshot = await get(ref(database, `users/${id}`));
      if (snapshot.exists()) {
        setResults(snapshot.val().results || {});
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setLoading(false);
  };

  const saveResult = async (matchId, s1, s2) => {
    const newResults = { ...results, [matchId]: { score1: parseInt(s1), score2: parseInt(s2) } };
    setResults(newResults);
    try {
      await update(ref(database, `users/${userId}`), {
        results: newResults,
      });
    } catch (error) {
      console.error('Error saving:', error);
    }
    setSelectedMatch(null);
    setScore1('');
    setScore2('');
  };

  const standings = useMemo(() => calculateGroupStandings(results), [results]);

  if (loading) return <div className={styles.container}>Cargando...</div>;

  if (!userId) {
    return (
      <div className={styles.container}>
        <h1>⚽ Quiniela Mundial 2026</h1>
        <div className={styles.loginBox}>
          <input
            type="text"
            placeholder="Tu nombre"
            value={userNameInput}
            onChange={(e) => setUserNameInput(e.target.value)}
            className={styles.input}
          />
          <button onClick={initializeUser} className={styles.btn}>Entrar</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1>⚽ Quiniela Mundial 2026 (104 partidos)</h1>
      <p className={styles.userName}>Hola, <strong>{localStorage.getItem('userName')}</strong></p>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button 
          onClick={() => setTab('groups')} 
          style={{ padding: '10px 20px', background: tab === 'groups' ? '#667eea' : '#ccc', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold' }}
        >
          Resultados (72)
        </button>
        <button 
          onClick={() => setTab('standings')} 
          style={{ padding: '10px 20px', background: tab === 'standings' ? '#667eea' : '#ccc', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold' }}
        >
          Tablas
        </button>
      </div>

      {tab === 'groups' && (
        <div className={styles.matchesGrid}>
          {GROUP_MATCHES.map((match) => {
            const result = results[match.id];
            return (
              <div key={match.id} className={styles.matchCard}>
                <p className={styles.date}>{match.date} - Grupo {match.group}</p>
                <div className={styles.teams}>
                  <span>{match.team1}</span>
                  <span>vs</span>
                  <span>{match.team2}</span>
                </div>
                {result ? (
                  <div style={{ fontSize: '1.3em', fontWeight: 'bold', textAlign: 'center', margin: '10px 0', color: '#fff' }}>
                    {result.score1} - {result.score2}
                    <button 
                      onClick={() => setSelectedMatch(match.id)}
                      style={{ marginLeft: '10px', padding: '5px 10px', fontSize: '0.7em', background: '#ff6b6b', border: 'none', color: 'white', borderRadius: '3px', cursor: 'pointer' }}
                    >
                      Editar
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setSelectedMatch(match.id)}
                    className={styles.btn}
                    style={{ width: '100%', marginTop: '10px' }}
                  >
                    Ingresar resultado
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'standings' && (
        <div>
          {Object.keys(standings).map(group => (
            <div key={group} style={{ marginBottom: '30px' }}>
              <h3 style={{ color: 'white', borderBottom: '2px solid #667eea', paddingBottom: '10px' }}>Grupo {group}</h3>
              <table style={{ width: '100%', color: 'white', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.1)' }}>
                    <th style={{ padding: '10px', textAlign: 'left' }}>Pos</th>
                    <th style={{ padding: '10px', textAlign: 'left' }}>Equipo</th>
                    <th style={{ padding: '10px', textAlign: 'center' }}>PJ</th>
                    <th style={{ padding: '10px', textAlign: 'center' }}>Pts</th>
                    <th style={{ padding: '10px', textAlign: 'center' }}>GF</th>
                    <th style={{ padding: '10px', textAlign: 'center' }}>GC</th>
                    <th style={{ padding: '10px', textAlign: 'center' }}>Dif</th>
                  </tr>
                </thead>
                <tbody>
                  {standings[group].map((team, idx) => (
                    <tr key={team.team} style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', background: idx < 2 ? 'rgba(102, 126, 234, 0.3)' : 'transparent' }}>
                      <td style={{ padding: '10px' }}>{idx + 1}</td>
                      <td style={{ padding: '10px', fontWeight: 'bold' }}>{team.team}</td>
                      <td style={{ padding: '10px', textAlign: 'center' }}>3</td>
                      <td style={{ padding: '10px', textAlign: 'center', fontSize: '1.1em', fontWeight: 'bold' }}>{team.points}</td>
                      <td style={{ padding: '10px', textAlign: 'center' }}>{team.gf}</td>
                      <td style={{ padding: '10px', textAlign: 'center' }}>{team.ga}</td>
                      <td style={{ padding: '10px', textAlign: 'center' }}>{team.diff > 0 ? '+' : ''}{team.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: '0.85em', color: '#ddd', marginTop: '10px' }}>Los primeros 2 avanzan a Round of 32</p>
            </div>
          ))}
        </div>
      )}

      {selectedMatch && (
        <div style={{
          position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          background: '#333', padding: '30px', borderRadius: '10px', zIndex: 1000,
          boxShadow: '0 10px 40px rgba(0,0,0,0.5)', minWidth: '300px'
        }}>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>Ingresar resultado</h2>
          <p style={{ color: '#ddd' }}>
            {GROUP_MATCHES.find(m => m.id === selectedMatch)?.team1} vs {GROUP_MATCHES.find(m => m.id === selectedMatch)?.team2}
          </p>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <input
              type="number"
              min="0"
              value={score1}
              onChange={(e) => setScore1(e.target.value)}
              placeholder="Goles 1"
              style={{ flex: 1, padding: '10px', borderRadius: '5px', border: 'none', fontSize: '1em' }}
            />
            <span style={{ color: 'white', fontSize: '1.2em', fontWeight: 'bold', alignSelf: 'center' }}>-</span>
            <input
              type="number"
              min="0"
              value={score2}
              onChange={(e) => setScore2(e.target.value)}
              placeholder="Goles 2"
              style={{ flex: 1, padding: '10px', borderRadius: '5px', border: 'none', fontSize: '1em' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => saveResult(selectedMatch, score1, score2)}
              style={{ flex: 1, padding: '10px', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Guardar
            </button>
            <button
              onClick={() => setSelectedMatch(null)}
              style={{ flex: 1, padding: '10px', background: '#999', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {selectedMatch && <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', zIndex: 999 }} onClick={() => setSelectedMatch(null)} />}
    </div>
  );
}
