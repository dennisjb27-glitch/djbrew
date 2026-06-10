# ⚽ Quiniela Mundial 2026

Aplicación de quiniela del Mundial 2026 con Next.js + Firebase + Vercel.

**Características:**
- ✅ 104 partidos (todos los del mundial)
- ✅ Predicciones en tiempo real (Firebase)
- ✅ Ranking live actualizado automáticamente
- ✅ Ingreso de resultados
- ✅ Sistema de puntuación automático
- ✅ Diseño responsive y elegante
- ✅ Gratis (Vercel + Firebase)

---

## 🚀 SETUP RÁPIDO (5 minutos)

### Paso 1: Firebase Setup (2 min)

1. Ve a https://firebase.google.com
2. Click "Ir a la consola"
3. Crea un nuevo proyecto llamado `quiniela-mundial-2026`
4. En el menú: **Realtime Database** → Crear base de datos
5. Modo: **Test mode**
6. Region: `us-central1`
7. En **Project Settings** → copia el `firebaseConfig`

Debería verse así:
```javascript
{
  apiKey: "AIzaSy...",
  authDomain: "quiniela-mundial-2026.firebaseapp.com",
  projectId: "quiniela-mundial-2026",
  storageBucket: "quiniela-mundial-2026.appspot.com",
  messagingSenderId: "123...",
  appId: "1:123...:web:abc..."
}
```

### Paso 2: GitHub Setup (1 min)

1. Ve a https://github.com/new
2. Nombre: `quiniela-mundial-2026`
3. Public
4. Crea el repo

Luego sube estos archivos:
```
quiniela-mundial-2026/
├── pages/
│   └── index.js
├── styles/
│   └── Home.module.css
├── lib/
│   └── firebase.js
├── package.json
├── next.config.js
├── .gitignore
└── README.md
```

### Paso 3: Vercel Deploy (1 min)

1. Ve a https://vercel.com/new
2. Autoriza con GitHub
3. Busca `quiniela-mundial-2026`
4. Click "Import"
5. En "Environment Variables", agrega:

```
NEXT_PUBLIC_FIREBASE_API_KEY = AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN = quiniela-mundial-2026.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID = quiniela-mundial-2026
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET = quiniela-mundial-2026.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID = 123...
NEXT_PUBLIC_FIREBASE_APP_ID = 1:123...:web:abc...
```

6. Click "Deploy"

**Listo.** Tu quiniela está live en https://quiniela-mundial-2026.vercel.app

---

## 📝 Uso

1. **Agregar jugadores:** Escribe nombre → click "Agregar"
2. **Predecir:** Antes de cada partido, cada jugador pone su predicción (ej: 2-1)
3. **Resultados:** Tú ingresas los resultados reales (pestaña "Resultados")
4. **Ranking:** Se actualiza automáticamente

**Puntuación:**
- 3 puntos = acierto exacto (ej: predijiste 2-1, resultó 2-1)
- 1 punto = acertaste ganador (ej: predijiste 3-0, resultó 2-0)

---

## 🛠 Local Development

```bash
npm install
npm run dev
```

Abre http://localhost:3000

---

## 📋 Archivos

- `pages/index.js` → App principal (React)
- `styles/Home.module.css` → Estilos
- `lib/firebase.js` → Configuración Firebase
- `package.json` → Dependencias
- `next.config.js` → Configuración Next.js

---

## ❓ FAQ

**¿Cuesta dinero?**
No. Vercel y Firebase tienen planes gratuitos.

**¿Cuántos amigos puedo invitar?**
Ilimitado. Firebase free tier aguanta miles de usuarios.

**¿Se ve bien en móvil?**
Sí, es 100% responsive.

**¿Los datos se pierden si recargo?**
No, están en Firebase (la nube).

**¿Puedo borrar un jugador?**
Sí, desde Firebase Console (Edit → delete).

---

## 🐛 Problemas comunes

**"Firebase connection refused"**
- Revisa que copiaste correctamente las credenciales
- Asegúrate que Realtime Database está habilitado

**"Vercel dice error en deploy"**
- Limpia cache (Ctrl+Shift+Delete)
- Revisa las Environment Variables

**"Nada se actualiza"**
- Recarga la página (F5)
- Abre DevTools (F12) → Console → busca errores

---

Disfruta el mundial 🏆
