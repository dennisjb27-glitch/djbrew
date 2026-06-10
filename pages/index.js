
import { useState, useEffect } from 'react';
import { database } from '../lib/firebase';
import { ref, set, get, update } from 'firebase/database';
import styles from '../styles/Home.module.css';

const MATCHES = [
  // GRUPO A
  { id: 1, team1: 'México', team2: 'Sudáfrica', date: '2026-06-12' },
  { id: 2, team1: 'Corea del Sur', team2: 'Czechia', date: '2026-06-12' },
  { id: 3, team1: 'México', team2: 'Corea del Sur', date: '2026-06-17' },
  { id: 4, team1: 'Sudáfrica', team2: 'Czechia', date: '2026-06-17' },
  { id: 5, team1: 'Czechia', team2: 'México', date: '2026-06-22' },
  { id: 6, team1: 'Sudáfrica', team2: 'Corea del Sur', date: '2026-06-22' },
  // GRUPO B
  { id: 7, team1: 'Canadá', team2: 'Suiza', date: '2026-06-12' },
  { id: 8, team1: 'Qatar', team2: 'Bosnia y Herzegovina', date: '2026-06-12' },
  { id: 9, team1: 'Canadá', team2: 'Qatar', date: '2026-06-17' },
  { id: 10, team1: 'Suiza', team2: 'Bosnia y Herzegovina', date: '2026-06-17' },
  { id: 11, team1: 'Bosnia y Herzegovina', team2: 'Canadá', date: '2026-06-22' },
  { id: 12, team1: 'Suiza', team2: 'Qatar', date: '2026-06-22' },
  // GRUPO C
  { id: 13, team1: 'Brasil', team2: 'Marruecos', date: '2026-06-13' },
  { id: 14, team1: 'Haití', team2: 'Escocia', date: '2026-06-13' },
  { id: 15, team1: 'Brasil', team2: 'Haití', date: '2026-06-18' },
  { id: 16, team1: 'Marruecos', team2: 'Escocia', date: '2026-06-18' },
  { id: 17, team1: 'Escocia', team2: 'Brasil', date: '2026-06-23' },
  { id: 18, team1: 'Marruecos', team2: 'Haití', date: '2026-06-23' },
  // GRUPO D
  { id: 19, team1: 'USA', team2: 'Paraguay', date: '2026-06-13' },
  { id: 20, team1: 'Australia', team2: 'Turquía', date: '2026-06-13' },
  { id: 21, team1: 'USA', team2: 'Australia', date: '2026-06-18' },
  { id: 22, team1: 'Paraguay', team2: 'Turquía', date: '2026-06-18' },
  { id: 23, team1: 'Turquía', team2: 'USA', date: '2026-06-23' },
  { id: 24, team1: 'Paraguay', team2: 'Australia', date: '2026-06-23' },
  // GRUPO E
  { id: 25, team1: 'Alemania', team2: 'Curazao', date: '2026-06-14' },
  { id: 26, team1: 'Costa de Marfil', team2: 'Ecuador', date: '2026-06-14' },
  { id: 27, team1: 'Alemania', team2: 'Costa de Marfil', date: '2026-06-19' },
  { id: 28, team1: 'Curazao', team2: 'Ecuador', date: '2026-06-19' },
  { id: 29, team1: 'Ecuador', team2: 'Alemania', date: '2026-06-24' },
  { id: 30, team1: 'Curazao', team2: 'Costa de Marfil', date: '2026-06-24' },
  // GRUPO F
  { id: 31, team1: 'Países Bajos', team2: 'Japón', date: '2026-06-14' },
  { id: 32, team1: 'Túnez', team2: 'Suecia', date: '2026-06-14' },
  { id: 33, team1: 'Países Bajos', team2: 'Túnez', date: '2026-06-19' },
  { id: 34, team1: 'Japón', team2: 'Suecia', date: '2026-06-19' },
  { id: 35, team1: 'Suecia', team2: 'Países Bajos', date: '2026-06-24' },
  { id: 36, team1: 'Japón', team2: 'Túnez', date: '2026-06-24' },
  // GRUPO G
  { id: 37, team1: 'Bélgica', team2: 'Egipto', date: '2026-06-15' },
  { id: 38, team1: 'Irán', team2: 'Nueva Zelanda', date: '2026-06-15' },
  { id: 39, team1: 'Bélgica', team2: 'Irán', date: '2026-06-20' },
  { id: 40, team1: 'Egipto', team2: 'Nueva Zelanda', date: '2026-06-20' },
  { id: 41, team1: 'Nueva Zelanda', team2: 'Bélgica', date: '2026-06-25' },
  { id: 42, team1: 'Egipto', team2: 'Irán', date: '2026-06-25' },
  // GRUPO H
  { id: 43, team1: 'España', team2: 'Cabo Verde', date: '2026-06-15' },
  { id: 44, team1: 'Arabia Saudita', team2: 'Uruguay', date: '2026-06-15' },
  { id: 45, team1: 'España', team2: 'Arabia Saudita', date: '2026-06-20' },
  { id: 46, team1: 'Cabo Verde', team2: 'Uruguay', date: '2026-06-20' },
  { id: 47, team1: 'Uruguay', team2: 'España', date: '2026-06-25' },
  { id: 48, team1: 'Cabo Verde', team2: 'Arabia Saudita', date: '2026-06-25' },
  // GRUPO I
  { id: 49, team1: 'Francia', team2: 'Senegal', date: '2026-06-16' },
  { id: 50, team1: 'Noruega', team2: 'Irak', date: '2026-06-16' },
  { id: 51, team1: 'Francia', team2: 'Noruega', date: '2026-06-21' },
  { id: 52, team1: 'Senegal', team2: 'Irak', date: '2026-06-21' },
  { id: 53, team1: 'Irak', team2: 'Francia', date: '2026-06-26' },
  { id: 54, team1: 'Senegal', team2: 'Noruega', date: '2026-06-26' },
  // GRUPO J
  { id: 55, team1: 'Argentina', team2: 'Argelia', date: '2026-06-16' },
  { id: 56, team1: 'Austria', team2: 'Jordania', date: '2026-06-16' },
  { id: 57, team1: 'Argentina', team2: 'Austria', date: '2026-06-21' },
  { id: 58, team1: 'Argelia', team2: 'Jordania', date: '2026-06-21' },
  { id: 59, team1: 'Jordania', team2: 'Argentina', date: '2026-06-26' },
  { id: 60, team1: 'Argelia', team2: 'Austria', date: '2026-06-26' },
  // GRUPO K
  { id: 61, team1: 'Portugal', team2: 'Uzbekistán', date: '2026-06-17' },
  { id: 62, team1: 'Colombia', team2: 'DR Congo', date: '2026-06-17' },
  { id: 63, team1: 'Portugal', team2: 'Colombia', date: '2026-06-22' },
  { id: 64, team1: 'Uzbekistán', team2: 'DR Congo', date: '2026-06-22' },
  { id: 65, team1: 'DR Congo', team2: 'Portugal', date: '2026-06-27' },
  { id: 66, team1: 'Uzbekistán', team2: 'Colombia', date: '2026-06-27' },
  // GRUPO L
  { id: 67, team1: 'Inglaterra', team2: 'Croacia', date: '2026-06-18' },
  { id: 68, team1: 'Ghana', team2: 'Panamá', date: '2026-06-18' },
  { id: 69, team1: 'Inglaterra', team2: 'Ghana', date: '2026-06-23' },
  { id: 70, team1: 'Croacia', team2: 'Panamá', date: '2026-06-23' },
  { id: 71, team1: 'Panamá', team2: 'Inglaterra', date: '2026-06-28' },
  { id: 72, team1: 'Croacia', team2: 'Ghana', date: '2026-06-28' },
];

export default function Home() {
  const [predictions, setPredictions] = useState({});
  const [scores, setScores] = useState({});
  const [userId, setUserId] = useState('');
  const [userNameInput, setUserNameInput] = useState('');
  const [loading, setLoading] = useState(true);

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
      predictions: {},
      score: 0,
    });
    setLoading(false);
  };

  const loadUserData = async (id) => {
    try {
      const snapshot = await get(ref(database, `users/${id}`));
      if (snapshot.exists()) {
        setPredictions(snapshot.val().predictions || {});
        setScores(snapshot.val().score || 0);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setLoading(false);
  };

  const savePrediction = async (matchId, result) => {
    const newPredictions = { ...predictions, [matchId]: result };
    setPredictions(newPredictions);
    try {
      await update(ref(database, `users/${userId}`), {
        predictions: newPredictions,
      });
    } catch (error) {
      console.error('Error saving:', error);
    }
  };

  if (loading) {
    return <div className={styles.container}>Cargando...</div>;
  }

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
          <button onClick={initializeUser} className={styles.btn}>
            Entrar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1>⚽ Quiniela Mundial 2026</h1>
      <p className={styles.userName}>
        Hola, <strong>{localStorage.getItem('userName')}</strong>
      </p>
      <div className={styles.matchesGrid}>
        {MATCHES.map((match) => (
          <div key={match.id} className={styles.matchCard}>
            <p className={styles.date}>{match.date}</p>
            <div className={styles.teams}>
              <span>{match.team1}</span>
              <span>vs</span>
              <span>{match.team2}</span>
            </div>
            <div className={styles.predictions}>
              <button
                className={`${styles.predBtn} ${
                  predictions[match.id] === 'team1' ? styles.active : ''
                }`}
                onClick={() => savePrediction(match.id, 'team1')}
              >
                {match.team1.slice(0, 3)}
              </button>
              <button
                className={`${styles.predBtn} ${
                  predictions[match.id] === 'draw' ? styles.active : ''
                }`}
                onClick={() => savePrediction(match.id, 'draw')}
              >
                Empate
              </button>
              <button
                className={`${styles.predBtn} ${
                  predictions[match.id] === 'team2' ? styles.active : ''
                }`}
                onClick={() => savePrediction(match.id, 'team2')}
              >
                {match.team2.slice(0, 3)}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
