import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { ref, push, set, onValue, update } from 'firebase/database';
import styles from '../styles/Home.module.css';

const PARTIDOS = [
  // GRUPOS - Día 1
  { id: 1, fase: 'Grupos', grupo: 'A', fecha: '11/06', local: 'Mexico', visitante: 'South Africa' },
  { id: 2, fase: 'Grupos', grupo: 'A', fecha: '12/06', local: 'South Korea', visitante: 'Czech Republic' },
  { id: 3, fase: 'Grupos', grupo: 'B', fecha: '12/06', local: 'Canada', visitante: 'Bosnia & Herzegovina' },
  { id: 4, fase: 'Grupos', grupo: 'D', fecha: '13/06', local: 'USA', visitante: 'Paraguay' },
  { id: 5, fase: 'Grupos', grupo: 'B', fecha: '13/06', local: 'Qatar', visitante: 'Switzerland' },
  { id: 6, fase: 'Grupos', grupo: 'C', fecha: '13/06', local: 'Brazil', visitante: 'Morocco' },
  { id: 7, fase: 'Grupos', grupo: 'C', fecha: '14/06', local: 'Haiti', visitante: 'Scotland' },
  { id: 8, fase: 'Grupos', grupo: 'D', fecha: '14/06', local: 'Australia', visitante: 'Turkey' },
  { id: 9, fase: 'Grupos', grupo: 'E', fecha: '14/06', local: 'Germany', visitante: 'Curacao' },
  { id: 10, fase: 'Grupos', grupo: 'F', fecha: '14/06', local: 'Netherlands', visitante: 'Japan' },
  { id: 11, fase: 'Grupos', grupo: 'E', fecha: '15/06', local: 'Ivory Coast', visitante: 'Ecuador' },
  { id: 12, fase: 'Grupos', grupo: 'F', fecha: '15/06', local: 'Sweden', visitante: 'Tunisia' },
  { id: 13, fase: 'Grupos', grupo: 'H', fecha: '15/06', local: 'Spain', visitante: 'Cape Verde' },
  { id: 14, fase: 'Grupos', grupo: 'G', fecha: '15/06', local: 'Belgium', visitante: 'Egypt' },
  { id: 15, fase: 'Grupos', grupo: 'H', fecha: '16/06', local: 'Saudi Arabia', visitante: 'Uruguay' },
  { id: 16, fase: 'Grupos', grupo: 'G', fecha: '16/06', local: 'Iran', visitante: 'New Zealand' },
  { id: 17, fase: 'Grupos', grupo: 'I', fecha: '16/06', local: 'France', visitante: 'Senegal' },
  { id: 18, fase: 'Grupos', grupo: 'I', fecha: '16/06', local: 'Iraq', visitante: 'Norway' },
  { id: 19, fase: 'Grupos', grupo: 'J', fecha: '17/06', local: 'Argentina', visitante: 'Algeria' },
  { id: 20, fase: 'Grupos', grupo: 'J', fecha: '17/06', local: 'Austria', visitante: 'Jordan' },
  { id: 21, fase: 'Grupos', grupo: 'K', fecha: '17/06', local: 'Portugal', visitante: 'DR Congo' },
  { id: 22, fase: 'Grupos', grupo: 'L', fecha: '17/06', local: 'England', visitante: 'Croatia' },
  { id: 23, fase: 'Grupos', grupo: 'L', fecha: '18/06', local: 'Ghana', visitante: 'Panama' },
  { id: 24, fase: 'Grupos', grupo: 'K', fecha: '18/06', local: 'Uzbekistan', visitante: 'Colombia' },
  { id: 25, fase: 'Grupos', grupo: 'A', fecha: '18/06', local: 'Czech Republic', visitante: 'South Africa' },
  { id: 26, fase: 'Grupos', grupo: 'B', fecha: '18/06', local: 'Switzerland', visitante: 'Bosnia & Herzegovina' },
  { id: 27, fase: 'Grupos', grupo: 'B', fecha: '18/06', local: 'Canada', visitante: 'Qatar' },
  { id: 28, fase: 'Grupos', grupo: 'A', fecha: '19/06', local: 'Mexico', visitante: 'South Korea' },
  { id: 29, fase: 'Grupos', grupo: 'D', fecha: '19/06', local: 'USA', visitante: 'Australia' },
  { id: 30, fase: 'Grupos', grupo: 'C', fecha: '19/06', local: 'Scotland', visitante: 'Morocco' },
  { id: 31, fase: 'Grupos', grupo: 'C', fecha: '20/06', local: 'Brazil', visitante: 'Haiti' },
  { id: 32, fase: 'Grupos', grupo: 'D', fecha: '20/06', local: 'Turkey', visitante: 'Paraguay' },
  { id: 33, fase: 'Grupos', grupo: 'F', fecha: '20/06', local: 'Netherlands', visitante: 'Sweden' },
  { id: 34, fase: 'Grupos', grupo: 'E', fecha: '20/06', local: 'Germany', visitante: 'Ivory Coast' },
  { id: 35, fase: 'Grupos', grupo: 'E', fecha: '21/06', local: 'Ecuador', visitante: 'Curacao' },
  { id: 36, fase: 'Grupos', grupo: 'F', fecha: '21/06', local: 'Tunisia', visitante: 'Japan' },
  { id: 37, fase: 'Grupos', grupo: 'H', fecha: '21/06', local: 'Spain', visitante: 'Saudi Arabia' },
  { id: 38, fase: 'Grupos', grupo: 'G', fecha: '21/06', local: 'Belgium', visitante: 'Iran' },
  { id: 39, fase: 'Grupos', grupo: 'H', fecha: '21/06', local: 'Uruguay', visitante: 'Cape Verde' },
  { id: 40, fase: 'Grupos', grupo: 'G', fecha: '22/06', local: 'New Zealand', visitante: 'Egypt' },
  { id: 41, fase: 'Grupos', grupo: 'J', fecha: '22/06', local: 'Argentina', visitante: 'Austria' },
  { id: 42, fase: 'Grupos', grupo: 'I', fecha: '22/06', local: 'France', visitante: 'Iraq' },
  { id: 43, fase: 'Grupos', grupo: 'I', fecha: '23/06', local: 'Norway', visitante: 'Senegal' },
  { id: 44, fase: 'Grupos', grupo: 'J', fecha: '23/06', local: 'Jordan', visitante: 'Algeria' },
  { id: 45, fase: 'Grupos', grupo: 'K', fecha: '23/06', local: 'Portugal', visitante: 'Uzbekistan' },
  { id: 46, fase: 'Grupos', grupo: 'L', fecha: '23/06', local: 'England', visitante: 'Ghana' },
  { id: 47, fase: 'Grupos', grupo: 'L', fecha: '24/06', local: 'Panama', visitante: 'Croatia' },
  { id: 48, fase: 'Grupos', grupo: 'K', fecha: '24/06', local: 'Colombia', visitante: 'DR Congo' },
  { id: 49, fase: 'Grupos', grupo: 'B', fecha: '24/06', local: 'Switzerland', visitante: 'Canada' },
  { id: 50, fase: 'Grupos', grupo: 'B', fecha: '24/06', local: 'Bosnia & Herzegovina', visitante: 'Qatar' },
  { id: 51, fase: 'Grupos', grupo: 'C', fecha: '24/06', local: 'Morocco', visitante: 'Haiti' },
  { id: 52, fase: 'Grupos', grupo: 'C', fecha: '24/06', local: 'Scotland', visitante: 'Brazil' },
  { id: 53, fase: 'Grupos', grupo: 'A', fecha: '25/06', local: 'South Africa', visitante: 'South Korea' },
  { id: 54, fase: 'Grupos', grupo: 'A', fecha: '25/06', local: 'Czech Republic', visitante: 'Mexico' },
  { id: 55, fase: 'Grupos', grupo: 'E', fecha: '25/06', local: 'Curacao', visitante: 'Ivory Coast' },
  { id: 56, fase: 'Grupos', grupo: 'E', fecha: '25/06', local: 'Ecuador', visitante: 'Germany' },
  { id: 57, fase: 'Grupos', grupo: 'F', fecha: '26/06', local: 'Tunisia', visitante: 'Netherlands' },
  { id: 58, fase: 'Grupos', grupo: 'F', fecha: '26/06', local: 'Japan', visitante: 'Sweden' },
  { id: 59, fase: 'Grupos', grupo: 'D', fecha: '26/06', local: 'Turkey', visitante: 'USA' },
  { id: 60, fase: 'Grupos', grupo: 'D', fecha: '26/06', local: 'Paraguay', visitante: 'Australia' },
  { id: 61, fase: 'Grupos', grupo: 'I', fecha: '26/06', local: 'Norway', visitante: 'France' },
  { id: 62, fase: 'Grupos', grupo: 'I', fecha: '26/06', local: 'Senegal', visitante: 'Iraq' },
  { id: 63, fase: 'Grupos', grupo: 'H', fecha: '27/06', local: 'Cape Verde', visitante: 'Saudi Arabia' },
  { id: 64, fase: 'Grupos', grupo: 'H', fecha: '27/06', local: 'Uruguay', visitante: 'Spain' },
  { id: 65, fase: 'Grupos', grupo: 'G', fecha: '27/06', local: 'New Zealand', visitante: 'Belgium' },
  { id: 66, fase: 'Grupos', grupo: 'G', fecha: '27/06', local: 'Egypt', visitante: 'Iran' },
  { id: 67, fase: 'Grupos', grupo: 'L', fecha: '27/06', local: 'Panama', visitante: 'England' },
  { id: 68, fase: 'Grupos', grupo: 'L', fecha: '27/06', local: 'Croatia', visitante: 'Ghana' },
  { id: 69, fase: 'Grupos', grupo: 'K', fecha: '28/06', local: 'Colombia', visitante: 'Portugal' },
  { id: 70, fase: 'Grupos', grupo: 'K', fecha: '28/06', local: 'DR Congo', visitante: 'Uzbekistan' },
  { id: 71, fase: 'Grupos', grupo: 'J', fecha: '28/06', local: 'Algeria', visitante: 'Austria' },
  { id: 72, fase: 'Grupos', grupo: 'J', fecha: '28/06', local: 'Jordan', visitante: 'Argentina' },
];

export default function Home() {
  const [players, setPlayers] = useState([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [predictions, setPredictions] = useState({});
  const [results, setResults] = useState({});
  const [activeTab, setActiveTab] = useState('predicciones');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar jugadores
    const playersRef = ref(db, 'players');
    onValue(playersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setPlayers(Object.entries(data).map(([key, val]) => ({ id: key, ...val })));
      }
      setLoading(false);
    });

    // Cargar predicciones
    const predictionsRef = ref(db, 'predictions');
    onValue(predictionsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) setPredictions(data);
    });

    // Cargar resultados
    const resultsRef = ref(db, 'results');
    onValue(resultsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) setResults(data);
    });
  }, []);

  const addPlayer = async () => {
    if (newPlayerName.trim()) {
      const newPlayerRef = push(ref(db, 'players'));
      await set(newPlayerRef, { name: newPlayerName });
      setNewPlayerName('');
    }
  };

  const updatePrediction = async (matchId, playerId, score) => {
    const key = `${matchId}-${playerId}`;
    await set(ref(db, `predictions/${key}`), score);
  };

  const updateResult = async (matchId, score) => {
    await set(ref(db, `results/${matchId}`), score);
  };

  const calculatePoints = (prediction, result) => {
    if (!result) return 0;
    const [predLocal, predVisit] = prediction.split('-').map(Number);
    const [resLocal, resVisit] = result.split('-').map(Number);

    if (predLocal === resLocal && predVisit === resVisit) return 3;
    if ((predLocal > predVisit && resLocal > resVisit) ||
        (predLocal < predVisit && resLocal < resVisit) ||
        (predLocal === predVisit && resLocal === resVisit)) return 1;
    return 0;
  };

  const getRanking = () => {
    return players.map(player => {
      let points = 0;
      PARTIDOS.forEach(match => {
        const predKey = `${match.id}-${player.id}`;
        const pred = predictions[predKey];
        const result = results[match.id];
        if (pred && result) {
          points += calculatePoints(pred, result);
        }
      });
      return { ...player, points };
    }).sort((a, b) => b.points - a.points);
  };

  const ranking = getRanking();

  if (loading) return <div className={styles.loading}>Cargando...</div>;

  return (
    <div className={styles.container}>
      <head>
        <title>Quiniela Mundial 2026</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>

      <div className={styles.header}>
        <h1>⚽ Quiniela Mundial 2026</h1>
        <p>Predice todos los partidos, compite con tus amigos</p>
      </div>

      <div className={styles.tabs}>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'predicciones' ? styles.active : ''}`}
          onClick={() => setActiveTab('predicciones')}
        >
          📋 Predicciones
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'ranking' ? styles.active : ''}`}
          onClick={() => setActiveTab('ranking')}
        >
          🏆 Ranking
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'resultados' ? styles.active : ''}`}
          onClick={() => setActiveTab('resultados')}
        >
          ✅ Resultados
        </button>
      </div>

      <div className={styles.content}>
        {activeTab === 'predicciones' && (
          <div>
            <div className={styles.playersSection}>
              <h2>Jugadores</h2>
              <div className={styles.addPlayer}>
                <input 
                  type="text" 
                  placeholder="Tu nombre..."
                  value={newPlayerName}
                  onChange={(e) => setNewPlayerName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addPlayer()}
                />
                <button onClick={addPlayer}>Agregar</button>
              </div>
              <div className={styles.playersList}>
                {players.map(p => (
                  <span key={p.id} className={styles.playerBadge}>{p.name}</span>
                ))}
              </div>
            </div>

            <h2 style={{ marginTop: '30px', marginBottom: '20px' }}>Partidos ({PARTIDOS.length} totales)</h2>
            <div className={styles.matchesGrid}>
              {PARTIDOS.map(match => (
                <div key={match.id} className={`${styles.matchCard} ${results[match.id] ? styles.completed : ''}`}>
                  <div className={styles.matchHeader}>
                    <span className={styles.matchPhase}>{match.fase} {match.grupo || ''}</span>
                    <span>{match.fecha}</span>
                  </div>
                  <div className={styles.matchTeams}>
                    <div className={styles.team}>{match.local}</div>
                    <div className={styles.vs}>vs</div>
                    <div className={styles.team}>{match.visitante}</div>
                  </div>
                  <div>
                    {players.length === 0 ? (
                      <p className={styles.noPlayers}>Agrega jugadores primero</p>
                    ) : (
                      players.map(player => (
                        <div key={`${match.id}-${player.id}`} style={{ marginBottom: '8px' }}>
                          <label className={styles.playerLabel}>{player.name}</label>
                          <input 
                            type="text" 
                            placeholder="0-0"
                            value={predictions[`${match.id}-${player.id}`] || ''}
                            onChange={(e) => updatePrediction(match.id, player.id, e.target.value)}
                            className={styles.scoreInput}
                          />
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ranking' && (
          <div>
            <h2 style={{ marginBottom: '20px' }}>Tabla de Posiciones</h2>
            {ranking.length === 0 ? (
              <p className={styles.empty}>No hay jugadores aún</p>
            ) : (
              <table className={styles.rankingTable}>
                <thead>
                  <tr>
                    <th>Posición</th>
                    <th>Jugador</th>
                    <th>Puntos</th>
                  </tr>
                </thead>
                <tbody>
                  {ranking.map((player, idx) => (
                    <tr key={player.id}>
                      <td className={styles.position}>
                        {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                      </td>
                      <td>{player.name}</td>
                      <td className={styles.points}>{player.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'resultados' && (
          <div>
            <h2 style={{ marginBottom: '20px' }}>Ingresar Resultados</h2>
            <div className={styles.matchesGrid}>
              {PARTIDOS.map(match => (
                <div key={match.id} className={styles.matchCard}>
                  <div className={styles.matchHeader}>
                    <span className={styles.matchPhase}>{match.fase} {match.grupo || ''}</span>
                    <span>{match.fecha}</span>
                  </div>
                  <div className={styles.matchTeams}>
                    <div className={styles.team}>{match.local}</div>
                    <div className={styles.vs}>vs</div>
                    <div className={styles.team}>{match.visitante}</div>
                  </div>
                  <div>
                    <label className={styles.playerLabel}>Resultado</label>
                    <input 
                      type="text" 
                      placeholder="0-0"
                      value={results[match.id] || ''}
                      onChange={(e) => updateResult(match.id, e.target.value)}
                      className={styles.scoreInput}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
